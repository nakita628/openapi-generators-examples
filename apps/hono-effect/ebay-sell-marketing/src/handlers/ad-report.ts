import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adReportHandler = new Hono().get(
  '/ad_report/:report_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
