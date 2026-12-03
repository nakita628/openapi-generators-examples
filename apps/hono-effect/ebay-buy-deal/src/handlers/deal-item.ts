import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dealItemHandler = new Hono().get(
  '/deal_item',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        category_ids: Schema.optionalKey(Schema.String),
        commissionable: Schema.optionalKey(Schema.String),
        delivery_country: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
