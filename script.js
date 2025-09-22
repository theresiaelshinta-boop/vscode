// Elemen
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");

// Toggle menu responsive
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Toggle dark/light mode
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  // Ganti ikon
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️"; 
  } else {
    themeToggle.textContent = "🌙";
  }
});

// Set default ke light mode
document.body.classList.add("light");
