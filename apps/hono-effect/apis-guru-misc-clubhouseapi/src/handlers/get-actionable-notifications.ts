import { Hono } from 'hono'

export const getActionableNotificationsHandler = new Hono().get(
  '/get_actionable_notifications',
  (c) => { throw new Error('Not implemented') },
)
