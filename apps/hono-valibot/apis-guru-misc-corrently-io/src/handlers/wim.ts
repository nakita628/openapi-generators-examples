import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const wimHandler = new Hono().get(
  '/wim/status',
  sValidator('query', v.partial(v.object({ vid: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
