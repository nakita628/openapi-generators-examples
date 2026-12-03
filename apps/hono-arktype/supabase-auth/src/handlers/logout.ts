import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const logoutHandler = new Hono().post(
  '/logout',
  sValidator('query', type({ 'scope?': "'global' | 'local' | 'others'" })),
  (c) => { throw new Error('Not implemented') },
)
