import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pricingHandler = new Hono().get(
  '/pricing',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        country: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
