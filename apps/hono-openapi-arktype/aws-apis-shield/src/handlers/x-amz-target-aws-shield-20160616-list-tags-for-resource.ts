import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidResourceExceptionSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      'Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AWSShield_20160616.ListTagsForResource'",
    }),
  ),
  validator('json', ListTagsForResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
