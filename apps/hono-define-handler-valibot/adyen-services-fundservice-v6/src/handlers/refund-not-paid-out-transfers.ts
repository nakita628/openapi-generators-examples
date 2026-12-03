import { Hono } from 'hono'
import { postRefundNotPaidOutTransfersHandler } from '../routes'

export const refundNotPaidOutTransfersHandler = new Hono().post(
  '/refundNotPaidOutTransfers',
  postRefundNotPaidOutTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
