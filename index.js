import { createRoot } from 'react-dom/client';
import * as fs from 'fs'; 
import http from 'http';
import { pathToFileURL} from 'url';

const img1URL = pathToFileURL(img1).href;
const port = 3000
const root = createRoot(document.getElementById('app'));
const img1 = './images/G31A3007.JPG';

const server = http.createServer(function(req, res) {
    res.writeHead(200, { 'Content-Type': 'text/html' })
    fs.readFile('cv.html', function(error, data) {
        if (error) {
            res.writeHead(404)
            res.write('Error: File Not Found')
        } else {
            res.write(data)
        }
        res.end()
    })
    
})

server.listen(port, function(error) {
    if (error) {
        console.log('Something went wrong', error)
    } else {
        console.log('Server is listening on port' + port)
    }
})

function myFunction() {
    var element = document.body;
    element.classList.toggle("dark-mode");
}