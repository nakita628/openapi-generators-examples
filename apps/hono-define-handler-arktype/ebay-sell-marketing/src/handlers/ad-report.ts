import { Hono } from 'hono'
import { getAdReportReportIdHandler } from '../routes'

export const adReportHandler = new Hono().get(
  '/ad_report/:report_id',
  getAdReportReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
