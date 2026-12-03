import { Hono } from 'hono'
import { postRefundHandler } from '../routes'

export const refundHandler = new Hono().post(
  '/refund',
  postRefundHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
