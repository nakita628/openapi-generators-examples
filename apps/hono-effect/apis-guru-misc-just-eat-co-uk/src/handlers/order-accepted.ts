import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderAcceptedSchema } from '../components'

export const orderAcceptedHandler = new Hono().post(
  '/order-accepted',
  sValidator('json', Schema.toStandardSchemaV1(OrderAcceptedSchema)),
  (c) => { throw new Error('Not implemented') },
)
