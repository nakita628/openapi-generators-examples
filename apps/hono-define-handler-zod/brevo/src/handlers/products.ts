import { Hono } from 'hono'
import {
  getProductsHandler,
  postProductsHandler,
  postProductsBatchHandler,
  getProductsIdHandler,
  postProductsIdAlertsTypeHandler,
} from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products',
    getProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products',
    postProductsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products/batch',
    postProductsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:id',
    getProductsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products/:id/alerts/:type',
    postProductsIdAlertsTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
