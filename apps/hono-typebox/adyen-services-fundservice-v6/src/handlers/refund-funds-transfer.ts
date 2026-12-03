import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RefundFundsTransferRequestSchema } from '../components'

export const refundFundsTransferHandler = new Hono().post(
  '/refundFundsTransfer',
  tbValidator('json', RefundFundsTransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
