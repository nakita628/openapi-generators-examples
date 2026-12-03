import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteBatchImportJobRequestSchema,
  DeleteBatchImportJobResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletebatchimportjobModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletebatchimportjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteBatchImportJobRequest: DeleteBatchImportJobRequestSchema,
    DeleteBatchImportJobResult: DeleteBatchImportJobResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchImportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeDeletebatchimportjobModel.DeleteBatchImportJobHeaders,
      body: 'DeleteBatchImportJobRequest',
      response: {
        200: 'DeleteBatchImportJobResult',
        480: 'ValidationException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the specified batch import job ID record. This action does not delete the data that was batch imported. ',
        operationId: 'DeleteBatchImportJob',
      },
    },
  )
