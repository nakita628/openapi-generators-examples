import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteBatchPredictionJobRequestSchema,
  DeleteBatchPredictionJobResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletebatchpredictionjobModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletebatchpredictionjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteBatchPredictionJobRequest: DeleteBatchPredictionJobRequestSchema,
    DeleteBatchPredictionJobResult: DeleteBatchPredictionJobResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchPredictionJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeDeletebatchpredictionjobModel.DeleteBatchPredictionJobHeaders,
      body: 'DeleteBatchPredictionJobRequest',
      response: {
        200: 'DeleteBatchPredictionJobResult',
        480: 'ValidationException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Deletes a batch prediction job.',
        operationId: 'DeleteBatchPredictionJob',
      },
    },
  )
