import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsUpdateAllHandler = new Hono().post(
  '/notifications.update_all',
  sValidator(
    'json',
    z.object({
      viewedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
        })
        .exactOptional(),
      archivedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time to archive notifications, or `null` to unarchive them.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
