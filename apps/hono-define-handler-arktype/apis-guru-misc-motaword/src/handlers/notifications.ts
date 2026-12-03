import { Hono } from 'hono'
import { postNotificationsSubscribeHandler, postNotificationsUnsubscribeHandler } from '../routes'

export const notificationsHandler = new Hono()
  .post(
    '/notifications/subscribe',
    postNotificationsSubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/unsubscribe',
    postNotificationsUnsubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
