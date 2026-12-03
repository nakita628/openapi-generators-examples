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
} from '../../components/schemas'
import { ConnectionModel } from './model'

export const connection = new Elysia()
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
  })
  .get('/connection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectionModel.getConnectionQuery,
    response: { 200: ConnectionModel.getConnectionResponse200 },
    detail: {
      tags: [],
      summary: 'List connections (deprecated)',
      description:
        'Returns a list of connections without credentials. This endpoint is deprecated, use the /connections endpoint instead.',
      operationId: 'getConnection',
    },
  })
  .post('/connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectionModel.postConnectionBody,
    response: { 200: t.Void(), 400: ConnectionModel.postConnectionResponse400 },
    detail: {
      tags: [],
      summary: 'Add a connection (deprecated)',
      description:
        'Adds a connection for which you already have credentials. This endpoint is deprecated, use the /connections endpoint instead.',
      operationId: 'postConnection',
    },
  })
  .get('/connection/:connectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionModel.getConnectionByConnectionIdParams,
    query: ConnectionModel.getConnectionByConnectionIdQuery,
    response: {
      200: 'ConnectionFull',
      400: ConnectionModel.getConnectionByConnectionIdResponse400,
      404: ConnectionModel.getConnectionByConnectionIdResponse404,
      424: ConnectionModel.getConnectionByConnectionIdResponse424,
    },
    detail: {
      tags: [],
      summary: 'Get a connection (deprecated)',
      description:
        'Returns a specific connection with credentials. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
      operationId: 'getConnectionByConnectionId',
    },
  })
  .delete('/connection/:connectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionModel.deleteConnectionByConnectionIdParams,
    query: ConnectionModel.deleteConnectionByConnectionIdQuery,
    response: {
      200: ConnectionModel.deleteConnectionByConnectionIdResponse200,
      400: ConnectionModel.deleteConnectionByConnectionIdResponse400,
      404: ConnectionModel.deleteConnectionByConnectionIdResponse404,
    },
    detail: {
      tags: [],
      summary: 'Delete a connection (deprecated)',
      description:
        'Deletes a specific connection. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
      operationId: 'deleteConnectionByConnectionId',
    },
  })
  .post('/connection/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectionModel.postConnectionMetadataBody,
    response: {
      201: ConnectionModel.postConnectionMetadataResponse201,
      400: ConnectionModel.postConnectionMetadataResponse400,
    },
    detail: {
      tags: [],
      summary: 'Set connection metadata (deprecated)',
      description:
        'Set custom metadata for the connection or connections. If updating multiple connections pass in an array of connection ids instead of a string. This endpoint is deprecated, use the /connections/metadata endpoint instead.',
      operationId: 'postConnectionMetadata',
    },
  })
  .patch('/connection/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectionModel.patchConnectionMetadataBody,
    response: { 200: ConnectionModel.patchConnectionMetadataResponse200, 400: 'StdError' },
    detail: {
      tags: [],
      summary: 'Edit connection metadata (deprecated)',
      description:
        'Edit custom metadata for the connection or connections (only overrides specified properties, not the entire metadata). If updating multiple connections pass in an array of connection ids instead of a string. This endpoint is deprecated, use the /connections/metadata endpoint instead.',
      operationId: 'patchConnectionMetadata',
    },
  })
  .post('/connection/:connectionId/metadata', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionModel.postConnectionByConnectionIdMetadataParams,
    headers: ConnectionModel.postConnectionByConnectionIdMetadataHeaders,
    body: ConnectionModel.postConnectionByConnectionIdMetadataBody,
    response: { 201: t.Void(), 400: 'StdError' },
    detail: {
      tags: [],
      summary: 'Set connection metadata (deprecated)',
      description: 'Set custom metadata for the connection.',
      operationId: 'postConnectionByConnectionIdMetadata',
    },
  })
  .patch('/connection/:connectionId/metadata', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionModel.patchConnectionByConnectionIdMetadataParams,
    headers: ConnectionModel.patchConnectionByConnectionIdMetadataHeaders,
    body: ConnectionModel.patchConnectionByConnectionIdMetadataBody,
    response: {
      200: ConnectionModel.patchConnectionByConnectionIdMetadataResponse200,
      400: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Edit connection metadata (deprecated)',
      description:
        'Edit custom metadata for the connection (only overrides specified properties, not the entire metadata).',
      operationId: 'patchConnectionByConnectionIdMetadata',
    },
  })
