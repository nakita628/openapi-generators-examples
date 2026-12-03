import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const orderShipmentInfoJsonHandler = new Hono().get(
  '/order.shipment.info.json',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String(),
      order_id: Type.String(),
      start: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      params: Type.Optional(Type.String({ default: 'id,order_id,items,tracking_numbers' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
