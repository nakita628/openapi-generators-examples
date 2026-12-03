import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsUpdateHandler = new Hono().post(
  '/notifications.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the notification.' }),
      viewedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time the notification was viewed, or `null` to mark it unviewed.',
        })
        .exactOptional(),
      archivedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time the notification was archived, or `null` to unarchive it.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
