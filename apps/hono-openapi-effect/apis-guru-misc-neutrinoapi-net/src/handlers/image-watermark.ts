import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { APIErrorSchema } from '../components'

export const imageWatermarkHandler = new Hono().post(
  '/image-watermark',
  describeRoute({
    deprecated: false,
    description: 'Watermark one image with another image',
    operationId: 'ImageWatermark',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
              ),
            ),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Image Watermark',
    tags: ['Imaging'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'bg-color': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('transparent')),
        ).annotate({
          description:
            "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
        }),
        format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('png'))).annotate({
          description: 'The output image format, can be either png or jpg',
        }),
        height: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'If set resize the resulting image to this height (in px)' }),
        ),
        'image-url': Schema.String.annotate({
          description:
            'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
        }),
        opacity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
          .annotate({ description: 'The opacity of the watermark (0 to 100)' }),
        position: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('center')),
        ).annotate({
          description:
            'The position of the watermark image, possible values are: <br>center, top-left, top-center, top-right, bottom-left, bottom-center, bottom-right',
        }),
        'resize-mode': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('scale')),
        ).annotate({
          description:
            "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
        }),
        'watermark-url': Schema.String.annotate({
          description:
            'The URL or Base64 encoded Data URL for the watermark image. You can also upload an image file directly using multipart/form-data',
        }),
        width: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'If set resize the resulting image to this width (in px)' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
