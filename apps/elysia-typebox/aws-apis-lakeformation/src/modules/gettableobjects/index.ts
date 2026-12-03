import { Elysia } from 'elysia'
import {
  ETagStringSchema,
  EntityNotFoundExceptionSchema,
  GetTableObjectsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ObjectSizeSchema,
  OperationTimeoutExceptionSchema,
  PartitionObjectsSchema,
  PartitionValueStringSchema,
  PartitionValuesListSchema,
  PartitionedTableObjectsListSchema,
  ResourceNotReadyExceptionSchema,
  TableObjectSchema,
  TableObjectListSchema,
  TokenStringSchema,
  TransactionCanceledExceptionSchema,
  TransactionCommittedExceptionSchema,
  URISchema,
} from '../../components/schemas'
import { GettableobjectsModel } from './model'

export const gettableobjects = new Elysia()
  .model({
    ETagString: ETagStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetTableObjectsResponse: GetTableObjectsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ObjectSize: ObjectSizeSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PartitionObjects: PartitionObjectsSchema,
    PartitionValueString: PartitionValueStringSchema,
    PartitionValuesList: PartitionValuesListSchema,
    PartitionedTableObjectsList: PartitionedTableObjectsListSchema,
    ResourceNotReadyException: ResourceNotReadyExceptionSchema,
    TableObject: TableObjectSchema,
    TableObjectList: TableObjectListSchema,
    TokenString: TokenStringSchema,
    TransactionCanceledException: TransactionCanceledExceptionSchema,
    TransactionCommittedException: TransactionCommittedExceptionSchema,
    URI: URISchema,
  })
  .post('/GetTableObjects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GettableobjectsModel.GetTableObjectsQuery,
    headers: GettableobjectsModel.GetTableObjectsHeaders,
    body: GettableobjectsModel.GetTableObjectsBody,
    response: {
      200: 'GetTableObjectsResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'InvalidInputException',
      483: 'OperationTimeoutException',
      484: 'TransactionCommittedException',
      485: 'TransactionCanceledException',
      486: 'ResourceNotReadyException',
    },
    detail: {
      tags: [],
      description:
        'Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries.',
      operationId: 'GetTableObjects',
    },
  })
