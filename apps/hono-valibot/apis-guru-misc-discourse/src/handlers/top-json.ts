import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const topJsonHandler = new Hono().get(
  '/top.json',
  sValidator('query', v.partial(v.object({ period: v.string() }))),
  sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
