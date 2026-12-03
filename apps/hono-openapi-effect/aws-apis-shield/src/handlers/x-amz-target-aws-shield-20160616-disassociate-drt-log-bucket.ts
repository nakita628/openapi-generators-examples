import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisassociateDRTLogBucketResponseSchema)),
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
        description: 'AccessDeniedForDependencyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedForDependencyExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OptimisticLockExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Schema.Literal('AWSShield_20160616.DisassociateDRTLogBucket'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisassociateDRTLogBucketRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
