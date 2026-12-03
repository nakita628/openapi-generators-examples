import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  tbValidator(
    'query',
    Type.Object({
      ua: Type.String(),
      'ua-version': Type.Optional(Type.String()),
      'ua-platform': Type.Optional(Type.String()),
      'ua-platform-version': Type.Optional(Type.String()),
      'ua-mobile': Type.Optional(Type.String()),
      'device-model': Type.Optional(Type.String()),
      'device-brand': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
