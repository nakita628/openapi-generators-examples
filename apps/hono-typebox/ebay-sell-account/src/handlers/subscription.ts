import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscriptionHandler = new Hono().get(
  '/subscription',
  tbValidator(
    'query',
    Type.Object({
      limit: Type.Optional(Type.String()),
      continuation_token: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
