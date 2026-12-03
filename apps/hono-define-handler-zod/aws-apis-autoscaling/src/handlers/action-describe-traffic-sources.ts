import { Hono } from 'hono'
import {
  getActionDescribeTrafficSourcesHandler,
  postActionDescribeTrafficSourcesHandler,
} from '../routes'

export const actionDescribeTrafficSourcesHandler = new Hono()
  .get(
    '/#Action=DescribeTrafficSources',
    getActionDescribeTrafficSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTrafficSources',
    postActionDescribeTrafficSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
