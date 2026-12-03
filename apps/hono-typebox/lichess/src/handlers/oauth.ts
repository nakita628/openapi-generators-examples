import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono().get(
  '/oauth',
  tbValidator(
    'query',
    Type.Object({
      response_type: Type.Literal('code'),
      client_id: Type.String(),
      redirect_uri: Type.String(),
      code_challenge_method: Type.Literal('S256'),
      code_challenge: Type.String(),
      scope: Type.Optional(Type.String()),
      username: Type.Optional(Type.String()),
      state: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
