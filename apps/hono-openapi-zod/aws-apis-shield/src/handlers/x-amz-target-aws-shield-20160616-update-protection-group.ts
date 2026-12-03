import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateProtectionGroupResponseSchema,
  UpdateProtectionGroupRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616UpdateProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
  describeRoute({
    operationId: 'UpdateProtectionGroup',
    description:
      'Updates an existing protection group. A protection group is a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateProtectionGroupResponseSchema) } },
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
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSShield_20160616.UpdateProtectionGroup'),
    }),
  ),
  validator('json', UpdateProtectionGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
