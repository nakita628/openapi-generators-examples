import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  sValidator('param', type({ base_currency: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
