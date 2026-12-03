import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  DescribeRecommendationLimitationsResponseSchema,
  DescribeRecommendationLimitationsRequestSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeRecommendationLimitationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
  describeRoute({
    operationId: 'DescribeRecommendationLimitations',
    description:
      'Returns a paginated list of limitations for recommendations of target Amazon Web Services engines.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeRecommendationLimitationsResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
          },
        },
      },
      '481': {
        description: 'AccessDeniedFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedFaultSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxRecords: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.DescribeRecommendationLimitations'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeRecommendationLimitationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
