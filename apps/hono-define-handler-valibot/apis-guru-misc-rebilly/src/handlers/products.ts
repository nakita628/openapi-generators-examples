import { Hono } from 'hono'
import {
  getProductsHandler,
  postProductsHandler,
  getProductsIdHandler,
  putProductsIdHandler,
  deleteProductsIdHandler,
} from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products',
    getProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products',
    postProductsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:id',
    getProductsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/products/:id',
    putProductsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/products/:id',
    deleteProductsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
