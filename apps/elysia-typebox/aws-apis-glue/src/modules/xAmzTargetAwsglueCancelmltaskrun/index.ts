import { Elysia } from 'elysia'
import {
  CancelMLTaskRunRequestSchema,
  CancelMLTaskRunResponseSchema,
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  TaskStatusTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCancelmltaskrunModel } from './model'

export const xAmzTargetAwsglueCancelmltaskrun = new Elysia()
  .model({
    CancelMLTaskRunRequest: CancelMLTaskRunRequestSchema,
    CancelMLTaskRunResponse: CancelMLTaskRunResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TaskStatusType: TaskStatusTypeSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CancelMLTaskRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCancelmltaskrunModel.CancelMLTaskRunHeaders,
    body: 'CancelMLTaskRunRequest',
    response: {
      200: 'CancelMLTaskRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        "Cancels (stops) a task run. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can cancel a machine learning task run at any time by calling <code>CancelMLTaskRun</code> with a task run's parent transform's <code>TransformID</code> and the task run's <code>TaskRunId</code>. ",
      operationId: 'CancelMLTaskRun',
    },
  })
