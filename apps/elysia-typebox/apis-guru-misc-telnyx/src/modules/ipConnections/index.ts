import { Elysia, t } from 'elysia'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateInboundIpRequestSchema,
  CreateIpConnectionRequestSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  InboundIpSchema,
  IpConnectionSchema,
  OutboundIpSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  UpdateIpConnectionRequestSchema,
} from '../../components/schemas'
import { IpConnectionsModel } from './model'

export const ipConnections = new Elysia()
  .model({
    AnchorsiteOverride: AnchorsiteOverrideSchema,
    ConnectionRtcpSettings: ConnectionRtcpSettingsSchema,
    CreateInboundIpRequest: CreateInboundIpRequestSchema,
    CreateIpConnectionRequest: CreateIpConnectionRequestSchema,
    DtmfType: DtmfTypeSchema,
    EncryptedMedia: EncryptedMediaSchema,
    InboundIp: InboundIpSchema,
    IpConnection: IpConnectionSchema,
    OutboundIp: OutboundIpSchema,
    OutboundVoiceProfileId: OutboundVoiceProfileIdSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateIpConnectionRequest: UpdateIpConnectionRequestSchema,
  })
  .get('/ip_connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpConnectionsModel.listIpConnectionsQuery,
    response: {
      200: IpConnectionsModel.listIpConnectionsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['IP Connections'],
      summary: 'List Ip connections',
      description: 'Returns a list of your IP connections.',
      operationId: 'listIpConnections',
    },
  })
  .post('/ip_connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIpConnectionRequest',
    response: { 201: IpConnectionsModel.createIpConnectionResponse201, 422: t.Void() },
    detail: {
      tags: ['IP Connections'],
      summary: 'Create an Ip connection',
      description: 'Creates an IP connection.',
      operationId: 'createIpConnection',
    },
  })
  .get('/ip_connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpConnectionsModel.retrieveIpConnectionParams,
    response: {
      200: IpConnectionsModel.retrieveIpConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['IP Connections'],
      summary: 'Retrieve an Ip connection',
      description: 'Retrieves the details of an existing ip connection.',
      operationId: 'retrieveIpConnection',
    },
  })
  .delete('/ip_connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpConnectionsModel.deleteIpConnectionParams,
    response: {
      200: IpConnectionsModel.deleteIpConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['IP Connections'],
      summary: 'Delete an Ip connection',
      description: 'Deletes an existing IP connection.',
      operationId: 'deleteIpConnection',
    },
  })
  .patch('/ip_connections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpConnectionsModel.updateIpConnectionParams,
    body: 'UpdateIpConnectionRequest',
    response: {
      200: IpConnectionsModel.updateIpConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['IP Connections'],
      summary: 'Update an Ip connection',
      description: 'Updates settings of an existing IP connection.',
      operationId: 'updateIpConnection',
    },
  })
