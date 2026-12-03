import { Hono } from 'hono'
import {
  getActionStartNetworkInsightsAnalysisHandler,
  postActionStartNetworkInsightsAnalysisHandler,
} from '../routes'

export const actionStartNetworkInsightsAnalysisHandler = new Hono()
  .get(
    '/#Action=StartNetworkInsightsAnalysis',
    getActionStartNetworkInsightsAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartNetworkInsightsAnalysis',
    postActionStartNetworkInsightsAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
