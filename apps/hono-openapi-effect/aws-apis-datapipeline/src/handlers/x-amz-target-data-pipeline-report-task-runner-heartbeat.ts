import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ReportTaskRunnerHeartbeatOutputSchema,
  ReportTaskRunnerHeartbeatInputSchema,
} from '../components'

export const xAmzTargetDataPipelineReportTaskRunnerHeartbeatHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat',
  describeRoute({
    operationId: 'ReportTaskRunnerHeartbeat',
    description:
      'Task runners call <code>ReportTaskRunnerHeartbeat</code> every 15 minutes to indicate that they are operational. If the AWS Data Pipeline Task Runner is launched on a resource managed by AWS Data Pipeline, the web service can use this call to detect when the task runner application has failed and restart a new instance.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReportTaskRunnerHeartbeatOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DataPipeline.ReportTaskRunnerHeartbeat'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ReportTaskRunnerHeartbeatInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
