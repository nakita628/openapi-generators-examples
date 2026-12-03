import { Hono } from 'hono'
import { getNotificationsPubkeyHandler, postNotificationsRegisterHandler } from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/pubkey',
    getNotificationsPubkeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/register',
    postNotificationsRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
