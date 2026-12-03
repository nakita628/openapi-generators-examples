import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  SetTaskStatusInputSchema,
  SetTaskStatusOutputSchema,
  TaskNotFoundExceptionSchema,
  TaskStatusSchema,
  ErrorMessageSchema,
  StringSchema,
  TaskIdSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineSettaskstatusModel } from './model'

export const xAmzTargetDatapipelineSettaskstatus = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    SetTaskStatusInput: SetTaskStatusInputSchema,
    SetTaskStatusOutput: SetTaskStatusOutputSchema,
    TaskNotFoundException: TaskNotFoundExceptionSchema,
    TaskStatus: TaskStatusSchema,
    ErrorMessage: ErrorMessageSchema,
    String: StringSchema,
    TaskId: TaskIdSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.SetTaskStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineSettaskstatusModel.SetTaskStatusHeaders,
    body: 'SetTaskStatusInput',
    response: {
      200: 'SetTaskStatusOutput',
      480: 'InternalServiceError',
      481: 'TaskNotFoundException',
      482: 'InvalidRequestException',
      483: 'PipelineNotFoundException',
      484: 'PipelineDeletedException',
    },
    detail: {
      tags: [],
      description:
        'Task runners call <code>SetTaskStatus</code> to notify AWS Data Pipeline that a task is completed and provide information about the final status. A task runner makes this call regardless of whether the task was sucessful. A task runner does not need to call <code>SetTaskStatus</code> for tasks that are canceled by the web service during a call to <a>ReportTaskProgress</a>.',
      operationId: 'SetTaskStatus',
    },
  })
