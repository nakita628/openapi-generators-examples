import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  IdempotentParameterMismatchSchema,
  ResourceLimitExceededExceptionSchema,
  RegisterTaskWithMaintenanceWindowResultSchema,
  RegisterTaskWithMaintenanceWindowRequestSchema,
  FeatureNotAvailableExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmRegisterTaskWithMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
  describeRoute({
    operationId: 'RegisterTaskWithMaintenanceWindow',
    description: 'Adds a new task to a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RegisterTaskWithMaintenanceWindowResultSchema),
            ),
          },
        },
      },
      '480': {
        description: 'IdempotentParameterMismatch',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IdempotentParameterMismatchSchema)),
          },
        },
      },
      '481': {
        description: 'DoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'FeatureNotAvailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FeatureNotAvailableExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.RegisterTaskWithMaintenanceWindow'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RegisterTaskWithMaintenanceWindowRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
