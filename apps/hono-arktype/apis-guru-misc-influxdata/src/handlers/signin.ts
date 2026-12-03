import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const signinHandler = new Hono().post(
  '/signin',
  sValidator('header', type({ 'zap-trace-span?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
