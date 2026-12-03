import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const typesHandler = new Hono().get(
  '/types/:id',
  tbValidator('param', Type.Object({ id: Type.String() })),
  tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
