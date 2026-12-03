import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIErrorSchema } from '../components'

export const imageWatermarkHandler = new Hono().post(
  '/image-watermark',
  describeRoute({
    deprecated: false,
    description: 'Watermark one image with another image',
    operationId: 'ImageWatermark',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.optional(v.file(), '')) } },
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
    summary: 'Image Watermark',
    tags: ['Imaging'],
  }),
  validator(
    'form',
    v.object({
      'bg-color': v.pipe(
        v.optional(v.string(), 'transparent'),
        v.description(
          "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
        ),
      ),
      format: v.pipe(
        v.optional(v.string(), 'png'),
        v.description('The output image format, can be either png or jpg'),
      ),
      height: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('If set resize the resulting image to this height (in px)'),
        ),
      ),
      'image-url': v.pipe(
        v.string(),
        v.description(
          'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
        ),
      ),
      opacity: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '50',
        ),
        v.description('The opacity of the watermark (0 to 100)'),
        v.metadata({ default: 50 }),
      ),
      position: v.pipe(
        v.optional(v.string(), 'center'),
        v.description(
          'The position of the watermark image, possible values are: <br>center, top-left, top-center, top-right, bottom-left, bottom-center, bottom-right',
        ),
      ),
      'resize-mode': v.pipe(
        v.optional(v.string(), 'scale'),
        v.description(
          "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
        ),
      ),
      'watermark-url': v.pipe(
        v.string(),
        v.description(
          'The URL or Base64 encoded Data URL for the watermark image. You can also upload an image file directly using multipart/form-data',
        ),
      ),
      width: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('If set resize the resulting image to this width (in px)'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
