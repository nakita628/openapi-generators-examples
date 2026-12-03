import { Hono } from 'hono'
import { postDescribeNotificationConfigurationHandler } from '../routes'

export const describeNotificationConfigurationHandler = new Hono().post(
  '/describeNotificationConfiguration',
  postDescribeNotificationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
