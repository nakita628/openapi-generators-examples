import { Hono } from 'hono'
import { postUsersNotificationsUnsubscribeHandler } from '../routes'

export const usersNotificationsUnsubscribeHandler = new Hono().post(
  '/users.notificationsUnsubscribe',
  postUsersNotificationsUnsubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
