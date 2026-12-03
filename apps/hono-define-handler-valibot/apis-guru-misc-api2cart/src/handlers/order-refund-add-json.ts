import { Hono } from 'hono'
import { postOrderRefundAddJsonHandler } from '../routes'

export const orderRefundAddJsonHandler = new Hono().post(
  '/order.refund.add.json',
  postOrderRefundAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
