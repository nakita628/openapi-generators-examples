import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.DescribeProtectionGroup'),
    }),
  ),
  validator('json', DescribeProtectionGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
