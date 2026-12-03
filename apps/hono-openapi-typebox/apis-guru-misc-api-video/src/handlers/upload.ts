import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BadRequestSchema, TokenUploadPayloadSchema, VideoSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const uploadHandler = new Hono().post(
  '/upload',
  describeRoute({
    description:
      'When given a token, anyone can upload a file to the URI `https://ws.api.video/upload?token=<tokenId>`.\n\nExample with cURL:\n\n```curl\n$ curl  --request POST --url \'https://ws.api.video/upload?token=toXXX\'\n --header \'content-type: multipart/form-data\'\n -F file=@video.mp4\n```\n\nOr in an HTML form, with a little JavaScript to convert the form into JSON:\n```html\n<!--form for user interaction-->\n<form name="videoUploadForm" >\n  <label for=video>Video:</label>\n  <input type=file name=source/><br/>\n  <input value="Submit" type="submit">\n</form>\n<div></div>\n<!--JS takes the form data \n    uses FormData to turn the response into JSON.\n    then uses POST to upload the video file.\n    Update the token parameter in the url to your upload token.\n    -->\n<script>\n   var form = document.forms.namedItem("videoUploadForm");\t\n   form.addEventListener(\'submit\', function(ev) {\n\t ev.preventDefault();\n     var oOutput = document.querySelector("div"),\n         oData = new FormData(form);\n     var oReq = new XMLHttpRequest();\n\t \n     oReq.open("POST", "https://ws.api.video/upload?token=toXXX", true);\n     oReq.send(oData);\n\t oReq.onload = function(oEvent) {\n       if (oReq.status ==201) {\n         oOutput.innerHTML = "Your video is uploaded!<br/>"  + oReq.response;\n       } else {\n         oOutput.innerHTML = "Error " + oReq.status + " occurred when trying to upload your file.<br \\/>";\n       }\n     };\n   }, false);\t\n</script>\n```\n\n\n### Dealing with large files\n\nWe have created a <a href=\'https://api.video/blog/tutorials/uploading-large-files-with-javascript\'>tutorial</a> to walk through the steps required.',
    operationId: 'POST_upload',
    responses: {
      '201': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  assets: {
                    hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                    iframe:
                      '<iframe src="//embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                    player:
                      'https://embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                    thumbnail:
                      'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                  },
                  description: 'An amazing video explaining the string theory',
                  metadata: [
                    { key: 'Author', value: 'John Doe' },
                    { key: 'Format', value: 'Tutorial' },
                  ],
                  panoramic: false,
                  playerId: 'pl45KFKdlddgk654dspkze',
                  public: false,
                  publishedAt: '4665-07-14T23:36:18.598Z',
                  source: { uri: '/videos/vi4k0jvEUuaTdRAEjQ4Jfrgz/source' },
                  tags: ['maths', 'string theory', 'video'],
                  title: 'Maths video',
                  videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(VideoSchema)),
          },
        },
        description: 'Created',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) } },
        description: 'Bad Request',
      },
    },
    security: [],
    summary: 'Upload with an upload token',
    tags: ['Videos - Delegated upload'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-range': Type.Optional(Type.String({ pattern: '^bytes [0-9]*-[0-9]*\\/[0-9]*$' })),
      }),
    ),
  ),
  validator('form', toStandardSchemaV1(TokenUploadPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
