import { Hono } from 'hono'
import { postEventNotificationsHandler } from '../routes'

export const eventNotificationsHandler = new Hono().post(
  '/event-notifications',
  postEventNotificationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
