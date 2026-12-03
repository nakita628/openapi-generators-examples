import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rateLimitHandler = new Hono().get(
  '/rate_limit/',
  sValidator('query', v.partial(v.object({ api_context: v.string(), api_name: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
