import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const subscriptionHandler = new Hono().get(
  '/subscription',
  sValidator('query', v.partial(v.object({ limit: v.string(), continuation_token: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
