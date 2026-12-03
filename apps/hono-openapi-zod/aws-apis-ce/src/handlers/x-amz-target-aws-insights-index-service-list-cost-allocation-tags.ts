import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AWSInsightsIndexService.ListCostAllocationTags'),
    }),
  ),
  validator('json', ListCostAllocationTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
