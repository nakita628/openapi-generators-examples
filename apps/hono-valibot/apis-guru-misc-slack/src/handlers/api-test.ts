import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiTestHandler = new Hono().get(
  '/api.test',
  sValidator('query', v.partial(v.object({ error: v.string(), foo: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
