import { Hono } from 'hono'
import { postUpdateNotificationRuleHandler } from '../routes'

export const updateNotificationRuleHandler = new Hono().post(
  '/updateNotificationRule',
  postUpdateNotificationRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
