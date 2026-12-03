import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderRefundAddSchema } from '../components'

export const orderRefundAddJsonHandler = new Hono().post(
  '/order.refund.add.json',
  tbValidator('json', OrderRefundAddSchema),
  (c) => { throw new Error('Not implemented') },
)
