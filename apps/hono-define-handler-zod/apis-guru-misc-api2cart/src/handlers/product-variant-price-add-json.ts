import { Hono } from 'hono'
import { postProductVariantPriceAddJsonHandler } from '../routes'

export const productVariantPriceAddJsonHandler = new Hono().post(
  '/product.variant.price.add.json',
  postProductVariantPriceAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
