import { Hono } from 'hono'
import { getPromotionReportHandler } from '../routes'

export const promotionReportHandler = new Hono().get(
  '/promotion_report',
  getPromotionReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
