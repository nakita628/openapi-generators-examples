import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeAgentsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeAgentsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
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
        'x-amz-target': Schema.Literal('AWSPoseidonService_V2015_11_01.DescribeAgents'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeAgentsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
