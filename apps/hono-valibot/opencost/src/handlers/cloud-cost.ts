import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cloudCostHandler = new Hono().get(
  '/cloudCost',
  sValidator('query', v.object({ window: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
