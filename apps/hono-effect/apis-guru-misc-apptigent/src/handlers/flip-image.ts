import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
        orientation: Schema.Literals(['Horizontal', 'Vertical'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('Horizontal')))
          .annotate({ description: 'Horizontal or Vertical' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
