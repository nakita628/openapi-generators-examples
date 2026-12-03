import { Hono } from 'hono'
import { postVoidPendingRefundHandler } from '../routes'

export const voidPendingRefundHandler = new Hono().post(
  '/voidPendingRefund',
  postVoidPendingRefundHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
