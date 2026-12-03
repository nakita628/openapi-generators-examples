import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderRefundAddSchema } from '../components'

export const orderRefundAddJsonHandler = new Hono().post(
  '/order.refund.add.json',
  sValidator('json', OrderRefundAddSchema),
  (c) => { throw new Error('Not implemented') },
)
