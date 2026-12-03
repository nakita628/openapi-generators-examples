import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
