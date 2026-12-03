import { Hono } from 'hono'
import { postBasketLiveShippingServiceCreateJsonHandler } from '../routes'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  postBasketLiveShippingServiceCreateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
