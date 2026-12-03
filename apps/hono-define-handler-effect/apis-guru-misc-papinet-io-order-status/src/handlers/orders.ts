import { Hono } from 'hono'
import { getOrdersHandler, getOrdersOrderIdHandler } from '../routes'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    getOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/:orderId',
    getOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
