import { Hono } from 'hono'
import { postInsightImpactGraphHandler } from '../routes'

export const insightImpactGraphHandler = new Hono().post(
  '/InsightImpactGraph',
  postInsightImpactGraphHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
