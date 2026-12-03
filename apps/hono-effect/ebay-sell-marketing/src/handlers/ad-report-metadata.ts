import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adReportMetadataHandler = new Hono()
  .get('/ad_report_metadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_report_metadata/:report_type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
