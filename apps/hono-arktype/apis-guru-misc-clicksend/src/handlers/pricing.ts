import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pricingHandler = new Hono().get(
  '/pricing/:country?currency=:currency',
  sValidator('param', type({ country: 'string', currency: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
