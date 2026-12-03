import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recordsHandler = new Hono().get(
  '/records/:field',
  sValidator('param', v.object({ field: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
