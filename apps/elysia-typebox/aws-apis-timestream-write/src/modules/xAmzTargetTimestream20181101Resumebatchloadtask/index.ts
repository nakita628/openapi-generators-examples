import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BatchLoadTaskIdSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResumeBatchLoadTaskRequestSchema,
  ResumeBatchLoadTaskResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101ResumebatchloadtaskModel } from './model'

export const xAmzTargetTimestream20181101Resumebatchloadtask = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BatchLoadTaskId: BatchLoadTaskIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResumeBatchLoadTaskRequest: ResumeBatchLoadTaskRequestSchema,
    ResumeBatchLoadTaskResponse: ResumeBatchLoadTaskResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101ResumebatchloadtaskModel.ResumeBatchLoadTaskHeaders,
    body: 'ResumeBatchLoadTaskRequest',
    response: {
      200: 'ResumeBatchLoadTaskResponse',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ResourceNotFoundException',
      485: 'InvalidEndpointException',
    },
    detail: { tags: [], description: ' ', operationId: 'ResumeBatchLoadTask' },
  })
