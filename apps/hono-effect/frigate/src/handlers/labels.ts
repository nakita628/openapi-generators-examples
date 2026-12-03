import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const labelsHandler = new Hono().get(
  '/labels',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        camera: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
