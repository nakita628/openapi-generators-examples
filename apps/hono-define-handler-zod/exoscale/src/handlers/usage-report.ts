import { Hono } from 'hono'
import { getUsageReportHandler } from '../routes'

export const usageReportHandler = new Hono().get(
  '/usage-report',
  getUsageReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
