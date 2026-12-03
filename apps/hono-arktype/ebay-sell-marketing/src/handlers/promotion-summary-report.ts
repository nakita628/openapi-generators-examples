import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  sValidator('query', type({ marketplace_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
