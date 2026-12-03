import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VoidPendingRefundRequestSchema } from '../components'

export const voidPendingRefundHandler = new Hono().post(
  '/voidPendingRefund',
  sValidator('json', VoidPendingRefundRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
