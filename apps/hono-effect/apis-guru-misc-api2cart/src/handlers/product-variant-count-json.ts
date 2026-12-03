import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productVariantCountJsonHandler = new Hono().get(
  '/product.variant.count.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        created_from: Schema.optionalKey(Schema.String),
        created_to: Schema.optionalKey(Schema.String),
        modified_from: Schema.optionalKey(Schema.String),
        modified_to: Schema.optionalKey(Schema.String),
        category_id: Schema.optionalKey(Schema.String),
        product_id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
