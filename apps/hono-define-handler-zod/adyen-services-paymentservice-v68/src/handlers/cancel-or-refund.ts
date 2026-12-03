import { Hono } from 'hono'
import { postCancelOrRefundHandler } from '../routes'

export const cancelOrRefundHandler = new Hono().post(
  '/cancelOrRefund',
  postCancelOrRefundHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
