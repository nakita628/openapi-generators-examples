import { Hono } from 'hono'
import {
  getActionDescribeLaunchConfigurationsHandler,
  postActionDescribeLaunchConfigurationsHandler,
} from '../routes'

export const actionDescribeLaunchConfigurationsHandler = new Hono()
  .get(
    '/#Action=DescribeLaunchConfigurations',
    getActionDescribeLaunchConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLaunchConfigurations',
    postActionDescribeLaunchConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
