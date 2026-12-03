import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productVariantPriceDeleteJsonHandler = new Hono().delete(
  '/product.variant.price.delete.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, group_prices: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
