import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociateDRTLogBucketResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NoAssociatedRoleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoAssociatedRoleExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'LimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitsExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedForDependencyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedForDependencyExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OptimisticLockExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSShield_20160616.AssociateDRTLogBucket'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateDRTLogBucketRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
