import { Hono } from 'hono'
import { getProductsHandler } from '../routes'

export const productsHandler = new Hono().get(
  '/products',
  getProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
