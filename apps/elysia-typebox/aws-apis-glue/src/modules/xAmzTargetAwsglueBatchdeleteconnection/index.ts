import { Elysia } from 'elysia'
import {
  BatchDeleteConnectionRequestSchema,
  BatchDeleteConnectionResponseSchema,
  CatalogIdStringSchema,
  DeleteConnectionNameListSchema,
  DescriptionStringSchema,
  ErrorByNameSchema,
  ErrorDetailSchema,
  InternalServiceExceptionSchema,
  NameStringSchema,
  NameStringListSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchdeleteconnectionModel } from './model'

export const xAmzTargetAwsglueBatchdeleteconnection = new Elysia()
  .model({
    BatchDeleteConnectionRequest: BatchDeleteConnectionRequestSchema,
    BatchDeleteConnectionResponse: BatchDeleteConnectionResponseSchema,
    CatalogIdString: CatalogIdStringSchema,
    DeleteConnectionNameList: DeleteConnectionNameListSchema,
    DescriptionString: DescriptionStringSchema,
    ErrorByName: ErrorByNameSchema,
    ErrorDetail: ErrorDetailSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    NameString: NameStringSchema,
    NameStringList: NameStringListSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchDeleteConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchdeleteconnectionModel.BatchDeleteConnectionHeaders,
    body: 'BatchDeleteConnectionRequest',
    response: {
      200: 'BatchDeleteConnectionResponse',
      480: 'InternalServiceException',
      481: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes a list of connection definitions from the Data Catalog.',
      operationId: 'BatchDeleteConnection',
    },
  })
