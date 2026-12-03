import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ServerErrorSchema } from '../components'

export const serverErrorHandler = new Hono().post(
  '/server-error',
  tbValidator(
    'header',
    Type.Object({
      'cache-control': Type.Optional(Type.String()),
      'user-agent': Type.String(),
      'x-bunq-language': Type.Optional(Type.String()),
      'x-bunq-region': Type.Optional(Type.String()),
      'x-bunq-client-request-id': Type.Optional(Type.String()),
      'x-bunq-geolocation': Type.Optional(Type.String()),
      'x-bunq-client-authentication': Type.String(),
    }),
  ),
  tbValidator('json', ServerErrorSchema),
  (c) => { throw new Error('Not implemented') },
)
