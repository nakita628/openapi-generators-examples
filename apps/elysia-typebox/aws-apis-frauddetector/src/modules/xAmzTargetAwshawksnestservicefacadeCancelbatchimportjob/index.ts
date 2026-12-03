import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CancelBatchImportJobRequestSchema,
  CancelBatchImportJobResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeCancelbatchimportjobModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCancelbatchimportjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CancelBatchImportJobRequest: CancelBatchImportJobRequestSchema,
    CancelBatchImportJobResult: CancelBatchImportJobResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchImportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeCancelbatchimportjobModel.CancelBatchImportJobHeaders,
      body: 'CancelBatchImportJobRequest',
      response: {
        200: 'CancelBatchImportJobResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: ' Cancels an in-progress batch import job.',
        operationId: 'CancelBatchImportJob',
      },
    },
  )
