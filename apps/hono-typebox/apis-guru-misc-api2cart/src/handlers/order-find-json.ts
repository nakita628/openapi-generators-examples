import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const orderFindJsonHandler = new Hono().get(
  '/order.find.json',
  tbValidator(
    'query',
    Type.Object({
      customer_id: Type.Optional(Type.String()),
      customer_email: Type.Optional(Type.String()),
      order_status: Type.Optional(Type.String()),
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
      params: Type.Optional(
        Type.String({ default: 'order_id,customer,totals,address,items,bundles,status' }),
      ),
      exclude: Type.Optional(Type.String()),
      created_to: Type.Optional(Type.String()),
      created_from: Type.Optional(Type.String()),
      modified_to: Type.Optional(Type.String()),
      modified_from: Type.Optional(Type.String()),
      financial_status: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
