import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  sValidator('query', v.object({ token: v.string(), email: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
