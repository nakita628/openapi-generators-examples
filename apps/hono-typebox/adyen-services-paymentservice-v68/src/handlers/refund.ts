import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RefundRequestSchema } from '../components'

export const refundHandler = new Hono().post(
  '/refund',
  tbValidator('json', RefundRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
