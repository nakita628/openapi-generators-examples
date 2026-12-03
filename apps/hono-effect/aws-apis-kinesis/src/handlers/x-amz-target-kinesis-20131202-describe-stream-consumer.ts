import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeStreamConsumerInputSchema } from '../components'

export const xAmzTargetKinesis20131202DescribeStreamConsumerHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer',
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
        'x-amz-target': Schema.Literal('Kinesis_20131202.DescribeStreamConsumer'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeStreamConsumerInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
