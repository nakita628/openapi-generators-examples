import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeEventDetailsRequestSchema } from '../components'

export const xAmzTargetAwsHealth20160804DescribeEventDetailsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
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
        'x-amz-target': Schema.Literal('AWSHealth_20160804.DescribeEventDetails'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeEventDetailsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
