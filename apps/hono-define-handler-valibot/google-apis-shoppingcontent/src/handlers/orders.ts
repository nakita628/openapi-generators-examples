import { Hono } from 'hono'
import { postOrdersBatchHandler } from '../routes'

export const ordersHandler = new Hono().post(
  '/orders/batch',
  postOrdersBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
