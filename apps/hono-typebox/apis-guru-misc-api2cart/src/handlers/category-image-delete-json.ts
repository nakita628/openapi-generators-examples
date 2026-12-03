import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoryImageDeleteJsonHandler = new Hono().delete(
  '/category.image.delete.json',
  tbValidator(
    'query',
    Type.Object({
      category_id: Type.String(),
      image_id: Type.String(),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
