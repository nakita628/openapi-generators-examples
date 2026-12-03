import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { OutputStringSchema } from '../components'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  describeRoute({
    description: 'Crop an image',
    operationId: 'CropImage',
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
    summary: 'Files - Crop Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Height: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Height (Y-axis down, negative to reverse)' }),
        Width: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Width (X-axis right, negative to reverse)' }),
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
        position: Schema.Literals([
          'TopLeft',
          'TopCenter',
          'TopRight',
          'MiddleLeft',
          'MiddleCenter',
          'MiddleRight',
          'BottomLeft',
          'BottomCenter',
          'BottomRight',
        ])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('TopLeft')))
          .annotate({
            description: 'Crop start position (use negative values to reverse crop area)',
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
