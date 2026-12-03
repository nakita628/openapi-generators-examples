import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono().get(
  '/search',
  sValidator('query', v.object({ q: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
