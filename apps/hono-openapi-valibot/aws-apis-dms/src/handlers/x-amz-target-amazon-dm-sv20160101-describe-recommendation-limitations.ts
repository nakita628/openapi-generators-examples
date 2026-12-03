import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(DescribeRecommendationLimitationsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeRecommendationLimitations'),
    }),
  ),
  validator('json', DescribeRecommendationLimitationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
