import { Elysia, t } from 'elysia'
import {
  AllAuthCredentialsSchema,
  ApiKeyCredentialsSchema,
  AppCredentialsSchema,
  AppStoreCredentialsSchema,
  AppStoreCredentialsWithRawSchema,
  BasicApiCredentialsSchema,
  BillCredentialsSchema,
  BillCredentialsWithRawSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  CustomCredentialsSchema,
  EndUserSchema,
  JwtCredentialsSchema,
  OAuth1CredentialsSchema,
  OAuth1CredentialsWithRawSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2ClientCredentialsWithRawSchema,
  OAuth2CredentialsSchema,
  OAuth2CredentialsWithRawSchema,
  SignatureCredentialsSchema,
  StdErrorSchema,
  TagsSchema,
  TbaCredentialsSchema,
  TwoStepCredentialsSchema,
  UnauthCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    AllAuthCredentials: AllAuthCredentialsSchema,
    ApiKeyCredentials: ApiKeyCredentialsSchema,
    AppCredentials: AppCredentialsSchema,
    AppStoreCredentials: AppStoreCredentialsSchema,
    AppStoreCredentialsWithRaw: AppStoreCredentialsWithRawSchema,
    BasicApiCredentials: BasicApiCredentialsSchema,
    BillCredentials: BillCredentialsSchema,
    BillCredentialsWithRaw: BillCredentialsWithRawSchema,
    ConnectionEndUser: ConnectionEndUserSchema,
    ConnectionError: ConnectionErrorSchema,
    ConnectionFull: ConnectionFullSchema,
    CustomCredentials: CustomCredentialsSchema,
    EndUser: EndUserSchema,
    JwtCredentials: JwtCredentialsSchema,
    OAuth1Credentials: OAuth1CredentialsSchema,
    OAuth1CredentialsWithRaw: OAuth1CredentialsWithRawSchema,
    OAuth2ClientCredentials: OAuth2ClientCredentialsSchema,
    OAuth2ClientCredentialsWithRaw: OAuth2ClientCredentialsWithRawSchema,
    OAuth2Credentials: OAuth2CredentialsSchema,
    OAuth2CredentialsWithRaw: OAuth2CredentialsWithRawSchema,
    SignatureCredentials: SignatureCredentialsSchema,
    StdError: StdErrorSchema,
    Tags: TagsSchema,
    TbaCredentials: TbaCredentialsSchema,
    TwoStepCredentials: TwoStepCredentialsSchema,
    UnauthCredentials: UnauthCredentialsSchema,
    UnauthCredentialsWithType: UnauthCredentialsWithTypeSchema,
  })
  .get('/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectionsModel.getConnectionsQuery,
    response: { 200: ConnectionsModel.getConnectionsResponse200, 400: 'StdError' },
    detail: {
      tags: [],
      summary: 'List connections',
      description: 'Returns a list of connections without credentials',
      operationId: 'getConnections',
    },
  })
  .post('/connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectionsModel.postConnectionsBody,
    response: { 200: 'ConnectionFull', 400: 'StdError' },
    detail: {
      tags: [],
      summary: 'Upsert a connection',
      description: 'Upserts a connection for which you already have credentials.',
      operationId: 'postConnections',
    },
  })
  .get('/connections/:connectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.getConnectionsByConnectionIdParams,
    query: ConnectionsModel.getConnectionsByConnectionIdQuery,
    response: {
      200: 'ConnectionFull',
      400: 'StdError',
      404: 'StdError',
      424: ConnectionsModel.getConnectionsByConnectionIdResponse424,
    },
    detail: {
      tags: [],
      summary: 'Get a connection',
      description: 'Returns a specific connection with credentials',
      operationId: 'getConnectionsByConnectionId',
    },
  })
  .delete('/connections/:connectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.deleteConnectionsByConnectionIdParams,
    query: ConnectionsModel.deleteConnectionsByConnectionIdQuery,
    response: {
      200: ConnectionsModel.deleteConnectionsByConnectionIdResponse200,
      400: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Delete a connection',
      description: 'Deletes a specific connection',
      operationId: 'deleteConnectionsByConnectionId',
    },
  })
  .patch('/connections/:connectionId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.patchConnectionsByConnectionIdParams,
    query: ConnectionsModel.patchConnectionsByConnectionIdQuery,
    body: ConnectionsModel.patchConnectionsByConnectionIdBody,
    response: {
      200: ConnectionsModel.patchConnectionsByConnectionIdResponse200,
      400: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Edit a connection',
      description: 'Edit a connection',
      operationId: 'patchConnectionsByConnectionId',
    },
  })
  .post('/connections/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectionsModel.postConnectionsMetadataBody,
    response: {
      201: ConnectionsModel.postConnectionsMetadataResponse201,
      400: ConnectionsModel.postConnectionsMetadataResponse400,
    },
    detail: {
      tags: [],
      summary: 'Set connection metadata',
      description:
        'Set custom metadata for the connection or connections. If updating multiple connections pass in an array of connection ids instead of a string.',
      operationId: 'postConnectionsMetadata',
    },
  })
  .patch('/connections/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectionsModel.patchConnectionsMetadataBody,
    response: {
      200: ConnectionsModel.patchConnectionsMetadataResponse200,
      400: ConnectionsModel.patchConnectionsMetadataResponse400,
    },
    detail: {
      tags: [],
      summary: 'Edit connection metadata',
      description:
        'Edit custom metadata for the connection or connections (only overrides specified properties, not the entire metadata). If updating multiple connections pass in an array of connection ids instead of a string.',
      operationId: 'patchConnectionsMetadata',
    },
  })
  .post('/connections/:connectionId/tools/:name/calls', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.callToolParams,
    headers: ConnectionsModel.callToolHeaders,
    body: ConnectionsModel.callToolBody,
    response: {
      200: ConnectionsModel.callToolResponse200,
      400: t.Void(),
      401: 'StdError',
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Call a tool',
      description:
        'Calls an enabled tool synchronously and returns its JSON output directly.\nRequires the `environment:tools:call` scope.\n',
      operationId: 'callTool',
    },
  })
