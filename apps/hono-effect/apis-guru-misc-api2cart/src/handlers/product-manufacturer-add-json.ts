import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ product_id: Schema.String, manufacturer: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
