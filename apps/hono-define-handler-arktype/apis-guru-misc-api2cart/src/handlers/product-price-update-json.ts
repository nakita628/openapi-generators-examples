import { Hono } from 'hono'
import { putProductPriceUpdateJsonHandler } from '../routes'

export const productPriceUpdateJsonHandler = new Hono().put(
  '/product.price.update.json',
  putProductPriceUpdateJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
