import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  tbValidator(
    'query',
    Type.Object({
      store_id: Type.Optional(Type.String()),
      name: Type.String(),
      callback: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
