import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ReportTaskRunnerHeartbeatInputSchema,
  ReportTaskRunnerHeartbeatOutputSchema,
  BooleanSchema,
  IdSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineReporttaskrunnerheartbeatModel } from './model'

export const xAmzTargetDatapipelineReporttaskrunnerheartbeat = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ReportTaskRunnerHeartbeatInput: ReportTaskRunnerHeartbeatInputSchema,
    ReportTaskRunnerHeartbeatOutput: ReportTaskRunnerHeartbeatOutputSchema,
    Boolean: BooleanSchema,
    Id: IdSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineReporttaskrunnerheartbeatModel.ReportTaskRunnerHeartbeatHeaders,
    body: 'ReportTaskRunnerHeartbeatInput',
    response: {
      200: 'ReportTaskRunnerHeartbeatOutput',
      480: 'InternalServiceError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Task runners call <code>ReportTaskRunnerHeartbeat</code> every 15 minutes to indicate that they are operational. If the AWS Data Pipeline Task Runner is launched on a resource managed by AWS Data Pipeline, the web service can use this call to detect when the task runner application has failed and restart a new instance.',
      operationId: 'ReportTaskRunnerHeartbeat',
    },
  })
