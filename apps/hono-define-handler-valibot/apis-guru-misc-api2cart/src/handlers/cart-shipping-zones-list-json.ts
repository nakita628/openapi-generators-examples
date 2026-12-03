import { Hono } from 'hono'
import { getCartShippingZonesListJsonHandler } from '../routes'

export const cartShippingZonesListJsonHandler = new Hono().get(
  '/cart.shipping_zones.list.json',
  getCartShippingZonesListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
