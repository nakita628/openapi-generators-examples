import { Hono } from 'hono'
import {
  postOrdersOrderIdCancelHandler,
  postOrdersHandler,
  getOrdersOrderIdHandler,
} from '../routes'

export const ordersHandler = new Hono()
  .post(
    '/orders/:OrderId/cancel',
    postOrdersOrderIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders',
    postOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/:OrderId',
    getOrdersOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
