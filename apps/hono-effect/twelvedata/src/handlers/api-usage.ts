import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const apiUsageHandler = new Hono().get(
  '/api_usage',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['JSON', 'CSV']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('JSON')),
        ),
        delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(';'))),
        timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
