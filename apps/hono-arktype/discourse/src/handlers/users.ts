import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  sValidator('param', type({ token: 'string' })),
  sValidator('json', type({ username: 'string', password: 'string', '+': 'reject' })),
  (c) => { throw new Error('Not implemented') },
)
