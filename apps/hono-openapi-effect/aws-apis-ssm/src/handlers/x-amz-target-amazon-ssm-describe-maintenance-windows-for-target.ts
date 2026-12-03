import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DescribeMaintenanceWindowsForTargetResultSchema,
  DescribeMaintenanceWindowsForTargetRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowsForTargetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
  describeRoute({
    operationId: 'DescribeMaintenanceWindowsForTarget',
    description:
      'Retrieves information about the maintenance window targets or tasks that a managed node is associated with.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeMaintenanceWindowsForTargetResultSchema),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeMaintenanceWindowsForTarget'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeMaintenanceWindowsForTargetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
