import { Hono } from 'hono'
import { postProductsBatchHandler } from '../routes'

export const productsHandler = new Hono().post(
  '/products/batch',
  postProductsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
