import { Hono } from 'hono'
import { postUsersNotificationsSubscribeHandler } from '../routes'

export const usersNotificationsSubscribeHandler = new Hono().post(
  '/users.notificationsSubscribe',
  postUsersNotificationsSubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
