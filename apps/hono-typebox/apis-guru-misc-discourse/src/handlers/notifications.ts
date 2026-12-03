import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(
        Type.Integer({ description: '(optional) Leave off to mark all notifications as\nread' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
