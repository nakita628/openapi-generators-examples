import { Hono } from 'hono'
import { getUsageReportSummaryHandler } from '../routes'

export const usageReportHandler = new Hono().get(
  '/usage-report/summary',
  getUsageReportSummaryHandler(async (c) => { throw new Error('Not implemented') }),
)
