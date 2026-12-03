import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rateTableHandler = new Hono().get(
  '/rate_table',
  sValidator('query', type({ 'country_code?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
