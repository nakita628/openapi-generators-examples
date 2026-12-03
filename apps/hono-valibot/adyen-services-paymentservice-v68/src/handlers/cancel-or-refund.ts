import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CancelOrRefundRequestSchema } from '../components'

export const cancelOrRefundHandler = new Hono().post(
  '/cancelOrRefund',
  sValidator('json', CancelOrRefundRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
