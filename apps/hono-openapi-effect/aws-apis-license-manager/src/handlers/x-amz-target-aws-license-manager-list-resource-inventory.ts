import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  FilterLimitExceededExceptionSchema,
  ListResourceInventoryResponseSchema,
  ListResourceInventoryRequestSchema,
  FailedDependencyExceptionSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListResourceInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
  describeRoute({
    operationId: 'ListResourceInventory',
    description: 'Lists resources managed using Systems Manager inventory.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListResourceInventoryResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'FilterLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FilterLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'FailedDependencyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FailedDependencyExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AuthorizationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthorizationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'RateLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RateLimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSLicenseManager.ListResourceInventory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListResourceInventoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
