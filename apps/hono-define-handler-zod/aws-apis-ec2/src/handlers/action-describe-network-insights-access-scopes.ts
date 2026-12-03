import { Hono } from 'hono'
import {
  getActionDescribeNetworkInsightsAccessScopesHandler,
  postActionDescribeNetworkInsightsAccessScopesHandler,
} from '../routes'

export const actionDescribeNetworkInsightsAccessScopesHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInsightsAccessScopes',
    getActionDescribeNetworkInsightsAccessScopesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkInsightsAccessScopes',
    postActionDescribeNetworkInsightsAccessScopesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
