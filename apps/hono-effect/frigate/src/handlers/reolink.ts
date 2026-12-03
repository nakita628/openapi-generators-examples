import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        host: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        username: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        password: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
