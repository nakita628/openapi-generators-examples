import { Hono } from 'hono'
import { getGetActionableNotificationsHandler } from '../routes'

export const getActionableNotificationsHandler = new Hono().get(
  '/get_actionable_notifications',
  getGetActionableNotificationsHandler(async (c) => { throw new Error('Not implemented') }),
)
