import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  sValidator(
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
