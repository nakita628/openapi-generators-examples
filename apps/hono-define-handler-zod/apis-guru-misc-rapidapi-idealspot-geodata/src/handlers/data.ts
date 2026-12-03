import { Hono } from 'hono'
import {
  getDataInsightsHandler,
  getDataInsightsInsightIdHandler,
  getDataInsightsInsightIdQueryHandler,
} from '../routes'

export const dataHandler = new Hono()
  .get(
    '/data/insights',
    getDataInsightsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/insights/:insight_id:',
    getDataInsightsInsightIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/insights/:insight_id:/query',
    getDataInsightsInsightIdQueryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
