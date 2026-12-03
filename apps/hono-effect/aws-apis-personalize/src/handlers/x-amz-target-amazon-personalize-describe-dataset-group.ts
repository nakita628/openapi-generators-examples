import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeDatasetGroupRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup',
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
        'x-amz-target': Schema.Literal('AmazonPersonalize.DescribeDatasetGroup'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeDatasetGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
