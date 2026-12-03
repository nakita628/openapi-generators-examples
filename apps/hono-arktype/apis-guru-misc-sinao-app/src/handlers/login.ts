import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('query', type({ email: 'string.email', password: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
