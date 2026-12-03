import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  sValidator('query', v.object({ marketplace_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
