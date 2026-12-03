import { Elysia, t } from 'elysia'
import {
  AnchorsiteOverrideSchema,
  ConnectionSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    AnchorsiteOverride: AnchorsiteOverrideSchema,
    Connection: ConnectionSchema,
    OutboundVoiceProfileId: OutboundVoiceProfileIdSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectionsModel.listConnectionsQuery,
    response: {
      200: ConnectionsModel.listConnectionsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Connections'],
      summary: 'List connections',
      description: 'Returns a list of your connections irrespective of type.',
      operationId: 'listConnections',
    },
  })
  .get('/connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.retrieveConnectionParams,
    response: {
      200: ConnectionsModel.retrieveConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Connections'],
      summary: 'Retrieve a connection',
      description:
        'Retrieves the high-level details of an existing connection. To retrieve specific authentication information, use the endpoint for the specific connection type.',
      operationId: 'retrieveConnection',
    },
  })
