import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  ConflictExceptionSchema,
  DeletePartitionIndexRequestSchema,
  DeletePartitionIndexResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletepartitionindexModel } from './model'

export const xAmzTargetAwsglueDeletepartitionindex = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    ConflictException: ConflictExceptionSchema,
    DeletePartitionIndexRequest: DeletePartitionIndexRequestSchema,
    DeletePartitionIndexResponse: DeletePartitionIndexResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeletePartitionIndex', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletepartitionindexModel.DeletePartitionIndexHeaders,
    body: 'DeletePartitionIndexRequest',
    response: {
      200: 'DeletePartitionIndexResponse',
      480: 'InternalServiceException',
      481: 'OperationTimeoutException',
      482: 'InvalidInputException',
      483: 'EntityNotFoundException',
      484: 'ConflictException',
      485: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified partition index from an existing table.',
      operationId: 'DeletePartitionIndex',
    },
  })
