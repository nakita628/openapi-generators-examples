import { Elysia } from 'elysia'
import { ApiResponseSchema, ConnectionStatusSchema, TransferSchema } from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    ConnectionStatus: ConnectionStatusSchema,
    Transfer: TransferSchema,
  })
  .get('/connections', () => { throw new Error('Not implemented') }, {
    response: {
      200: ConnectionsModel.get_connectionsResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['connections'],
      summary: 'Get connections details',
      description:
        'Returns the active users and info about their current uploads/downloads. An authenticated SSH connection with no open SFTP, SCP or SSH command session is listed with protocol `SSH` and no command',
      operationId: 'get_connections',
    },
  })
  .delete('/connections/:connectionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.close_connectionParams,
    response: {
      200: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['connections'],
      summary: 'Close connection',
      description: 'Terminates an active connection',
      operationId: 'close_connection',
    },
  })
