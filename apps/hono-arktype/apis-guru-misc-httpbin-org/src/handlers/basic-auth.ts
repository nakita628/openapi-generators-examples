import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const basicAuthHandler = new Hono().get(
  '/basic-auth/:user/:passwd',
  sValidator('param', type({ user: 'string', passwd: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
