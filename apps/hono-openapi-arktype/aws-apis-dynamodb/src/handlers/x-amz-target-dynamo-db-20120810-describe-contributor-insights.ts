import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  DescribeContributorInsightsOutputSchema,
  DescribeContributorInsightsInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeContributorInsightsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
  describeRoute({
    operationId: 'DescribeContributorInsights',
    description:
      'Returns information about contributor insights for a given table or global secondary index.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeContributorInsightsOutputSchema) },
        },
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
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeContributorInsights'",
    }),
  ),
  validator('json', DescribeContributorInsightsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
