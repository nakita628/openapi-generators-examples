import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const marketStateHandler = new Hono().get(
  '/market_state',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        exchange: Schema.optionalKey(Schema.String),
        code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
