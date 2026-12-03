import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AssociateDRTLogBucketResponseSchema,
  AssociateDRTLogBucketRequestSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  NoAssociatedRoleExceptionSchema,
  LimitsExceededExceptionSchema,
  InvalidParameterExceptionSchema,
  AccessDeniedForDependencyExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsShield20160616AssociateDrtLogBucketHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
  describeRoute({
    operationId: 'AssociateDRTLogBucket',
    description:
      '<p>Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription.</p> <p>To use the services of the SRT and make an <code>AssociateDRTLogBucket</code> request, you must be subscribed to the <a href="http://aws.amazon.com/premiumsupport/business-support/">Business Support plan</a> or the <a href="http://aws.amazon.com/premiumsupport/enterprise-support/">Enterprise Support plan</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateDRTLogBucketResponseSchema) } },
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
        description: 'LimitsExceededException',
        content: { 'application/json': { schema: resolver(LimitsExceededExceptionSchema) } },
      },
      '484': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedForDependencyException',
        content: {
          'application/json': { schema: resolver(AccessDeniedForDependencyExceptionSchema) },
        },
      },
      '486': {
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
      },
      '487': {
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
      'x-amz-target': "'AWSShield_20160616.AssociateDRTLogBucket'",
    }),
  ),
  validator('json', AssociateDRTLogBucketRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
