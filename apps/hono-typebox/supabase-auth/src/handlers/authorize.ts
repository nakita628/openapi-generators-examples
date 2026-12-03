import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authorizeHandler = new Hono().get(
  '/authorize',
  tbValidator(
    'query',
    Type.Object({
      provider: Type.String({ pattern: '^[a-zA-Z0-9]+$' }),
      scopes: Type.String({ pattern: '[^ ]+( +[^ ]+)*' }),
      invite_token: Type.Optional(Type.String()),
      redirect_to: Type.Optional(Type.String({ format: 'uri' })),
      code_challenge_method: Type.Optional(
        Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
