import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateLicenseManagerReportGeneratorResponseSchema,
  UpdateLicenseManagerReportGeneratorRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerUpdateLicenseManagerReportGeneratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    describeRoute({
      operationId: 'UpdateLicenseManagerReportGenerator',
      description:
        '<p>Updates a report generator.</p> <p>After you make changes to a report generator, it starts generating new reports within 60 minutes of being updated.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateLicenseManagerReportGeneratorResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'RateLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RateLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServerInternalException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerInternalExceptionSchema)),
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
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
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
          'x-amz-target': Schema.Literal('AWSLicenseManager.UpdateLicenseManagerReportGenerator'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateLicenseManagerReportGeneratorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
