import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const imageWatermarkHandler = new Hono().post(
  '/image-watermark',
  sValidator(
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
        .describe('If set resize the resulting image to this height (in px)'),
      'image-url': type('string').describe(
        'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      ),
      'opacity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The opacity of the watermark (0 to 100)'),
      'position?': type('string').describe(
        'The position of the watermark image, possible values are: <br>center, top-left, top-center, top-right, bottom-left, bottom-center, bottom-right',
      ),
      'resize-mode?': type('string').describe(
        "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      ),
      'watermark-url': type('string').describe(
        'The URL or Base64 encoded Data URL for the watermark image. You can also upload an image file directly using multipart/form-data',
      ),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('If set resize the resulting image to this width (in px)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
