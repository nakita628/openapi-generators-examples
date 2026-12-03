import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const customerAttributeListJsonHandler = new Hono().get(
  '/customer.attribute.list.json',
  tbValidator(
    'query',
    Type.Object({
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
      page_cursor: Type.Optional(Type.String()),
      customer_id: Type.String(),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
      params: Type.Optional(Type.String({ default: 'force_all' })),
      exclude: Type.Optional(Type.String()),
      response_fields: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
