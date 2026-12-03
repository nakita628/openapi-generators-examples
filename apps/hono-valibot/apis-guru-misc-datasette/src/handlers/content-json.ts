import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  sValidator('query', v.object({ sql: v.string(), _shape: v.literal('array') })),
  (c) => { throw new Error('Not implemented') },
)
