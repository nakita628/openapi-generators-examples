import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DeleteMaintenanceWindowResultSchema,
  DeleteMaintenanceWindowRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
  describeRoute({
    operationId: 'DeleteMaintenanceWindow',
    description: 'Deletes a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteMaintenanceWindowResultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DeleteMaintenanceWindow'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteMaintenanceWindowRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
