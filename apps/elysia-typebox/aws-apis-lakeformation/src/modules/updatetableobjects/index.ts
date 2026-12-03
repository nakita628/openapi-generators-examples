import { Elysia } from 'elysia'
import {
  AddObjectInputSchema,
  ConcurrentModificationExceptionSchema,
  DeleteObjectInputSchema,
  ETagStringSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ObjectSizeSchema,
  OperationTimeoutExceptionSchema,
  PartitionValueStringSchema,
  PartitionValuesListSchema,
  ResourceNotReadyExceptionSchema,
  TransactionCanceledExceptionSchema,
  TransactionCommitInProgressExceptionSchema,
  TransactionCommittedExceptionSchema,
  URISchema,
  UpdateTableObjectsResponseSchema,
  WriteOperationSchema,
} from '../../components/schemas'
import { UpdatetableobjectsModel } from './model'

export const updatetableobjects = new Elysia()
  .model({
    AddObjectInput: AddObjectInputSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteObjectInput: DeleteObjectInputSchema,
    ETagString: ETagStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ObjectSize: ObjectSizeSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PartitionValueString: PartitionValueStringSchema,
    PartitionValuesList: PartitionValuesListSchema,
    ResourceNotReadyException: ResourceNotReadyExceptionSchema,
    TransactionCanceledException: TransactionCanceledExceptionSchema,
    TransactionCommitInProgressException: TransactionCommitInProgressExceptionSchema,
    TransactionCommittedException: TransactionCommittedExceptionSchema,
    URI: URISchema,
    UpdateTableObjectsResponse: UpdateTableObjectsResponseSchema,
    WriteOperation: WriteOperationSchema,
  })
  .post('/UpdateTableObjects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatetableobjectsModel.UpdateTableObjectsHeaders,
    body: UpdatetableobjectsModel.UpdateTableObjectsBody,
    response: {
      200: 'UpdateTableObjectsResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
      484: 'TransactionCommittedException',
      485: 'TransactionCanceledException',
      486: 'TransactionCommitInProgressException',
      487: 'ResourceNotReadyException',
      488: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Updates the manifest of Amazon S3 objects that make up the specified governed table.',
      operationId: 'UpdateTableObjects',
    },
  })
