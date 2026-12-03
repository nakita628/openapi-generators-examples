import { Elysia } from 'elysia'
import {
  ConnectionSchema,
  ConnectionPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  StatusSchema,
  StatusPartialSchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    Connection: ConnectionSchema,
    ConnectionPartial: ConnectionPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    Status: StatusSchema,
    StatusPartial: StatusPartialSchema,
  })
  .get('/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectionsModel.connections_listQuery,
    response: {
      200: ConnectionsModel.connections_listResponse200,
      400: ConnectionsModel.connections_listResponse400,
      401: ConnectionsModel.connections_listResponse401,
      403: ConnectionsModel.connections_listResponse403,
    },
    detail: {
      tags: ['connections'],
      description: 'List all `connection`s.',
      operationId: 'connections_list',
    },
  })
  .get('/connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.connections_readParams,
    response: {
      200: 'Connection',
      401: ConnectionsModel.connections_readResponse401,
      403: ConnectionsModel.connections_readResponse403,
      404: ConnectionsModel.connections_readResponse404,
    },
    detail: {
      tags: ['connections'],
      description: 'Read a `connection`.',
      operationId: 'connections_read',
    },
  })
