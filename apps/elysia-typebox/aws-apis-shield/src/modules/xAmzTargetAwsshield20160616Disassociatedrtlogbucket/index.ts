import { Elysia } from 'elysia'
import {
  AccessDeniedForDependencyExceptionSchema,
  DisassociateDRTLogBucketRequestSchema,
  DisassociateDRTLogBucketResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  LogBucketSchema,
  NoAssociatedRoleExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DisassociatedrtlogbucketModel } from './model'

export const xAmzTargetAwsshield20160616Disassociatedrtlogbucket = new Elysia()
  .model({
    AccessDeniedForDependencyException: AccessDeniedForDependencyExceptionSchema,
    DisassociateDRTLogBucketRequest: DisassociateDRTLogBucketRequestSchema,
    DisassociateDRTLogBucketResponse: DisassociateDRTLogBucketResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LogBucket: LogBucketSchema,
    NoAssociatedRoleException: NoAssociatedRoleExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsshield20160616DisassociatedrtlogbucketModel.DisassociateDRTLogBucketHeaders,
    body: 'DisassociateDRTLogBucketRequest',
    response: {
      200: 'DisassociateDRTLogBucketResponse',
      480: 'InternalErrorException',
      481: 'InvalidOperationException',
      482: 'NoAssociatedRoleException',
      483: 'AccessDeniedForDependencyException',
      484: 'OptimisticLockException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Removes the Shield Response Team's (SRT) access to the specified Amazon S3 bucket containing the logs that you shared previously.",
      operationId: 'DisassociateDRTLogBucket',
    },
  })
