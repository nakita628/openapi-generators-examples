import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DescribeExportTasksResponseSchema,
  DescribeExportTasksRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DescribeExportTasksHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeExportTasks',
  describeRoute({
    operationId: 'DescribeExportTasks',
    description:
      'Lists the specified export tasks. You can list all your export tasks or filter the results based on task ID or task status.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeExportTasksResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Logs_20140328.DescribeExportTasks'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeExportTasksRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
