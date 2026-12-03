import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  CreateMaintenanceWindowResultSchema,
  CreateMaintenanceWindowRequestSchema,
  IdempotentParameterMismatchSchema,
  ResourceLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmCreateMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
  describeRoute({
    operationId: 'CreateMaintenanceWindow',
    description:
      '<p>Creates a new maintenance window.</p> <note> <p>The value you specify for <code>Duration</code> determines the specific end time for the maintenance window based on the time it begins. No maintenance window tasks are permitted to start after the resulting endtime minus the number of hours you specify for <code>Cutoff</code>. For example, if the maintenance window starts at 3 PM, the duration is three hours, and the value you specify for <code>Cutoff</code> is one hour, no maintenance window tasks can start after 5 PM.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateMaintenanceWindowResultSchema)),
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
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AmazonSSM.CreateMaintenanceWindow'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateMaintenanceWindowRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
