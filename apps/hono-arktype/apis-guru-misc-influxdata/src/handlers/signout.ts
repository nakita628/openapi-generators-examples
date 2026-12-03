import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const signoutHandler = new Hono().post(
  '/signout',
  sValidator('header', type({ 'zap-trace-span?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
