import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteSubscriptionResponseSchema,
  DeleteSubscriptionRequestSchema,
  LockedSubscriptionExceptionSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DeleteSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
  describeRoute({
    deprecated: true,
    operationId: 'DeleteSubscription',
    description:
      'Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteSubscriptionResponseSchema)),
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
        description: 'LockedSubscriptionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LockedSubscriptionExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AWSShield_20160616.DeleteSubscription'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteSubscriptionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
