import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const startExportHandler = new Hono().post(
  '/StartExport',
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
        s3Bucket: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9.\-_]{1,255}$/)).annotate({
          description: 'Start export request s3 bucket.',
        }),
        s3BucketOwner: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[0-9]{12,}/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ).annotate({ description: 'Start export request s3 bucket owner.' }),
        ),
        s3Key: Schema.String.check(Schema.isPattern(/^[^\x00]{1,1020}\.csv$/)).annotate({
          description: 'Start export request s3key.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
