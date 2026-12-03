import { Hono } from 'hono'
import { getHealthReportHandler, getHealthReportFeatureHandler } from '../routes'

export const healthReportHandler = new Hono()
  .get(
    '/_health_report',
    getHealthReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_health_report/:feature',
    getHealthReportFeatureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
