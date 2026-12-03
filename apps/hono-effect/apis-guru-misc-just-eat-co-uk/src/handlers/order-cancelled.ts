import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderCancelledSchema } from '../components'

export const orderCancelledHandler = new Hono().post(
  '/order-cancelled',
  sValidator('json', Schema.toStandardSchemaV1(OrderCancelledSchema)),
  (c) => { throw new Error('Not implemented') },
)
