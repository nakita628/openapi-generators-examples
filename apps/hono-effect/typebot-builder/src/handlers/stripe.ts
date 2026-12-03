import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stripeHandler = new Hono().post(
  '/stripe/webhook',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'stripe-signature': Schema.String })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
  (c) => { throw new Error('Not implemented') },
)
