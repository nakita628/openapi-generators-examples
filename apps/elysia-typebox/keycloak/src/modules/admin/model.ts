import { t, type UnwrapSchema } from 'elysia'
import {
  AbstractPolicyRepresentationSchema,
  AdminEventRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  ConfigPropertyRepresentationSchema,
  CredentialRepresentationSchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  MemberRepresentationSchema,
  OrganizationInvitationRepresentationSchema,
  OrganizationRepresentationSchema,
  PolicyProviderRepresentationSchema,
  PolicyRepresentationSchema,
  ProtocolMapperEvaluationRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceRepresentationSchema,
  RoleRepresentationSchema,
  ScopeRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../../components/schemas'

export const AdminModel = {
  getAdminRealmsQuery: t.Object({ briefRepresentation: t.Optional(t.Boolean({ default: false })) }),
  getAdminRealmsResponse200: t.Array(RealmRepresentationSchema),
  postAdminRealmsBody: t.File(),
  getAdminRealmsByRealmParams: t.Object({ realm: t.String() }),
  putAdminRealmsByRealmParams: t.Object({ realm: t.String() }),
  deleteAdminRealmsByRealmParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAdminEventsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAdminEventsQuery: t.Object({
    authClient: t.Optional(t.String()),
    authIpAddress: t.Optional(t.String()),
    authRealm: t.Optional(t.String()),
    authUser: t.Optional(t.String()),
    dateFrom: t.Optional(t.String()),
    dateTo: t.Optional(t.String()),
    direction: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    operationTypes: t.Optional(t.Array(t.String())),
    resourcePath: t.Optional(t.String()),
    resourceTypes: t.Optional(t.Array(t.String())),
  }),
  getAdminRealmsByRealmAdminEventsResponse200: t.Array(AdminEventRepresentationSchema),
  deleteAdminRealmsByRealmAdminEventsParams: t.Object({ realm: t.String() }),
  deleteAdminRealmsByRealmAttackDetectionBruteForceUsersParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAttackDetectionBruteForceUsersByUserIdParams: t.Object({
    realm: t.String(),
    userId: t.String(),
  }),
  getAdminRealmsByRealmAttackDetectionBruteForceUsersByUserIdResponse200: t.Record(
    t.String(),
    t.Unknown(),
  ),
  deleteAdminRealmsByRealmAttackDetectionBruteForceUsersByUserIdParams: t.Object({
    realm: t.String(),
    userId: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationAuthenticatorProvidersParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAuthenticationAuthenticatorProvidersResponse200: t.Array(
    t.Record(t.String(), t.Unknown()),
  ),
  getAdminRealmsByRealmAuthenticationClientAuthenticatorProvidersParams: t.Object({
    realm: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationClientAuthenticatorProvidersResponse200: t.Array(
    t.Record(t.String(), t.Unknown()),
  ),
  postAdminRealmsByRealmAuthenticationConfigParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAuthenticationConfigDescriptionByProviderIdParams: t.Object({
    realm: t.String(),
    providerId: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationConfigByIdParams: t.Object({
    realm: t.String(),
    id: t.String(),
  }),
  putAdminRealmsByRealmAuthenticationConfigByIdParams: t.Object({
    realm: t.String(),
    id: t.String(),
  }),
  deleteAdminRealmsByRealmAuthenticationConfigByIdParams: t.Object({
    realm: t.String(),
    id: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationExecutionsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAuthenticationExecutionsByExecutionIdParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  deleteAdminRealmsByRealmAuthenticationExecutionsByExecutionIdParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdConfigParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationExecutionsByExecutionIdConfigByIdParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
    id: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdLowerPriorityParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdRaisePriorityParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationFlowsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAuthenticationFlowsResponse200: t.Array(
    AuthenticationFlowRepresentationSchema,
  ),
  postAdminRealmsByRealmAuthenticationFlowsParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmAuthenticationFlowsByFlowAliasCopyParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationFlowsByFlowAliasCopyBody: t.Record(t.String(), t.String()),
  getAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsResponse200: t.Array(
    AuthenticationExecutionInfoRepresentationSchema,
  ),
  putAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionBody: t.Record(
    t.String(),
    t.Unknown(),
  ),
  postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsFlowParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsFlowBody: t.Record(
    t.String(),
    t.Unknown(),
  ),
  getAdminRealmsByRealmAuthenticationFlowsByFlowAliasParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  putAdminRealmsByRealmAuthenticationFlowsByFlowAliasParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  deleteAdminRealmsByRealmAuthenticationFlowsByFlowAliasParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationFormActionProvidersParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAuthenticationFormActionProvidersResponse200: t.Array(
    t.Record(t.String(), t.Unknown()),
  ),
  getAdminRealmsByRealmAuthenticationFormProvidersParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAuthenticationFormProvidersResponse200: t.Array(
    t.Record(t.String(), t.Unknown()),
  ),
  getAdminRealmsByRealmAuthenticationPerClientConfigDescriptionParams: t.Object({
    realm: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationPerClientConfigDescriptionResponse200: t.Record(
    t.String(),
    t.Array(ConfigPropertyRepresentationSchema),
  ),
  postAdminRealmsByRealmAuthenticationRegisterRequiredActionParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmAuthenticationRegisterRequiredActionBody: t.Record(t.String(), t.String()),
  getAdminRealmsByRealmAuthenticationRequiredActionsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmAuthenticationRequiredActionsResponse200: t.Array(
    RequiredActionProviderRepresentationSchema,
  ),
  getAdminRealmsByRealmAuthenticationRequiredActionsByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  putAdminRealmsByRealmAuthenticationRequiredActionsByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  deleteAdminRealmsByRealmAuthenticationRequiredActionsByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  putAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  deleteAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigDescriptionParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationRequiredActionsByAliasLowerPriorityParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  postAdminRealmsByRealmAuthenticationRequiredActionsByAliasRaisePriorityParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationUnregisteredRequiredActionsParams: t.Object({
    realm: t.String(),
  }),
  getAdminRealmsByRealmAuthenticationUnregisteredRequiredActionsResponse200: t.Array(
    t.Record(t.String(), t.String()),
  ),
  postAdminRealmsByRealmClientDescriptionConverterParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmClientDescriptionConverterBody: t.String(),
  getAdminRealmsByRealmClientPoliciesPoliciesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientPoliciesPoliciesQuery: t.Object({
    'include-global-policies': t.Optional(t.Boolean()),
  }),
  putAdminRealmsByRealmClientPoliciesPoliciesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientPoliciesProfilesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientPoliciesProfilesQuery: t.Object({
    'include-global-profiles': t.Optional(t.Boolean()),
  }),
  putAdminRealmsByRealmClientPoliciesProfilesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientRegistrationPolicyProvidersParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientRegistrationPolicyProvidersResponse200: t.Array(
    ComponentTypeRepresentationSchema,
  ),
  getAdminRealmsByRealmClientScopesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientScopesResponse200: t.Array(ClientScopeRepresentationSchema),
  postAdminRealmsByRealmClientScopesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  putAdminRealmsByRealmClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  deleteAdminRealmsByRealmClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersAddModelsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersAddModelsBody: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsResponse200: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    id: t.String(),
  }),
  putAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    id: t.String(),
  }),
  deleteAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    id: t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersProtocolByProtocolParams: t.Object(
    { realm: t.String(), 'client-scope-id': t.String(), protocol: t.String() },
  ),
  getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersProtocolByProtocolResponse200:
    t.Array(ProtocolMapperRepresentationSchema),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    client: t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    client: t.String(),
  }),
  postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    client: t.String(),
  }),
  deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientAvailableParams:
    t.Object({ realm: t.String(), 'client-scope-id': t.String(), client: t.String() }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientCompositeParams:
    t.Object({ realm: t.String(), 'client-scope-id': t.String(), client: t.String() }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientCompositeQuery:
    t.Object({ briefRepresentation: t.Optional(t.Boolean({ default: true })) }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientSessionStatsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientSessionStatsResponse200: t.Array(t.Record(t.String(), t.String())),
  getAdminRealmsByRealmClientTemplatesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientTemplatesResponse200: t.Array(ClientScopeRepresentationSchema),
  postAdminRealmsByRealmClientTemplatesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  putAdminRealmsByRealmClientTemplatesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  deleteAdminRealmsByRealmClientTemplatesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersAddModelsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersAddModelsBody: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsResponse200: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    id: t.String(),
  }),
  putAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    id: t.String(),
  }),
  deleteAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    id: t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersProtocolByProtocolParams:
    t.Object({ realm: t.String(), 'client-scope-id': t.String(), protocol: t.String() }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersProtocolByProtocolResponse200:
    t.Array(ProtocolMapperRepresentationSchema),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    client: t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
    client: t.String(),
  }),
  postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientParams:
    t.Object({ realm: t.String(), 'client-scope-id': t.String(), client: t.String() }),
  deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientAvailableParams:
    t.Object({ realm: t.String(), 'client-scope-id': t.String(), client: t.String() }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientCompositeParams:
    t.Object({ realm: t.String(), 'client-scope-id': t.String(), client: t.String() }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientCompositeQuery:
    t.Object({ briefRepresentation: t.Optional(t.Boolean({ default: true })) }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    'client-scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientTypesParams: t.Object({ realm: t.String() }),
  putAdminRealmsByRealmClientTypesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientsQuery: t.Object({
    clientId: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    q: t.Optional(t.String()),
    search: t.Optional(t.Boolean({ default: false })),
    viewableOnly: t.Optional(t.Boolean({ default: false })),
  }),
  getAdminRealmsByRealmClientsResponse200: t.Array(ClientRepresentationSchema),
  postAdminRealmsByRealmClientsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientsInitialAccessParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmClientsInitialAccessResponse200: t.Array(
    ClientInitialAccessPresentationSchema,
  ),
  postAdminRealmsByRealmClientsInitialAccessParams: t.Object({ realm: t.String() }),
  deleteAdminRealmsByRealmClientsInitialAccessByIdParams: t.Object({
    realm: t.String(),
    id: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerImportParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionQuery: t.Object({
    fields: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    permission: t.Optional(t.Boolean()),
    policyId: t.Optional(t.String()),
    resource: t.Optional(t.String()),
    resourceType: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionResponse200: t.Array(
    AbstractPolicyRepresentationSchema,
  ),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionBody: t.String(),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionEvaluateParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionProvidersParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionProvidersResponse200:
    t.Array(PolicyProviderRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionSearchParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionSearchQuery: t.Object({
    fields: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyQuery: t.Object({
    fields: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    permission: t.Optional(t.Boolean()),
    policyId: t.Optional(t.String()),
    resource: t.Optional(t.String()),
    resourceType: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyResponse200: t.Array(
    AbstractPolicyRepresentationSchema,
  ),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyBody: t.String(),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyEvaluateParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyProvidersParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyProvidersResponse200: t.Array(
    PolicyProviderRepresentationSchema,
  ),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicySearchParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicySearchQuery: t.Object({
    fields: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceQuery: t.Object({
    _id: t.Optional(t.String()),
    deep: t.Optional(t.Boolean()),
    exactName: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    matchingUri: t.Optional(t.Boolean()),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    type: t.Optional(t.String()),
    uri: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceResponse200: t.Array(
    ResourceRepresentationSchema,
  ),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceQuery: t.Object({
    _id: t.Optional(t.String()),
    deep: t.Optional(t.Boolean()),
    exactName: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    matchingUri: t.Optional(t.Boolean()),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    type: t.Optional(t.String()),
    uri: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceSearchParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceSearchQuery: t.Object({
    _id: t.Optional(t.String()),
    deep: t.Optional(t.Boolean()),
    exactName: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    matchingUri: t.Optional(t.Boolean()),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    owner: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    type: t.Optional(t.String()),
    uri: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'resource-id': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdQuery: t.Object({
    _id: t.Optional(t.String()),
    deep: t.Optional(t.Boolean()),
    exactName: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    matchingUri: t.Optional(t.Boolean()),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    type: t.Optional(t.String()),
    uri: t.Optional(t.String()),
  }),
  putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'resource-id': t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdQuery: t.Object({
    _id: t.Optional(t.String()),
    deep: t.Optional(t.Boolean()),
    exactName: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    matchingUri: t.Optional(t.Boolean()),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    type: t.Optional(t.String()),
    uri: t.Optional(t.String()),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), 'resource-id': t.String() }),
  deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdQuery: t.Object(
    {
      _id: t.Optional(t.String()),
      deep: t.Optional(t.Boolean()),
      exactName: t.Optional(t.Boolean()),
      first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      matchingUri: t.Optional(t.Boolean()),
      max: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
      ),
      name: t.Optional(t.String()),
      owner: t.Optional(t.String()),
      scope: t.Optional(t.String()),
      type: t.Optional(t.String()),
      uri: t.Optional(t.String()),
    },
  ),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdAttributesParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), 'resource-id': t.String() }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdAttributesQuery:
    t.Object({
      _id: t.Optional(t.String()),
      deep: t.Optional(t.Boolean()),
      exactName: t.Optional(t.Boolean()),
      first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      matchingUri: t.Optional(t.Boolean()),
      max: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
      ),
      name: t.Optional(t.String()),
      owner: t.Optional(t.String()),
      scope: t.Optional(t.String()),
      type: t.Optional(t.String()),
      uri: t.Optional(t.String()),
    }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdPermissionsParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), 'resource-id': t.String() }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdPermissionsQuery:
    t.Object({
      _id: t.Optional(t.String()),
      deep: t.Optional(t.Boolean()),
      exactName: t.Optional(t.Boolean()),
      first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      matchingUri: t.Optional(t.Boolean()),
      max: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
      ),
      name: t.Optional(t.String()),
      owner: t.Optional(t.String()),
      scope: t.Optional(t.String()),
      type: t.Optional(t.String()),
      uri: t.Optional(t.String()),
    }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdPermissionsResponse200:
    t.Array(PolicyRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdScopesParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), 'resource-id': t.String() }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdScopesQuery:
    t.Object({
      _id: t.Optional(t.String()),
      deep: t.Optional(t.Boolean()),
      exactName: t.Optional(t.Boolean()),
      first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      matchingUri: t.Optional(t.Boolean()),
      max: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
      ),
      name: t.Optional(t.String()),
      owner: t.Optional(t.String()),
      scope: t.Optional(t.String()),
      type: t.Optional(t.String()),
      uri: t.Optional(t.String()),
    }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdScopesResponse200:
    t.Array(ScopeRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
    scopeId: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeResponse200:
    t.Array(ScopeRepresentationSchema),
  postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeSearchParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeSearchQuery: t.Object({
    name: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeSearchResponse200:
    t.Array(ScopeRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'scope-id': t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'scope-id': t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'scope-id': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdPermissionsParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), 'scope-id': t.String() }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdPermissionsResponse200:
    t.Array(PolicyRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdResourcesParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), 'scope-id': t.String() }),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdResourcesResponse200:
    t.Array(ResourceRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerSettingsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidCertificatesByAttrParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    attr: t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrDownloadParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    attr: t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrGenerateParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    attr: t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrGenerateAndDownloadParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    attr: t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrUploadParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    attr: t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrUploadCertificateParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    attr: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidClientSecretParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidClientSecretParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidClientSecretRotatedParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidClientSecretRotatedParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidDefaultClientScopesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidDefaultClientScopesResponse200: t.Array(
    ClientScopeRepresentationSchema,
  ),
  putAdminRealmsByRealmClientsByClientUuidDefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    clientScopeId: t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidDefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    clientScopeId: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleAccessTokenParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleAccessTokenQuery: t.Object({
    audience: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleIdTokenParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleIdTokenQuery: t.Object({
    audience: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleSamlResponseParams: t.Object(
    { realm: t.String(), 'client-uuid': t.String() },
  ),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleSamlResponseQuery: t.Object({
    audience: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleUserinfoParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleUserinfoQuery: t.Object({
    scope: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleUserinfoResponse200:
    t.Object({}),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesProtocolMappersParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesProtocolMappersQuery: t.Object({
    scope: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesProtocolMappersResponse200: t.Array(
    ProtocolMapperEvaluationRepresentationSchema,
  ),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdGrantedParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), roleContainerId: t.String() }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdGrantedQuery:
    t.Object({ scope: t.Optional(t.String()) }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdGrantedResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdNotGrantedParams:
    t.Object({ realm: t.String(), 'client-uuid': t.String(), roleContainerId: t.String() }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdNotGrantedQuery:
    t.Object({ scope: t.Optional(t.String()) }),
  getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdNotGrantedResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidInstallationProvidersByProviderIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    providerId: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidManagementPermissionsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidManagementPermissionsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidNodesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidNodesBody: t.Record(t.String(), t.String()),
  deleteAdminRealmsByRealmClientsByClientUuidNodesByNodeParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    node: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidOfflineSessionCountParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidOfflineSessionCountResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  getAdminRealmsByRealmClientsByClientUuidOfflineSessionsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidOfflineSessionsQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
  }),
  getAdminRealmsByRealmClientsByClientUuidOfflineSessionsResponse200: t.Array(
    UserSessionRepresentationSchema,
  ),
  getAdminRealmsByRealmClientsByClientUuidOptionalClientScopesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidOptionalClientScopesResponse200: t.Array(
    ClientScopeRepresentationSchema,
  ),
  putAdminRealmsByRealmClientsByClientUuidOptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    clientScopeId: t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidOptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    clientScopeId: t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidProtocolMappersAddModelsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidProtocolMappersAddModelsBody: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  getAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsResponse200: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  postAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    id: t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    id: t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsByIdParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    id: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidProtocolMappersProtocolByProtocolParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    protocol: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidProtocolMappersProtocolByProtocolResponse200: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  postAdminRealmsByRealmClientsByClientUuidPushRevocationParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidRegistrationAccessTokenParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String({ default: '' })),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesResponse200: t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientsByClientUuidRolesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidRolesByRoleNameParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleNameParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesClientsByTargetClientUuidParams:
    t.Object({
      realm: t.String(),
      'client-uuid': t.String(),
      'role-name': t.String(),
      targetClientUuid: t.String(),
    }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesClientsByTargetClientUuidResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesRealmParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesRealmResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameGroupsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameGroupsResponse200:
    t.Array(GroupRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  putAdminRealmsByRealmClientsByClientUuidRolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameUsersParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameUsersQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
  }),
  getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameUsersResponse200:
    t.Array(UserRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    client: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    client: t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    client: t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientAvailableParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    client: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientCompositeParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
    client: t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  postAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmClientsByClientUuidServiceAccountUserParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidSessionCountParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidSessionCountResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  getAdminRealmsByRealmClientsByClientUuidTestNodesAvailableParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidUserSessionsParams: t.Object({
    realm: t.String(),
    'client-uuid': t.String(),
  }),
  getAdminRealmsByRealmClientsByClientUuidUserSessionsQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
  }),
  getAdminRealmsByRealmClientsByClientUuidUserSessionsResponse200: t.Array(
    UserSessionRepresentationSchema,
  ),
  getAdminRealmsByRealmComponentsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmComponentsQuery: t.Object({
    name: t.Optional(t.String()),
    parent: t.Optional(t.String()),
    providerId: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmComponentsResponse200: t.Array(ComponentRepresentationSchema),
  postAdminRealmsByRealmComponentsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmComponentsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  putAdminRealmsByRealmComponentsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  deleteAdminRealmsByRealmComponentsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  getAdminRealmsByRealmComponentsByIdSubComponentTypesParams: t.Object({
    realm: t.String(),
    id: t.String(),
  }),
  getAdminRealmsByRealmComponentsByIdSubComponentTypesQuery: t.Object({
    type: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmComponentsByIdSubComponentTypesResponse200: t.Array(
    ComponentTypeRepresentationSchema,
  ),
  getAdminRealmsByRealmCredentialRegistratorsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmCredentialRegistratorsResponse200: t.Array(t.String()),
  getAdminRealmsByRealmDefaultDefaultClientScopesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmDefaultDefaultClientScopesResponse200: t.Array(
    ClientScopeRepresentationSchema,
  ),
  putAdminRealmsByRealmDefaultDefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
  deleteAdminRealmsByRealmDefaultDefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
  getAdminRealmsByRealmDefaultGroupsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmDefaultGroupsResponse200: t.Array(GroupRepresentationSchema),
  putAdminRealmsByRealmDefaultGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    groupId: t.String(),
  }),
  deleteAdminRealmsByRealmDefaultGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    groupId: t.String(),
  }),
  getAdminRealmsByRealmDefaultOptionalClientScopesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmDefaultOptionalClientScopesResponse200: t.Array(
    ClientScopeRepresentationSchema,
  ),
  putAdminRealmsByRealmDefaultOptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
  deleteAdminRealmsByRealmDefaultOptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
  getAdminRealmsByRealmEventsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmEventsQuery: t.Object({
    client: t.Optional(t.String()),
    dateFrom: t.Optional(t.String()),
    dateTo: t.Optional(t.String()),
    direction: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ipAddress: t.Optional(t.String()),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
    type: t.Optional(t.Array(t.String())),
    user: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmEventsResponse200: t.Array(EventRepresentationSchema),
  deleteAdminRealmsByRealmEventsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmEventsConfigParams: t.Object({ realm: t.String() }),
  putAdminRealmsByRealmEventsConfigParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmGroupByPathByPathParams: t.Object({
    realm: t.String(),
    path: t.String({ pattern: '.*' }),
  }),
  getAdminRealmsByRealmGroupsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    exact: t.Optional(t.Boolean({ default: 'false' })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    populateHierarchy: t.Optional(t.Boolean({ default: true })),
    q: t.Optional(t.String()),
    search: t.Optional(t.String()),
    subGroupsCount: t.Optional(t.Boolean({ default: 'true' })),
  }),
  getAdminRealmsByRealmGroupsResponse200: t.Array(GroupRepresentationSchema),
  postAdminRealmsByRealmGroupsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmGroupsCountParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmGroupsCountQuery: t.Object({
    search: t.Optional(t.String()),
    top: t.Optional(t.Boolean({ default: false })),
  }),
  getAdminRealmsByRealmGroupsCountResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  getAdminRealmsByRealmGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  putAdminRealmsByRealmGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  deleteAdminRealmsByRealmGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdChildrenParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdChildrenQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: 'false' })),
    exact: t.Optional(t.Boolean()),
    first: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '0' }),
    ),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    search: t.Optional(t.String()),
    subGroupsCount: t.Optional(t.Boolean({ default: 'true' })),
  }),
  getAdminRealmsByRealmGroupsByGroupIdChildrenResponse200: t.Array(GroupRepresentationSchema),
  postAdminRealmsByRealmGroupsByGroupIdChildrenParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdManagementPermissionsParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  putAdminRealmsByRealmGroupsByGroupIdManagementPermissionsParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdMembersParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdMembersQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getAdminRealmsByRealmGroupsByGroupIdMembersResponse200: t.Array(UserRepresentationSchema),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
    'client-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
    'client-id': t.String(),
  }),
  postAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
    'client-id': t.String(),
  }),
  deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdAvailableParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
    'client-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdCompositeParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
    'client-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  postAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmBody: t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmBody: t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmIdentityProviderImportConfigParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmIdentityProviderImportConfigBody: t.Record(t.String(), t.Unknown()),
  postAdminRealmsByRealmIdentityProviderImportConfigResponse200: t.Record(t.String(), t.String()),
  getAdminRealmsByRealmIdentityProviderInstancesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmIdentityProviderInstancesQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    capability: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    realmOnly: t.Optional(t.Boolean()),
    search: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesResponse200: t.Array(
    IdentityProviderRepresentationSchema,
  ),
  postAdminRealmsByRealmIdentityProviderInstancesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  putAdminRealmsByRealmIdentityProviderInstancesByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  deleteAdminRealmsByRealmIdentityProviderInstancesByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasExportParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasExportQuery: t.Object({
    format: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasManagementPermissionsParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  putAdminRealmsByRealmIdentityProviderInstancesByAliasManagementPermissionsParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasMapperTypesParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasMappersParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasMappersResponse200: t.Array(
    IdentityProviderMapperRepresentationSchema,
  ),
  postAdminRealmsByRealmIdentityProviderInstancesByAliasMappersParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasMappersByIdParams: t.Object({
    realm: t.String(),
    alias: t.String(),
    id: t.String(),
  }),
  putAdminRealmsByRealmIdentityProviderInstancesByAliasMappersByIdParams: t.Object({
    realm: t.String(),
    alias: t.String(),
    id: t.String(),
  }),
  deleteAdminRealmsByRealmIdentityProviderInstancesByAliasMappersByIdParams: t.Object({
    realm: t.String(),
    alias: t.String(),
    id: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasReloadKeysParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderInstancesByAliasReloadKeysResponse200: t.Boolean(),
  getAdminRealmsByRealmIdentityProviderProvidersByProvider_idParams: t.Object({
    realm: t.String(),
    provider_id: t.String(),
  }),
  getAdminRealmsByRealmIdentityProviderProvidersByProvider_idResponse200: t.Object({}),
  postAdminRealmsByRealmIdentityProviderUploadCertificateParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmKeysParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmLocalizationParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmLocalizationResponse200: t.Array(t.String()),
  getAdminRealmsByRealmLocalizationByLocaleParams: t.Object({
    realm: t.String(),
    locale: t.String(),
  }),
  getAdminRealmsByRealmLocalizationByLocaleQuery: t.Object({
    useRealmDefaultLocaleFallback: t.Optional(t.Boolean()),
  }),
  getAdminRealmsByRealmLocalizationByLocaleResponse200: t.Record(t.String(), t.String()),
  postAdminRealmsByRealmLocalizationByLocaleParams: t.Object({
    realm: t.String(),
    locale: t.String(),
  }),
  postAdminRealmsByRealmLocalizationByLocaleBody: t.Record(t.String(), t.String()),
  deleteAdminRealmsByRealmLocalizationByLocaleParams: t.Object({
    realm: t.String(),
    locale: t.String(),
  }),
  getAdminRealmsByRealmLocalizationByLocaleByKeyParams: t.Object({
    realm: t.String(),
    key: t.String(),
    locale: t.String(),
  }),
  putAdminRealmsByRealmLocalizationByLocaleByKeyParams: t.Object({
    realm: t.String(),
    key: t.String(),
    locale: t.String(),
  }),
  deleteAdminRealmsByRealmLocalizationByLocaleByKeyParams: t.Object({
    realm: t.String(),
    key: t.String(),
    locale: t.String(),
  }),
  postAdminRealmsByRealmLogoutAllParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmOrganizationsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmOrganizationsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    exact: t.Optional(t.Boolean()),
    first: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '0' }),
    ),
    identityProvider: t.Optional(t.String()),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    q: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmOrganizationsResponse200: t.Array(OrganizationRepresentationSchema),
  postAdminRealmsByRealmOrganizationsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmOrganizationsCountParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmOrganizationsCountQuery: t.Object({
    exact: t.Optional(t.Boolean()),
    identityProvider: t.Optional(t.String()),
    q: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmOrganizationsCountResponse200: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
  }),
  getAdminRealmsByRealmOrganizationsMembersByMemberIdOrganizationsParams: t.Object({
    realm: t.String(),
    'member-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsMembersByMemberIdOrganizationsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmOrganizationsMembersByMemberIdOrganizationsResponse200: t.Array(
    OrganizationRepresentationSchema,
  ),
  getAdminRealmsByRealmOrganizationsByOrgIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  putAdminRealmsByRealmOrganizationsByOrgIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    exact: t.Optional(t.Boolean({ default: 'false' })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    populateHierarchy: t.Optional(t.Boolean({ default: false })),
    q: t.Optional(t.String()),
    search: t.Optional(t.String()),
    subGroupsCount: t.Optional(t.Boolean({ default: false })),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsResponse200: t.Array(GroupRepresentationSchema),
  postAdminRealmsByRealmOrganizationsByOrgIdGroupsParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsGroupByPathByPathParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    path: t.String({ pattern: '.*' }),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsGroupByPathByPathQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    subGroupsCount: t.Optional(t.Boolean({ default: false })),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdQuery: t.Object({
    subGroupsCount: t.Optional(t.Boolean({ default: false })),
  }),
  putAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenQuery: t.Object({
    exact: t.Optional(t.Boolean()),
    first: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '0' }),
    ),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    search: t.Optional(t.String()),
    subGroupsCount: t.Optional(t.Boolean()),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenResponse200:
    t.Array(GroupRepresentationSchema),
  postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersResponse200: t.Array(
    MemberRepresentationSchema,
  ),
  putAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersByUserIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
    userId: t.String(),
  }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersByUserIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
    userId: t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdParams:
    t.Object({
      realm: t.String(),
      'org-id': t.String(),
      'group-id': t.String(),
      'client-id': t.String(),
    }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdParams:
    t.Object({
      realm: t.String(),
      'org-id': t.String(),
      'group-id': t.String(),
      'client-id': t.String(),
    }),
  postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdParams:
    t.Object({
      realm: t.String(),
      'org-id': t.String(),
      'group-id': t.String(),
      'client-id': t.String(),
    }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdAvailableParams:
    t.Object({
      realm: t.String(),
      'org-id': t.String(),
      'group-id': t.String(),
      'client-id': t.String(),
    }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdCompositeParams:
    t.Object({
      realm: t.String(),
      'org-id': t.String(),
      'group-id': t.String(),
      'client-id': t.String(),
    }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdCompositeQuery:
    t.Object({ briefRepresentation: t.Optional(t.Boolean({ default: true })) }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'group-id': t.String(),
  }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmAvailableParams:
    t.Object({ realm: t.String(), 'org-id': t.String(), 'group-id': t.String() }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmCompositeParams:
    t.Object({ realm: t.String(), 'org-id': t.String(), 'group-id': t.String() }),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmCompositeQuery: t.Object(
    { briefRepresentation: t.Optional(t.Boolean({ default: true })) },
  ),
  getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersResponse200: t.Array(
    IdentityProviderRepresentationSchema,
  ),
  postAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersBody: t.String(),
  getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    alias: t.String(),
  }),
  putAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    alias: t.String(),
  }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasGroupsParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    alias: t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    exact: t.Optional(t.Boolean({ default: 'false' })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    q: t.Optional(t.String()),
    search: t.Optional(t.String()),
    subGroupsCount: t.Optional(t.Boolean({ default: false })),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasGroupsResponse200:
    t.Array(GroupRepresentationSchema),
  getAdminRealmsByRealmOrganizationsByOrgIdInvitationsParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdInvitationsQuery: t.Object({
    email: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    firstName: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String()),
    status: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdInvitationsResponse200: t.Array(
    OrganizationInvitationRepresentationSchema,
  ),
  getAdminRealmsByRealmOrganizationsByOrgIdInvitationsByIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    id: t.String(),
  }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdInvitationsByIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    id: t.String(),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdInvitationsByIdResendParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    id: t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    exact: t.Optional(t.Boolean()),
    first: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '0' }),
    ),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    membershipType: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersResponse200: t.Array(MemberRepresentationSchema),
  postAdminRealmsByRealmOrganizationsByOrgIdMembersParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdMembersBody: t.String(),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersCountParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersCountResponse200: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteExistingUserParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteExistingUserBody: t.Object({
    id: t.Optional(t.String()),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteUserParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteUserQuery: t.Object({
    client_id: t.Optional(t.String()),
  }),
  postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteUserBody: t.Object({
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'member-id': t.String(),
  }),
  deleteAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'member-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdGroupsParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'member-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdGroupsResponse200:
    t.Array(GroupRepresentationSchema),
  putAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdMembershipTypeParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'member-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdOrganizationsParams: t.Object({
    realm: t.String(),
    'org-id': t.String(),
    'member-id': t.String(),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdOrganizationsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdOrganizationsResponse200: t.Array(
    OrganizationRepresentationSchema,
  ),
  postAdminRealmsByRealmPartialExportParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmPartialExportQuery: t.Object({
    exportClients: t.Optional(t.Boolean()),
    exportGroupsAndRoles: t.Optional(t.Boolean()),
  }),
  postAdminRealmsByRealmPartialImportParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmPartialImportBody: t.File(),
  postAdminRealmsByRealmPartialImportResponse200: t.Object({}),
  postAdminRealmsByRealmPushRevocationParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmRolesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmRolesQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String({ default: '' })),
  }),
  getAdminRealmsByRealmRolesResponse200: t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmRolesParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmRolesByIdByRoleIdParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  putAdminRealmsByRealmRolesByIdByRoleIdParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  deleteAdminRealmsByRealmRolesByIdByRoleIdParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  getAdminRealmsByRealmRolesByIdByRoleIdCompositesParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  getAdminRealmsByRealmRolesByIdByRoleIdCompositesQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmRolesByIdByRoleIdCompositesResponse200: t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmRolesByIdByRoleIdCompositesParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  postAdminRealmsByRealmRolesByIdByRoleIdCompositesBody: t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmRolesByIdByRoleIdCompositesParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  deleteAdminRealmsByRealmRolesByIdByRoleIdCompositesBody: t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmRolesByIdByRoleIdCompositesClientsByClientUuidParams: t.Object({
    realm: t.String(),
    clientUuid: t.String(),
    'role-id': t.String(),
  }),
  getAdminRealmsByRealmRolesByIdByRoleIdCompositesClientsByClientUuidResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmRolesByIdByRoleIdCompositesRealmParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  getAdminRealmsByRealmRolesByIdByRoleIdCompositesRealmResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmRolesByIdByRoleIdManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  putAdminRealmsByRealmRolesByIdByRoleIdManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-id': t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  putAdminRealmsByRealmRolesByRoleNameParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  deleteAdminRealmsByRealmRolesByRoleNameParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameCompositesResponse200: t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  postAdminRealmsByRealmRolesByRoleNameCompositesBody: t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmRolesByRoleNameCompositesParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  deleteAdminRealmsByRealmRolesByRoleNameCompositesBody: t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmRolesByRoleNameCompositesClientsByTargetClientUuidParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
    targetClientUuid: t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameCompositesClientsByTargetClientUuidResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmRolesByRoleNameCompositesRealmParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameCompositesRealmResponse200: t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmRolesByRoleNameGroupsParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
  }),
  getAdminRealmsByRealmRolesByRoleNameGroupsResponse200: t.Array(GroupRepresentationSchema),
  getAdminRealmsByRealmRolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  putAdminRealmsByRealmRolesByRoleNameManagementPermissionsParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameUsersParams: t.Object({
    realm: t.String(),
    'role-name': t.String(),
  }),
  getAdminRealmsByRealmRolesByRoleNameUsersQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '100' }),
    ),
  }),
  getAdminRealmsByRealmRolesByRoleNameUsersResponse200: t.Array(UserRepresentationSchema),
  deleteAdminRealmsByRealmSessionsBySessionParams: t.Object({
    realm: t.String(),
    session: t.String(),
  }),
  deleteAdminRealmsByRealmSessionsBySessionQuery: t.Object({
    isOffline: t.Optional(t.Boolean({ default: false })),
  }),
  postAdminRealmsByRealmTestSMTPConnectionParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmTestSMTPConnectionBody: t.Record(t.String(), t.String()),
  getAdminRealmsByRealmUsersParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmUsersQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
    email: t.Optional(t.String()),
    emailVerified: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    exact: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    firstName: t.Optional(t.String()),
    idpAlias: t.Optional(t.String()),
    idpUserId: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    q: t.Optional(t.String()),
    search: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmUsersResponse200: t.Array(UserRepresentationSchema),
  postAdminRealmsByRealmUsersParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmUsersManagementPermissionsParams: t.Object({ realm: t.String() }),
  putAdminRealmsByRealmUsersManagementPermissionsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmUsersCountParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmUsersCountQuery: t.Object({
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
    email: t.Optional(t.String()),
    emailVerified: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    exact: t.Optional(t.Boolean()),
    firstName: t.Optional(t.String()),
    idpAlias: t.Optional(t.String()),
    idpUserId: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    q: t.Optional(t.String()),
    search: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmUsersCountResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getAdminRealmsByRealmUsersProfileParams: t.Object({ realm: t.String() }),
  putAdminRealmsByRealmUsersProfileParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmUsersProfileMetadataParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmUsersByUserIdParams: t.Object({ realm: t.String(), 'user-id': t.String() }),
  getAdminRealmsByRealmUsersByUserIdQuery: t.Object({
    userProfileMetadata: t.Optional(t.Boolean()),
  }),
  putAdminRealmsByRealmUsersByUserIdParams: t.Object({ realm: t.String(), 'user-id': t.String() }),
  deleteAdminRealmsByRealmUsersByUserIdParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdConfiguredUserStorageCredentialTypesParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdConfiguredUserStorageCredentialTypesResponse200: t.Array(
    t.String(),
  ),
  getAdminRealmsByRealmUsersByUserIdConsentsParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdConsentsResponse200: t.Array(t.Record(t.String(), t.Unknown())),
  deleteAdminRealmsByRealmUsersByUserIdConsentsByClientParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    client: t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdCredentialsParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdCredentialsResponse200: t.Array(CredentialRepresentationSchema),
  deleteAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    credentialId: t.String(),
  }),
  postAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdMoveAfterByNewPreviousCredentialIdParams:
    t.Object({
      realm: t.String(),
      'user-id': t.String(),
      credentialId: t.String(),
      newPreviousCredentialId: t.String(),
    }),
  postAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdMoveToFirstParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    credentialId: t.String(),
  }),
  putAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdUserLabelParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    credentialId: t.String(),
  }),
  putAdminRealmsByRealmUsersByUserIdDisableCredentialTypesParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  putAdminRealmsByRealmUsersByUserIdDisableCredentialTypesBody: t.Array(t.String()),
  putAdminRealmsByRealmUsersByUserIdExecuteActionsEmailParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  putAdminRealmsByRealmUsersByUserIdExecuteActionsEmailQuery: t.Object({
    client_id: t.Optional(t.String()),
    lifespan: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    redirect_uri: t.Optional(t.String()),
  }),
  putAdminRealmsByRealmUsersByUserIdExecuteActionsEmailBody: t.Array(t.String()),
  getAdminRealmsByRealmUsersByUserIdFederatedIdentityParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdFederatedIdentityResponse200: t.Array(
    FederatedIdentityRepresentationSchema,
  ),
  postAdminRealmsByRealmUsersByUserIdFederatedIdentityByProviderParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    provider: t.String(),
  }),
  deleteAdminRealmsByRealmUsersByUserIdFederatedIdentityByProviderParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    provider: t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdGroupsParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdGroupsQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    search: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmUsersByUserIdGroupsResponse200: t.Array(GroupRepresentationSchema),
  getAdminRealmsByRealmUsersByUserIdGroupsCountParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdGroupsCountQuery: t.Object({ search: t.Optional(t.String()) }),
  getAdminRealmsByRealmUsersByUserIdGroupsCountResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  putAdminRealmsByRealmUsersByUserIdGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    groupId: t.String(),
  }),
  deleteAdminRealmsByRealmUsersByUserIdGroupsByGroupIdParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    groupId: t.String(),
  }),
  postAdminRealmsByRealmUsersByUserIdImpersonationParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  postAdminRealmsByRealmUsersByUserIdImpersonationResponse200: t.Record(t.String(), t.Unknown()),
  postAdminRealmsByRealmUsersByUserIdLogoutParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdOfflineSessionsByClientUuidParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    clientUuid: t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdOfflineSessionsByClientUuidResponse200: t.Array(
    UserSessionRepresentationSchema,
  ),
  putAdminRealmsByRealmUsersByUserIdResetPasswordParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  putAdminRealmsByRealmUsersByUserIdResetPasswordEmailParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  putAdminRealmsByRealmUsersByUserIdResetPasswordEmailQuery: t.Object({
    client_id: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    'client-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdResponse200:
    t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    'client-id': t.String(),
  }),
  postAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdBody:
    t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    'client-id': t.String(),
  }),
  deleteAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdBody:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdAvailableParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    'client-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdCompositeParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
    'client-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmResponse200: t.Array(RoleRepresentationSchema),
  postAdminRealmsByRealmUsersByUserIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  postAdminRealmsByRealmUsersByUserIdRoleMappingsRealmBody: t.Array(RoleRepresentationSchema),
  deleteAdminRealmsByRealmUsersByUserIdRoleMappingsRealmParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  deleteAdminRealmsByRealmUsersByUserIdRoleMappingsRealmBody: t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmAvailableResponse200:
    t.Array(RoleRepresentationSchema),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmCompositeQuery: t.Object({
    briefRepresentation: t.Optional(t.Boolean({ default: true })),
  }),
  getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmCompositeResponse200:
    t.Array(RoleRepresentationSchema),
  putAdminRealmsByRealmUsersByUserIdSendVerifyEmailParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  putAdminRealmsByRealmUsersByUserIdSendVerifyEmailQuery: t.Object({
    client_id: t.Optional(t.String()),
    lifespan: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    redirect_uri: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmUsersByUserIdSessionsParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdSessionsResponse200: t.Array(UserSessionRepresentationSchema),
  getAdminRealmsByRealmUsersByUserIdUnmanagedAttributesParams: t.Object({
    realm: t.String(),
    'user-id': t.String(),
  }),
  getAdminRealmsByRealmUsersByUserIdUnmanagedAttributesResponse200: t.Record(
    t.String(),
    t.Array(t.String()),
  ),
  getAdminRealmsByRealmWorkflowsParams: t.Object({ realm: t.String() }),
  getAdminRealmsByRealmWorkflowsQuery: t.Object({
    exact: t.Optional(t.Boolean()),
    first: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '0' }),
    ),
    max: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    search: t.Optional(t.String()),
  }),
  postAdminRealmsByRealmWorkflowsParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmWorkflowsMigrateParams: t.Object({ realm: t.String() }),
  postAdminRealmsByRealmWorkflowsMigrateQuery: t.Object({
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
  }),
  getAdminRealmsByRealmWorkflowsScheduledByResourceIdParams: t.Object({
    realm: t.String(),
    'resource-id': t.String(),
  }),
  getAdminRealmsByRealmWorkflowsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  getAdminRealmsByRealmWorkflowsByIdQuery: t.Object({ includeId: t.Optional(t.Boolean()) }),
  putAdminRealmsByRealmWorkflowsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  deleteAdminRealmsByRealmWorkflowsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  postAdminRealmsByRealmWorkflowsByIdActivateByTypeByResourceIdParams: t.Object({
    realm: t.String(),
    id: t.String(),
    resourceId: t.String(),
    type: t.Object({}),
  }),
  postAdminRealmsByRealmWorkflowsByIdActivateByTypeByResourceIdQuery: t.Object({
    notBefore: t.Optional(t.String()),
  }),
  postAdminRealmsByRealmWorkflowsByIdDeactivateByTypeByResourceIdParams: t.Object({
    realm: t.String(),
    id: t.String(),
    resourceId: t.String(),
    type: t.Object({}),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
