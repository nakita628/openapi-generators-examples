import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  tbValidator(
    'query',
    Type.Object({
      client_id: Type.Optional(Type.String()),
      client_secret: Type.Optional(Type.String()),
      code: Type.String(),
      redirect_uri: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
