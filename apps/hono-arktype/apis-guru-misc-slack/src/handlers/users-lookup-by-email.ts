import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  sValidator('query', type({ token: 'string', email: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
