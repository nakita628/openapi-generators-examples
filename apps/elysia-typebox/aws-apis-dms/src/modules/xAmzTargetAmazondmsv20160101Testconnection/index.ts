import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  ConnectionSchema,
  InvalidResourceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  StringSchema,
  TestConnectionMessageSchema,
  TestConnectionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101TestconnectionModel } from './model'

export const xAmzTargetAmazondmsv20160101Testconnection = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    Connection: ConnectionSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    KMSKeyNotAccessibleFault: KMSKeyNotAccessibleFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    String: StringSchema,
    TestConnectionMessage: TestConnectionMessageSchema,
    TestConnectionResponse: TestConnectionResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.TestConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101TestconnectionModel.TestConnectionHeaders,
    body: 'TestConnectionMessage',
    response: {
      200: 'TestConnectionResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
      482: 'KMSKeyNotAccessibleFault',
      483: 'ResourceQuotaExceededFault',
      484: 'AccessDeniedFault',
    },
    detail: {
      tags: [],
      description: 'Tests the connection between the replication instance and the endpoint.',
      operationId: 'TestConnection',
    },
  })
