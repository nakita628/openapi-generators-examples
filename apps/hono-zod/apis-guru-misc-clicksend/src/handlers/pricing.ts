import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pricingHandler = new Hono().get(
  '/pricing/:country?currency=:currency',
  sValidator('param', z.object({ country: z.string(), currency: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
