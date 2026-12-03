import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CancelBatchPredictionJobRequestSchema,
  CancelBatchPredictionJobResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeCancelbatchpredictionjobModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCancelbatchpredictionjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CancelBatchPredictionJobRequest: CancelBatchPredictionJobRequestSchema,
    CancelBatchPredictionJobResult: CancelBatchPredictionJobResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeCancelbatchpredictionjobModel.CancelBatchPredictionJobHeaders,
      body: 'CancelBatchPredictionJobRequest',
      response: {
        200: 'CancelBatchPredictionJobResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Cancels the specified batch prediction job.',
        operationId: 'CancelBatchPredictionJob',
      },
    },
  )
