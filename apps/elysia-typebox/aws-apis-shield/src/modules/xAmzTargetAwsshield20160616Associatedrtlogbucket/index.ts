import { Elysia } from 'elysia'
import {
  AccessDeniedForDependencyExceptionSchema,
  AssociateDRTLogBucketRequestSchema,
  AssociateDRTLogBucketResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitsExceededExceptionSchema,
  LogBucketSchema,
  NoAssociatedRoleExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616AssociatedrtlogbucketModel } from './model'

export const xAmzTargetAwsshield20160616Associatedrtlogbucket = new Elysia()
  .model({
    AccessDeniedForDependencyException: AccessDeniedForDependencyExceptionSchema,
    AssociateDRTLogBucketRequest: AssociateDRTLogBucketRequestSchema,
    AssociateDRTLogBucketResponse: AssociateDRTLogBucketResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitsExceededException: LimitsExceededExceptionSchema,
    LogBucket: LogBucketSchema,
    NoAssociatedRoleException: NoAssociatedRoleExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616AssociatedrtlogbucketModel.AssociateDRTLogBucketHeaders,
    body: 'AssociateDRTLogBucketRequest',
    response: {
      200: 'AssociateDRTLogBucketResponse',
      480: 'InternalErrorException',
      481: 'InvalidOperationException',
      482: 'NoAssociatedRoleException',
      483: 'LimitsExceededException',
      484: 'InvalidParameterException',
      485: 'AccessDeniedForDependencyException',
      486: 'OptimisticLockException',
      487: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription.</p> <p>To use the services of the SRT and make an <code>AssociateDRTLogBucket</code> request, you must be subscribed to the <a href="http://aws.amazon.com/premiumsupport/business-support/">Business Support plan</a> or the <a href="http://aws.amazon.com/premiumsupport/enterprise-support/">Enterprise Support plan</a>.</p>',
      operationId: 'AssociateDRTLogBucket',
    },
  })
