import { Hono } from 'hono'
import {
  getProductsHandler,
  postProductsHandler,
  getProductsProductIdHandler,
  patchProductsProductIdHandler,
} from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products',
    getProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products',
    postProductsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:product_id',
    getProductsProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/products/:product_id',
    patchProductsProductIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
