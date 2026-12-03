import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductVariantPriceUpdateSchema } from '../components'

export const productVariantPriceUpdateJsonHandler = new Hono().put(
  '/product.variant.price.update.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductVariantPriceUpdateSchema)),
  (c) => { throw new Error('Not implemented') },
)
