import { Elysia, t } from 'elysia'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateFqdnConnectionRequestSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  FqdnConnectionSchema,
  FqdnConnectionTransportProtocolSchema,
  InboundFqdnSchema,
  PaginationMetaSchema,
  UpdateFqdnConnectionRequestSchema,
} from '../../components/schemas'
import { FqdnConnectionsModel } from './model'

export const fqdnConnections = new Elysia()
  .model({
    AnchorsiteOverride: AnchorsiteOverrideSchema,
    ConnectionRtcpSettings: ConnectionRtcpSettingsSchema,
    CreateFqdnConnectionRequest: CreateFqdnConnectionRequestSchema,
    DtmfType: DtmfTypeSchema,
    EncryptedMedia: EncryptedMediaSchema,
    FqdnConnection: FqdnConnectionSchema,
    FqdnConnectionTransportProtocol: FqdnConnectionTransportProtocolSchema,
    InboundFqdn: InboundFqdnSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateFqdnConnectionRequest: UpdateFqdnConnectionRequestSchema,
  })
  .get('/fqdn_connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: FqdnConnectionsModel.listFqdnConnectionsQuery,
    response: {
      200: FqdnConnectionsModel.listFqdnConnectionsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['FQDN Connections'],
      summary: 'List FQDN connections',
      description: 'Returns a list of your FQDN connections.',
      operationId: 'listFqdnConnections',
    },
  })
  .post('/fqdn_connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFqdnConnectionRequest',
    response: { 201: FqdnConnectionsModel.createFqdnConnectionResponse201, 422: t.Void() },
    detail: {
      tags: ['FQDN Connections'],
      summary: 'Create an FQDN connection',
      description: 'Creates a FQDN connection.',
      operationId: 'createFqdnConnection',
    },
  })
  .get('/fqdn_connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FqdnConnectionsModel.retrieveFqdnConnectionParams,
    response: {
      200: FqdnConnectionsModel.retrieveFqdnConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['FQDN Connections'],
      summary: 'Retrieve an FQDN connection',
      description: 'Retrieves the details of an existing FQDN connection.',
      operationId: 'retrieveFqdnConnection',
    },
  })
  .delete('/fqdn_connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FqdnConnectionsModel.deleteFqdnConnectionParams,
    response: {
      200: FqdnConnectionsModel.deleteFqdnConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['FQDN Connections'],
      summary: 'Delete an FQDN connection',
      description: 'Deletes an FQDN connection.',
      operationId: 'deleteFqdnConnection',
    },
  })
  .patch('/fqdn_connections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FqdnConnectionsModel.updateFqdnConnectionParams,
    body: 'UpdateFqdnConnectionRequest',
    response: {
      200: FqdnConnectionsModel.updateFqdnConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['FQDN Connections'],
      summary: 'Update an FQDN connection',
      description: 'Updates settings of an existing FQDN connection.',
      operationId: 'updateFqdnConnection',
    },
  })
