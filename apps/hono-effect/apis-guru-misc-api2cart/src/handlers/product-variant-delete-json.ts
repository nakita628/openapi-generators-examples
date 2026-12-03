import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, product_id: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
