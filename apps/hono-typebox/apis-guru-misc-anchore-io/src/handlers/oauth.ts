import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  tbValidator(
    'form',
    Type.Object({
      client_id: Type.Optional(
        Type.String({
          description: 'The type of client used for the OAuth token',
          default: 'anonymous',
        }),
      ),
      grant_type: Type.Optional(
        Type.String({ description: 'OAuth Grant type for token', default: 'password' }),
      ),
      password: Type.Optional(Type.String({ description: 'Password for corresponding user' })),
      username: Type.Optional(Type.String({ description: 'User to assign OAuth token to' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
