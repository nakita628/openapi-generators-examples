import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const asyncHandler = new Hono().get(
  '/async/download',
  sValidator('query', type({ async_request_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
