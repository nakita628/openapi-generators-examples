import { Elysia, t } from 'elysia'
import {
  ConnectionModelGetSchema,
  ConnectionModelPostSchema,
  RoutingAtomSchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    ConnectionModelGet: ConnectionModelGetSchema,
    ConnectionModelPost: ConnectionModelPostSchema,
    RoutingAtom: RoutingAtomSchema,
  })
  .get('/connections', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ConnectionsModel.get_connections_resourceHeaders,
    response: { 200: ConnectionsModel.get_connections_resourceResponse200, 403: t.Void() },
    detail: {
      tags: ['connections'],
      summary: 'Get all Connections',
      description:
        'Return the list of set up connections\n\n**Permission required:** edit_integrations',
      operationId: 'get_connections_resource',
    },
  })
  .post('/connections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConnectionsModel.post_connections_resourceHeaders,
    body: 'ConnectionModelPost',
    response: { 201: 'ConnectionModelGet', 403: t.Void() },
    detail: {
      tags: ['connections'],
      summary: 'Create connection',
      description:
        'Create a new connection bound to the given scope (can be a project or inbox)\n\n**Permission required:** edit_integrations',
      operationId: 'post_connections_resource',
    },
  })
  .get('/connections/:connection_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.get_connection_resourceParams,
    headers: ConnectionsModel.get_connection_resourceHeaders,
    response: { 200: 'ConnectionModelGet', 403: t.Void() },
    detail: {
      tags: ['connections'],
      summary: 'Get connection',
      description: 'Return the connection attributes\n\n**Permission required:** edit_integrations',
      operationId: 'get_connection_resource',
    },
  })
  .delete('/connections/:connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.delete_connection_resourceParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['connections'],
      summary: 'Delete a connection',
      description:
        'Delete the given connection.\n\n**WARNING** This will completely remove the connection, this is not recoverable\n\n**Permission required:** edit_integrations',
      operationId: 'delete_connection_resource',
    },
  })
  .patch('/connections/:connection_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.patch_connection_resourceParams,
    headers: ConnectionsModel.patch_connection_resourceHeaders,
    body: 'ConnectionModelPost',
    response: { 200: 'ConnectionModelGet', 403: t.Void() },
    detail: {
      tags: ['connections'],
      summary: 'Update connection',
      description: 'attributes\n\n**Permission required:** edit_integrations',
      operationId: 'patch_connection_resource',
    },
  })
