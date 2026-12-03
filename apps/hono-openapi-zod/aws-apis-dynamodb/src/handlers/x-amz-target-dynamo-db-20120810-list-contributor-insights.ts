import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ListContributorInsightsOutputSchema,
  ListContributorInsightsInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ListContributorInsightsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
  describeRoute({
    operationId: 'ListContributorInsights',
    description:
      'Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListContributorInsightsOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('DynamoDB_20120810.ListContributorInsights'),
    }),
  ),
  validator('json', ListContributorInsightsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
