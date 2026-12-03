import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  RemoteConnectionSchema,
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionUpdateRequestSchema,
  RemoteConnectionsSchema,
} from '../../components/schemas'
import { RemotesModel } from './model'

export const remotes = new Elysia()
  .model({
    Error: ErrorSchema,
    RemoteConnection: RemoteConnectionSchema,
    RemoteConnectionCreationRequest: RemoteConnectionCreationRequestSchema,
    RemoteConnectionUpdateRequest: RemoteConnectionUpdateRequestSchema,
    RemoteConnections: RemoteConnectionsSchema,
  })
  .get('/remotes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RemotesModel.GetRemoteConnectionsQuery,
    headers: RemotesModel.GetRemoteConnectionsHeaders,
    response: { 200: 'RemoteConnections', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['RemoteConnections'],
      summary: 'List all remote connections',
      operationId: 'GetRemoteConnections',
    },
  })
  .post('/remotes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RemoteConnectionCreationRequest',
    response: { 201: 'RemoteConnection', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['RemoteConnections'],
      summary: 'Register a new remote connection',
      operationId: 'PostRemoteConnection',
    },
  })
  .get('/remotes/:remoteID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RemotesModel.GetRemoteConnectionByIDParams,
    headers: RemotesModel.GetRemoteConnectionByIDHeaders,
    response: { 200: 'RemoteConnection', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['RemoteConnections'],
      summary: 'Retrieve a remote connection',
      operationId: 'GetRemoteConnectionByID',
    },
  })
  .delete('/remotes/:remoteID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RemotesModel.DeleteRemoteConnectionByIDParams,
    headers: RemotesModel.DeleteRemoteConnectionByIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['RemoteConnections'],
      summary: 'Delete a remote connection',
      operationId: 'DeleteRemoteConnectionByID',
    },
  })
  .patch('/remotes/:remoteID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RemotesModel.PatchRemoteConnectionByIDParams,
    headers: RemotesModel.PatchRemoteConnectionByIDHeaders,
    body: 'RemoteConnectionUpdateRequest',
    response: { 200: 'RemoteConnection', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['RemoteConnections'],
      summary: 'Update a remote connection',
      operationId: 'PatchRemoteConnectionByID',
    },
  })
