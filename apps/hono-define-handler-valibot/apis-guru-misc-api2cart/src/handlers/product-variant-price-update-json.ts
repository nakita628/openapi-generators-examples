import { Hono } from 'hono'
import { putProductVariantPriceUpdateJsonHandler } from '../routes'

export const productVariantPriceUpdateJsonHandler = new Hono().put(
  '/product.variant.price.update.json',
  putProductVariantPriceUpdateJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
