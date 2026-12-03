import { Hono } from 'hono'
import {
  getActionDescribeNodeConfigurationOptionsHandler,
  postActionDescribeNodeConfigurationOptionsHandler,
} from '../routes'

export const actionDescribeNodeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeNodeConfigurationOptions',
    getActionDescribeNodeConfigurationOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNodeConfigurationOptions',
    postActionDescribeNodeConfigurationOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
