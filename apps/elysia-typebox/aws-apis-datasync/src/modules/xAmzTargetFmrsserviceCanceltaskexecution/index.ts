import { Elysia } from 'elysia'
import {
  CancelTaskExecutionRequestSchema,
  CancelTaskExecutionResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  TaskExecutionArnSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCanceltaskexecutionModel } from './model'

export const xAmzTargetFmrsserviceCanceltaskexecution = new Elysia()
  .model({
    CancelTaskExecutionRequest: CancelTaskExecutionRequestSchema,
    CancelTaskExecutionResponse: CancelTaskExecutionResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    TaskExecutionArn: TaskExecutionArnSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CancelTaskExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCanceltaskexecutionModel.CancelTaskExecutionHeaders,
    body: 'CancelTaskExecutionRequest',
    response: {
      200: 'CancelTaskExecutionResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "<p>Stops an DataSync task execution that's in progress. The transfer of some files are abruptly interrupted. File contents that're transferred to the destination might be incomplete or inconsistent with the source files.</p> <p>However, if you start a new task execution using the same task and allow it to finish, file content on the destination will be complete and consistent. This applies to other unexpected failures that interrupt a task execution. In all of these cases, DataSync successfully completes the transfer when you start the next task execution.</p>",
      operationId: 'CancelTaskExecution',
    },
  })
