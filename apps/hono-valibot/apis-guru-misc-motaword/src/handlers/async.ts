import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const asyncHandler = new Hono().get(
  '/async/download',
  sValidator('query', v.object({ async_request_key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
