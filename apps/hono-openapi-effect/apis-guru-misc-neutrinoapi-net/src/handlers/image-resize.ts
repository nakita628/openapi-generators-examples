import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { APIErrorSchema } from '../components'

export const imageResizeHandler = new Hono().post(
  '/image-resize',
  describeRoute({
    deprecated: false,
    description: 'Resize an image and output as either JPEG or PNG',
    operationId: 'ImageResize',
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
    summary: 'Image Resize',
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
            .annotate({
              description:
                "The height to resize to (in px). If you don't set this field then the height will be automatic based on the requested width and image aspect ratio",
            }),
        ),
        'image-url': Schema.String.annotate({
          description:
            'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
        }),
        'resize-mode': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('scale')),
        ).annotate({
          description:
            "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
        }),
        width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ description: 'The width to resize to (in px)' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
