import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCostAllocationTagsResponseSchema,
  ListCostAllocationTagsRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceListCostAllocationTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
  describeRoute({
    operationId: 'ListCostAllocationTags',
    description:
      'Get a list of cost allocation tags. All inputs in the API are optional and serve as filters. By default, all cost allocation tags are returned. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListCostAllocationTagsResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': "'AWSInsightsIndexService.ListCostAllocationTags'",
    }),
  ),
  validator('json', ListCostAllocationTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
