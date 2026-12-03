import { Elysia, t } from 'elysia'
import { ConnectionSchema } from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({ Connection: ConnectionSchema })
  .get('/Connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectionsModel.getConnectionsQuery,
    response: { 200: ConnectionsModel.getConnectionsResponse200 },
    detail: {
      tags: ['identity'],
      summary: 'Retrieves the connections for this user',
      description: 'Override the base server url that include version',
      operationId: 'getConnections',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/Connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.deleteConnectionParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['identity'],
      summary: 'Deletes a connection for this user (i.e. disconnect a tenant)',
      description: 'Override the base server url that include version',
      operationId: 'deleteConnection',
      security: [{ OAuth2: [] }],
    },
  })
