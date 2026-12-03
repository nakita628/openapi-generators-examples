import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListResourcesInProtectionGroupResponseSchema,
  ListResourcesInProtectionGroupRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616ListResourcesInProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
  describeRoute({
    operationId: 'ListResourcesInProtectionGroup',
    description: 'Retrieves the resources that are included in the protection group. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListResourcesInProtectionGroupResponseSchema) },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidPaginationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidPaginationTokenExceptionSchema) },
        },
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
      'x-amz-target': "'AWSShield_20160616.ListResourcesInProtectionGroup'",
    }),
  ),
  validator('json', ListResourcesInProtectionGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
