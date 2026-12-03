import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fleetHandler = new Hono().get(
  '/fleet/:fleetname',
  sValidator('param', type({ fleetname: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
