import { Hono } from 'hono'
import { postDeleteNotificationRuleHandler } from '../routes'

export const deleteNotificationRuleHandler = new Hono().post(
  '/deleteNotificationRule',
  postDeleteNotificationRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
