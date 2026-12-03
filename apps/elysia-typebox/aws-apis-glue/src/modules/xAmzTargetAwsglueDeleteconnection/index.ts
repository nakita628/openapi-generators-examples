import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  DeleteConnectionRequestSchema,
  DeleteConnectionResponseSchema,
  EntityNotFoundExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteconnectionModel } from './model'

export const xAmzTargetAwsglueDeleteconnection = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    DeleteConnectionRequest: DeleteConnectionRequestSchema,
    DeleteConnectionResponse: DeleteConnectionResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteconnectionModel.DeleteConnectionHeaders,
    body: 'DeleteConnectionRequest',
    response: {
      200: 'DeleteConnectionResponse',
      480: 'EntityNotFoundException',
      481: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes a connection from the Data Catalog.',
      operationId: 'DeleteConnection',
    },
  })
