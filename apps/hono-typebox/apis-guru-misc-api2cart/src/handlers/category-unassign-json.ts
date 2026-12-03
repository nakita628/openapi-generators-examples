import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoryUnassignJsonHandler = new Hono().post(
  '/category.unassign.json',
  tbValidator(
    'query',
    Type.Object({
      category_id: Type.String(),
      product_id: Type.String(),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
