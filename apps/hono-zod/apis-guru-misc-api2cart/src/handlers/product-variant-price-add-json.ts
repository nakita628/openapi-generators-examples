import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductVariantPriceAddSchema } from '../components'

export const productVariantPriceAddJsonHandler = new Hono().post(
  '/product.variant.price.add.json',
  sValidator('json', ProductVariantPriceAddSchema),
  (c) => { throw new Error('Not implemented') },
)
