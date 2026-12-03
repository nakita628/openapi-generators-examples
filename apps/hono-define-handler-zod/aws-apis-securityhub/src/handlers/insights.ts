import { Hono } from 'hono'
import {
  postInsightsHandler,
  deleteInsightsInsightArnHandler,
  patchInsightsInsightArnHandler,
  getInsightsResultsInsightArnHandler,
  postInsightsGetHandler,
} from '../routes'

export const insightsHandler = new Hono()
  .post(
    '/insights',
    postInsightsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/insights/:InsightArn',
    deleteInsightsInsightArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/insights/:InsightArn',
    patchInsightsInsightArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/results/:InsightArn',
    getInsightsResultsInsightArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/insights/get',
    postInsightsGetHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
