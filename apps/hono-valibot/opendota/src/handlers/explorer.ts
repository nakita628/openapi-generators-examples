import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const explorerHandler = new Hono().get(
  '/explorer',
  sValidator('query', v.partial(v.object({ sql: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
