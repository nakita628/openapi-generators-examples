import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const cartMetaDataListJsonHandler = new Hono().get(
  '/cart.meta_data.list.json',
  tbValidator(
    'query',
    Type.Object({
      entity_id: Type.String(),
      entity: Type.Optional(Type.String({ default: 'product' })),
      store_id: Type.Optional(Type.String()),
      key: Type.Optional(Type.String()),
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
      params: Type.Optional(Type.String({ default: 'key,value' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
