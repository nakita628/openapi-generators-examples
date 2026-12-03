import { Hono } from 'hono'
import {
  getActionDescribeHsmConfigurationsHandler,
  postActionDescribeHsmConfigurationsHandler,
} from '../routes'

export const actionDescribeHsmConfigurationsHandler = new Hono()
  .get(
    '/#Action=DescribeHsmConfigurations',
    getActionDescribeHsmConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeHsmConfigurations',
    postActionDescribeHsmConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
