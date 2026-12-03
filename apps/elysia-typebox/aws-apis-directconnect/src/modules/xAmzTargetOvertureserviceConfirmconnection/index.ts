import { Elysia } from 'elysia'
import {
  ConfirmConnectionRequestSchema,
  ConfirmConnectionResponseSchema,
  ConnectionIdSchema,
  ConnectionStateSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceConfirmconnectionModel } from './model'

export const xAmzTargetOvertureserviceConfirmconnection = new Elysia()
  .model({
    ConfirmConnectionRequest: ConfirmConnectionRequestSchema,
    ConfirmConnectionResponse: ConfirmConnectionResponseSchema,
    ConnectionId: ConnectionIdSchema,
    ConnectionState: ConnectionStateSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
  })
  .post('/#X-Amz-Target=OvertureService.ConfirmConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceConfirmconnectionModel.ConfirmConnectionHeaders,
    body: 'ConfirmConnectionRequest',
    response: {
      200: 'ConfirmConnectionResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Confirms the creation of the specified hosted connection on an interconnect.</p> <p>Upon creation, the hosted connection is initially in the <code>Ordering</code> state, and remains in this state until the owner confirms creation of the hosted connection.</p>',
      operationId: 'ConfirmConnection',
    },
  })
