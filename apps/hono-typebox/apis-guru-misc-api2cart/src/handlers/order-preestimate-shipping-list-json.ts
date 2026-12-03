import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderPreestimateShippingListSchema } from '../components'

export const orderPreestimateShippingListJsonHandler = new Hono().post(
  '/order.preestimate_shipping.list.json',
  tbValidator('json', OrderPreestimateShippingListSchema),
  (c) => { throw new Error('Not implemented') },
)
