import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  DeletePartitionRequestSchema,
  DeletePartitionResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ValueStringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletepartitionModel } from './model'

export const xAmzTargetAwsglueDeletepartition = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    DeletePartitionRequest: DeletePartitionRequestSchema,
    DeletePartitionResponse: DeletePartitionResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ValueString: ValueStringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeletePartition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletepartitionModel.DeletePartitionHeaders,
    body: 'DeletePartitionRequest',
    response: {
      200: 'DeletePartitionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified partition.',
      operationId: 'DeletePartition',
    },
  })
