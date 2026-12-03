import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  tbValidator(
    'query',
    Type.Object({
      product_id: Type.String(),
      category_id: Type.String(),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
