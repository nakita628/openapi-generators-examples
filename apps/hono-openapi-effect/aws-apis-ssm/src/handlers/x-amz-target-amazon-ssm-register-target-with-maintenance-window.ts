import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  IdempotentParameterMismatchSchema,
  ResourceLimitExceededExceptionSchema,
  RegisterTargetWithMaintenanceWindowResultSchema,
  RegisterTargetWithMaintenanceWindowRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmRegisterTargetWithMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
  describeRoute({
    operationId: 'RegisterTargetWithMaintenanceWindow',
    description: 'Registers a target with a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RegisterTargetWithMaintenanceWindowResultSchema),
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
        'x-amz-target': Schema.Literal('AmazonSSM.RegisterTargetWithMaintenanceWindow'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RegisterTargetWithMaintenanceWindowRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
