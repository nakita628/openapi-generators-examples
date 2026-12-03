import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NotificationLevelSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/Notifications/Admin',
    sValidator(
      'query',
      v.object({
        url: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The URL of the notification.')),
        ),
        level: v.optional(NotificationLevelSchema),
        name: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The name of the notification.'),
        ),
        description: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The description of the notification.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Notifications/Services', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/Types', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Notifications/:userId/Read',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/:userId/Summary',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Unread',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
