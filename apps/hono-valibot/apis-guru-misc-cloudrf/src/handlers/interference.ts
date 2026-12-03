import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const interferenceHandler = new Hono().get(
  '/interference',
  sValidator('query', v.object({ network: v.string(), name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
