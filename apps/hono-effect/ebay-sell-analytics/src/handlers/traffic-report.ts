import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const trafficReportHandler = new Hono().get(
  '/traffic_report',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        dimension: Schema.optionalKey(Schema.String),
        filter: Schema.optionalKey(Schema.String),
        metric: Schema.optionalKey(Schema.String),
        sort: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
