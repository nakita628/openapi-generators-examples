import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeProtectionGroupResponseSchema,
  DescribeProtectionGroupRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DescribeProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
  describeRoute({
    operationId: 'DescribeProtectionGroup',
    description: 'Returns the specification for the specified protection group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeProtectionGroupResponseSchema) },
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
      'x-amz-target': "'AWSShield_20160616.DescribeProtectionGroup'",
    }),
  ),
  validator('json', DescribeProtectionGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
