import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productSummaryHandler = new Hono().get(
  '/product_summary/search',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        aspect_filter: Schema.optionalKey(Schema.String),
        category_ids: Schema.optionalKey(Schema.String),
        fieldgroups: Schema.optionalKey(Schema.String),
        gtin: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(Schema.String),
        mpn: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
        q: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
