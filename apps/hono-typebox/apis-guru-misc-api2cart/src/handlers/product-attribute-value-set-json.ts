import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productAttributeValueSetJsonHandler = new Hono().post(
  '/product.attribute.value.set.json',
  tbValidator(
    'query',
    Type.Object({
      product_id: Type.String(),
      attribute_id: Type.Optional(Type.String()),
      attribute_group_id: Type.Optional(Type.String()),
      attribute_name: Type.Optional(Type.String()),
      value: Type.Optional(Type.String()),
      value_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      lang_id: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
