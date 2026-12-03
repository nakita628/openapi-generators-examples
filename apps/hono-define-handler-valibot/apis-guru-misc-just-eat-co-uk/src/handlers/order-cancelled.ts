import { Hono } from 'hono'
import { postOrderCancelledHandler } from '../routes'

export const orderCancelledHandler = new Hono().post(
  '/order-cancelled',
  postOrderCancelledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
