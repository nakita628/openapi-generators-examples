import { Hono } from 'hono'
import { getTrafficReportHandler } from '../routes'

export const trafficReportHandler = new Hono().get(
  '/traffic_report',
  getTrafficReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
