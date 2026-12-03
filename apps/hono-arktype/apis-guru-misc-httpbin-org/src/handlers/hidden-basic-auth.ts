import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hiddenBasicAuthHandler = new Hono().get(
  '/hidden-basic-auth/:user/:passwd',
  sValidator('param', type({ user: 'string', passwd: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
