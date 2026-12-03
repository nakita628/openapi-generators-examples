import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'DynamoDB_20120810.ListContributorInsights'",
    }),
  ),
  validator('json', ListContributorInsightsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
