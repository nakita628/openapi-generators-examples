import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lang: Schema.Literals(['es', 'en']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('es')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
