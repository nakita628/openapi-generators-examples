import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  tbValidator('query', Type.Object({ accessToken: Type.String() })),
  tbValidator(
    'json',
    Type.Object({
      channel: Type.Optional(Type.String({ description: 'Name of notification channel' })),
      destination: Type.Optional(
        Type.String({ description: 'Target of the notification in the channel' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
