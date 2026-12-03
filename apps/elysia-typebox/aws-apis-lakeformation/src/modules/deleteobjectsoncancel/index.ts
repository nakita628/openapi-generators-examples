import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteObjectsOnCancelResponseSchema,
  ETagStringSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  ResourceNotReadyExceptionSchema,
  TransactionCanceledExceptionSchema,
  TransactionCommittedExceptionSchema,
  URISchema,
  VirtualObjectSchema,
} from '../../components/schemas'
import { DeleteobjectsoncancelModel } from './model'

export const deleteobjectsoncancel = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteObjectsOnCancelResponse: DeleteObjectsOnCancelResponseSchema,
    ETagString: ETagStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNotReadyException: ResourceNotReadyExceptionSchema,
    TransactionCanceledException: TransactionCanceledExceptionSchema,
    TransactionCommittedException: TransactionCommittedExceptionSchema,
    URI: URISchema,
    VirtualObject: VirtualObjectSchema,
  })
  .post('/DeleteObjectsOnCancel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteobjectsoncancelModel.DeleteObjectsOnCancelHeaders,
    body: DeleteobjectsoncancelModel.DeleteObjectsOnCancelBody,
    response: {
      200: 'DeleteObjectsOnCancelResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
      484: 'TransactionCommittedException',
      485: 'TransactionCanceledException',
      486: 'ResourceNotReadyException',
      487: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        '<p>For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. </p> <p> The Glue ETL library function <code>write_dynamic_frame.from_catalog()</code> includes an option to automatically call <code>DeleteObjectsOnCancel</code> before writes. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/transactions-data-operations.html#rolling-back-writes">Rolling Back Amazon S3 Writes</a>. </p>',
      operationId: 'DeleteObjectsOnCancel',
    },
  })
