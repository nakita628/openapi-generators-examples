import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderPreestimateShippingListSchema } from '../components'

export const orderPreestimateShippingListJsonHandler = new Hono().post(
  '/order.preestimate_shipping.list.json',
  sValidator('json', OrderPreestimateShippingListSchema),
  (c) => { throw new Error('Not implemented') },
)
