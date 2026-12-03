import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const partyHandler = new Hono().get(
  '/party',
  tbValidator(
    'header',
    Type.Object({
      'x-fapi-auth-date': Type.Optional(Type.String()),
      'x-fapi-customer-ip-address': Type.Optional(Type.String()),
      'x-fapi-interaction-id': Type.Optional(Type.String()),
      'x-customer-user-agent': Type.Optional(Type.String()),
      'sandbox-id': Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
