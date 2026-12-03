import { Elysia, t } from 'elysia'
import {
  AccessTokenSchema,
  AccessTokenAccessSchema,
  AccessTokenAuthorizationSchema,
  AccessTokenCertConfSchema,
  AddressClaimSetSchema,
  CertificateRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
  ClientScopeRepresentationSchema,
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  KeyStoreConfigSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  PermissionSchema,
  PolicyRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
  ScopeRepresentationSchema,
  UserConsentRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../../components/schemas'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    AccessTokenAccess: AccessTokenAccessSchema,
    AccessTokenAuthorization: AccessTokenAuthorizationSchema,
    AccessTokenCertConf: AccessTokenCertConfSchema,
    AddressClaimSet: AddressClaimSetSchema,
    CertificateRepresentation: CertificateRepresentationSchema,
    ClientRepresentation: ClientRepresentationSchema,
    ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentation:
      ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
    ClientScopeRepresentation: ClientScopeRepresentationSchema,
    CredentialRepresentation: CredentialRepresentationSchema,
    FederatedIdentityRepresentation: FederatedIdentityRepresentationSchema,
    GlobalRequestResult: GlobalRequestResultSchema,
    GroupRepresentation: GroupRepresentationSchema,
    KeyStoreConfig: KeyStoreConfigSchema,
    ManagementPermissionReference: ManagementPermissionReferenceSchema,
    MappingsRepresentation: MappingsRepresentationSchema,
    Permission: PermissionSchema,
    PolicyRepresentation: PolicyRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
    ResourceRepresentation: ResourceRepresentationSchema,
    ResourceServerRepresentation: ResourceServerRepresentationSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
    ScopeRepresentation: ScopeRepresentationSchema,
    UserConsentRepresentation: UserConsentRepresentationSchema,
    UserRepresentation: UserRepresentationSchema,
    UserSessionRepresentation: UserSessionRepresentationSchema,
  })
  .get('/:realm/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsParams,
    query: ClientsModel.getByRealmClientsQuery,
    response: { '2XX': ClientsModel.getByRealmClientsResponse2XX },
    detail: {
      tags: ['Clients'],
      summary:
        'Get clients belonging to the realm   Returns a list of clients belonging to the realm',
      operationId: 'getByRealmClients',
    },
  })
  .post('/:realm/clients', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsParams,
    body: 'ClientRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Create a new client   Client’s client_id must be unique!',
      operationId: 'postByRealmClients',
    },
  })
  .get('/:realm/clients/:id1/protocol-mappers/models/:id2', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ProtocolMappersModelsById2Params,
    response: { '2XX': 'ProtocolMapperRepresentation' },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
      operationId: 'getByRealmClientsById1ProtocolMappersModelsById2',
    },
  })
  .put('/:realm/clients/:id1/protocol-mappers/models/:id2', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putByRealmClientsById1ProtocolMappersModelsById2Params,
    body: 'ProtocolMapperRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      operationId: 'putByRealmClientsById1ProtocolMappersModelsById2',
    },
  })
  .delete('/:realm/clients/:id1/protocol-mappers/models/:id2', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1ProtocolMappersModelsById2Params,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      operationId: 'deleteByRealmClientsById1ProtocolMappersModelsById2',
    },
  })
  .get('/:realm/clients/:id1', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1Params,
    response: { '2XX': 'ClientRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Get representation of the client',
      operationId: 'getByRealmClientsById1',
    },
  })
  .put('/:realm/clients/:id1', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putByRealmClientsById1Params,
    body: 'ClientRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Update the client',
      operationId: 'putByRealmClientsById1',
    },
  })
  .delete('/:realm/clients/:id1', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1Params,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Delete the client',
      operationId: 'deleteByRealmClientsById1',
    },
  })
  .get('/:realm/clients/:id1/certificates/:attr', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1CertificatesByAttrParams,
    response: { '2XX': 'CertificateRepresentation' },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary: 'Get key info',
      operationId: 'getByRealmClientsById1CertificatesByAttr',
    },
  })
  .post('/:realm/clients/:id1/certificates/:attr/download', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1CertificatesByAttrDownloadParams,
    body: 'KeyStoreConfig',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary: 'Get a keystore file for the client, containing private key and public certificate',
      operationId: 'postByRealmClientsById1CertificatesByAttrDownload',
    },
  })
  .post('/:realm/clients/:id1/certificates/:attr/generate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1CertificatesByAttrGenerateParams,
    response: { '2XX': 'CertificateRepresentation' },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary: 'Generate a new certificate with new key pair',
      operationId: 'postByRealmClientsById1CertificatesByAttrGenerate',
    },
  })
  .post('/:realm/clients/:id1/certificates/:attr/generate-and-download', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1CertificatesByAttrGenerateAndDownloadParams,
    body: 'KeyStoreConfig',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary:
        'Generate a new keypair and certificate, and get the private key file   Generates a keypair and certificate and serves the private key in a specified keystore format.',
      operationId: 'postByRealmClientsById1CertificatesByAttrGenerateAndDownload',
    },
  })
  .post('/:realm/clients/:id1/certificates/:attr/upload', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1CertificatesByAttrUploadParams,
    response: { '2XX': 'CertificateRepresentation' },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary: 'Upload certificate and eventually private key',
      operationId: 'postByRealmClientsById1CertificatesByAttrUpload',
    },
  })
  .post('/:realm/clients/:id1/certificates/:attr/upload-certificate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1CertificatesByAttrUploadCertificateParams,
    response: { '2XX': 'CertificateRepresentation' },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary: 'Upload only certificate, not private key',
      operationId: 'postByRealmClientsById1CertificatesByAttrUploadCertificate',
    },
  })
  .get('/:realm/clients/:id1/client-secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ClientSecretParams,
    response: { '2XX': 'CredentialRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Get the client secret',
      operationId: 'getByRealmClientsById1ClientSecret',
    },
  })
  .post('/:realm/clients/:id1/client-secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1ClientSecretParams,
    response: { '2XX': 'CredentialRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Generate a new secret for the client',
      operationId: 'postByRealmClientsById1ClientSecret',
    },
  })
  .get('/:realm/clients/:id1/default-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1DefaultClientScopesParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1DefaultClientScopesResponse2XX },
    detail: {
      tags: ['Clients'],
      summary: 'Get default client scopes.',
      operationId: 'getByRealmClientsById1DefaultClientScopes',
    },
  })
  .put('/:realm/clients/:id1/default-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putByRealmClientsById1DefaultClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      operationId: 'putByRealmClientsById1DefaultClientScopesByClientScopeId',
    },
  })
  .delete('/:realm/clients/:id1/default-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1DefaultClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      operationId: 'deleteByRealmClientsById1DefaultClientScopesByClientScopeId',
    },
  })
  .get(
    '/:realm/clients/:id1/evaluate-scopes/generate-example-access-token',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ClientsModel.getByRealmClientsById1EvaluateScopesGenerateExampleAccessTokenParams,
      query: ClientsModel.getByRealmClientsById1EvaluateScopesGenerateExampleAccessTokenQuery,
      response: { '2XX': 'AccessToken' },
      detail: {
        tags: ['Clients'],
        summary: 'Create JSON with payload of example access token',
        operationId: 'getByRealmClientsById1EvaluateScopesGenerateExampleAccessToken',
      },
    },
  )
  .get('/:realm/clients/:id1/evaluate-scopes/protocol-mappers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1EvaluateScopesProtocolMappersParams,
    query: ClientsModel.getByRealmClientsById1EvaluateScopesProtocolMappersQuery,
    response: {
      '2XX': ClientsModel.getByRealmClientsById1EvaluateScopesProtocolMappersResponse2XX,
    },
    detail: {
      tags: ['Clients'],
      summary:
        'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
      operationId: 'getByRealmClientsById1EvaluateScopesProtocolMappers',
    },
  })
  .get(
    '/:realm/clients/:id1/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ClientsModel.getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdGrantedParams,
      query:
        ClientsModel.getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdGrantedQuery,
      response: {
        '2XX':
          ClientsModel.getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdGrantedResponse2XX,
      },
      detail: {
        tags: ['Clients'],
        summary:
          'Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.',
        operationId: 'getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdGranted',
      },
    },
  )
  .get(
    '/:realm/clients/:id1/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ClientsModel.getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdNotGrantedParams,
      query:
        ClientsModel.getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdNotGrantedQuery,
      response: {
        '2XX':
          ClientsModel.getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdNotGrantedResponse2XX,
      },
      detail: {
        tags: ['Clients'],
        summary:
          'Get roles, which this client doesn’t have scope for and can’t have them in the accessToken issued for him.',
        operationId: 'getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdNotGranted',
      },
    },
  )
  .get('/:realm/clients/:id1/installation/providers/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1InstallationProvidersByProviderIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      operationId: 'getByRealmClientsById1InstallationProvidersByProviderId',
    },
  })
  .get('/:realm/clients/:id1/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ManagementPermissionsParams,
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'getByRealmClientsById1ManagementPermissions',
    },
  })
  .put('/:realm/clients/:id1/management/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putByRealmClientsById1ManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'putByRealmClientsById1ManagementPermissions',
    },
  })
  .post('/:realm/clients/:id1/nodes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1NodesParams,
    body: ClientsModel.postByRealmClientsById1NodesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      summary:
        'Register a cluster node with the client   Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle  by sending registration request to Keycloak',
      operationId: 'postByRealmClientsById1Nodes',
    },
  })
  .delete('/:realm/clients/:id1/nodes/:node', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1NodesByNodeParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Unregister a cluster node from the client',
      operationId: 'deleteByRealmClientsById1NodesByNode',
    },
  })
  .get('/:realm/clients/:id1/offline-session-count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1OfflineSessionCountParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1OfflineSessionCountResponse2XX },
    detail: {
      tags: ['Clients'],
      summary:
        'Get application offline session count   Returns a number of offline user sessions associated with this client   {      "count": number  }',
      operationId: 'getByRealmClientsById1OfflineSessionCount',
    },
  })
  .get('/:realm/clients/:id1/offline-sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1OfflineSessionsParams,
    query: ClientsModel.getByRealmClientsById1OfflineSessionsQuery,
    response: { '2XX': ClientsModel.getByRealmClientsById1OfflineSessionsResponse2XX },
    detail: {
      tags: ['Clients'],
      summary:
        'Get offline sessions for client   Returns a list of offline user sessions associated with this client',
      operationId: 'getByRealmClientsById1OfflineSessions',
    },
  })
  .get('/:realm/clients/:id1/optional-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1OptionalClientScopesParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1OptionalClientScopesResponse2XX },
    detail: {
      tags: ['Clients'],
      summary: 'Get optional client scopes.',
      operationId: 'getByRealmClientsById1OptionalClientScopes',
    },
  })
  .put('/:realm/clients/:id1/optional-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putByRealmClientsById1OptionalClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      operationId: 'putByRealmClientsById1OptionalClientScopesByClientScopeId',
    },
  })
  .delete('/:realm/clients/:id1/optional-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1OptionalClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Clients'],
      operationId: 'deleteByRealmClientsById1OptionalClientScopesByClientScopeId',
    },
  })
  .post('/:realm/clients/:id1/protocol-mappers/add-models', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1ProtocolMappersAddModelsParams,
    body: ClientsModel.postByRealmClientsById1ProtocolMappersAddModelsBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      operationId: 'postByRealmClientsById1ProtocolMappersAddModels',
    },
  })
  .get('/:realm/clients/:id1/protocol-mappers/models', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ProtocolMappersModelsParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1ProtocolMappersModelsResponse2XX },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
      operationId: 'getByRealmClientsById1ProtocolMappersModels',
    },
  })
  .post('/:realm/clients/:id1/protocol-mappers/models', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1ProtocolMappersModelsParams,
    body: 'ProtocolMapperRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      operationId: 'postByRealmClientsById1ProtocolMappersModels',
    },
  })
  .get('/:realm/clients/:id1/protocol-mappers/protocol/:protocol', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ProtocolMappersProtocolByProtocolParams,
    response: {
      '2XX': ClientsModel.getByRealmClientsById1ProtocolMappersProtocolByProtocolResponse2XX,
    },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
      operationId: 'getByRealmClientsById1ProtocolMappersProtocolByProtocol',
    },
  })
  .post('/:realm/clients/:id1/push-revocation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1PushRevocationParams,
    response: { '2XX': 'GlobalRequestResult' },
    detail: {
      tags: ['Clients'],
      summary:
        'Push the client’s revocation policy to its admin URL   If the client has an admin URL, push revocation policy to it.',
      operationId: 'postByRealmClientsById1PushRevocation',
    },
  })
  .post('/:realm/clients/:id1/registration-access-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1RegistrationAccessTokenParams,
    response: { '2XX': 'ClientRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Generate a new registration access token for the client',
      operationId: 'postByRealmClientsById1RegistrationAccessToken',
    },
  })
  .get('/:realm/clients/:id1/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesParams,
    query: ClientsModel.getByRealmClientsById1RolesQuery,
    response: { '2XX': ClientsModel.getByRealmClientsById1RolesResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
      operationId: 'getByRealmClientsById1Roles',
    },
  })
  .post('/:realm/clients/:id1/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1RolesParams,
    body: 'RoleRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      operationId: 'postByRealmClientsById1Roles',
    },
  })
  .get('/:realm/clients/:id1/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesByRoleNameParams,
    response: { '2XX': 'RoleRepresentation' },
    detail: {
      tags: ['Roles'],
      summary: 'Get a role by name',
      operationId: 'getByRealmClientsById1RolesByRoleName',
    },
  })
  .put('/:realm/clients/:id1/roles/:role-name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putByRealmClientsById1RolesByRoleNameParams,
    body: 'RoleRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Update a role by name',
      operationId: 'putByRealmClientsById1RolesByRoleName',
    },
  })
  .delete('/:realm/clients/:id1/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1RolesByRoleNameParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Delete a role by name',
      operationId: 'deleteByRealmClientsById1RolesByRoleName',
    },
  })
  .get('/:realm/clients/:id1/roles/:role-name/composites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesByRoleNameCompositesParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1RolesByRoleNameCompositesResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Get composites of the role',
      operationId: 'getByRealmClientsById1RolesByRoleNameComposites',
    },
  })
  .post('/:realm/clients/:id1/roles/:role-name/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1RolesByRoleNameCompositesParams,
    body: ClientsModel.postByRealmClientsById1RolesByRoleNameCompositesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      operationId: 'postByRealmClientsById1RolesByRoleNameComposites',
    },
  })
  .delete('/:realm/clients/:id1/roles/:role-name/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1RolesByRoleNameCompositesParams,
    body: ClientsModel.deleteByRealmClientsById1RolesByRoleNameCompositesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Remove roles from the role’s composite',
      operationId: 'deleteByRealmClientsById1RolesByRoleNameComposites',
    },
  })
  .get('/:realm/clients/:id1/roles/:role-name/composites/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesByRoleNameCompositesClientsByClientParams,
    response: {
      '2XX': ClientsModel.getByRealmClientsById1RolesByRoleNameCompositesClientsByClientResponse2XX,
    },
    detail: {
      tags: ['Roles'],
      summary: 'An app-level roles for the specified app for the role’s composite',
      operationId: 'getByRealmClientsById1RolesByRoleNameCompositesClientsByClient',
    },
  })
  .get('/:realm/clients/:id1/roles/:role-name/composites/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesByRoleNameCompositesRealmParams,
    response: {
      '2XX': ClientsModel.getByRealmClientsById1RolesByRoleNameCompositesRealmResponse2XX,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get realm-level roles of the role’s composite',
      operationId: 'getByRealmClientsById1RolesByRoleNameCompositesRealm',
    },
  })
  .get('/:realm/clients/:id1/roles/:role-name/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesByRoleNameGroupsParams,
    query: ClientsModel.getByRealmClientsById1RolesByRoleNameGroupsQuery,
    response: { '2XX': ClientsModel.getByRealmClientsById1RolesByRoleNameGroupsResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Return List of Groups that have the specified role name',
      operationId: 'getByRealmClientsById1RolesByRoleNameGroups',
    },
  })
  .get('/:realm/clients/:id1/roles/:role-name/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesByRoleNameManagementPermissionsParams,
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      operationId: 'getByRealmClientsById1RolesByRoleNameManagementPermissions',
    },
  })
  .put('/:realm/clients/:id1/roles/:role-name/management/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putByRealmClientsById1RolesByRoleNameManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      operationId: 'putByRealmClientsById1RolesByRoleNameManagementPermissions',
    },
  })
  .get('/:realm/clients/:id1/roles/:role-name/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1RolesByRoleNameUsersParams,
    query: ClientsModel.getByRealmClientsById1RolesByRoleNameUsersQuery,
    response: { '2XX': ClientsModel.getByRealmClientsById1RolesByRoleNameUsersResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Return List of Users that have the specified role name',
      operationId: 'getByRealmClientsById1RolesByRoleNameUsers',
    },
  })
  .get('/:realm/clients/:id1/scope-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ScopeMappingsParams,
    response: { '2XX': 'MappingsRepresentation' },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      operationId: 'getByRealmClientsById1ScopeMappings',
    },
  })
  .get('/:realm/clients/:id1/scope-mappings/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ScopeMappingsClientsByClientParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1ScopeMappingsClientsByClientResponse2XX },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
      operationId: 'getByRealmClientsById1ScopeMappingsClientsByClient',
    },
  })
  .post('/:realm/clients/:id1/scope-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1ScopeMappingsClientsByClientParams,
    body: ClientsModel.postByRealmClientsById1ScopeMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Add client-level roles to the client’s scope',
      operationId: 'postByRealmClientsById1ScopeMappingsClientsByClient',
    },
  })
  .delete('/:realm/clients/:id1/scope-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1ScopeMappingsClientsByClientParams,
    body: ClientsModel.deleteByRealmClientsById1ScopeMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Remove client-level roles from the client’s scope.',
      operationId: 'deleteByRealmClientsById1ScopeMappingsClientsByClient',
    },
  })
  .get('/:realm/clients/:id1/scope-mappings/clients/:client/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ScopeMappingsClientsByClientAvailableParams,
    response: {
      '2XX': ClientsModel.getByRealmClientsById1ScopeMappingsClientsByClientAvailableResponse2XX,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary:
        'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
      operationId: 'getByRealmClientsById1ScopeMappingsClientsByClientAvailable',
    },
  })
  .get('/:realm/clients/:id1/scope-mappings/clients/:client/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ScopeMappingsClientsByClientCompositeParams,
    response: {
      '2XX': ClientsModel.getByRealmClientsById1ScopeMappingsClientsByClientCompositeResponse2XX,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary:
        'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
      operationId: 'getByRealmClientsById1ScopeMappingsClientsByClientComposite',
    },
  })
  .get('/:realm/clients/:id1/scope-mappings/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ScopeMappingsRealmParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1ScopeMappingsRealmResponse2XX },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles associated with the client’s scope',
      operationId: 'getByRealmClientsById1ScopeMappingsRealm',
    },
  })
  .post('/:realm/clients/:id1/scope-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postByRealmClientsById1ScopeMappingsRealmParams,
    body: ClientsModel.postByRealmClientsById1ScopeMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Add a set of realm-level roles to the client’s scope',
      operationId: 'postByRealmClientsById1ScopeMappingsRealm',
    },
  })
  .delete('/:realm/clients/:id1/scope-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteByRealmClientsById1ScopeMappingsRealmParams,
    body: ClientsModel.deleteByRealmClientsById1ScopeMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Remove a set of realm-level roles from the client’s scope',
      operationId: 'deleteByRealmClientsById1ScopeMappingsRealm',
    },
  })
  .get('/:realm/clients/:id1/scope-mappings/realm/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ScopeMappingsRealmAvailableParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1ScopeMappingsRealmAvailableResponse2XX },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles that are available to attach to this client’s scope',
      operationId: 'getByRealmClientsById1ScopeMappingsRealmAvailable',
    },
  })
  .get('/:realm/clients/:id1/scope-mappings/realm/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ScopeMappingsRealmCompositeParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1ScopeMappingsRealmCompositeResponse2XX },
    detail: {
      tags: ['Scope Mappings'],
      summary:
        'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
      operationId: 'getByRealmClientsById1ScopeMappingsRealmComposite',
    },
  })
  .get('/:realm/clients/:id1/service-account-user', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1ServiceAccountUserParams,
    response: { '2XX': 'UserRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Get a user dedicated to the service account',
      operationId: 'getByRealmClientsById1ServiceAccountUser',
    },
  })
  .get('/:realm/clients/:id1/session-count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1SessionCountParams,
    response: { '2XX': ClientsModel.getByRealmClientsById1SessionCountResponse2XX },
    detail: {
      tags: ['Clients'],
      summary:
        'Get application session count   Returns a number of user sessions associated with this client   {      "count": number  }',
      operationId: 'getByRealmClientsById1SessionCount',
    },
  })
  .get('/:realm/clients/:id1/test-nodes-available', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1TestNodesAvailableParams,
    response: { '2XX': 'GlobalRequestResult' },
    detail: {
      tags: ['Clients'],
      summary:
        "Test if registered cluster nodes are available   Tests availability by sending 'ping' request to all cluster nodes.",
      operationId: 'getByRealmClientsById1TestNodesAvailable',
    },
  })
  .get('/:realm/clients/:id1/user-sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getByRealmClientsById1UserSessionsParams,
    query: ClientsModel.getByRealmClientsById1UserSessionsQuery,
    response: { '2XX': ClientsModel.getByRealmClientsById1UserSessionsResponse2XX },
    detail: {
      tags: ['Clients'],
      summary:
        'Get user sessions for client   Returns a list of user sessions associated with this client',
      operationId: 'getByRealmClientsById1UserSessions',
    },
  })
