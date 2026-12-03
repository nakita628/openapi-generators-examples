import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  sValidator('query', type({ 'store_id?': 'string', name: 'string', callback: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
