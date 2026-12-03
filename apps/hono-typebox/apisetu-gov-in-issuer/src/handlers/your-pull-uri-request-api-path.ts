import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const yourPullUriRequestApiPathHandler = new Hono().post(
  '/Your Pull URI Request API Path',
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(Type.String()),
      'x-digilocker-hmac': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
