import { Elysia } from 'elysia'
import {
  ConnectionStatusSchema,
  GetConnectionStatusRequestSchema,
  GetConnectionStatusResponseSchema,
  InternalServerErrorSchema,
  SessionTargetSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetconnectionstatusModel } from './model'

export const xAmzTargetAmazonssmGetconnectionstatus = new Elysia()
  .model({
    ConnectionStatus: ConnectionStatusSchema,
    GetConnectionStatusRequest: GetConnectionStatusRequestSchema,
    GetConnectionStatusResponse: GetConnectionStatusResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    SessionTarget: SessionTargetSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetConnectionStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetconnectionstatusModel.GetConnectionStatusHeaders,
    body: 'GetConnectionStatusRequest',
    response: { 200: 'GetConnectionStatusResponse', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        'Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections.',
      operationId: 'GetConnectionStatus',
    },
  })
