import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const flagsHandler = new Hono().get(
  '/flags',
  sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
