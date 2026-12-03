import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const publicHandler = new Hono().get(
  '/public/history',
  sValidator('query', v.partial(v.object({ q: v.string(), from: v.string(), to: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
