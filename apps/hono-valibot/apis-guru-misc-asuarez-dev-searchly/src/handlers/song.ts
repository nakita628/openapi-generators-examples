import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const songHandler = new Hono().get(
  '/song/search',
  sValidator('query', v.object({ query: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
