import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  ConcurrentModificationExceptionSchema,
  DeleteDatabaseRequestSchema,
  DeleteDatabaseResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletedatabaseModel } from './model'

export const xAmzTargetAwsglueDeletedatabase = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteDatabaseRequest: DeleteDatabaseRequestSchema,
    DeleteDatabaseResponse: DeleteDatabaseResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteDatabase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletedatabaseModel.DeleteDatabaseHeaders,
    body: 'DeleteDatabaseRequest',
    response: {
      200: 'DeleteDatabaseResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes a specified database from a Data Catalog.</p> <note> <p>After completing this operation, you no longer have access to the tables (and all table versions and partitions that might belong to the tables) and the user-defined functions in the deleted database. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>DeleteDatabase</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, <code>DeletePartition</code> or <code>BatchDeletePartition</code>, <code>DeleteUserDefinedFunction</code>, and <code>DeleteTable</code> or <code>BatchDeleteTable</code>, to delete any resources that belong to the database.</p> </note>',
      operationId: 'DeleteDatabase',
    },
  })
