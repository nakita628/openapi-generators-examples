import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono().post(
  '/auth',
  sValidator('query', type({ client_id: 'string', client_secret: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
