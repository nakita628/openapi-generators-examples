import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  MetadataSchema,
  VideoSchema,
  VideoAssetsSchema,
  VideoSourceSchema,
  VideoSourceLiveStreamSchema,
  VideoSourceLiveStreamLinkSchema,
} from '../../components/schemas'
import { UploadModel } from './model'

export const upload = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    Metadata: MetadataSchema,
    Video: VideoSchema,
    VideoAssets: VideoAssetsSchema,
    VideoSource: VideoSourceSchema,
    VideoSourceLiveStream: VideoSourceLiveStreamSchema,
    VideoSourceLiveStreamLink: VideoSourceLiveStreamLinkSchema,
  })
  .post('/upload', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: UploadModel.POST_uploadQuery,
    headers: UploadModel.POST_uploadHeaders,
    body: UploadModel.POST_uploadBody,
    response: { 201: 'Video', 400: 'BadRequest' },
    detail: {
      tags: ['Videos - Delegated upload'],
      summary: 'Upload with an upload token',
      description:
        'When given a token, anyone can upload a file to the URI `https://ws.api.video/upload?token=<tokenId>`.\n\nExample with cURL:\n\n```curl\n$ curl  --request POST --url \'https://ws.api.video/upload?token=toXXX\'\n --header \'content-type: multipart/form-data\'\n -F file=@video.mp4\n```\n\nOr in an HTML form, with a little JavaScript to convert the form into JSON:\n```html\n<!--form for user interaction-->\n<form name="videoUploadForm" >\n  <label for=video>Video:</label>\n  <input type=file name=source/><br/>\n  <input value="Submit" type="submit">\n</form>\n<div></div>\n<!--JS takes the form data \n    uses FormData to turn the response into JSON.\n    then uses POST to upload the video file.\n    Update the token parameter in the url to your upload token.\n    -->\n<script>\n   var form = document.forms.namedItem("videoUploadForm");\t\n   form.addEventListener(\'submit\', function(ev) {\n\t ev.preventDefault();\n     var oOutput = document.querySelector("div"),\n         oData = new FormData(form);\n     var oReq = new XMLHttpRequest();\n\t \n     oReq.open("POST", "https://ws.api.video/upload?token=toXXX", true);\n     oReq.send(oData);\n\t oReq.onload = function(oEvent) {\n       if (oReq.status ==201) {\n         oOutput.innerHTML = "Your video is uploaded!<br/>"  + oReq.response;\n       } else {\n         oOutput.innerHTML = "Error " + oReq.status + " occurred when trying to upload your file.<br \\/>";\n       }\n     };\n   }, false);\t\n</script>\n```\n\n\n### Dealing with large files\n\nWe have created a <a href=\'https://api.video/blog/tutorials/uploading-large-files-with-javascript\'>tutorial</a> to walk through the steps required.',
      operationId: 'POST_upload',
    },
  })
