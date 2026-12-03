import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  ConnectionArnSchema,
  ConnectionNameSchema,
  ConnectionStateSchema,
  DeauthorizeConnectionRequestSchema,
  DeauthorizeConnectionResponseSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeauthorizeconnectionModel } from './model'

export const xAmzTargetAwseventsDeauthorizeconnection = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConnectionArn: ConnectionArnSchema,
    ConnectionName: ConnectionNameSchema,
    ConnectionState: ConnectionStateSchema,
    DeauthorizeConnectionRequest: DeauthorizeConnectionRequestSchema,
    DeauthorizeConnectionResponse: DeauthorizeConnectionResponseSchema,
    InternalException: InternalExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeauthorizeConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeauthorizeconnectionModel.DeauthorizeConnectionHeaders,
    body: 'DeauthorizeConnectionRequest',
    response: {
      200: 'DeauthorizeConnectionResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection.',
      operationId: 'DeauthorizeConnection',
    },
  })
