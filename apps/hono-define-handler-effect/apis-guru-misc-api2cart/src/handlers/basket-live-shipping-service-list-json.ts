import { Hono } from 'hono'
import { getBasketLiveShippingServiceListJsonHandler } from '../routes'

export const basketLiveShippingServiceListJsonHandler = new Hono().get(
  '/basket.live_shipping_service.list.json',
  getBasketLiveShippingServiceListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
