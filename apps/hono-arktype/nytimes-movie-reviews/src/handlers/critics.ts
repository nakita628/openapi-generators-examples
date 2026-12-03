import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  sValidator('param', type({ 'resource-type': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
