import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotificationLevelSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/Notifications/Admin',
    sValidator(
      'query',
      type({
        'url?': type('string | null').describe('The URL of the notification.'),
        'level?': NotificationLevelSchema,
        'name?': type('string | null').describe('The name of the notification.'),
        'description?': type('string | null').describe('The description of the notification.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Notifications/Services', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/Types', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/Notifications/:userId/Read', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/Notifications/:userId/Summary', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/Notifications/:userId/Unread', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
