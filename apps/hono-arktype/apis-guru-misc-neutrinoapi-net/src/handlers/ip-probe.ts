import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  sValidator('query', type({ ip: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
