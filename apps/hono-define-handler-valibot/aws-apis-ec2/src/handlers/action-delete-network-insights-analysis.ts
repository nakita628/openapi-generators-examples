import { Hono } from 'hono'
import {
  getActionDeleteNetworkInsightsAnalysisHandler,
  postActionDeleteNetworkInsightsAnalysisHandler,
} from '../routes'

export const actionDeleteNetworkInsightsAnalysisHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInsightsAnalysis',
    getActionDeleteNetworkInsightsAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkInsightsAnalysis',
    postActionDeleteNetworkInsightsAnalysisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
