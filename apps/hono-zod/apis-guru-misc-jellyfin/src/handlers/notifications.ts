import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationLevelSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/Notifications/Admin',
    sValidator(
      'query',
      z.object({
        url: z
          .string()
          .nullable()
          .meta({ description: 'The URL of the notification.' })
          .exactOptional(),
        level: NotificationLevelSchema.exactOptional(),
        name: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'The name of the notification.' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'The description of the notification.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Notifications/Services', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/Types', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Notifications/:userId/Read',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/:userId/Summary',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Unread',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
