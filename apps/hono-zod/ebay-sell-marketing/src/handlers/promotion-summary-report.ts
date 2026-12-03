import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  sValidator('query', z.object({ marketplace_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
