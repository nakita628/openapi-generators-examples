import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateDataRetentionHandler = new Hono().post(
  '/updateDataRetention',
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
        StreamName: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_.-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'The name of the stream whose retention period you want to change.',
          }),
        ),
        StreamARN: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
          }),
        ),
        CurrentVersion: Schema.String.check(
          Schema.isPattern(/[a-zA-Z0-9]+/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
        }),
        Operation: Schema.Literals(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION']).annotate(
          {
            description: 'Indicates whether you want to increase or decrease the retention period.',
          },
        ),
        DataRetentionChangeInHours: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
        ).annotate({
          description:
            'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
