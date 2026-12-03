import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NotificationSubscriptionSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/notifications/subscribe',
    sValidator('json', Schema.toStandardSchemaV1(NotificationSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/unsubscribe',
    sValidator('json', Schema.toStandardSchemaV1(NotificationSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
