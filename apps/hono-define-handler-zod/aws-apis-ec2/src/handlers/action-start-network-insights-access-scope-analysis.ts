import { Hono } from 'hono'
import {
  getActionStartNetworkInsightsAccessScopeAnalysisHandler,
  postActionStartNetworkInsightsAccessScopeAnalysisHandler,
} from '../routes'

export const actionStartNetworkInsightsAccessScopeAnalysisHandler = new Hono()
  .get(
    '/#Action=StartNetworkInsightsAccessScopeAnalysis',
    getActionStartNetworkInsightsAccessScopeAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartNetworkInsightsAccessScopeAnalysis',
    postActionStartNetworkInsightsAccessScopeAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
