import { Hono } from 'hono'
import { deleteProductVariantPriceDeleteJsonHandler } from '../routes'

export const productVariantPriceDeleteJsonHandler = new Hono().delete(
  '/product.variant.price.delete.json',
  deleteProductVariantPriceDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
