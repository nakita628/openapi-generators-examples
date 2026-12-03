import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cacheHandler = new Hono().delete(
  '/cache/:source_id',
  sValidator('param', v.object({ source_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
