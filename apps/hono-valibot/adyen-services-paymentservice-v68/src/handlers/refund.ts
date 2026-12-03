import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RefundRequestSchema } from '../components'

export const refundHandler = new Hono().post(
  '/refund',
  sValidator('json', RefundRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
