import { Hono } from 'hono'
import {
  getActionDescribeNetworkInsightsAccessScopeAnalysesHandler,
  postActionDescribeNetworkInsightsAccessScopeAnalysesHandler,
} from '../routes'

export const actionDescribeNetworkInsightsAccessScopeAnalysesHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInsightsAccessScopeAnalyses',
    getActionDescribeNetworkInsightsAccessScopeAnalysesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkInsightsAccessScopeAnalyses',
    postActionDescribeNetworkInsightsAccessScopeAnalysesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
