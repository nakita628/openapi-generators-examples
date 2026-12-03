import { t, type UnwrapSchema } from 'elysia'
import {
  ClientRepresentationSchema,
  ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
  ClientScopeRepresentationSchema,
  GroupRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RoleRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../../components/schemas'

export const ClientsModel = {
  getByRealmClientsParams: t.Object({ realm: t.String() }),
  getByRealmClientsQuery: t.Object({
    clientId: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.Boolean()),
    viewableOnly: t.Optional(t.Boolean()),
  }),
  getByRealmClientsResponse2XX: t.Array(ClientRepresentationSchema),
  postByRealmClientsParams: t.Object({ realm: t.String() }),
  getByRealmClientsById1ProtocolMappersModelsById2Params: t.Object({
    realm: t.String(),
    id1: t.String(),
    id2: t.String(),
  }),
  putByRealmClientsById1ProtocolMappersModelsById2Params: t.Object({
    realm: t.String(),
    id1: t.String(),
    id2: t.String(),
  }),
  deleteByRealmClientsById1ProtocolMappersModelsById2Params: t.Object({
    realm: t.String(),
    id1: t.String(),
    id2: t.String(),
  }),
  getByRealmClientsById1Params: t.Object({ realm: t.String(), id1: t.String() }),
  putByRealmClientsById1Params: t.Object({ realm: t.String(), id1: t.String() }),
  deleteByRealmClientsById1Params: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1CertificatesByAttrParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    attr: t.String(),
  }),
  postByRealmClientsById1CertificatesByAttrDownloadParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    attr: t.String(),
  }),
  postByRealmClientsById1CertificatesByAttrGenerateParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    attr: t.String(),
  }),
  postByRealmClientsById1CertificatesByAttrGenerateAndDownloadParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    attr: t.String(),
  }),
  postByRealmClientsById1CertificatesByAttrUploadParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    attr: t.String(),
  }),
  postByRealmClientsById1CertificatesByAttrUploadCertificateParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    attr: t.String(),
  }),
  getByRealmClientsById1ClientSecretParams: t.Object({ realm: t.String(), id1: t.String() }),
  postByRealmClientsById1ClientSecretParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1DefaultClientScopesParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1DefaultClientScopesResponse2XX: t.Array(ClientScopeRepresentationSchema),
  putByRealmClientsById1DefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    clientScopeId: t.String(),
  }),
  deleteByRealmClientsById1DefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    clientScopeId: t.String(),
  }),
  getByRealmClientsById1EvaluateScopesGenerateExampleAccessTokenParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1EvaluateScopesGenerateExampleAccessTokenQuery: t.Object({
    scope: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  }),
  getByRealmClientsById1EvaluateScopesProtocolMappersParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1EvaluateScopesProtocolMappersQuery: t.Object({
    scope: t.Optional(t.String()),
  }),
  getByRealmClientsById1EvaluateScopesProtocolMappersResponse2XX: t.Array(
    ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
  ),
  getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdGrantedParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    roleContainerId: t.String(),
  }),
  getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdGrantedQuery: t.Object({
    scope: t.Optional(t.String()),
  }),
  getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdGrantedResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdNotGrantedParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    roleContainerId: t.String(),
  }),
  getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdNotGrantedQuery: t.Object({
    scope: t.Optional(t.String()),
  }),
  getByRealmClientsById1EvaluateScopesScopeMappingsByRoleContainerIdNotGrantedResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientsById1InstallationProvidersByProviderIdParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    providerId: t.String(),
  }),
  getByRealmClientsById1ManagementPermissionsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  putByRealmClientsById1ManagementPermissionsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  postByRealmClientsById1NodesParams: t.Object({ realm: t.String(), id1: t.String() }),
  postByRealmClientsById1NodesBody: t.Object({}),
  deleteByRealmClientsById1NodesByNodeParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    node: t.String(),
  }),
  getByRealmClientsById1OfflineSessionCountParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1OfflineSessionCountResponse2XX: t.Object({}),
  getByRealmClientsById1OfflineSessionsParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1OfflineSessionsQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getByRealmClientsById1OfflineSessionsResponse2XX: t.Array(UserSessionRepresentationSchema),
  getByRealmClientsById1OptionalClientScopesParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1OptionalClientScopesResponse2XX: t.Array(ClientScopeRepresentationSchema),
  putByRealmClientsById1OptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    clientScopeId: t.String(),
  }),
  deleteByRealmClientsById1OptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    clientScopeId: t.String(),
  }),
  postByRealmClientsById1ProtocolMappersAddModelsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  postByRealmClientsById1ProtocolMappersAddModelsBody: t.Array(ProtocolMapperRepresentationSchema),
  getByRealmClientsById1ProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1ProtocolMappersModelsResponse2XX: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  postByRealmClientsById1ProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1ProtocolMappersProtocolByProtocolParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    protocol: t.String(),
  }),
  getByRealmClientsById1ProtocolMappersProtocolByProtocolResponse2XX: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  postByRealmClientsById1PushRevocationParams: t.Object({ realm: t.String(), id1: t.String() }),
  postByRealmClientsById1RegistrationAccessTokenParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1RolesParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1RolesQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String()),
  }),
  getByRealmClientsById1RolesResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmClientsById1RolesParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1RolesByRoleNameParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  putByRealmClientsById1RolesByRoleNameParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  deleteByRealmClientsById1RolesByRoleNameParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  getByRealmClientsById1RolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  getByRealmClientsById1RolesByRoleNameCompositesResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmClientsById1RolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  postByRealmClientsById1RolesByRoleNameCompositesBody: t.Array(RoleRepresentationSchema),
  deleteByRealmClientsById1RolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  deleteByRealmClientsById1RolesByRoleNameCompositesBody: t.Array(RoleRepresentationSchema),
  getByRealmClientsById1RolesByRoleNameCompositesClientsByClientParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
    client: t.String(),
  }),
  getByRealmClientsById1RolesByRoleNameCompositesClientsByClientResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientsById1RolesByRoleNameCompositesRealmParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  getByRealmClientsById1RolesByRoleNameCompositesRealmResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientsById1RolesByRoleNameGroupsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  getByRealmClientsById1RolesByRoleNameGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getByRealmClientsById1RolesByRoleNameGroupsResponse2XX: t.Array(GroupRepresentationSchema),
  getByRealmClientsById1RolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  putByRealmClientsById1RolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  getByRealmClientsById1RolesByRoleNameUsersParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    'role-name': t.String(),
  }),
  getByRealmClientsById1RolesByRoleNameUsersQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getByRealmClientsById1RolesByRoleNameUsersResponse2XX: t.Array(UserRepresentationSchema),
  getByRealmClientsById1ScopeMappingsParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1ScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  getByRealmClientsById1ScopeMappingsClientsByClientResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmClientsById1ScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  postByRealmClientsById1ScopeMappingsClientsByClientBody: t.Array(RoleRepresentationSchema),
  deleteByRealmClientsById1ScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  deleteByRealmClientsById1ScopeMappingsClientsByClientBody: t.Array(RoleRepresentationSchema),
  getByRealmClientsById1ScopeMappingsClientsByClientAvailableParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  getByRealmClientsById1ScopeMappingsClientsByClientAvailableResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientsById1ScopeMappingsClientsByClientCompositeParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  getByRealmClientsById1ScopeMappingsClientsByClientCompositeResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientsById1ScopeMappingsRealmParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1ScopeMappingsRealmResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmClientsById1ScopeMappingsRealmParams: t.Object({ realm: t.String(), id1: t.String() }),
  postByRealmClientsById1ScopeMappingsRealmBody: t.Array(RoleRepresentationSchema),
  deleteByRealmClientsById1ScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  deleteByRealmClientsById1ScopeMappingsRealmBody: t.Array(RoleRepresentationSchema),
  getByRealmClientsById1ScopeMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1ScopeMappingsRealmAvailableResponse2XX: t.Array(RoleRepresentationSchema),
  getByRealmClientsById1ScopeMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientsById1ScopeMappingsRealmCompositeResponse2XX: t.Array(RoleRepresentationSchema),
  getByRealmClientsById1ServiceAccountUserParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1SessionCountParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1SessionCountResponse2XX: t.Object({}),
  getByRealmClientsById1TestNodesAvailableParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1UserSessionsParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientsById1UserSessionsQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getByRealmClientsById1UserSessionsResponse2XX: t.Array(UserSessionRepresentationSchema),
} as const

export type ClientsModel = {
  [k in keyof typeof ClientsModel]: UnwrapSchema<(typeof ClientsModel)[k]>
}
