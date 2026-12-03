import { Hono } from 'hono'
import {
  getProductsProductIdHandler,
  postProductsProductIdHandler,
  postProductsProductIdDeleteHandler,
  postProductsProductIdUpdateOptionsHandler,
  getProductsHandler,
  postProductsHandler,
  getProductsProductIdVariantsHandler,
  postProductsProductIdVariantsHandler,
} from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products/:product-id',
    getProductsProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products/:product-id',
    postProductsProductIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products/:product-id/delete',
    postProductsProductIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products/:product-id/update_options',
    postProductsProductIdUpdateOptionsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products',
    getProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products',
    postProductsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:product-id/variants',
    getProductsProductIdVariantsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products/:product-id/variants',
    postProductsProductIdVariantsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
