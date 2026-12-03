import { Hono } from 'hono'
import { postRealtimeContactAnalysisAnalysisSegmentsHandler } from '../routes'

export const realtimeContactAnalysisHandler = new Hono().post(
  '/realtime-contact-analysis/analysis-segments',
  postRealtimeContactAnalysisAnalysisSegmentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
