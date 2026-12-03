import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  ClientTypeEnumSchema,
  CompatibilityModeEnumSchema,
  DigestAlgorithmEnumSchema,
  EncryptionAlgorithmEnumSchema,
  GenericErrorSchema,
  GoogleWorkspaceProviderSchema,
  GoogleWorkspaceProviderGroupSchema,
  GoogleWorkspaceProviderGroupRequestSchema,
  GoogleWorkspaceProviderRequestSchema,
  GoogleWorkspaceProviderUserSchema,
  GoogleWorkspaceProviderUserRequestSchema,
  GrantTypeEnumSchema,
  IntentEnumSchema,
  IssuerModeEnumSchema,
  LDAPAPIAccessModeSchema,
  LDAPProviderSchema,
  LDAPProviderRequestSchema,
  LogEventSchema,
  LogLevelEnumSchema,
  MatchingModeEnumSchema,
  MicrosoftEntraProviderSchema,
  MicrosoftEntraProviderGroupSchema,
  MicrosoftEntraProviderGroupRequestSchema,
  MicrosoftEntraProviderRequestSchema,
  MicrosoftEntraProviderUserSchema,
  MicrosoftEntraProviderUserRequestSchema,
  OAuth2DynamicClientRegistrationSchema,
  OAuth2DynamicClientRegistrationRequestSchema,
  OAuth2ProviderSchema,
  OAuth2ProviderLogoutMethodEnumSchema,
  OAuth2ProviderRequestSchema,
  OAuth2ProviderSetupURLsSchema,
  OutgoingSyncDeleteActionSchema,
  PaginatedGoogleWorkspaceProviderGroupListSchema,
  PaginatedGoogleWorkspaceProviderListSchema,
  PaginatedGoogleWorkspaceProviderUserListSchema,
  PaginatedLDAPProviderListSchema,
  PaginatedMicrosoftEntraProviderGroupListSchema,
  PaginatedMicrosoftEntraProviderListSchema,
  PaginatedMicrosoftEntraProviderUserListSchema,
  PaginatedOAuth2DynamicClientRegistrationListSchema,
  PaginatedOAuth2ProviderListSchema,
  PaginatedProviderListSchema,
  PaginatedProxyProviderListSchema,
  PaginatedRACProviderListSchema,
  PaginatedRadiusProviderListSchema,
  PaginatedSAMLProviderListSchema,
  PaginatedSCIMProviderGroupListSchema,
  PaginatedSCIMProviderListSchema,
  PaginatedSCIMProviderUserListSchema,
  PaginatedSSFProviderListSchema,
  PaginatedWSFederationProviderListSchema,
  PaginationSchema,
  PartialGroupSchema,
  PartialUserSchema,
  PatchedGoogleWorkspaceProviderRequestSchema,
  PatchedLDAPProviderRequestSchema,
  PatchedMicrosoftEntraProviderRequestSchema,
  PatchedOAuth2DynamicClientRegistrationRequestSchema,
  PatchedOAuth2ProviderRequestSchema,
  PatchedProxyProviderRequestSchema,
  PatchedRACProviderRequestSchema,
  PatchedRadiusProviderRequestSchema,
  PatchedSAMLProviderRequestSchema,
  PatchedSCIMProviderRequestSchema,
  PatchedSSFProviderRequestSchema,
  PatchedWSFederationProviderRequestSchema,
  PolicyEngineModeSchema,
  PropertyMappingPreviewSchema,
  ProviderSchema,
  ProxyModeSchema,
  ProxyProviderSchema,
  ProxyProviderRequestSchema,
  RACProviderSchema,
  RACProviderAuthModeEnumSchema,
  RACProviderRequestSchema,
  RadiusProviderSchema,
  RadiusProviderRequestSchema,
  RedirectURISchema,
  RedirectURIRequestSchema,
  RedirectURITypeEnumSchema,
  SAMLBindingsEnumSchema,
  SAMLLogoutMethodsSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLProviderSchema,
  SAMLProviderRequestSchema,
  SCIMAuthenticationModeEnumSchema,
  SCIMProviderSchema,
  SCIMProviderGroupSchema,
  SCIMProviderGroupRequestSchema,
  SCIMProviderRequestSchema,
  SCIMProviderUserSchema,
  SCIMProviderUserRequestSchema,
  SSFProviderSchema,
  SSFProviderRequestSchema,
  SignatureAlgorithmEnumSchema,
  SubModeEnumSchema,
  SyncObjectModelEnumSchema,
  SyncObjectRequestSchema,
  SyncObjectResultSchema,
  SyncStatusSchema,
  TaskAggregatedStatusEnumSchema,
  ThemedUrlsSchema,
  TokenSchema,
  TypeCreateSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
  WSFedSAMLVersionEnumSchema,
  WSFederationProviderSchema,
  WSFederationProviderRequestSchema,
} from '../../components/schemas'
import { ProvidersModel } from './model'

export const providers = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    ClientTypeEnum: ClientTypeEnumSchema,
    CompatibilityModeEnum: CompatibilityModeEnumSchema,
    DigestAlgorithmEnum: DigestAlgorithmEnumSchema,
    EncryptionAlgorithmEnum: EncryptionAlgorithmEnumSchema,
    GenericError: GenericErrorSchema,
    GoogleWorkspaceProvider: GoogleWorkspaceProviderSchema,
    GoogleWorkspaceProviderGroup: GoogleWorkspaceProviderGroupSchema,
    GoogleWorkspaceProviderGroupRequest: GoogleWorkspaceProviderGroupRequestSchema,
    GoogleWorkspaceProviderRequest: GoogleWorkspaceProviderRequestSchema,
    GoogleWorkspaceProviderUser: GoogleWorkspaceProviderUserSchema,
    GoogleWorkspaceProviderUserRequest: GoogleWorkspaceProviderUserRequestSchema,
    GrantTypeEnum: GrantTypeEnumSchema,
    IntentEnum: IntentEnumSchema,
    IssuerModeEnum: IssuerModeEnumSchema,
    LDAPAPIAccessMode: LDAPAPIAccessModeSchema,
    LDAPProvider: LDAPProviderSchema,
    LDAPProviderRequest: LDAPProviderRequestSchema,
    LogEvent: LogEventSchema,
    LogLevelEnum: LogLevelEnumSchema,
    MatchingModeEnum: MatchingModeEnumSchema,
    MicrosoftEntraProvider: MicrosoftEntraProviderSchema,
    MicrosoftEntraProviderGroup: MicrosoftEntraProviderGroupSchema,
    MicrosoftEntraProviderGroupRequest: MicrosoftEntraProviderGroupRequestSchema,
    MicrosoftEntraProviderRequest: MicrosoftEntraProviderRequestSchema,
    MicrosoftEntraProviderUser: MicrosoftEntraProviderUserSchema,
    MicrosoftEntraProviderUserRequest: MicrosoftEntraProviderUserRequestSchema,
    OAuth2DynamicClientRegistration: OAuth2DynamicClientRegistrationSchema,
    OAuth2DynamicClientRegistrationRequest: OAuth2DynamicClientRegistrationRequestSchema,
    OAuth2Provider: OAuth2ProviderSchema,
    OAuth2ProviderLogoutMethodEnum: OAuth2ProviderLogoutMethodEnumSchema,
    OAuth2ProviderRequest: OAuth2ProviderRequestSchema,
    OAuth2ProviderSetupURLs: OAuth2ProviderSetupURLsSchema,
    OutgoingSyncDeleteAction: OutgoingSyncDeleteActionSchema,
    PaginatedGoogleWorkspaceProviderGroupList: PaginatedGoogleWorkspaceProviderGroupListSchema,
    PaginatedGoogleWorkspaceProviderList: PaginatedGoogleWorkspaceProviderListSchema,
    PaginatedGoogleWorkspaceProviderUserList: PaginatedGoogleWorkspaceProviderUserListSchema,
    PaginatedLDAPProviderList: PaginatedLDAPProviderListSchema,
    PaginatedMicrosoftEntraProviderGroupList: PaginatedMicrosoftEntraProviderGroupListSchema,
    PaginatedMicrosoftEntraProviderList: PaginatedMicrosoftEntraProviderListSchema,
    PaginatedMicrosoftEntraProviderUserList: PaginatedMicrosoftEntraProviderUserListSchema,
    PaginatedOAuth2DynamicClientRegistrationList:
      PaginatedOAuth2DynamicClientRegistrationListSchema,
    PaginatedOAuth2ProviderList: PaginatedOAuth2ProviderListSchema,
    PaginatedProviderList: PaginatedProviderListSchema,
    PaginatedProxyProviderList: PaginatedProxyProviderListSchema,
    PaginatedRACProviderList: PaginatedRACProviderListSchema,
    PaginatedRadiusProviderList: PaginatedRadiusProviderListSchema,
    PaginatedSAMLProviderList: PaginatedSAMLProviderListSchema,
    PaginatedSCIMProviderGroupList: PaginatedSCIMProviderGroupListSchema,
    PaginatedSCIMProviderList: PaginatedSCIMProviderListSchema,
    PaginatedSCIMProviderUserList: PaginatedSCIMProviderUserListSchema,
    PaginatedSSFProviderList: PaginatedSSFProviderListSchema,
    PaginatedWSFederationProviderList: PaginatedWSFederationProviderListSchema,
    Pagination: PaginationSchema,
    PartialGroup: PartialGroupSchema,
    PartialUser: PartialUserSchema,
    PatchedGoogleWorkspaceProviderRequest: PatchedGoogleWorkspaceProviderRequestSchema,
    PatchedLDAPProviderRequest: PatchedLDAPProviderRequestSchema,
    PatchedMicrosoftEntraProviderRequest: PatchedMicrosoftEntraProviderRequestSchema,
    PatchedOAuth2DynamicClientRegistrationRequest:
      PatchedOAuth2DynamicClientRegistrationRequestSchema,
    PatchedOAuth2ProviderRequest: PatchedOAuth2ProviderRequestSchema,
    PatchedProxyProviderRequest: PatchedProxyProviderRequestSchema,
    PatchedRACProviderRequest: PatchedRACProviderRequestSchema,
    PatchedRadiusProviderRequest: PatchedRadiusProviderRequestSchema,
    PatchedSAMLProviderRequest: PatchedSAMLProviderRequestSchema,
    PatchedSCIMProviderRequest: PatchedSCIMProviderRequestSchema,
    PatchedSSFProviderRequest: PatchedSSFProviderRequestSchema,
    PatchedWSFederationProviderRequest: PatchedWSFederationProviderRequestSchema,
    PolicyEngineMode: PolicyEngineModeSchema,
    PropertyMappingPreview: PropertyMappingPreviewSchema,
    Provider: ProviderSchema,
    ProxyMode: ProxyModeSchema,
    ProxyProvider: ProxyProviderSchema,
    ProxyProviderRequest: ProxyProviderRequestSchema,
    RACProvider: RACProviderSchema,
    RACProviderAuthModeEnum: RACProviderAuthModeEnumSchema,
    RACProviderRequest: RACProviderRequestSchema,
    RadiusProvider: RadiusProviderSchema,
    RadiusProviderRequest: RadiusProviderRequestSchema,
    RedirectURI: RedirectURISchema,
    RedirectURIRequest: RedirectURIRequestSchema,
    RedirectURITypeEnum: RedirectURITypeEnumSchema,
    SAMLBindingsEnum: SAMLBindingsEnumSchema,
    SAMLLogoutMethods: SAMLLogoutMethodsSchema,
    SAMLMetadata: SAMLMetadataSchema,
    SAMLNameIDPolicyEnum: SAMLNameIDPolicyEnumSchema,
    SAMLProvider: SAMLProviderSchema,
    SAMLProviderRequest: SAMLProviderRequestSchema,
    SCIMAuthenticationModeEnum: SCIMAuthenticationModeEnumSchema,
    SCIMProvider: SCIMProviderSchema,
    SCIMProviderGroup: SCIMProviderGroupSchema,
    SCIMProviderGroupRequest: SCIMProviderGroupRequestSchema,
    SCIMProviderRequest: SCIMProviderRequestSchema,
    SCIMProviderUser: SCIMProviderUserSchema,
    SCIMProviderUserRequest: SCIMProviderUserRequestSchema,
    SSFProvider: SSFProviderSchema,
    SSFProviderRequest: SSFProviderRequestSchema,
    SignatureAlgorithmEnum: SignatureAlgorithmEnumSchema,
    SubModeEnum: SubModeEnumSchema,
    SyncObjectModelEnum: SyncObjectModelEnumSchema,
    SyncObjectRequest: SyncObjectRequestSchema,
    SyncObjectResult: SyncObjectResultSchema,
    SyncStatus: SyncStatusSchema,
    TaskAggregatedStatusEnum: TaskAggregatedStatusEnumSchema,
    ThemedUrls: ThemedUrlsSchema,
    Token: TokenSchema,
    TypeCreate: TypeCreateSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
    WSFedSAMLVersionEnum: WSFedSAMLVersionEnumSchema,
    WSFederationProvider: WSFederationProviderSchema,
    WSFederationProviderRequest: WSFederationProviderRequestSchema,
  })
  .get('/providers/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_all_listQuery,
    response: { 200: 'PaginatedProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Provider Viewset',
      operationId: 'providers_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/all/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_all_retrieveParams,
    response: { 200: 'Provider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Provider Viewset',
      operationId: 'providers_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/all/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Provider Viewset',
      operationId: 'providers_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/all/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_all_used_by_listParams,
    response: {
      200: ProvidersModel.providers_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/all/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: ProvidersModel.providers_all_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get all creatable types',
      operationId: 'providers_all_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_google_workspace_listQuery,
    response: {
      200: 'PaginatedGoogleWorkspaceProviderList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      operationId: 'providers_google_workspace_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/google_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GoogleWorkspaceProviderRequest',
    response: { 201: 'GoogleWorkspaceProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      operationId: 'providers_google_workspace_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_retrieveParams,
    response: { 200: 'GoogleWorkspaceProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      operationId: 'providers_google_workspace_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/google_workspace/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_updateParams,
    body: 'GoogleWorkspaceProviderRequest',
    response: { 200: 'GoogleWorkspaceProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      operationId: 'providers_google_workspace_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/google_workspace/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      operationId: 'providers_google_workspace_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/google_workspace/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_partial_updateParams,
    body: 'PatchedGoogleWorkspaceProviderRequest',
    response: { 200: 'GoogleWorkspaceProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      operationId: 'providers_google_workspace_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/google_workspace/:id/sync/object', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_sync_object_createParams,
    body: 'SyncObjectRequest',
    response: { 200: 'SyncObjectResult', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Sync/Re-sync a single user/group object',
      operationId: 'providers_google_workspace_sync_object_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace/:id/sync/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_sync_status_retrieveParams,
    response: { 200: 'SyncStatus', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: "Get provider's sync status",
      operationId: 'providers_google_workspace_sync_status_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_used_by_listParams,
    response: {
      200: ProvidersModel.providers_google_workspace_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_google_workspace_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_google_workspace_groups_listQuery,
    response: {
      200: 'PaginatedGoogleWorkspaceProviderGroupList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
      operationId: 'providers_google_workspace_groups_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/google_workspace_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GoogleWorkspaceProviderGroupRequest',
    response: { 201: 'GoogleWorkspaceProviderGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
      operationId: 'providers_google_workspace_groups_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_groups_retrieveParams,
    response: { 200: 'GoogleWorkspaceProviderGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
      operationId: 'providers_google_workspace_groups_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/google_workspace_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_groups_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
      operationId: 'providers_google_workspace_groups_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace_groups/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_groups_used_by_listParams,
    response: {
      200: ProvidersModel.providers_google_workspace_groups_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_google_workspace_groups_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_google_workspace_users_listQuery,
    response: {
      200: 'PaginatedGoogleWorkspaceProviderUserList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
      operationId: 'providers_google_workspace_users_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/google_workspace_users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GoogleWorkspaceProviderUserRequest',
    response: { 201: 'GoogleWorkspaceProviderUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
      operationId: 'providers_google_workspace_users_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_users_retrieveParams,
    response: { 200: 'GoogleWorkspaceProviderUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
      operationId: 'providers_google_workspace_users_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/google_workspace_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_users_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
      operationId: 'providers_google_workspace_users_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/google_workspace_users/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_google_workspace_users_used_by_listParams,
    response: {
      200: ProvidersModel.providers_google_workspace_users_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_google_workspace_users_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/ldap', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_ldap_listQuery,
    response: { 200: 'PaginatedLDAPProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      operationId: 'providers_ldap_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/ldap', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LDAPProviderRequest',
    response: { 201: 'LDAPProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      operationId: 'providers_ldap_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/ldap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ldap_retrieveParams,
    response: { 200: 'LDAPProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      operationId: 'providers_ldap_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/ldap/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ldap_updateParams,
    body: 'LDAPProviderRequest',
    response: { 200: 'LDAPProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      operationId: 'providers_ldap_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/ldap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ldap_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      operationId: 'providers_ldap_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/ldap/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ldap_partial_updateParams,
    body: 'PatchedLDAPProviderRequest',
    response: { 200: 'LDAPProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      operationId: 'providers_ldap_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/ldap/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ldap_used_by_listParams,
    response: {
      200: ProvidersModel.providers_ldap_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_ldap_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_microsoft_entra_listQuery,
    response: {
      200: 'PaginatedMicrosoftEntraProviderList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      operationId: 'providers_microsoft_entra_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/microsoft_entra', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MicrosoftEntraProviderRequest',
    response: { 201: 'MicrosoftEntraProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      operationId: 'providers_microsoft_entra_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_retrieveParams,
    response: { 200: 'MicrosoftEntraProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      operationId: 'providers_microsoft_entra_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/microsoft_entra/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_updateParams,
    body: 'MicrosoftEntraProviderRequest',
    response: { 200: 'MicrosoftEntraProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      operationId: 'providers_microsoft_entra_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/microsoft_entra/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      operationId: 'providers_microsoft_entra_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/microsoft_entra/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_partial_updateParams,
    body: 'PatchedMicrosoftEntraProviderRequest',
    response: { 200: 'MicrosoftEntraProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      operationId: 'providers_microsoft_entra_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/microsoft_entra/:id/sync/object', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_sync_object_createParams,
    body: 'SyncObjectRequest',
    response: { 200: 'SyncObjectResult', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Sync/Re-sync a single user/group object',
      operationId: 'providers_microsoft_entra_sync_object_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra/:id/sync/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_sync_status_retrieveParams,
    response: { 200: 'SyncStatus', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: "Get provider's sync status",
      operationId: 'providers_microsoft_entra_sync_status_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_used_by_listParams,
    response: {
      200: ProvidersModel.providers_microsoft_entra_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_microsoft_entra_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_microsoft_entra_groups_listQuery,
    response: {
      200: 'PaginatedMicrosoftEntraProviderGroupList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
      operationId: 'providers_microsoft_entra_groups_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/microsoft_entra_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MicrosoftEntraProviderGroupRequest',
    response: { 201: 'MicrosoftEntraProviderGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
      operationId: 'providers_microsoft_entra_groups_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_groups_retrieveParams,
    response: { 200: 'MicrosoftEntraProviderGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
      operationId: 'providers_microsoft_entra_groups_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/microsoft_entra_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_groups_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
      operationId: 'providers_microsoft_entra_groups_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra_groups/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_groups_used_by_listParams,
    response: {
      200: ProvidersModel.providers_microsoft_entra_groups_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_microsoft_entra_groups_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_microsoft_entra_users_listQuery,
    response: {
      200: 'PaginatedMicrosoftEntraProviderUserList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
      operationId: 'providers_microsoft_entra_users_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/microsoft_entra_users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MicrosoftEntraProviderUserRequest',
    response: { 201: 'MicrosoftEntraProviderUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
      operationId: 'providers_microsoft_entra_users_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_users_retrieveParams,
    response: { 200: 'MicrosoftEntraProviderUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
      operationId: 'providers_microsoft_entra_users_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/microsoft_entra_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_users_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
      operationId: 'providers_microsoft_entra_users_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/microsoft_entra_users/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_microsoft_entra_users_used_by_listParams,
    response: {
      200: ProvidersModel.providers_microsoft_entra_users_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_microsoft_entra_users_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/oauth2', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_oauth2_listQuery,
    response: { 200: 'PaginatedOAuth2ProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      operationId: 'providers_oauth2_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/oauth2', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuth2ProviderRequest',
    response: { 201: 'OAuth2Provider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      operationId: 'providers_oauth2_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/oauth2-dcr', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_oauth2_dcr_listQuery,
    response: {
      200: 'PaginatedOAuth2DynamicClientRegistrationList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      operationId: 'providers_oauth2_dcr_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/oauth2-dcr', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuth2DynamicClientRegistrationRequest',
    response: {
      201: 'OAuth2DynamicClientRegistration',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      operationId: 'providers_oauth2_dcr_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/oauth2-dcr/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_dcr_retrieveParams,
    response: {
      200: 'OAuth2DynamicClientRegistration',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      operationId: 'providers_oauth2_dcr_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/oauth2-dcr/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_dcr_updateParams,
    body: 'OAuth2DynamicClientRegistrationRequest',
    response: {
      200: 'OAuth2DynamicClientRegistration',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      operationId: 'providers_oauth2_dcr_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/oauth2-dcr/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_dcr_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      operationId: 'providers_oauth2_dcr_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/oauth2-dcr/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_dcr_partial_updateParams,
    body: 'PatchedOAuth2DynamicClientRegistrationRequest',
    response: {
      200: 'OAuth2DynamicClientRegistration',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      operationId: 'providers_oauth2_dcr_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/oauth2/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_retrieveParams,
    response: { 200: 'OAuth2Provider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      operationId: 'providers_oauth2_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/oauth2/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_updateParams,
    body: 'OAuth2ProviderRequest',
    response: { 200: 'OAuth2Provider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      operationId: 'providers_oauth2_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/oauth2/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      operationId: 'providers_oauth2_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/oauth2/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_partial_updateParams,
    body: 'PatchedOAuth2ProviderRequest',
    response: { 200: 'OAuth2Provider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      operationId: 'providers_oauth2_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/oauth2/:id/preview_user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_preview_user_retrieveParams,
    query: ProvidersModel.providers_oauth2_preview_user_retrieveQuery,
    response: { 200: 'PropertyMappingPreview', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Preview user data for provider',
      operationId: 'providers_oauth2_preview_user_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/oauth2/:id/setup_urls', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_setup_urls_retrieveParams,
    response: {
      200: 'OAuth2ProviderSetupURLs',
      400: 'ValidationError',
      403: 'GenericError',
      404: t.Void(),
    },
    detail: {
      tags: ['providers'],
      description: 'Get Providers setup URLs',
      operationId: 'providers_oauth2_setup_urls_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/oauth2/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_oauth2_used_by_listParams,
    response: {
      200: ProvidersModel.providers_oauth2_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_oauth2_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/proxy', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_proxy_listQuery,
    response: { 200: 'PaginatedProxyProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      operationId: 'providers_proxy_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/proxy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProxyProviderRequest',
    response: { 201: 'ProxyProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      operationId: 'providers_proxy_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/proxy/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_proxy_retrieveParams,
    response: { 200: 'ProxyProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      operationId: 'providers_proxy_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/proxy/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_proxy_updateParams,
    body: 'ProxyProviderRequest',
    response: { 200: 'ProxyProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      operationId: 'providers_proxy_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/proxy/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_proxy_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      operationId: 'providers_proxy_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/proxy/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_proxy_partial_updateParams,
    body: 'PatchedProxyProviderRequest',
    response: { 200: 'ProxyProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      operationId: 'providers_proxy_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/proxy/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_proxy_used_by_listParams,
    response: {
      200: ProvidersModel.providers_proxy_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_proxy_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/rac', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_rac_listQuery,
    response: { 200: 'PaginatedRACProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RACProvider Viewset',
      operationId: 'providers_rac_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/rac', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RACProviderRequest',
    response: { 201: 'RACProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RACProvider Viewset',
      operationId: 'providers_rac_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/rac/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_rac_retrieveParams,
    response: { 200: 'RACProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RACProvider Viewset',
      operationId: 'providers_rac_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/rac/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_rac_updateParams,
    body: 'RACProviderRequest',
    response: { 200: 'RACProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RACProvider Viewset',
      operationId: 'providers_rac_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/rac/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_rac_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RACProvider Viewset',
      operationId: 'providers_rac_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/rac/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_rac_partial_updateParams,
    body: 'PatchedRACProviderRequest',
    response: { 200: 'RACProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RACProvider Viewset',
      operationId: 'providers_rac_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/rac/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_rac_used_by_listParams,
    response: {
      200: ProvidersModel.providers_rac_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_rac_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/radius', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_radius_listQuery,
    response: { 200: 'PaginatedRadiusProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      operationId: 'providers_radius_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/radius', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RadiusProviderRequest',
    response: { 201: 'RadiusProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      operationId: 'providers_radius_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/radius/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_radius_retrieveParams,
    response: { 200: 'RadiusProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      operationId: 'providers_radius_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/radius/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_radius_updateParams,
    body: 'RadiusProviderRequest',
    response: { 200: 'RadiusProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      operationId: 'providers_radius_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/radius/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_radius_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      operationId: 'providers_radius_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/radius/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_radius_partial_updateParams,
    body: 'PatchedRadiusProviderRequest',
    response: { 200: 'RadiusProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      operationId: 'providers_radius_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/radius/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_radius_used_by_listParams,
    response: {
      200: ProvidersModel.providers_radius_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_radius_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/saml', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_saml_listQuery,
    response: { 200: 'PaginatedSAMLProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      operationId: 'providers_saml_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/saml', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SAMLProviderRequest',
    response: { 201: 'SAMLProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      operationId: 'providers_saml_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/saml/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_saml_retrieveParams,
    response: { 200: 'SAMLProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      operationId: 'providers_saml_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/saml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_saml_updateParams,
    body: 'SAMLProviderRequest',
    response: { 200: 'SAMLProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      operationId: 'providers_saml_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/saml/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_saml_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      operationId: 'providers_saml_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/saml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_saml_partial_updateParams,
    body: 'PatchedSAMLProviderRequest',
    response: { 200: 'SAMLProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      operationId: 'providers_saml_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/saml/:id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_saml_metadata_retrieveParams,
    query: ProvidersModel.providers_saml_metadata_retrieveQuery,
    response: { 200: 'SAMLMetadata', 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['providers'],
      description: 'Return metadata as XML string',
      operationId: 'providers_saml_metadata_retrieve',
      security: [{ authentik: [] }, {}],
    },
  })
  .get('/providers/saml/:id/preview_user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_saml_preview_user_retrieveParams,
    query: ProvidersModel.providers_saml_preview_user_retrieveQuery,
    response: { 200: 'PropertyMappingPreview', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Preview user data for provider',
      operationId: 'providers_saml_preview_user_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/saml/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_saml_used_by_listParams,
    response: {
      200: ProvidersModel.providers_saml_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_saml_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/saml/import_metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProvidersModel.providers_saml_import_metadata_createBody,
    response: { 201: 'SAMLProvider', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Create provider from SAML Metadata',
      operationId: 'providers_saml_import_metadata_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_scim_listQuery,
    response: { 200: 'PaginatedSCIMProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      operationId: 'providers_scim_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/scim', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMProviderRequest',
    response: { 201: 'SCIMProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      operationId: 'providers_scim_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_retrieveParams,
    response: { 200: 'SCIMProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      operationId: 'providers_scim_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/scim/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_updateParams,
    body: 'SCIMProviderRequest',
    response: { 200: 'SCIMProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      operationId: 'providers_scim_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/scim/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      operationId: 'providers_scim_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/scim/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_partial_updateParams,
    body: 'PatchedSCIMProviderRequest',
    response: { 200: 'SCIMProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      operationId: 'providers_scim_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/scim/:id/sync/object', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_sync_object_createParams,
    body: 'SyncObjectRequest',
    response: { 200: 'SyncObjectResult', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Sync/Re-sync a single user/group object',
      operationId: 'providers_scim_sync_object_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim/:id/sync/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_sync_status_retrieveParams,
    response: { 200: 'SyncStatus', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: "Get provider's sync status",
      operationId: 'providers_scim_sync_status_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_used_by_listParams,
    response: {
      200: ProvidersModel.providers_scim_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_scim_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_scim_groups_listQuery,
    response: {
      200: 'PaginatedSCIMProviderGroupList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
      operationId: 'providers_scim_groups_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/scim_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMProviderGroupRequest',
    response: { 201: 'SCIMProviderGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
      operationId: 'providers_scim_groups_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_groups_retrieveParams,
    response: { 200: 'SCIMProviderGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
      operationId: 'providers_scim_groups_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/scim_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_groups_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
      operationId: 'providers_scim_groups_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim_groups/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_groups_used_by_listParams,
    response: {
      200: ProvidersModel.providers_scim_groups_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_scim_groups_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_scim_users_listQuery,
    response: { 200: 'PaginatedSCIMProviderUserList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
      operationId: 'providers_scim_users_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/scim_users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMProviderUserRequest',
    response: { 201: 'SCIMProviderUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
      operationId: 'providers_scim_users_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_users_retrieveParams,
    response: { 200: 'SCIMProviderUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
      operationId: 'providers_scim_users_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/scim_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_users_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
      operationId: 'providers_scim_users_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/scim_users/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_scim_users_used_by_listParams,
    response: {
      200: ProvidersModel.providers_scim_users_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_scim_users_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/ssf', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_ssf_listQuery,
    response: { 200: 'PaginatedSSFProviderList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      operationId: 'providers_ssf_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/ssf', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SSFProviderRequest',
    response: { 201: 'SSFProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      operationId: 'providers_ssf_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/ssf/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ssf_retrieveParams,
    response: { 200: 'SSFProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      operationId: 'providers_ssf_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/ssf/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ssf_updateParams,
    body: 'SSFProviderRequest',
    response: { 200: 'SSFProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      operationId: 'providers_ssf_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/ssf/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ssf_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      operationId: 'providers_ssf_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/ssf/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ssf_partial_updateParams,
    body: 'PatchedSSFProviderRequest',
    response: { 200: 'SSFProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      operationId: 'providers_ssf_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/ssf/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_ssf_used_by_listParams,
    response: {
      200: ProvidersModel.providers_ssf_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_ssf_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/wsfed', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.providers_wsfed_listQuery,
    response: {
      200: 'PaginatedWSFederationProviderList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      operationId: 'providers_wsfed_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/providers/wsfed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WSFederationProviderRequest',
    response: { 201: 'WSFederationProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      operationId: 'providers_wsfed_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/wsfed/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_wsfed_retrieveParams,
    response: { 200: 'WSFederationProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      operationId: 'providers_wsfed_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/providers/wsfed/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_wsfed_updateParams,
    body: 'WSFederationProviderRequest',
    response: { 200: 'WSFederationProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      operationId: 'providers_wsfed_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/providers/wsfed/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_wsfed_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      operationId: 'providers_wsfed_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/providers/wsfed/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_wsfed_partial_updateParams,
    body: 'PatchedWSFederationProviderRequest',
    response: { 200: 'WSFederationProvider', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      operationId: 'providers_wsfed_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/wsfed/:id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_wsfed_metadata_retrieveParams,
    query: ProvidersModel.providers_wsfed_metadata_retrieveQuery,
    response: { 200: 'SAMLMetadata', 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['providers'],
      description: 'Return metadata as XML string',
      operationId: 'providers_wsfed_metadata_retrieve',
      security: [{ authentik: [] }, {}],
    },
  })
  .get('/providers/wsfed/:id/preview_user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_wsfed_preview_user_retrieveParams,
    query: ProvidersModel.providers_wsfed_preview_user_retrieveQuery,
    response: { 200: 'PropertyMappingPreview', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['providers'],
      description: 'Preview user data for provider',
      operationId: 'providers_wsfed_preview_user_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/providers/wsfed/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.providers_wsfed_used_by_listParams,
    response: {
      200: ProvidersModel.providers_wsfed_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
      operationId: 'providers_wsfed_used_by_list',
      security: [{ authentik: [] }],
    },
  })
