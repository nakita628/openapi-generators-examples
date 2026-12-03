import { Elysia } from 'elysia'
import {
  ConnectionSchema,
  ConnectionLogSchema,
  ConnectionSourceSchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    Connection: ConnectionSchema,
    ConnectionLog: ConnectionLogSchema,
    ConnectionSource: ConnectionSourceSchema,
  })
  .get('/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectionsModel.getConnectionsQuery,
    response: { 200: ConnectionsModel.getConnectionsResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connections without a user',
      operationId: 'getConnections',
    },
  })
  .get('/connections/:id_connection/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.getConnectionsById_connectionLogsParams,
    query: ConnectionsModel.getConnectionsById_connectionLogsQuery,
    response: { 200: ConnectionsModel.getConnectionsById_connectionLogsResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      operationId: 'getConnectionsById_connectionLogs',
    },
  })
  .get('/connections/:id_connection/sources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.getConnectionsById_connectionSourcesParams,
    query: ConnectionsModel.getConnectionsById_connectionSourcesQuery,
    response: { 200: ConnectionsModel.getConnectionsById_connectionSourcesResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection sources',
      operationId: 'getConnectionsById_connectionSources',
    },
  })
  .put('/connections/:id_connection/sources/:id_source', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.putConnectionsById_connectionSourcesById_sourceParams,
    query: ConnectionsModel.putConnectionsById_connectionSourcesById_sourceQuery,
    body: ConnectionsModel.putConnectionsById_connectionSourcesById_sourceBody,
    response: { 200: 'ConnectionSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Update connection source',
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      operationId: 'putConnectionsById_connectionSourcesById_source',
    },
  })
  .post('/connections/:id_connection/sources/:id_source', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.postConnectionsById_connectionSourcesById_sourceParams,
    query: ConnectionsModel.postConnectionsById_connectionSourcesById_sourceQuery,
    body: ConnectionsModel.postConnectionsById_connectionSourcesById_sourceBody,
    response: { 200: 'ConnectionSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: '"',
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      operationId: 'postConnectionsById_connectionSourcesById_source',
    },
  })
  .delete('/connections/:id_connection/sources/:id_source', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.deleteConnectionsById_connectionSourcesById_sourceParams,
    query: ConnectionsModel.deleteConnectionsById_connectionSourcesById_sourceQuery,
    response: { 200: 'ConnectionSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Disable a connection source',
      description:
        'This will make it so the specified source will not be synchronized anymore.<br><br>',
      operationId: 'deleteConnectionsById_connectionSourcesById_source',
    },
  })
