import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const trackingHandler = new Hono().get(
  '/tracking/snippet',
  sValidator('query', type({ domain: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
