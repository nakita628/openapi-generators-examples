import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalErrorExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteProtectionResponseSchema,
  DeleteProtectionRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DeleteProtectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DeleteProtection',
  describeRoute({
    operationId: 'DeleteProtection',
    description: 'Deletes an Shield Advanced <a>Protection</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteProtectionResponseSchema)),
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
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OptimisticLockExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSShield_20160616.DeleteProtection'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteProtectionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
