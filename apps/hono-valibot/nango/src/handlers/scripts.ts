import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  sValidator('query', v.partial(v.object({ format: v.picklist(['nango', 'openai']) }))),
  (c) => { throw new Error('Not implemented') },
)
