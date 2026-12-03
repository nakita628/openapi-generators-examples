import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  ConnectionSchema,
  DeleteConnectionMessageSchema,
  DeleteConnectionResponseSchema,
  InvalidResourceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeleteconnectionModel } from './model'

export const xAmzTargetAmazondmsv20160101Deleteconnection = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    Connection: ConnectionSchema,
    DeleteConnectionMessage: DeleteConnectionMessageSchema,
    DeleteConnectionResponse: DeleteConnectionResponseSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101DeleteconnectionModel.DeleteConnectionHeaders,
    body: 'DeleteConnectionMessage',
    response: {
      200: 'DeleteConnectionResponse',
      480: 'AccessDeniedFault',
      481: 'ResourceNotFoundFault',
      482: 'InvalidResourceStateFault',
    },
    detail: {
      tags: [],
      description: 'Deletes the connection between a replication instance and an endpoint.',
      operationId: 'DeleteConnection',
    },
  })
