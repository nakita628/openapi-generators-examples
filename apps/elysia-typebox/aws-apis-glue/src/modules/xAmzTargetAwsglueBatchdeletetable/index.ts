import { Elysia } from 'elysia'
import {
  BatchDeleteTableNameListSchema,
  BatchDeleteTableRequestSchema,
  BatchDeleteTableResponseSchema,
  CatalogIdStringSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  ErrorDetailSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNotReadyExceptionSchema,
  TableErrorSchema,
  TableErrorsSchema,
  TransactionIdStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchdeletetableModel } from './model'

export const xAmzTargetAwsglueBatchdeletetable = new Elysia()
  .model({
    BatchDeleteTableNameList: BatchDeleteTableNameListSchema,
    BatchDeleteTableRequest: BatchDeleteTableRequestSchema,
    BatchDeleteTableResponse: BatchDeleteTableResponseSchema,
    CatalogIdString: CatalogIdStringSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ErrorDetail: ErrorDetailSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNotReadyException: ResourceNotReadyExceptionSchema,
    TableError: TableErrorSchema,
    TableErrors: TableErrorsSchema,
    TransactionIdString: TransactionIdStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchDeleteTable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchdeletetableModel.BatchDeleteTableHeaders,
    body: 'BatchDeleteTableRequest',
    response: {
      200: 'BatchDeleteTableResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'GlueEncryptionException',
      485: 'ResourceNotReadyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes multiple tables at once.</p> <note> <p>After completing this operation, you no longer have access to the table versions and partitions that belong to the deleted table. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>BatchDeleteTable</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, and <code>DeletePartition</code> or <code>BatchDeletePartition</code>, to delete any resources that belong to the table.</p> </note>',
      operationId: 'BatchDeleteTable',
    },
  })
