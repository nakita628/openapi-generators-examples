import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TelemetryRecordSchema } from '../components'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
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
        TelemetryRecords: Schema.Array(TelemetryRecordSchema).annotate({ description: '<p/>' }),
        EC2InstanceId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ description: '<p/>' }),
        ),
        Hostname: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: '<p/>' }),
        ),
        ResourceARN: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({ description: '<p/>' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
