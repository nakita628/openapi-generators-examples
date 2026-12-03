import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productAttributeListJsonHandler = new Hono().get(
  '/product.attribute.list.json',
  tbValidator(
    'query',
    Type.Object({
      product_id: Type.String(),
      attribute_id: Type.Optional(Type.String()),
      variant_id: Type.Optional(Type.String()),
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
      attribute_group_id: Type.Optional(Type.String()),
      set_name: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
      sort_by: Type.Optional(Type.String({ default: 'attribute_id' })),
      sort_direction: Type.Optional(Type.String({ default: 'asc' })),
      params: Type.Optional(Type.String({ default: 'attribute_id,name' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
