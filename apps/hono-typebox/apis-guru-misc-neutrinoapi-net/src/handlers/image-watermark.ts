import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const imageWatermarkHandler = new Hono().post(
  '/image-watermark',
  tbValidator(
    'form',
    Type.Object({
      'bg-color': Type.Optional(
        Type.String({
          description:
            "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
          default: 'transparent',
        }),
      ),
      format: Type.Optional(
        Type.String({
          description: 'The output image format, can be either png or jpg',
          default: 'png',
        }),
      ),
      height: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'image-url': Type.String({
        description:
          'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      }),
      opacity: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      position: Type.Optional(
        Type.String({
          description:
            'The position of the watermark image, possible values are: <br>center, top-left, top-center, top-right, bottom-left, bottom-center, bottom-right',
          default: 'center',
        }),
      ),
      'resize-mode': Type.Optional(
        Type.String({
          description:
            "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
          default: 'scale',
        }),
      ),
      'watermark-url': Type.String({
        description:
          'The URL or Base64 encoded Data URL for the watermark image. You can also upload an image file directly using multipart/form-data',
      }),
      width: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
