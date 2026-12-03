import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificationsUpdateHandler = new Hono().post(
  '/notifications.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the notification.' }),
      viewedAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time the notification was viewed, or `null` to mark it unviewed.',
          }),
          Type.Null(),
        ]),
      ),
      archivedAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time the notification was archived, or `null` to unarchive it.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
