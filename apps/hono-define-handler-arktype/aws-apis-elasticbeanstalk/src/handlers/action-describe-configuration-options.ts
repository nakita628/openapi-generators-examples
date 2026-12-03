import { Hono } from 'hono'
import {
  getActionDescribeConfigurationOptionsHandler,
  postActionDescribeConfigurationOptionsHandler,
} from '../routes'

export const actionDescribeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeConfigurationOptions',
    getActionDescribeConfigurationOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeConfigurationOptions',
    postActionDescribeConfigurationOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
