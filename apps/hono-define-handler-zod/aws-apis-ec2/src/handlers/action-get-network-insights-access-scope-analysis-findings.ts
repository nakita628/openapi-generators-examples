import { Hono } from 'hono'
import {
  getActionGetNetworkInsightsAccessScopeAnalysisFindingsHandler,
  postActionGetNetworkInsightsAccessScopeAnalysisFindingsHandler,
} from '../routes'

export const actionGetNetworkInsightsAccessScopeAnalysisFindingsHandler = new Hono()
  .get(
    '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    getActionGetNetworkInsightsAccessScopeAnalysisFindingsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    postActionGetNetworkInsightsAccessScopeAnalysisFindingsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
