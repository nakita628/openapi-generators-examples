import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsHandler = new Hono().get(
  '/collections',
  sValidator('query', v.partial(v.object({ test: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
