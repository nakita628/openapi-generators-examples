import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  sValidator(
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
