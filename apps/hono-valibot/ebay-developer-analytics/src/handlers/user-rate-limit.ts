import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userRateLimitHandler = new Hono().get(
  '/user_rate_limit/',
  sValidator('query', v.partial(v.object({ api_context: v.string(), api_name: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
