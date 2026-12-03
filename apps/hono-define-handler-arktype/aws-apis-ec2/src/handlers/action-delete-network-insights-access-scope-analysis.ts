import { Hono } from 'hono'
import {
  getActionDeleteNetworkInsightsAccessScopeAnalysisHandler,
  postActionDeleteNetworkInsightsAccessScopeAnalysisHandler,
} from '../routes'

export const actionDeleteNetworkInsightsAccessScopeAnalysisHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    getActionDeleteNetworkInsightsAccessScopeAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    postActionDeleteNetworkInsightsAccessScopeAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
