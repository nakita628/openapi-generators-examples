import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ListFailuresForLicenseConfigurationOperationsResponseSchema,
  ListFailuresForLicenseConfigurationOperationsRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListFailuresForLicenseConfigurationOperationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    describeRoute({
      operationId: 'ListFailuresForLicenseConfigurationOperations',
      description: 'Lists the license configuration operations that failed.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ListFailuresForLicenseConfigurationOperationsResponseSchema,
                ),
              ),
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
          'x-amz-target': Schema.Literal(
            'AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ListFailuresForLicenseConfigurationOperationsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
