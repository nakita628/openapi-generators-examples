import { Hono } from 'hono'
import {
  getActionDescribeNetworkInsightsPathsHandler,
  postActionDescribeNetworkInsightsPathsHandler,
} from '../routes'

export const actionDescribeNetworkInsightsPathsHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInsightsPaths',
    getActionDescribeNetworkInsightsPathsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkInsightsPaths',
    postActionDescribeNetworkInsightsPathsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
