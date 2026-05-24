let button = document.querySelector("button");

button.onclick = async function () {

    let city = document.querySelector("input").value;

    let response = await fetch(
        `https://wttr.in/${city}?format=j1`
    );

    let data = await response.json();

    document.querySelector("#weatherResult").innerHTML = `

        <h2>${city}</h2>

        <h3>
            ${data.current_condition[0].temp_C} °C
        </h3>

        <p>
            ${data.current_condition[0].weatherDesc[0].value}
        </p>

    `;
};


