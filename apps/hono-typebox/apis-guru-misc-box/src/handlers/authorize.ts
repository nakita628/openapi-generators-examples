import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authorizeHandler = new Hono().get(
  '/authorize',
  tbValidator(
    'query',
    Type.Object({
      response_type: Type.Literal('code'),
      client_id: Type.String(),
      redirect_uri: Type.Optional(Type.String()),
      state: Type.Optional(Type.String()),
      scope: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
