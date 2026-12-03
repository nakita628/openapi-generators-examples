import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ListLicenseSpecificationsForResourceResponseSchema,
  ListLicenseSpecificationsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListLicenseSpecificationsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    describeRoute({
      operationId: 'ListLicenseSpecificationsForResource',
      description: 'Describes the license configurations for the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListLicenseSpecificationsForResourceResponseSchema),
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
          'x-amz-target': Schema.Literal('AWSLicenseManager.ListLicenseSpecificationsForResource'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ListLicenseSpecificationsForResourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
