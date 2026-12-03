import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthAuthenticationsDeleteHandler = new Hono().post(
  '/oauthAuthentications.delete',
  tbValidator(
    'json',
    Type.Object({
      oauthClientId: Type.String({ format: 'uuid' }),
      scope: Type.Optional(Type.Array(Type.String())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
