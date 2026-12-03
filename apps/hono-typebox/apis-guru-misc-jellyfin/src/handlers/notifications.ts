import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NotificationLevelSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/Notifications/Admin',
    tbValidator(
      'query',
      Type.Object({
        url: Type.Optional(
          Type.Union([Type.String({ description: 'The URL of the notification.' }), Type.Null()]),
        ),
        level: Type.Optional(NotificationLevelSchema),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'The name of the notification.', default: '' }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({ description: 'The description of the notification.', default: '' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Notifications/Services', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/Types', (c) => { throw new Error('Not implemented') })
  .get(
    '/Notifications/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Read',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/:userId/Summary',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Unread',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
