import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BatchDeleteDocumentRequestSchema,
  BatchDeleteDocumentResponseSchema,
  BatchDeleteDocumentResponseFailedDocumentSchema,
  BatchDeleteDocumentResponseFailedDocumentsSchema,
  ConflictExceptionSchema,
  DataSourceIdSchema,
  DataSourceSyncJobIdSchema,
  DataSourceSyncJobMetricTargetSchema,
  DocumentIdSchema,
  DocumentIdListSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceBatchdeletedocumentModel } from './model'

export const xAmzTargetAwskendrafrontendserviceBatchdeletedocument = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BatchDeleteDocumentRequest: BatchDeleteDocumentRequestSchema,
    BatchDeleteDocumentResponse: BatchDeleteDocumentResponseSchema,
    BatchDeleteDocumentResponseFailedDocument: BatchDeleteDocumentResponseFailedDocumentSchema,
    BatchDeleteDocumentResponseFailedDocuments: BatchDeleteDocumentResponseFailedDocumentsSchema,
    ConflictException: ConflictExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    DataSourceSyncJobId: DataSourceSyncJobIdSchema,
    DataSourceSyncJobMetricTarget: DataSourceSyncJobMetricTargetSchema,
    DocumentId: DocumentIdSchema,
    DocumentIdList: DocumentIdListSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceBatchdeletedocumentModel.BatchDeleteDocumentHeaders,
    body: 'BatchDeleteDocumentRequest',
    response: {
      200: 'BatchDeleteDocumentResponse',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes one or more documents from an index. The documents must have been added with the <code>BatchPutDocument</code> API.</p> <p>The documents are deleted asynchronously. You can see the progress of the deletion by using Amazon Web Services CloudWatch. Any error messages related to the processing of the batch are sent to you CloudWatch log.</p>',
      operationId: 'BatchDeleteDocument',
    },
  })
