import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalErrorExceptionSchema,
  LimitsExceededExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateProtectionGroupResponseSchema,
  CreateProtectionGroupRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616CreateProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
  describeRoute({
    operationId: 'CreateProtectionGroup',
    description:
      'Creates a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateProtectionGroupResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '485': {
        description: 'LimitsExceededException',
        content: { 'application/json': { schema: resolver(LimitsExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSShield_20160616.CreateProtectionGroup'),
    }),
  ),
  validator('json', CreateProtectionGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
