import { Hono } from 'hono'
import { postGetDataQualityMetricsHandler } from '../routes'

export const getDataQualityMetricsHandler = new Hono().post(
  '/GetDataQualityMetrics',
  postGetDataQualityMetricsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
