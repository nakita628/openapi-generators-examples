import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const marketStateHandler = new Hono().get(
  '/market_state',
  sValidator(
    'query',
    v.partial(v.object({ exchange: v.string(), code: v.string(), country: v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
