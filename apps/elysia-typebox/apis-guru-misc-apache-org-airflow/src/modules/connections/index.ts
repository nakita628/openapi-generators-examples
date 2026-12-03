import { Elysia, t } from 'elysia'
import {
  CollectionInfoSchema,
  ConnectionSchema,
  ConnectionCollectionSchema,
  ConnectionCollectionItemSchema,
  ConnectionTestSchema,
  ErrorSchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    Connection: ConnectionSchema,
    ConnectionCollection: ConnectionCollectionSchema,
    ConnectionCollectionItem: ConnectionCollectionItemSchema,
    ConnectionTest: ConnectionTestSchema,
    Error: ErrorSchema,
  })
  .get('/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectionsModel.get_connectionsQuery,
    response: { 200: 'ConnectionCollection', 401: 'Error', 403: 'Error' },
    detail: { tags: ['Connection'], summary: 'List connections', operationId: 'get_connections' },
  })
  .post('/connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Connection',
    response: { 200: 'Connection', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Connection'],
      summary: 'Create a connection',
      operationId: 'post_connection',
    },
  })
  .post('/connections/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Connection',
    response: { 200: 'ConnectionTest', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Connection'],
      summary: 'Test a connection',
      description: 'Test a connection.\n\n*New in version 2.2.0*\n',
      operationId: 'test_connection',
    },
  })
  .get('/connections/:connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.get_connectionParams,
    response: { 200: 'Connection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['Connection'], summary: 'Get a connection', operationId: 'get_connection' },
  })
  .delete('/connections/:connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.delete_connectionParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Connection'],
      summary: 'Delete a connection',
      operationId: 'delete_connection',
    },
  })
  .patch('/connections/:connection_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.patch_connectionParams,
    query: ConnectionsModel.patch_connectionQuery,
    body: 'Connection',
    response: { 200: 'Connection', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Connection'],
      summary: 'Update a connection',
      operationId: 'patch_connection',
    },
  })
