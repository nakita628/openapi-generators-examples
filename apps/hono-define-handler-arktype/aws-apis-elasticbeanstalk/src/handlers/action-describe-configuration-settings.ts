import { Hono } from 'hono'
import {
  getActionDescribeConfigurationSettingsHandler,
  postActionDescribeConfigurationSettingsHandler,
} from '../routes'

export const actionDescribeConfigurationSettingsHandler = new Hono()
  .get(
    '/#Action=DescribeConfigurationSettings',
    getActionDescribeConfigurationSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeConfigurationSettings',
    postActionDescribeConfigurationSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
