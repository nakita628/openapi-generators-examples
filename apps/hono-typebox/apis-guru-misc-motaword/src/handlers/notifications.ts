import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NotificationSubscriptionSchema } from '../components'

export const notificationsHandler = new Hono()
  .post('/notifications/subscribe', tbValidator('json', NotificationSubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/notifications/unsubscribe',
    tbValidator('json', NotificationSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
