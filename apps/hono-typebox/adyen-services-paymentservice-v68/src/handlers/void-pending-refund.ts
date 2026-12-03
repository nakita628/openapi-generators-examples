import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VoidPendingRefundRequestSchema } from '../components'

export const voidPendingRefundHandler = new Hono().post(
  '/voidPendingRefund',
  tbValidator('json', VoidPendingRefundRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
