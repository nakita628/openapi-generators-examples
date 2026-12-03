import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  sValidator('query', v.partial(v.object({ locale: v.nullable(v.string()) }))),
  (c) => { throw new Error('Not implemented') },
)
