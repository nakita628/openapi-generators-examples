import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersIdentityHandler = new Hono().get(
  '/users.identity',
  tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
