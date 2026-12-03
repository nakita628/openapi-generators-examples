import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const riftboundHandler = new Hono().get(
  '/riftbound/content/v1/contents',
  sValidator('query', v.partial(v.object({ locale: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
