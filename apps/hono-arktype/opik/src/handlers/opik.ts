import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  sValidator('header', type({ 'authorization?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
