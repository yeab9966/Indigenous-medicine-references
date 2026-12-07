
// GET THE SEARCH ELEMENTS

const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");


// GET ALL REFERENCE CARDS

const referenceCards = document.querySelectorAll(".reference-card");
const referenceSections = document.querySelectorAll(".reference-section");


// SEARCH FUNCTION

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    referenceCards.forEach(function (card) {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchText)) {

            card.style.display = "block";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    // HIDE EMPTY CATEGORIES

    referenceSections.forEach(function (section) {

        const visibleCards = section.querySelectorAll(
            ".reference-card:not([style*='display: none'])"
        );

        if (visibleCards.length === 0) {

            section.style.display = "none";

        } else {

            section.style.display = "block";

        }

    });


    // UPDATE RESULT COUNT

    resultCount.textContent =
        "Showing " + visibleCount + " of " + referenceCards.length + " sources";


    // SHOW MESSAGE WHEN NOTHING IS FOUND

    if (visibleCount === 0) {

        noResults.hidden = false;

    } else {

        noResults.hidden = true;

    }

});


// COPY URL BUTTONS

const copyButtons = document.querySelectorAll(".copy-btn");

copyButtons.forEach(function (button) {

    button.addEventListener("click", async function () {

        const referenceCard = button.closest(".reference-card");
        const link = referenceCard.querySelector("a");

        const url = link.href;

        try {

            await navigator.clipboard.writeText(url);

            button.textContent = "Copied!";

            setTimeout(function () {

                button.textContent = "Copy URL";

            }, 1500);

        } catch (error) {

            // FALLBACK FOR BROWSERS THAT BLOCK CLIPBOARD ACCESS

            const temporaryInput = document.createElement("textarea");

            temporaryInput.value = url;

            document.body.appendChild(temporaryInput);

            temporaryInput.select();

            document.execCommand("copy");

            temporaryInput.remove();

            button.textContent = "Copied!";

            setTimeout(function () {

                button.textContent = "Copy URL";

            }, 1500);

        }

    });

});


// INITIAL SOURCE COUNT

resultCount.textContent =
    "Showing " + referenceCards.length + " sources";
