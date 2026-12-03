import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexExistsHandler = new Hono().get(
  '/indexExists',
  sValidator('query', v.object({ indexName: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
