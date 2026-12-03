import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersIdentityHandler = new Hono().get(
  '/users.identity',
  sValidator('query', type({ 'token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
