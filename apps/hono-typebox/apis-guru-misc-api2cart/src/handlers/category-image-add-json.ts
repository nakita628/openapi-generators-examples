import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  tbValidator(
    'query',
    Type.Object({
      category_id: Type.String(),
      image_name: Type.String(),
      url: Type.String(),
      label: Type.Optional(Type.String()),
      mime: Type.Optional(Type.String()),
      type: Type.Union([Type.Literal('base'), Type.Literal('thumbnail')]),
      position: Type.Optional(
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
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
