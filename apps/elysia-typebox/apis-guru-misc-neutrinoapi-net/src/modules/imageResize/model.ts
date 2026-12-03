import { t, type UnwrapSchema } from 'elysia'

export const ImageResizeModel = {
  ImageResizeBody: t.Object({
    'bg-color': t.Optional(
      t.String({
        description:
          "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
        default: 'transparent',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'The output image format, can be either png or jpg',
        default: 'png',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The height to resize to (in px). If you don't set this field then the height will be automatic based on the requested width and image aspect ratio",
      }),
    ),
    'image-url': t.String({
      description:
        'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
    }),
    'resize-mode': t.Optional(
      t.String({
        description:
          "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
        default: 'scale',
      }),
    ),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The width to resize to (in px)',
    }),
  }),
  ImageResizeResponse200: t.File({ default: '' }),
} as const

export type ImageResizeModel = {
  [k in keyof typeof ImageResizeModel]: UnwrapSchema<(typeof ImageResizeModel)[k]>
}
