import { Hono } from 'hono'
import { getOrdersHandler, postOrdersStatusHandler, postOrdersStatusBatchHandler } from '../routes'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    getOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/status',
    postOrdersStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/status/batch',
    postOrdersStatusBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
