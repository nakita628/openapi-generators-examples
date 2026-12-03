import { Hono } from 'hono'
import { postRefundFundsTransferHandler } from '../routes'

export const refundFundsTransferHandler = new Hono().post(
  '/refundFundsTransfer',
  postRefundFundsTransferHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
