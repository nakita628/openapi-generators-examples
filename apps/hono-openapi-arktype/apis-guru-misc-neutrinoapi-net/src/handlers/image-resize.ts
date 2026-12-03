import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIErrorSchema } from '../components'

export const imageResizeHandler = new Hono().post(
  '/image-resize',
  describeRoute({
    deprecated: false,
    description: 'Resize an image and output as either JPEG or PNG',
    operationId: 'ImageResize',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('File')) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Image Resize',
    tags: ['Imaging'],
  }),
  validator(
    'form',
    type({
      'bg-color?': type('string').describe(
        "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
      ),
      'format?': type('string').describe('The output image format, can be either png or jpg'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          "The height to resize to (in px). If you don't set this field then the height will be automatic based on the requested width and image aspect ratio",
        ),
      'image-url': type('string').describe(
        'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      ),
      'resize-mode?': type('string').describe(
        "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      ),
      width: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The width to resize to (in px)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
