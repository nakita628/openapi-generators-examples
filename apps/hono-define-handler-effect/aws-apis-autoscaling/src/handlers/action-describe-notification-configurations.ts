import { Hono } from 'hono'
import {
  getActionDescribeNotificationConfigurationsHandler,
  postActionDescribeNotificationConfigurationsHandler,
} from '../routes'

export const actionDescribeNotificationConfigurationsHandler = new Hono()
  .get(
    '/#Action=DescribeNotificationConfigurations',
    getActionDescribeNotificationConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNotificationConfigurations',
    postActionDescribeNotificationConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
