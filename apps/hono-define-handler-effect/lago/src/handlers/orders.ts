import { Hono } from 'hono'
import { getOrdersHandler, getOrdersLagoIdHandler, postOrdersLagoIdExecuteHandler } from '../routes'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    getOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/:lago_id',
    getOrdersLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:lago_id/execute',
    postOrdersLagoIdExecuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
