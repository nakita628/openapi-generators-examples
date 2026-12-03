import { Hono } from 'hono'
import { postInsightSummariesHandler } from '../routes'

export const insightSummariesHandler = new Hono().post(
  '/InsightSummaries',
  postInsightSummariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
