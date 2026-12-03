import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DescribeEntityAggregatesResponseSchema,
  DescribeEntityAggregatesRequestSchema,
} from '../components'

export const xAmzTargetAwsHealth20160804DescribeEntityAggregatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
  describeRoute({
    operationId: 'DescribeEntityAggregates',
    description:
      'Returns the number of entities that are affected by each of the specified events.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeEntityAggregatesResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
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
        'x-amz-target': Schema.Literal('AWSHealth_20160804.DescribeEntityAggregates'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEntityAggregatesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
