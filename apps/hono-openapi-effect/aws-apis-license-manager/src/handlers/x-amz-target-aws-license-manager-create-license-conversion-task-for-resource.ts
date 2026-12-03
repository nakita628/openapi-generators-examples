import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  CreateLicenseConversionTaskForResourceResponseSchema,
  CreateLicenseConversionTaskForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerCreateLicenseConversionTaskForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    describeRoute({
      operationId: 'CreateLicenseConversionTaskForResource',
      description: 'Creates a new license conversion task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateLicenseConversionTaskForResourceResponseSchema),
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
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServerInternalException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerInternalExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AuthorizationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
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
            'AWSLicenseManager.CreateLicenseConversionTaskForResource',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(CreateLicenseConversionTaskForResourceRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
