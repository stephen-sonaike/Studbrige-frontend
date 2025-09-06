/*let gam = document.getElementById("foot");
gam.style.fontSize = "2rem"*/
const toggleBtn = document.getElementById("menu");
const navLink = document.querySelector("ul.nav-link");

toggleBtn.addEventListener("click", function() {
    navLink.classList.toggle("active");
});
 