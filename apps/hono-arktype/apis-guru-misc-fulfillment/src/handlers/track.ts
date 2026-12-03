import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const trackHandler = new Hono().get(
  '/track',
  sValidator('query', type({ 'trackingNumber?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
