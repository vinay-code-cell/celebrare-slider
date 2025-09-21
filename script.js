// Swiper and currentZ already declared below if needed
function enableTextMover(element) {
  let dragOffsetX, dragOffsetY, draggingActive = false;
  element.addEventListener('mousedown', function(event) {
    draggingActive = true;
    zOrderCounter++;
    element.style.zIndex = zOrderCounter;
    dragOffsetX = event.clientX - element.getBoundingClientRect().left;
    dragOffsetY = event.clientY - element.getBoundingClientRect().top;
    element.classList.add('dragging-now');
  });
  document.addEventListener('mousemove', function(event) {
    if (!draggingActive) return;
    element.style.left = (event.clientX - dragOffsetX - element.parentElement.getBoundingClientRect().left) + 'px';
    element.style.top = (event.clientY - dragOffsetY - element.parentElement.getBoundingClientRect().top) + 'px';
  });
  document.addEventListener('mouseup', function() {
    draggingActive = false;
    element.classList.remove('dragging-now');
  });
}

document.querySelectorAll('.swiper-slide img').forEach(picture => {
  picture.addEventListener('click', function(event) {
    const slideArea = picture.parentElement;
    if (event.target.classList.contains('draggable-text')) return;
    const customText = document.getElementById('textInput').value;
    const chosenFont = document.getElementById('fontSelect').value;
    const chosenColor = document.getElementById('colorPicker').value;
    const chosenFontSize = document.getElementById('fontSizeInput').value || 32;
    if (customText.trim() === '') return;
    const slideRect = slideArea.getBoundingClientRect();
    const posX = event.clientX - slideRect.left;
    const posY = event.clientY - slideRect.top;
    placeTextOnSlide(customText, chosenFont, chosenColor, chosenFontSize, posX, posY, slideArea);
  });
});

function placeTextOnSlide(content, fontFamily, fontColor, fontSizePx, leftPx, topPx, slideElement) {
  const movableText = document.createElement('div');
  movableText.className = 'draggable-text';
  movableText.contentEditable = true;
  movableText.innerText = content;
  movableText.style.fontFamily = fontFamily;
  movableText.style.color = fontColor;
  movableText.style.fontSize = fontSizePx + 'px';
  movableText.style.left = leftPx + 'px';
  movableText.style.top = topPx + 'px';
  movableText.setAttribute('tabindex', '0');
  enableTextMover(movableText);
  slideElement.appendChild(movableText);
  movableText.focus();
}
// Remove all draggable text elements on page load
window.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.draggable-text').forEach(el => el.remove());

});


// Initialize Swiper slider for invitation images
const swiper = new Swiper('.mySwiper', {
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

// Draggable text logic
// Counter for z-index stacking of text boxes
let zOrderCounter = 100;

/**
 * Enables drag-and-drop movement for a text element on the slide.
 * @param {HTMLElement} el - The text element to make draggable.
 */
function makeDraggable(el) {
  let offsetX, offsetY, isDragging = false;
  el.addEventListener('mousedown', function(e) {
    isDragging = true;
    zOrderCounter++;
    el.style.zIndex = zOrderCounter;
    offsetX = e.clientX - el.getBoundingClientRect().left;
    offsetY = e.clientY - el.getBoundingClientRect().top;
    el.classList.add('dragging');
  });
  document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    el.style.left = (e.clientX - offsetX - el.parentElement.getBoundingClientRect().left) + 'px';
    el.style.top = (e.clientY - offsetY - el.parentElement.getBoundingClientRect().top) + 'px';
  });
  document.addEventListener('mouseup', function() {
    isDragging = false;
    el.classList.remove('dragging');
  });
}

/**
 * Adds a draggable, editable text box to the active slide at a default position.
 * @param {string} text - The text to display.
 * @param {string} font - The font family for the text.
 * @param {string} color - The color of the text.
 */
function addTextToSlide(text, font, color) {
  const activeSlide = document.querySelector('.swiper-slide-active');
  if (!activeSlide) return;
  const textDiv = document.createElement('div');
  textDiv.className = 'draggable-text';
  textDiv.contentEditable = true;
  textDiv.innerText = text;
  textDiv.style.fontFamily = font;
  textDiv.style.color = color;
  textDiv.style.left = '50px';
  textDiv.style.top = '50px';
  textDiv.setAttribute('tabindex', '0');
  makeDraggable(textDiv);
  activeSlide.appendChild(textDiv);
  textDiv.focus();
}



// Attach click event to each image in the slider for text placement
document.querySelectorAll('.swiper-slide img').forEach(img => {
  img.addEventListener('click', function(e) {
    const slide = img.parentElement;
    // Prevent adding text if clicking on an existing text box
    if (e.target.classList.contains('draggable-text')) return;
    // Gather user input and style selections
    const text = document.getElementById('textInput').value;
    const font = document.getElementById('fontSelect').value;
    const color = document.getElementById('colorPicker').value;
    if (text.trim() === '') return;
    // Calculate position for text placement
    const rect = slide.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // Place the text on the slide
    addTextToSlideAtPosition(text, font, color, x, y, slide);
  });
});



function addTextToSlideAtPosition(text, font, color, x, y, slide) {
  const textDiv = document.createElement('div');
  textDiv.className = 'draggable-text';
  textDiv.contentEditable = true;
  textDiv.innerText = text;
  textDiv.style.fontFamily = font;
  textDiv.style.color = color;
  textDiv.style.left = x + 'px';
  textDiv.style.top = y + 'px';
  textDiv.setAttribute('tabindex', '0');
  // Font size
  const fontSize = document.getElementById('fontSizeInput')?.value || 32;
  textDiv.style.fontSize = fontSize + 'px';
  // Alignment
  const align = document.getElementById('alignSelect')?.value || 'left';
  textDiv.style.textAlign = align;
  // Animation
  const animation = document.getElementById('animationSelect')?.value || 'none';
  if (animation !== 'none') {
    textDiv.classList.add('animate-' + animation);
  }
  makeDraggable(textDiv);
  slide.appendChild(textDiv);
  textDiv.focus();
}
