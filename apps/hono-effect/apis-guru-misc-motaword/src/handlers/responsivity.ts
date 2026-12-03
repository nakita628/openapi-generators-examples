import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        period: Schema.Literals(['monthly', 'weekly']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('monthly')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
