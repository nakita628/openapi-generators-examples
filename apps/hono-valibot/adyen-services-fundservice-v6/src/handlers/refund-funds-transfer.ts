import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RefundFundsTransferRequestSchema } from '../components'

export const refundFundsTransferHandler = new Hono().post(
  '/refundFundsTransfer',
  sValidator('json', RefundFundsTransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
