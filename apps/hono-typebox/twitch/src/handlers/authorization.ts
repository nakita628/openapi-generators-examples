import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authorizationHandler = new Hono().get(
  '/authorization/users',
  tbValidator('query', Type.Object({ user_id: Type.Array(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
