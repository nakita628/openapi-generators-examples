import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DataPipeline.ReportTaskRunnerHeartbeat'",
    }),
  ),
  validator('json', ReportTaskRunnerHeartbeatInputSchema),
  (c) => { throw new Error('Not implemented') },
)
