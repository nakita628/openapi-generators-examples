import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(ReportTaskRunnerHeartbeatOutputSchema) },
        },
      },
      '480': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DataPipeline.ReportTaskRunnerHeartbeat'),
    }),
  ),
  validator('json', ReportTaskRunnerHeartbeatInputSchema),
  (c) => { throw new Error('Not implemented') },
)
