import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteProtectionGroupResponseSchema,
  DeleteProtectionGroupRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DeleteProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
  describeRoute({
    operationId: 'DeleteProtectionGroup',
    description: 'Removes the specified protection group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteProtectionGroupResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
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
      'x-amz-target': "'AWSShield_20160616.DeleteProtectionGroup'",
    }),
  ),
  validator('json', DeleteProtectionGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
