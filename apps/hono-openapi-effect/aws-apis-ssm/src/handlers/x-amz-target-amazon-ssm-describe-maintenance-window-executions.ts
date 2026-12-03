import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DescribeMaintenanceWindowExecutionsResultSchema,
  DescribeMaintenanceWindowExecutionsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
  describeRoute({
    operationId: 'DescribeMaintenanceWindowExecutions',
    description:
      'Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeMaintenanceWindowExecutionsResultSchema),
            ),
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
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeMaintenanceWindowExecutions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeMaintenanceWindowExecutionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
