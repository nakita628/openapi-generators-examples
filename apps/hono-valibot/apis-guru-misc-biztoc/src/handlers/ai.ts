import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const aiHandler = new Hono().get(
  '/ai/news',
  sValidator('query', v.partial(v.object({ query: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
