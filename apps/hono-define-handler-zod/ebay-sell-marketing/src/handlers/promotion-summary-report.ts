import { Hono } from 'hono'
import { getPromotionSummaryReportHandler } from '../routes'

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  getPromotionSummaryReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
