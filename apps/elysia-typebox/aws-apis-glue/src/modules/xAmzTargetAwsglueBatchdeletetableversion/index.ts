import { Elysia } from 'elysia'
import {
  BatchDeleteTableVersionListSchema,
  BatchDeleteTableVersionRequestSchema,
  BatchDeleteTableVersionResponseSchema,
  CatalogIdStringSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  ErrorDetailSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  TableVersionErrorSchema,
  TableVersionErrorsSchema,
  VersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchdeletetableversionModel } from './model'

export const xAmzTargetAwsglueBatchdeletetableversion = new Elysia()
  .model({
    BatchDeleteTableVersionList: BatchDeleteTableVersionListSchema,
    BatchDeleteTableVersionRequest: BatchDeleteTableVersionRequestSchema,
    BatchDeleteTableVersionResponse: BatchDeleteTableVersionResponseSchema,
    CatalogIdString: CatalogIdStringSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ErrorDetail: ErrorDetailSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TableVersionError: TableVersionErrorSchema,
    TableVersionErrors: TableVersionErrorsSchema,
    VersionString: VersionStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchdeletetableversionModel.BatchDeleteTableVersionHeaders,
    body: 'BatchDeleteTableVersionRequest',
    response: {
      200: 'BatchDeleteTableVersionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified batch of versions of a table.',
      operationId: 'BatchDeleteTableVersion',
    },
  })
