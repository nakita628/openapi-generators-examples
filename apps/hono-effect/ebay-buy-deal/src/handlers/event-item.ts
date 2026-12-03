import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const eventItemHandler = new Hono().get(
  '/event_item',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        category_ids: Schema.optionalKey(Schema.String),
        delivery_country: Schema.optionalKey(Schema.String),
        event_ids: Schema.String,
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
