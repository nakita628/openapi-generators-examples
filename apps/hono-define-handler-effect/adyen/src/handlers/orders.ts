import { Hono } from 'hono'
import { postOrdersHandler, postOrdersCancelHandler } from '../routes'

export const ordersHandler = new Hono()
  .post(
    '/orders',
    postOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/cancel',
    postOrdersCancelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
