import { Elysia } from 'elysia'
import {
  BatchDeletePartitionRequestSchema,
  BatchDeletePartitionResponseSchema,
  BatchDeletePartitionValueListSchema,
  CatalogIdStringSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  ErrorDetailSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PartitionErrorSchema,
  PartitionErrorsSchema,
  PartitionValueListSchema,
  ValueStringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchdeletepartitionModel } from './model'

export const xAmzTargetAwsglueBatchdeletepartition = new Elysia()
  .model({
    BatchDeletePartitionRequest: BatchDeletePartitionRequestSchema,
    BatchDeletePartitionResponse: BatchDeletePartitionResponseSchema,
    BatchDeletePartitionValueList: BatchDeletePartitionValueListSchema,
    CatalogIdString: CatalogIdStringSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ErrorDetail: ErrorDetailSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PartitionError: PartitionErrorSchema,
    PartitionErrors: PartitionErrorsSchema,
    PartitionValueList: PartitionValueListSchema,
    ValueString: ValueStringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchDeletePartition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchdeletepartitionModel.BatchDeletePartitionHeaders,
    body: 'BatchDeletePartitionRequest',
    response: {
      200: 'BatchDeletePartitionResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes one or more partitions in a batch operation.',
      operationId: 'BatchDeletePartition',
    },
  })
