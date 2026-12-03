import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const asyncHandler = new Hono().get(
  '/async/download',
  sValidator('query', z.object({ async_request_key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
