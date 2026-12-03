import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const crossListingsHandler = new Hono().get(
  '/cross_listings',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        symbol: Schema.String,
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
