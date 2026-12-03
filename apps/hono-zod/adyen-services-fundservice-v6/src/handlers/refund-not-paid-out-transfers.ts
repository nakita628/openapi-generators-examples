import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RefundNotPaidOutTransfersRequestSchema } from '../components'

export const refundNotPaidOutTransfersHandler = new Hono().post(
  '/refundNotPaidOutTransfers',
  sValidator('json', RefundNotPaidOutTransfersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
