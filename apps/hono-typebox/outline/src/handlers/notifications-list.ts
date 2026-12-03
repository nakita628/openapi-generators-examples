import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const notificationsListHandler = new Hono().post(
  '/notifications.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        eventType: Type.Optional(
          Type.String({ description: 'Filter to notifications of a specific event type.' }),
        ),
        archived: Type.Optional(
          Type.Boolean({ description: 'When true, only archived notifications are returned.' }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
