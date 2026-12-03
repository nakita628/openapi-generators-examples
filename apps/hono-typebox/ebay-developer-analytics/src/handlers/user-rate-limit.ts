import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userRateLimitHandler = new Hono().get(
  '/user_rate_limit/',
  tbValidator(
    'query',
    Type.Object({
      api_context: Type.Optional(Type.String()),
      api_name: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
