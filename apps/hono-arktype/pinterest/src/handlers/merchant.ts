import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  sValidator('param', type({ merchant_id: type('string').and(/^\d+$/) })),
  (c) => { throw new Error('Not implemented') },
)
