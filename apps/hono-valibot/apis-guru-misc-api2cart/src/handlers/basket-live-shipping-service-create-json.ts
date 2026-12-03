import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  sValidator(
    'query',
    v.object({ store_id: v.optional(v.string()), name: v.string(), callback: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
