import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const aboutHandler = new Hono().get(
  '/about',
  sValidator('query', v.partial(v.object({ outputFormat: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
