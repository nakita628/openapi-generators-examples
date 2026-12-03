import { Hono } from 'hono'
import {
  getActionDescribeConfigurationSetHandler,
  postActionDescribeConfigurationSetHandler,
} from '../routes'

export const actionDescribeConfigurationSetHandler = new Hono()
  .get(
    '/#Action=DescribeConfigurationSet',
    getActionDescribeConfigurationSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeConfigurationSet',
    postActionDescribeConfigurationSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
