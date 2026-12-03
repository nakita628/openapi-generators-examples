import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CatalogIdStringSchema,
  CatalogImportStatusSchema,
  GetCatalogImportStatusRequestSchema,
  GetCatalogImportStatusResponseSchema,
  InternalServiceExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetcatalogimportstatusModel } from './model'

export const xAmzTargetAwsglueGetcatalogimportstatus = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CatalogIdString: CatalogIdStringSchema,
    CatalogImportStatus: CatalogImportStatusSchema,
    GetCatalogImportStatusRequest: GetCatalogImportStatusRequestSchema,
    GetCatalogImportStatusResponse: GetCatalogImportStatusResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetCatalogImportStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetcatalogimportstatusModel.GetCatalogImportStatusHeaders,
    body: 'GetCatalogImportStatusRequest',
    response: {
      200: 'GetCatalogImportStatusResponse',
      480: 'InternalServiceException',
      481: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the status of a migration operation.',
      operationId: 'GetCatalogImportStatus',
    },
  })
