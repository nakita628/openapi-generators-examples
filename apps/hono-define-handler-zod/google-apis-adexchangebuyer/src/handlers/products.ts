import { Hono } from 'hono'
import { getProductsSearchHandler, getProductsProductIdHandler } from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products/search',
    getProductsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:productId',
    getProductsProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
