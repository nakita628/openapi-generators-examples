import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usageReportHandler = new Hono().get(
  '/usage-report',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
