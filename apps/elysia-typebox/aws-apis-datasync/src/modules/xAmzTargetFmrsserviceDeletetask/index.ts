import { Elysia } from 'elysia'
import {
  DeleteTaskRequestSchema,
  DeleteTaskResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  TaskArnSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDeletetaskModel } from './model'

export const xAmzTargetFmrsserviceDeletetask = new Elysia()
  .model({
    DeleteTaskRequest: DeleteTaskRequestSchema,
    DeleteTaskResponse: DeleteTaskResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    TaskArn: TaskArnSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DeleteTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDeletetaskModel.DeleteTaskHeaders,
    body: 'DeleteTaskRequest',
    response: {
      200: 'DeleteTaskResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: { tags: [], description: 'Deletes an DataSync task.', operationId: 'DeleteTask' },
  })
