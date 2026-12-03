import { Hono } from 'hono'
import {
  getActionDescribeVerifiedAccessInstanceLoggingConfigurationsHandler,
  postActionDescribeVerifiedAccessInstanceLoggingConfigurationsHandler,
} from '../routes'

export const actionDescribeVerifiedAccessInstanceLoggingConfigurationsHandler = new Hono()
  .get(
    '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    getActionDescribeVerifiedAccessInstanceLoggingConfigurationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    postActionDescribeVerifiedAccessInstanceLoggingConfigurationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
