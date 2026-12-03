import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  sValidator('query', z.object({ license: z.string(), symbol: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
