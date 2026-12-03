import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  tbValidator('query', Type.Object({ token: Type.String(), email: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
