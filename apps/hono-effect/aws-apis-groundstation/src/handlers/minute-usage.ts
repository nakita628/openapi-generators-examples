import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const minuteUsageHandler = new Hono().post(
  '/minute-usage',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        month: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(12),
        ).annotate({ description: 'The month being requested, with a value of 1-12.' }),
        year: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2018),
          Schema.isLessThanOrEqualTo(3000),
        ).annotate({ description: 'The year being requested, in the format of YYYY.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
