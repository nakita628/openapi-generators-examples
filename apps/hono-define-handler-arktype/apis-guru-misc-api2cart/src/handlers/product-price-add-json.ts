import { Hono } from 'hono'
import { postProductPriceAddJsonHandler } from '../routes'

export const productPriceAddJsonHandler = new Hono().post(
  '/product.price.add.json',
  postProductPriceAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
