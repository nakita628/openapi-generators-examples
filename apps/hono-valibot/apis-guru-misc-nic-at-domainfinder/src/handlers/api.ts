import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  sValidator('query', v.object({ term: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
