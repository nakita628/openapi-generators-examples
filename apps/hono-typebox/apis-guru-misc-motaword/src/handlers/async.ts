import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const asyncHandler = new Hono().get(
  '/async/download',
  tbValidator('query', Type.Object({ async_request_key: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
