import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productHandler = new Hono().get(
  '/product/:epid',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epid: Schema.String }))),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
