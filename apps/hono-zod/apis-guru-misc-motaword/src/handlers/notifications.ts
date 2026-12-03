import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NotificationSubscriptionSchema } from '../components'

export const notificationsHandler = new Hono()
  .post('/notifications/subscribe', sValidator('json', NotificationSubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .post('/notifications/unsubscribe', sValidator('json', NotificationSubscriptionSchema), (c) => { throw new Error('Not implemented') })
