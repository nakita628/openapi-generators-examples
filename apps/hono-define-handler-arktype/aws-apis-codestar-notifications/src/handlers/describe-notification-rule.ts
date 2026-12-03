import { Hono } from 'hono'
import { postDescribeNotificationRuleHandler } from '../routes'

export const describeNotificationRuleHandler = new Hono().post(
  '/describeNotificationRule',
  postDescribeNotificationRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
