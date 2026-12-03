import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const connectHandler = new Hono().get(
  '/connect',
  tbValidator(
    'query',
    Type.Object({
      client_id: Type.String(),
      redirect_uri: Type.String(),
      response_type: Type.Union([
        Type.Literal('code'),
        Type.Literal('token'),
        Type.Literal('code_and_token'),
      ]),
      scope: Type.String(),
      state: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
