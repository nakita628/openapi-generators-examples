import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { OutputStringSchema } from '../components'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  describeRoute({
    description: 'Resize an image',
    operationId: 'ResizeImage',
    responses: {
      '200': {
        content: {
          'image/bmp': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          'image/gif': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'image/bmp': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'image/gif': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'image/png': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Files - Resize Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        algorithm: Schema.Literals([
          'Bicubic (default)',
          'Bilinear',
          'Cubic (Box)',
          'Cubic (Catmull-Rom)',
          'Cubic (Hermite)',
          'Cubic (Spline)',
          'Nearest Neighbor',
          'Sinc (Lanczos2)',
          'Sinc (Lanczos3)',
          'Sinc (Lanczos5)',
          'Sinc (Lanczos8)',
          'Robidoux',
          'Robidoux Sharp',
        ])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('Bicubic (default)')))
          .annotate({ description: 'Optimize output quality of the target image' }),
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
        height: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Image height (pixels or percent)' }),
        ),
        units: Schema.Literals(['Pixels', 'Percent'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('Pixels')))
          .annotate({ description: 'Image adjustment units' }),
        width: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Image width (pixels or percent)' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
