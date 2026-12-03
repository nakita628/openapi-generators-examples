import { Hono } from 'hono'
import { deleteProductPriceDeleteJsonHandler } from '../routes'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  deleteProductPriceDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
