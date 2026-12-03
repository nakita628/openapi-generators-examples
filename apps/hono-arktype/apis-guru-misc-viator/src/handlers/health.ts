import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const healthHandler = new Hono().get(
  '/health/check',
  sValidator('header', type({ 'accept-language': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
