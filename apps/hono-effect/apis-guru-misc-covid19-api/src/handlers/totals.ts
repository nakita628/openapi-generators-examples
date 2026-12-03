import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const totalsHandler = new Hono().get(
  '/totals',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['json', 'xml']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
