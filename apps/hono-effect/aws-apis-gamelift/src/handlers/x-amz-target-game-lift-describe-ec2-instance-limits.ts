import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeEC2InstanceLimitsInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeEc2InstanceLimitsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeEC2InstanceLimits',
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
        'x-amz-target': Schema.Literal('GameLift.DescribeEC2InstanceLimits'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeEC2InstanceLimitsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
