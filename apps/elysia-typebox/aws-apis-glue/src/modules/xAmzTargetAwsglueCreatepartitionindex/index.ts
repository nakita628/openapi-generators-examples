import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  CatalogIdStringSchema,
  CreatePartitionIndexRequestSchema,
  CreatePartitionIndexResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  KeyListSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PartitionIndexSchema,
  ResourceNumberLimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreatepartitionindexModel } from './model'

export const xAmzTargetAwsglueCreatepartitionindex = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    CreatePartitionIndexRequest: CreatePartitionIndexRequestSchema,
    CreatePartitionIndexResponse: CreatePartitionIndexResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KeyList: KeyListSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PartitionIndex: PartitionIndexSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreatePartitionIndex', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreatepartitionindexModel.CreatePartitionIndexHeaders,
    body: 'CreatePartitionIndexRequest',
    response: {
      200: 'CreatePartitionIndexResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'EntityNotFoundException',
      483: 'ResourceNumberLimitExceededException',
      484: 'InternalServiceException',
      485: 'OperationTimeoutException',
      486: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Creates a specified partition index in an existing table.',
      operationId: 'CreatePartitionIndex',
    },
  })
