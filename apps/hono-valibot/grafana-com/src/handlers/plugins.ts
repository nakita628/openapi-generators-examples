import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  sValidator('param', v.object({ slug: v.string() })),
  sValidator('query', v.partial(v.object({ version: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
