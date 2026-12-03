import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeAlgorithmRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm',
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
        'x-amz-target': Schema.Literal('AmazonPersonalize.DescribeAlgorithm'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeAlgorithmRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
