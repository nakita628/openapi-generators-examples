import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  sValidator('query', z.object({ accessToken: z.string() })),
  sValidator(
    'json',
    z.object({
      channel: z.string().meta({ description: 'Name of notification channel' }).exactOptional(),
      destination: z
        .string()
        .meta({ description: 'Target of the notification in the channel' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
