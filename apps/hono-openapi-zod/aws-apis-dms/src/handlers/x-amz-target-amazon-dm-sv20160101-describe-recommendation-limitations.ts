import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxRecords: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeRecommendationLimitations'),
    }),
  ),
  validator('json', DescribeRecommendationLimitationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
