import { Hono } from 'hono'
import { postLateOrderQueryHandler } from '../routes'

export const lateOrderQueryHandler = new Hono().post(
  '/late-order-query',
  postLateOrderQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
