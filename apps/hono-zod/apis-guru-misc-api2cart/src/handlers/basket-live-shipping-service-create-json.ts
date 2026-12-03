import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  sValidator(
    'query',
    z.object({ store_id: z.string().exactOptional(), name: z.string(), callback: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
