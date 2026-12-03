import { Hono } from 'hono'
import { postCreateNotificationRuleHandler } from '../routes'

export const createNotificationRuleHandler = new Hono().post(
  '/createNotificationRule',
  postCreateNotificationRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
