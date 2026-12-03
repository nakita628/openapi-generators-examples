import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const orderShipmentListJsonHandler = new Hono().get(
  '/order.shipment.list.json',
  tbValidator(
    'query',
    Type.Object({
      order_id: Type.String(),
      page_cursor: Type.Optional(Type.String()),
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
      count: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
      created_from: Type.Optional(Type.String()),
      created_to: Type.Optional(Type.String()),
      modified_from: Type.Optional(Type.String()),
      modified_to: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
