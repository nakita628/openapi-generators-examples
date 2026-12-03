import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  sValidator('query', v.partial(v.object({ type: v.string() }))),
  sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
