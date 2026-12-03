import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  sValidator('query', v.object({ license: v.string(), state: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
