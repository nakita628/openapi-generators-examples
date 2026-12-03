import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono().get(
  '/users/:user_id/',
  sValidator('param', type({ user_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
