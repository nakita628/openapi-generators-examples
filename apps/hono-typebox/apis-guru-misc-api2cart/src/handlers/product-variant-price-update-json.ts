import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductVariantPriceUpdateSchema } from '../components'

export const productVariantPriceUpdateJsonHandler = new Hono().put(
  '/product.variant.price.update.json',
  tbValidator('json', ProductVariantPriceUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
