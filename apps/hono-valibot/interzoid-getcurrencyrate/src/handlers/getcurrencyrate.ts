import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  sValidator('query', v.object({ license: v.string(), symbol: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
