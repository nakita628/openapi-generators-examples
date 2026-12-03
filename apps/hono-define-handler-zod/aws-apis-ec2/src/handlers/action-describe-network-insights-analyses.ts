import { Hono } from 'hono'
import {
  getActionDescribeNetworkInsightsAnalysesHandler,
  postActionDescribeNetworkInsightsAnalysesHandler,
} from '../routes'

export const actionDescribeNetworkInsightsAnalysesHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInsightsAnalyses',
    getActionDescribeNetworkInsightsAnalysesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkInsightsAnalyses',
    postActionDescribeNetworkInsightsAnalysesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
