import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductVariantPriceAddSchema } from '../components'

export const productVariantPriceAddJsonHandler = new Hono().post(
  '/product.variant.price.add.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductVariantPriceAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
