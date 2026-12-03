import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  DeleteColumnStatisticsForTableRequestSchema,
  DeleteColumnStatisticsForTableResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletecolumnstatisticsfortableModel } from './model'

export const xAmzTargetAwsglueDeletecolumnstatisticsfortable = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    DeleteColumnStatisticsForTableRequest: DeleteColumnStatisticsForTableRequestSchema,
    DeleteColumnStatisticsForTableResponse: DeleteColumnStatisticsForTableResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueDeletecolumnstatisticsfortableModel.DeleteColumnStatisticsForTableHeaders,
    body: 'DeleteColumnStatisticsForTableRequest',
    response: {
      200: 'DeleteColumnStatisticsForTableResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeleteTable</code>.</p>',
      operationId: 'DeleteColumnStatisticsForTable',
    },
  })
