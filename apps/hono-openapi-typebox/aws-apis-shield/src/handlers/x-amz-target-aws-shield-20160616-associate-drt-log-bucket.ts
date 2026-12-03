import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(AssociateDRTLogBucketResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NoAssociatedRoleException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoAssociatedRoleExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'LimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitsExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedForDependencyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AccessDeniedForDependencyExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OptimisticLockExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSShield_20160616.AssociateDRTLogBucket'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AssociateDRTLogBucketRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
