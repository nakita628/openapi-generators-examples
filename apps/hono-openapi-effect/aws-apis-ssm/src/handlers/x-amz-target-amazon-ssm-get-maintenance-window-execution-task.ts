import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionTaskResultSchema,
  GetMaintenanceWindowExecutionTaskRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
  describeRoute({
    operationId: 'GetMaintenanceWindowExecutionTask',
    description:
      'Retrieves the details about a specific task run as part of a maintenance window execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionTaskResultSchema),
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetMaintenanceWindowExecutionTask'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionTaskRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
