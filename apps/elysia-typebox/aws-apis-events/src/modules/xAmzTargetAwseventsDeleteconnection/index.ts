import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  ConnectionArnSchema,
  ConnectionNameSchema,
  ConnectionStateSchema,
  DeleteConnectionRequestSchema,
  DeleteConnectionResponseSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeleteconnectionModel } from './model'

export const xAmzTargetAwseventsDeleteconnection = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConnectionArn: ConnectionArnSchema,
    ConnectionName: ConnectionNameSchema,
    ConnectionState: ConnectionStateSchema,
    DeleteConnectionRequest: DeleteConnectionRequestSchema,
    DeleteConnectionResponse: DeleteConnectionResponseSchema,
    InternalException: InternalExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeleteConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeleteconnectionModel.DeleteConnectionHeaders,
    body: 'DeleteConnectionRequest',
    response: {
      200: 'DeleteConnectionResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
    },
    detail: { tags: [], description: 'Deletes a connection.', operationId: 'DeleteConnection' },
  })
