import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  describeRoute({
    description: 'Convert an image from one format to another',
    operationId: 'ConvertImage',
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
    summary: 'Files - Convert Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
        format: Schema.Literals(['PNG', 'JPG', 'GIF', 'BMP', 'TIF'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('PNG')))
          .annotate({ description: 'Output file format' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
