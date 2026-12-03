import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderRefundAddSchema } from '../components'

export const orderRefundAddJsonHandler = new Hono().post(
  '/order.refund.add.json',
  sValidator('json', Schema.toStandardSchemaV1(OrderRefundAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
