import { Hono } from 'hono'
import { getV1OrdersHandler, getV1OrdersOrderIdHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/orders',
    getV1OrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders/:orderId',
    getV1OrdersOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
