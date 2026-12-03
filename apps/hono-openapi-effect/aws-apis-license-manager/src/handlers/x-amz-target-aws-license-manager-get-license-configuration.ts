import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  GetLicenseConfigurationResponseSchema,
  GetLicenseConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerGetLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
  describeRoute({
    operationId: 'GetLicenseConfiguration',
    description: 'Gets detailed information about the specified license configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetLicenseConfigurationResponseSchema)),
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
        description: 'AuthorizationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthorizationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AWSLicenseManager.GetLicenseConfiguration'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetLicenseConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
