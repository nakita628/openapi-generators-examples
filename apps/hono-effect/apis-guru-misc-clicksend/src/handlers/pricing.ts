import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pricingHandler = new Hono().get(
  '/pricing/:country?currency=:currency',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, currency: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
