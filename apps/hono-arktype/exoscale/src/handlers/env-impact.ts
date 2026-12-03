import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const envImpactHandler = new Hono().get(
  '/env-impact/:period',
  sValidator('param', type({ period: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
