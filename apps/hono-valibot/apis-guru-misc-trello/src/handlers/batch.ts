import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const batchHandler = new Hono().get(
  '/batch',
  sValidator('query', v.object({ urls: v.string(), key: v.string(), token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
