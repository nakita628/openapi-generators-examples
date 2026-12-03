import { Hono } from 'hono'
import { getInsightsTopQueriesHandler } from '../routes'

export const insightsHandler = new Hono().get(
  '/_insights/top_queries',
  getInsightsTopQueriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
