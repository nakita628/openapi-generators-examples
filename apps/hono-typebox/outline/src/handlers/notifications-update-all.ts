import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificationsUpdateAllHandler = new Hono().post(
  '/notifications.update_all',
  tbValidator(
    'json',
    Type.Object({
      viewedAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
          }),
          Type.Null(),
        ]),
      ),
      archivedAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The date and time to archive notifications, or `null` to unarchive them.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
