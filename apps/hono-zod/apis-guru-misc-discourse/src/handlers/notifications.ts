import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  sValidator(
    'json',
    z.object({
      id: z
        .int()
        .meta({ description: '(optional) Leave off to mark all notifications as\nread' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
