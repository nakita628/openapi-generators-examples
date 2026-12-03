import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  tbValidator('query', Type.Object({ marketplace_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
