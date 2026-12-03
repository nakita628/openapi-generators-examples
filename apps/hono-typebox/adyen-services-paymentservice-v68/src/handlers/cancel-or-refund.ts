import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CancelOrRefundRequestSchema } from '../components'

export const cancelOrRefundHandler = new Hono().post(
  '/cancelOrRefund',
  tbValidator('json', CancelOrRefundRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
