import { Hono } from 'hono'
import { deleteBasketLiveShippingServiceDeleteJsonHandler } from '../routes'

export const basketLiveShippingServiceDeleteJsonHandler = new Hono().delete(
  '/basket.live_shipping_service.delete.json',
  deleteBasketLiveShippingServiceDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
