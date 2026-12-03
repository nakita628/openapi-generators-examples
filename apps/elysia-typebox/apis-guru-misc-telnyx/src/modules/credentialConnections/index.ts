import { Elysia, t } from 'elysia'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateCredentialConnectionRequestSchema,
  CredentialConnectionSchema,
  CredentialInboundSchema,
  CredentialOutboundSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  UpdateCredentialConnectionRequestSchema,
} from '../../components/schemas'
import { CredentialConnectionsModel } from './model'

export const credentialConnections = new Elysia()
  .model({
    AnchorsiteOverride: AnchorsiteOverrideSchema,
    ConnectionRtcpSettings: ConnectionRtcpSettingsSchema,
    CreateCredentialConnectionRequest: CreateCredentialConnectionRequestSchema,
    CredentialConnection: CredentialConnectionSchema,
    CredentialInbound: CredentialInboundSchema,
    CredentialOutbound: CredentialOutboundSchema,
    DtmfType: DtmfTypeSchema,
    EncryptedMedia: EncryptedMediaSchema,
    OutboundVoiceProfileId: OutboundVoiceProfileIdSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateCredentialConnectionRequest: UpdateCredentialConnectionRequestSchema,
  })
  .get('/credential_connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CredentialConnectionsModel.listCredentialConnectionsQuery,
    response: {
      200: CredentialConnectionsModel.listCredentialConnectionsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Credential Connections'],
      summary: 'List credential connections',
      description: 'Returns a list of your credential connections.',
      operationId: 'listCredentialConnections',
    },
  })
  .post('/credential_connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCredentialConnectionRequest',
    response: {
      201: CredentialConnectionsModel.createCredentialConnectionResponse201,
      422: t.Void(),
    },
    detail: {
      tags: ['Credential Connections'],
      summary: 'Create a credential connection',
      description: 'Creates a credential connection.',
      operationId: 'createCredentialConnection',
    },
  })
  .get('/credential_connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CredentialConnectionsModel.retrieveCredentialConnectionParams,
    response: {
      200: CredentialConnectionsModel.retrieveCredentialConnectionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Credential Connections'],
      summary: 'Retrieve a credential connection',
      description: 'Retrieves the details of an existing credential connection.',
      operationId: 'retrieveCredentialConnection',
    },
  })
  .delete('/credential_connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CredentialConnectionsModel.deleteCredentialConnectionParams,
    response: {
      200: CredentialConnectionsModel.deleteCredentialConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Credential Connections'],
      summary: 'Delete a credential connection',
      description: 'Deletes an existing credential connection.',
      operationId: 'deleteCredentialConnection',
    },
  })
  .patch('/credential_connections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CredentialConnectionsModel.updateCredentialConnectionParams,
    body: 'UpdateCredentialConnectionRequest',
    response: {
      200: CredentialConnectionsModel.updateCredentialConnectionResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Credential Connections'],
      summary: 'Update a credential connection',
      description: 'Updates settings of an existing credential connection.',
      operationId: 'updateCredentialConnection',
    },
  })
