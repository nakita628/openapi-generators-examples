import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  ConcurrentModificationExceptionSchema,
  DeleteTableRequestSchema,
  DeleteTableResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNotReadyExceptionSchema,
  TransactionIdStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletetableModel } from './model'

export const xAmzTargetAwsglueDeletetable = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteTableRequest: DeleteTableRequestSchema,
    DeleteTableResponse: DeleteTableResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNotReadyException: ResourceNotReadyExceptionSchema,
    TransactionIdString: TransactionIdStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteTable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletetableModel.DeleteTableHeaders,
    body: 'DeleteTableRequest',
    response: {
      200: 'DeleteTableResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ConcurrentModificationException',
      485: 'ResourceNotReadyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes a table definition from the Data Catalog.</p> <note> <p>After completing this operation, you no longer have access to the table versions and partitions that belong to the deleted table. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>DeleteTable</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, and <code>DeletePartition</code> or <code>BatchDeletePartition</code>, to delete any resources that belong to the table.</p> </note>',
      operationId: 'DeleteTable',
    },
  })
