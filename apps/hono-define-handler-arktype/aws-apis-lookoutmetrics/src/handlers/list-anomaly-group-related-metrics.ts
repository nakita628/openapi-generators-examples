import { Hono } from 'hono'
import { postListAnomalyGroupRelatedMetricsHandler } from '../routes'

export const listAnomalyGroupRelatedMetricsHandler = new Hono().post(
  '/ListAnomalyGroupRelatedMetrics',
  postListAnomalyGroupRelatedMetricsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
