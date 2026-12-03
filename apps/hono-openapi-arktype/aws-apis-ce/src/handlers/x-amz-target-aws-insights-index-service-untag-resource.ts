import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  UntagResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      "Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': "'AWSInsightsIndexService.UntagResource'",
    }),
  ),
  validator('json', UntagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
