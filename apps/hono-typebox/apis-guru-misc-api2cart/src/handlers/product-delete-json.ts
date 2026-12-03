import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productDeleteJsonHandler = new Hono().delete(
  '/product.delete.json',
  tbValidator('query', Type.Object({ id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
