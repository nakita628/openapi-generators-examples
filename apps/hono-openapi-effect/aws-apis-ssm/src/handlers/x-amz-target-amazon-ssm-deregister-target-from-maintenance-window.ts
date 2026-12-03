import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DeregisterTargetFromMaintenanceWindowResultSchema,
  DeregisterTargetFromMaintenanceWindowRequestSchema,
  TargetInUseExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeregisterTargetFromMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
  describeRoute({
    operationId: 'DeregisterTargetFromMaintenanceWindow',
    description: 'Removes a target from a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeregisterTargetFromMaintenanceWindowResultSchema),
            ),
          },
        },
      },
      '480': {
        description: 'DoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '482': {
        description: 'TargetInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TargetInUseExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DeregisterTargetFromMaintenanceWindow'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeregisterTargetFromMaintenanceWindowRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
