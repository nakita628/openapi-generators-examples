import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getPrefixPricingHandler = new Hono().get(
  '/get-prefix-pricing/outbound/:type',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ api_key: Schema.String, api_secret: Schema.String, prefix: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
