import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  NoAssociatedRoleExceptionSchema,
  AccessDeniedForDependencyExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DisassociateDRTLogBucketResponseSchema,
  DisassociateDRTLogBucketRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DisassociateDrtLogBucketHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
  describeRoute({
    operationId: 'DisassociateDRTLogBucket',
    description:
      "Removes the Shield Response Team's (SRT) access to the specified Amazon S3 bucket containing the logs that you shared previously.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateDRTLogBucketResponseSchema) },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
        description: 'NoAssociatedRoleException',
        content: { 'application/json': { schema: resolver(NoAssociatedRoleExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedForDependencyException',
        content: {
          'application/json': { schema: resolver(AccessDeniedForDependencyExceptionSchema) },
        },
      },
      '484': {
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.DisassociateDRTLogBucket'),
    }),
  ),
  validator('json', DisassociateDRTLogBucketRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
