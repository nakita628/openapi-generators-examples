import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductVariantPriceAddSchema } from '../components'

export const productVariantPriceAddJsonHandler = new Hono().post(
  '/product.variant.price.add.json',
  tbValidator('json', ProductVariantPriceAddSchema),
  (c) => { throw new Error('Not implemented') },
)
