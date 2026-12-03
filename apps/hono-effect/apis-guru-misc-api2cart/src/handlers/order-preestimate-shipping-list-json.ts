import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderPreestimateShippingListSchema } from '../components'

export const orderPreestimateShippingListJsonHandler = new Hono().post(
  '/order.preestimate_shipping.list.json',
  sValidator('json', Schema.toStandardSchemaV1(OrderPreestimateShippingListSchema)),
  (c) => { throw new Error('Not implemented') },
)
