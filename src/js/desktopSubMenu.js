const desktopSubMenus = [].slice.call(document.querySelectorAll('.cllinical-has-sub-menu'));

const desktopSubMenuNests = [].slice.call(document.querySelectorAll('.cllinical-has-sub-menu .wp-block-navigation-submenu'));


//Backlink for submenus
const backLink = `<li><div class="mobile-backlink"></div></li>`

let display = false;

desktopSubMenuNests.forEach(submenu => {
    submenu.insertAdjacentHTML('afterbegin', backLink);
    submenu.classList.add('menu-closed');
});


//Handle submenu open
// desktopSubMenus.forEach(submenu => {

//     //Event listener for submenu toggle
//     submenu.firstChild.addEventListener("click", (e) => {
//         //Open submenu
//     });
// });

//Handle submenu close
desktopSubMenuNests.forEach(submenu => {
    //Event listener for submenu back toggle
    submenu.firstChild.addEventListener("click", (e) => {
        //Close submenu
        firstChild.querySelector('button').addEventListener("click", (e) => {
            button.setAttribute('aria-expanded', 'false');
        });
    })
});