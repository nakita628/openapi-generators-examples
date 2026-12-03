import { Hono } from 'hono'
import { postLateOrderCompensationQueryHandler } from '../routes'

export const lateOrderCompensationQueryHandler = new Hono().post(
  '/late-order-compensation-query',
  postLateOrderCompensationQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
