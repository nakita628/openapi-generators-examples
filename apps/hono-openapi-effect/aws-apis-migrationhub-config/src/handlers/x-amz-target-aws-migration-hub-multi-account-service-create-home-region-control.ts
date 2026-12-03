import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateHomeRegionControlResultSchema,
  CreateHomeRegionControlRequestSchema,
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  DryRunOperationSchema,
  InvalidInputExceptionSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubMultiAccountServiceCreateHomeRegionControlHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    describeRoute({
      operationId: 'CreateHomeRegionControl',
      description: 'This API sets up the home region for the calling account only.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateHomeRegionControlResultSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DryRunOperation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DryRunOperationSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidInputException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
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
            'AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHomeRegionControlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
