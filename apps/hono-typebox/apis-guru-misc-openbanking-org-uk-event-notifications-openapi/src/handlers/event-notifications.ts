import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventNotificationsHandler = new Hono().post(
  '/event-notifications',
  tbValidator(
    'header',
    Type.Object({
      'x-fapi-financial-id': Type.String(),
      'x-fapi-interaction-id': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
