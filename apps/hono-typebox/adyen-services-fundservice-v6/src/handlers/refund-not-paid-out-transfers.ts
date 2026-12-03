import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RefundNotPaidOutTransfersRequestSchema } from '../components'

export const refundNotPaidOutTransfersHandler = new Hono().post(
  '/refundNotPaidOutTransfers',
  tbValidator('json', RefundNotPaidOutTransfersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
