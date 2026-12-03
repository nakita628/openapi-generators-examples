import { Hono } from 'hono'
import { getProductsHandler, getProductsIdHandler } from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products',
    getProductsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:id',
    getProductsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
