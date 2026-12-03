import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  DeleteColumnStatisticsForPartitionRequestSchema,
  DeleteColumnStatisticsForPartitionResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ValueStringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletecolumnstatisticsforpartitionModel } from './model'

export const xAmzTargetAwsglueDeletecolumnstatisticsforpartition = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    DeleteColumnStatisticsForPartitionRequest: DeleteColumnStatisticsForPartitionRequestSchema,
    DeleteColumnStatisticsForPartitionResponse: DeleteColumnStatisticsForPartitionResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ValueString: ValueStringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueDeletecolumnstatisticsforpartitionModel.DeleteColumnStatisticsForPartitionHeaders,
    body: 'DeleteColumnStatisticsForPartitionRequest',
    response: {
      200: 'DeleteColumnStatisticsForPartitionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Delete the partition column statistics of a column.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeletePartition</code>.</p>',
      operationId: 'DeleteColumnStatisticsForPartition',
    },
  })
