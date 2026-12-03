import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pricingHandler = new Hono().get(
  '/pricing/:country?currency=:currency',
  sValidator('param', v.object({ country: v.string(), currency: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
