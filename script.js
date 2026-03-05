const menuBtn = document.getElementById('menu-btn');
const sideMenu = document.getElementById('side-menu');
const closeBtn = document.getElementById('close-btn');
const overlay = document.getElementById('overlay');

// Ouvrir menu
menuBtn.addEventListener('click', () => {
  sideMenu.classList.add('show');
  overlay.classList.add('show');
});

// Fermer menu via bouton ✖
closeBtn.addEventListener('click', () => {
  sideMenu.classList.remove('show');
  overlay.classList.remove('show');
});

// Fermer menu en cliquant sur overlay
overlay.addEventListener('click', () => {
  sideMenu.classList.remove('show');
  overlay.classList.remove('show');
});