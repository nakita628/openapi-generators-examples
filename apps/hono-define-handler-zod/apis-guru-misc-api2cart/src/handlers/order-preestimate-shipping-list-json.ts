import { Hono } from 'hono'
import { postOrderPreestimateShippingListJsonHandler } from '../routes'

export const orderPreestimateShippingListJsonHandler = new Hono().post(
  '/order.preestimate_shipping.list.json',
  postOrderPreestimateShippingListJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
