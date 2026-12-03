import { Elysia, t } from 'elysia'
import {
  AuthorizationCodeAuthMethodEnumSchema,
  AutocompleteSchema,
  BindingTypeEnumSchema,
  ContextualFlowInfoSchema,
  ContextualFlowInfoLayoutEnumSchema,
  DigestAlgorithmEnumSchema,
  ErrorDetailSchema,
  FlowMessageSchema,
  FlowMessageLevelEnumSchema,
  GenericErrorSchema,
  GroupKerberosSourceConnectionSchema,
  GroupKerberosSourceConnectionRequestSchema,
  GroupLDAPSourceConnectionSchema,
  GroupLDAPSourceConnectionRequestSchema,
  GroupMatchingModeEnumSchema,
  GroupOAuthSourceConnectionSchema,
  GroupOAuthSourceConnectionRequestSchema,
  GroupPlexSourceConnectionSchema,
  GroupPlexSourceConnectionRequestSchema,
  GroupSAMLSourceConnectionSchema,
  GroupSAMLSourceConnectionRequestSchema,
  GroupSourceConnectionSchema,
  GroupSourceConnectionRequestSchema,
  GroupTelegramSourceConnectionSchema,
  GroupTelegramSourceConnectionRequestSchema,
  IntentEnumSchema,
  KadminTypeEnumSchema,
  KerberosSourceSchema,
  KerberosSourceRequestSchema,
  LDAPDebugSchema,
  LDAPSourceSchema,
  LDAPSourceRequestSchema,
  OAuthSourceSchema,
  OAuthSourceRequestSchema,
  PKCEMethodEnumSchema,
  PaginatedGroupKerberosSourceConnectionListSchema,
  PaginatedGroupLDAPSourceConnectionListSchema,
  PaginatedGroupOAuthSourceConnectionListSchema,
  PaginatedGroupPlexSourceConnectionListSchema,
  PaginatedGroupSAMLSourceConnectionListSchema,
  PaginatedGroupSourceConnectionListSchema,
  PaginatedGroupTelegramSourceConnectionListSchema,
  PaginatedKerberosSourceListSchema,
  PaginatedLDAPSourceListSchema,
  PaginatedOAuthSourceListSchema,
  PaginatedPlexSourceListSchema,
  PaginatedSAMLSourceListSchema,
  PaginatedSCIMSourceGroupListSchema,
  PaginatedSCIMSourceListSchema,
  PaginatedSCIMSourceUserListSchema,
  PaginatedSourceListSchema,
  PaginatedTelegramSourceListSchema,
  PaginatedUserKerberosSourceConnectionListSchema,
  PaginatedUserLDAPSourceConnectionListSchema,
  PaginatedUserOAuthSourceConnectionListSchema,
  PaginatedUserPlexSourceConnectionListSchema,
  PaginatedUserSAMLSourceConnectionListSchema,
  PaginatedUserSourceConnectionListSchema,
  PaginatedUserTelegramSourceConnectionListSchema,
  PaginationSchema,
  PartialGroupSchema,
  PartialUserSchema,
  PatchedGroupKerberosSourceConnectionRequestSchema,
  PatchedGroupLDAPSourceConnectionRequestSchema,
  PatchedGroupOAuthSourceConnectionRequestSchema,
  PatchedGroupPlexSourceConnectionRequestSchema,
  PatchedGroupSAMLSourceConnectionRequestSchema,
  PatchedGroupSourceConnectionRequestSchema,
  PatchedGroupTelegramSourceConnectionRequestSchema,
  PatchedKerberosSourceRequestSchema,
  PatchedLDAPSourceRequestSchema,
  PatchedOAuthSourceRequestSchema,
  PatchedPlexSourceRequestSchema,
  PatchedSAMLSourceRequestSchema,
  PatchedSCIMSourceGroupRequestSchema,
  PatchedSCIMSourceRequestSchema,
  PatchedSCIMSourceUserRequestSchema,
  PatchedTelegramSourceRequestSchema,
  PatchedUserKerberosSourceConnectionRequestSchema,
  PatchedUserLDAPSourceConnectionRequestSchema,
  PatchedUserOAuthSourceConnectionRequestSchema,
  PatchedUserPlexSourceConnectionRequestSchema,
  PatchedUserSAMLSourceConnectionRequestSchema,
  PatchedUserSourceConnectionRequestSchema,
  PatchedUserTelegramSourceConnectionRequestSchema,
  PlexSourceSchema,
  PlexSourceRequestSchema,
  PlexTokenRedeemRequestSchema,
  PolicyEngineModeSchema,
  ProviderTypeEnumSchema,
  RedirectChallengeSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLSourceSchema,
  SAMLSourceRequestSchema,
  SCIMSourceSchema,
  SCIMSourceGroupSchema,
  SCIMSourceGroupRequestSchema,
  SCIMSourceRequestSchema,
  SCIMSourceUserSchema,
  SCIMSourceUserRequestSchema,
  ServiceBindMethodEnumSchema,
  SignatureAlgorithmEnumSchema,
  SourceSchema,
  SourceTypeSchema,
  SyncOutgoingTriggerModeEnumSchema,
  SyncStatusSchema,
  TaskAggregatedStatusEnumSchema,
  TelegramAuthRequestSchema,
  TelegramSourceSchema,
  TelegramSourceRequestSchema,
  ThemedUrlsSchema,
  TokenSchema,
  TypeCreateSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  UserKerberosSourceConnectionSchema,
  UserKerberosSourceConnectionRequestSchema,
  UserLDAPSourceConnectionSchema,
  UserLDAPSourceConnectionRequestSchema,
  UserMatchingModeEnumSchema,
  UserOAuthSourceConnectionSchema,
  UserOAuthSourceConnectionRequestSchema,
  UserPlexSourceConnectionSchema,
  UserPlexSourceConnectionRequestSchema,
  UserSAMLSourceConnectionSchema,
  UserSAMLSourceConnectionRequestSchema,
  UserSettingSchema,
  UserSourceConnectionSchema,
  UserSourceConnectionRequestSchema,
  UserTelegramSourceConnectionSchema,
  UserTelegramSourceConnectionRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SourcesModel } from './model'

export const sources = new Elysia()
  .model({
    AuthorizationCodeAuthMethodEnum: AuthorizationCodeAuthMethodEnumSchema,
    Autocomplete: AutocompleteSchema,
    BindingTypeEnum: BindingTypeEnumSchema,
    ContextualFlowInfo: ContextualFlowInfoSchema,
    ContextualFlowInfoLayoutEnum: ContextualFlowInfoLayoutEnumSchema,
    DigestAlgorithmEnum: DigestAlgorithmEnumSchema,
    ErrorDetail: ErrorDetailSchema,
    FlowMessage: FlowMessageSchema,
    FlowMessageLevelEnum: FlowMessageLevelEnumSchema,
    GenericError: GenericErrorSchema,
    GroupKerberosSourceConnection: GroupKerberosSourceConnectionSchema,
    GroupKerberosSourceConnectionRequest: GroupKerberosSourceConnectionRequestSchema,
    GroupLDAPSourceConnection: GroupLDAPSourceConnectionSchema,
    GroupLDAPSourceConnectionRequest: GroupLDAPSourceConnectionRequestSchema,
    GroupMatchingModeEnum: GroupMatchingModeEnumSchema,
    GroupOAuthSourceConnection: GroupOAuthSourceConnectionSchema,
    GroupOAuthSourceConnectionRequest: GroupOAuthSourceConnectionRequestSchema,
    GroupPlexSourceConnection: GroupPlexSourceConnectionSchema,
    GroupPlexSourceConnectionRequest: GroupPlexSourceConnectionRequestSchema,
    GroupSAMLSourceConnection: GroupSAMLSourceConnectionSchema,
    GroupSAMLSourceConnectionRequest: GroupSAMLSourceConnectionRequestSchema,
    GroupSourceConnection: GroupSourceConnectionSchema,
    GroupSourceConnectionRequest: GroupSourceConnectionRequestSchema,
    GroupTelegramSourceConnection: GroupTelegramSourceConnectionSchema,
    GroupTelegramSourceConnectionRequest: GroupTelegramSourceConnectionRequestSchema,
    IntentEnum: IntentEnumSchema,
    KadminTypeEnum: KadminTypeEnumSchema,
    KerberosSource: KerberosSourceSchema,
    KerberosSourceRequest: KerberosSourceRequestSchema,
    LDAPDebug: LDAPDebugSchema,
    LDAPSource: LDAPSourceSchema,
    LDAPSourceRequest: LDAPSourceRequestSchema,
    OAuthSource: OAuthSourceSchema,
    OAuthSourceRequest: OAuthSourceRequestSchema,
    PKCEMethodEnum: PKCEMethodEnumSchema,
    PaginatedGroupKerberosSourceConnectionList: PaginatedGroupKerberosSourceConnectionListSchema,
    PaginatedGroupLDAPSourceConnectionList: PaginatedGroupLDAPSourceConnectionListSchema,
    PaginatedGroupOAuthSourceConnectionList: PaginatedGroupOAuthSourceConnectionListSchema,
    PaginatedGroupPlexSourceConnectionList: PaginatedGroupPlexSourceConnectionListSchema,
    PaginatedGroupSAMLSourceConnectionList: PaginatedGroupSAMLSourceConnectionListSchema,
    PaginatedGroupSourceConnectionList: PaginatedGroupSourceConnectionListSchema,
    PaginatedGroupTelegramSourceConnectionList: PaginatedGroupTelegramSourceConnectionListSchema,
    PaginatedKerberosSourceList: PaginatedKerberosSourceListSchema,
    PaginatedLDAPSourceList: PaginatedLDAPSourceListSchema,
    PaginatedOAuthSourceList: PaginatedOAuthSourceListSchema,
    PaginatedPlexSourceList: PaginatedPlexSourceListSchema,
    PaginatedSAMLSourceList: PaginatedSAMLSourceListSchema,
    PaginatedSCIMSourceGroupList: PaginatedSCIMSourceGroupListSchema,
    PaginatedSCIMSourceList: PaginatedSCIMSourceListSchema,
    PaginatedSCIMSourceUserList: PaginatedSCIMSourceUserListSchema,
    PaginatedSourceList: PaginatedSourceListSchema,
    PaginatedTelegramSourceList: PaginatedTelegramSourceListSchema,
    PaginatedUserKerberosSourceConnectionList: PaginatedUserKerberosSourceConnectionListSchema,
    PaginatedUserLDAPSourceConnectionList: PaginatedUserLDAPSourceConnectionListSchema,
    PaginatedUserOAuthSourceConnectionList: PaginatedUserOAuthSourceConnectionListSchema,
    PaginatedUserPlexSourceConnectionList: PaginatedUserPlexSourceConnectionListSchema,
    PaginatedUserSAMLSourceConnectionList: PaginatedUserSAMLSourceConnectionListSchema,
    PaginatedUserSourceConnectionList: PaginatedUserSourceConnectionListSchema,
    PaginatedUserTelegramSourceConnectionList: PaginatedUserTelegramSourceConnectionListSchema,
    Pagination: PaginationSchema,
    PartialGroup: PartialGroupSchema,
    PartialUser: PartialUserSchema,
    PatchedGroupKerberosSourceConnectionRequest: PatchedGroupKerberosSourceConnectionRequestSchema,
    PatchedGroupLDAPSourceConnectionRequest: PatchedGroupLDAPSourceConnectionRequestSchema,
    PatchedGroupOAuthSourceConnectionRequest: PatchedGroupOAuthSourceConnectionRequestSchema,
    PatchedGroupPlexSourceConnectionRequest: PatchedGroupPlexSourceConnectionRequestSchema,
    PatchedGroupSAMLSourceConnectionRequest: PatchedGroupSAMLSourceConnectionRequestSchema,
    PatchedGroupSourceConnectionRequest: PatchedGroupSourceConnectionRequestSchema,
    PatchedGroupTelegramSourceConnectionRequest: PatchedGroupTelegramSourceConnectionRequestSchema,
    PatchedKerberosSourceRequest: PatchedKerberosSourceRequestSchema,
    PatchedLDAPSourceRequest: PatchedLDAPSourceRequestSchema,
    PatchedOAuthSourceRequest: PatchedOAuthSourceRequestSchema,
    PatchedPlexSourceRequest: PatchedPlexSourceRequestSchema,
    PatchedSAMLSourceRequest: PatchedSAMLSourceRequestSchema,
    PatchedSCIMSourceGroupRequest: PatchedSCIMSourceGroupRequestSchema,
    PatchedSCIMSourceRequest: PatchedSCIMSourceRequestSchema,
    PatchedSCIMSourceUserRequest: PatchedSCIMSourceUserRequestSchema,
    PatchedTelegramSourceRequest: PatchedTelegramSourceRequestSchema,
    PatchedUserKerberosSourceConnectionRequest: PatchedUserKerberosSourceConnectionRequestSchema,
    PatchedUserLDAPSourceConnectionRequest: PatchedUserLDAPSourceConnectionRequestSchema,
    PatchedUserOAuthSourceConnectionRequest: PatchedUserOAuthSourceConnectionRequestSchema,
    PatchedUserPlexSourceConnectionRequest: PatchedUserPlexSourceConnectionRequestSchema,
    PatchedUserSAMLSourceConnectionRequest: PatchedUserSAMLSourceConnectionRequestSchema,
    PatchedUserSourceConnectionRequest: PatchedUserSourceConnectionRequestSchema,
    PatchedUserTelegramSourceConnectionRequest: PatchedUserTelegramSourceConnectionRequestSchema,
    PlexSource: PlexSourceSchema,
    PlexSourceRequest: PlexSourceRequestSchema,
    PlexTokenRedeemRequest: PlexTokenRedeemRequestSchema,
    PolicyEngineMode: PolicyEngineModeSchema,
    ProviderTypeEnum: ProviderTypeEnumSchema,
    RedirectChallenge: RedirectChallengeSchema,
    SAMLMetadata: SAMLMetadataSchema,
    SAMLNameIDPolicyEnum: SAMLNameIDPolicyEnumSchema,
    SAMLSource: SAMLSourceSchema,
    SAMLSourceRequest: SAMLSourceRequestSchema,
    SCIMSource: SCIMSourceSchema,
    SCIMSourceGroup: SCIMSourceGroupSchema,
    SCIMSourceGroupRequest: SCIMSourceGroupRequestSchema,
    SCIMSourceRequest: SCIMSourceRequestSchema,
    SCIMSourceUser: SCIMSourceUserSchema,
    SCIMSourceUserRequest: SCIMSourceUserRequestSchema,
    ServiceBindMethodEnum: ServiceBindMethodEnumSchema,
    SignatureAlgorithmEnum: SignatureAlgorithmEnumSchema,
    Source: SourceSchema,
    SourceType: SourceTypeSchema,
    SyncOutgoingTriggerModeEnum: SyncOutgoingTriggerModeEnumSchema,
    SyncStatus: SyncStatusSchema,
    TaskAggregatedStatusEnum: TaskAggregatedStatusEnumSchema,
    TelegramAuthRequest: TelegramAuthRequestSchema,
    TelegramSource: TelegramSourceSchema,
    TelegramSourceRequest: TelegramSourceRequestSchema,
    ThemedUrls: ThemedUrlsSchema,
    Token: TokenSchema,
    TypeCreate: TypeCreateSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    UserKerberosSourceConnection: UserKerberosSourceConnectionSchema,
    UserKerberosSourceConnectionRequest: UserKerberosSourceConnectionRequestSchema,
    UserLDAPSourceConnection: UserLDAPSourceConnectionSchema,
    UserLDAPSourceConnectionRequest: UserLDAPSourceConnectionRequestSchema,
    UserMatchingModeEnum: UserMatchingModeEnumSchema,
    UserOAuthSourceConnection: UserOAuthSourceConnectionSchema,
    UserOAuthSourceConnectionRequest: UserOAuthSourceConnectionRequestSchema,
    UserPlexSourceConnection: UserPlexSourceConnectionSchema,
    UserPlexSourceConnectionRequest: UserPlexSourceConnectionRequestSchema,
    UserSAMLSourceConnection: UserSAMLSourceConnectionSchema,
    UserSAMLSourceConnectionRequest: UserSAMLSourceConnectionRequestSchema,
    UserSetting: UserSettingSchema,
    UserSourceConnection: UserSourceConnectionSchema,
    UserSourceConnectionRequest: UserSourceConnectionRequestSchema,
    UserTelegramSourceConnection: UserTelegramSourceConnectionSchema,
    UserTelegramSourceConnectionRequest: UserTelegramSourceConnectionRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/sources/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_all_listQuery,
    response: { 200: 'PaginatedSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/all/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_all_retrieveParams,
    response: { 200: 'Source', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/all/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Prevent deletion of built-in sources',
      operationId: 'sources_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/all/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_all_used_by_listParams,
    response: {
      200: SourcesModel.sources_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/all/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: SourcesModel.sources_all_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get all creatable types',
      operationId: 'sources_all_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/all/user_settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: SourcesModel.sources_all_user_settings_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get all sources the user can configure',
      operationId: 'sources_all_user_settings_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_group_connections_all_listQuery,
    response: {
      200: 'PaginatedGroupSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/all/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_all_retrieveParams,
    response: { 200: 'GroupSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/group_connections/all/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_all_updateParams,
    body: 'GroupSourceConnectionRequest',
    response: { 200: 'GroupSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_all_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/group_connections/all/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/group_connections/all/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_all_partial_updateParams,
    body: 'PatchedGroupSourceConnectionRequest',
    response: { 200: 'GroupSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_all_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/all/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_all_used_by_listParams,
    response: {
      200: SourcesModel.sources_group_connections_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_group_connections_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/kerberos', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_group_connections_kerberos_listQuery,
    response: {
      200: 'PaginatedGroupKerberosSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_kerberos_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/group_connections/kerberos', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupKerberosSourceConnectionRequest',
    response: { 201: 'GroupKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_kerberos_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/kerberos/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_kerberos_retrieveParams,
    response: { 200: 'GroupKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_kerberos_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/group_connections/kerberos/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_kerberos_updateParams,
    body: 'GroupKerberosSourceConnectionRequest',
    response: { 200: 'GroupKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_kerberos_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/group_connections/kerberos/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_kerberos_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_kerberos_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/group_connections/kerberos/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_kerberos_partial_updateParams,
    body: 'PatchedGroupKerberosSourceConnectionRequest',
    response: { 200: 'GroupKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_kerberos_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/kerberos/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_kerberos_used_by_listParams,
    response: {
      200: SourcesModel.sources_group_connections_kerberos_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_group_connections_kerberos_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/ldap', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_group_connections_ldap_listQuery,
    response: {
      200: 'PaginatedGroupLDAPSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_ldap_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/group_connections/ldap', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupLDAPSourceConnectionRequest',
    response: { 201: 'GroupLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_ldap_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/ldap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_ldap_retrieveParams,
    response: { 200: 'GroupLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_ldap_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/group_connections/ldap/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_ldap_updateParams,
    body: 'GroupLDAPSourceConnectionRequest',
    response: { 200: 'GroupLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_ldap_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/group_connections/ldap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_ldap_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_ldap_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/group_connections/ldap/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_ldap_partial_updateParams,
    body: 'PatchedGroupLDAPSourceConnectionRequest',
    response: { 200: 'GroupLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_ldap_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/ldap/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_ldap_used_by_listParams,
    response: {
      200: SourcesModel.sources_group_connections_ldap_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_group_connections_ldap_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/oauth', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_group_connections_oauth_listQuery,
    response: {
      200: 'PaginatedGroupOAuthSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_oauth_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/group_connections/oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupOAuthSourceConnectionRequest',
    response: { 201: 'GroupOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_oauth_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/oauth/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_oauth_retrieveParams,
    response: { 200: 'GroupOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_oauth_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/group_connections/oauth/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_oauth_updateParams,
    body: 'GroupOAuthSourceConnectionRequest',
    response: { 200: 'GroupOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_oauth_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/group_connections/oauth/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_oauth_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_oauth_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/group_connections/oauth/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_oauth_partial_updateParams,
    body: 'PatchedGroupOAuthSourceConnectionRequest',
    response: { 200: 'GroupOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_oauth_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/oauth/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_oauth_used_by_listParams,
    response: {
      200: SourcesModel.sources_group_connections_oauth_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_group_connections_oauth_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/plex', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_group_connections_plex_listQuery,
    response: {
      200: 'PaginatedGroupPlexSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_plex_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/group_connections/plex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupPlexSourceConnectionRequest',
    response: { 201: 'GroupPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_plex_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/plex/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_plex_retrieveParams,
    response: { 200: 'GroupPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_plex_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/group_connections/plex/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_plex_updateParams,
    body: 'GroupPlexSourceConnectionRequest',
    response: { 200: 'GroupPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_plex_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/group_connections/plex/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_plex_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_plex_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/group_connections/plex/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_plex_partial_updateParams,
    body: 'PatchedGroupPlexSourceConnectionRequest',
    response: { 200: 'GroupPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_plex_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/plex/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_plex_used_by_listParams,
    response: {
      200: SourcesModel.sources_group_connections_plex_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_group_connections_plex_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/saml', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_group_connections_saml_listQuery,
    response: {
      200: 'PaginatedGroupSAMLSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_saml_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/group_connections/saml', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupSAMLSourceConnectionRequest',
    response: { 201: 'GroupSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_saml_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/saml/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_saml_retrieveParams,
    response: { 200: 'GroupSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_saml_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/group_connections/saml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_saml_updateParams,
    body: 'GroupSAMLSourceConnectionRequest',
    response: { 200: 'GroupSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_saml_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/group_connections/saml/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_saml_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_saml_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/group_connections/saml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_saml_partial_updateParams,
    body: 'PatchedGroupSAMLSourceConnectionRequest',
    response: { 200: 'GroupSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_saml_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/saml/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_saml_used_by_listParams,
    response: {
      200: SourcesModel.sources_group_connections_saml_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_group_connections_saml_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/telegram', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_group_connections_telegram_listQuery,
    response: {
      200: 'PaginatedGroupTelegramSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_telegram_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/group_connections/telegram', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupTelegramSourceConnectionRequest',
    response: { 201: 'GroupTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_telegram_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/telegram/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_telegram_retrieveParams,
    response: { 200: 'GroupTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_telegram_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/group_connections/telegram/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_telegram_updateParams,
    body: 'GroupTelegramSourceConnectionRequest',
    response: { 200: 'GroupTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_telegram_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/group_connections/telegram/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_telegram_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_telegram_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/group_connections/telegram/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_telegram_partial_updateParams,
    body: 'PatchedGroupTelegramSourceConnectionRequest',
    response: { 200: 'GroupTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      operationId: 'sources_group_connections_telegram_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/group_connections/telegram/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_group_connections_telegram_used_by_listParams,
    response: {
      200: SourcesModel.sources_group_connections_telegram_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_group_connections_telegram_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/kerberos', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_kerberos_listQuery,
    response: { 200: 'PaginatedKerberosSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      operationId: 'sources_kerberos_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/kerberos', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KerberosSourceRequest',
    response: { 201: 'KerberosSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      operationId: 'sources_kerberos_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/kerberos/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_kerberos_retrieveParams,
    response: { 200: 'KerberosSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      operationId: 'sources_kerberos_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/kerberos/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_kerberos_updateParams,
    body: 'KerberosSourceRequest',
    response: { 200: 'KerberosSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      operationId: 'sources_kerberos_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/kerberos/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_kerberos_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      operationId: 'sources_kerberos_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/kerberos/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_kerberos_partial_updateParams,
    body: 'PatchedKerberosSourceRequest',
    response: { 200: 'KerberosSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      operationId: 'sources_kerberos_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/kerberos/:slug/sync/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_kerberos_sync_status_retrieveParams,
    response: { 200: 'SyncStatus', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: "Get provider's sync status",
      operationId: 'sources_kerberos_sync_status_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/kerberos/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_kerberos_used_by_listParams,
    response: {
      200: SourcesModel.sources_kerberos_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_kerberos_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/ldap', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_ldap_listQuery,
    response: { 200: 'PaginatedLDAPSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      operationId: 'sources_ldap_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/ldap', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LDAPSourceRequest',
    response: { 201: 'LDAPSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      operationId: 'sources_ldap_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/ldap/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_ldap_retrieveParams,
    response: { 200: 'LDAPSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      operationId: 'sources_ldap_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/ldap/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_ldap_updateParams,
    body: 'LDAPSourceRequest',
    response: { 200: 'LDAPSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      operationId: 'sources_ldap_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/ldap/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_ldap_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      operationId: 'sources_ldap_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/ldap/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_ldap_partial_updateParams,
    body: 'PatchedLDAPSourceRequest',
    response: { 200: 'LDAPSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      operationId: 'sources_ldap_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/ldap/:slug/debug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_ldap_debug_retrieveParams,
    response: { 200: 'LDAPDebug', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Get raw LDAP data to debug',
      operationId: 'sources_ldap_debug_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/ldap/:slug/sync/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_ldap_sync_status_retrieveParams,
    response: { 200: 'SyncStatus', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: "Get provider's sync status",
      operationId: 'sources_ldap_sync_status_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/ldap/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_ldap_used_by_listParams,
    response: {
      200: SourcesModel.sources_ldap_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_ldap_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/oauth', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_oauth_listQuery,
    response: { 200: 'PaginatedOAuthSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_oauth_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthSourceRequest',
    response: { 201: 'OAuthSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_oauth_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/oauth/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_oauth_retrieveParams,
    response: { 200: 'OAuthSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_oauth_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/oauth/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_oauth_updateParams,
    body: 'OAuthSourceRequest',
    response: { 200: 'OAuthSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_oauth_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/oauth/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_oauth_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_oauth_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/oauth/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_oauth_partial_updateParams,
    body: 'PatchedOAuthSourceRequest',
    response: { 200: 'OAuthSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Source Viewset',
      operationId: 'sources_oauth_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/oauth/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_oauth_used_by_listParams,
    response: {
      200: SourcesModel.sources_oauth_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_oauth_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/oauth/source_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_oauth_source_types_listQuery,
    response: {
      200: SourcesModel.sources_oauth_source_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description:
        "Get all creatable source types. If ?name is set, only returns the type for <name>.\nIf <name> isn't found, returns the default type.",
      operationId: 'sources_oauth_source_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/plex', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_plex_listQuery,
    response: { 200: 'PaginatedPlexSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Plex source Viewset',
      operationId: 'sources_plex_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/plex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlexSourceRequest',
    response: { 201: 'PlexSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Plex source Viewset',
      operationId: 'sources_plex_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/plex/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_plex_retrieveParams,
    response: { 200: 'PlexSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Plex source Viewset',
      operationId: 'sources_plex_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/plex/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_plex_updateParams,
    body: 'PlexSourceRequest',
    response: { 200: 'PlexSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Plex source Viewset',
      operationId: 'sources_plex_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/plex/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_plex_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Plex source Viewset',
      operationId: 'sources_plex_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/plex/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_plex_partial_updateParams,
    body: 'PatchedPlexSourceRequest',
    response: { 200: 'PlexSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Plex source Viewset',
      operationId: 'sources_plex_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/plex/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_plex_used_by_listParams,
    response: {
      200: SourcesModel.sources_plex_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_plex_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/plex/redeem_token', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_plex_redeem_token_createQuery,
    body: 'PlexTokenRedeemRequest',
    response: { 200: 'RedirectChallenge', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sources'],
      description:
        "Redeem a plex token, check it's access to resources against what's allowed\nfor the source, and redirect to an authentication/enrollment flow.",
      operationId: 'sources_plex_redeem_token_create',
      security: [{ authentik: [] }, {}],
    },
  })
  .post('/sources/plex/redeem_token_authenticated', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_plex_redeem_token_authenticated_createQuery,
    body: 'PlexTokenRedeemRequest',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sources'],
      description: 'Redeem a plex token for an authenticated user, creating a connection',
      operationId: 'sources_plex_redeem_token_authenticated_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/saml', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_saml_listQuery,
    response: { 200: 'PaginatedSAMLSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      operationId: 'sources_saml_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/saml', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SAMLSourceRequest',
    response: { 201: 'SAMLSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      operationId: 'sources_saml_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/saml/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_saml_retrieveParams,
    response: { 200: 'SAMLSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      operationId: 'sources_saml_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/saml/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_saml_updateParams,
    body: 'SAMLSourceRequest',
    response: { 200: 'SAMLSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      operationId: 'sources_saml_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/saml/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_saml_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      operationId: 'sources_saml_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/saml/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_saml_partial_updateParams,
    body: 'PatchedSAMLSourceRequest',
    response: { 200: 'SAMLSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      operationId: 'sources_saml_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/saml/:slug/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_saml_metadata_retrieveParams,
    response: { 200: 'SAMLMetadata', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'Return metadata as XML string',
      operationId: 'sources_saml_metadata_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/saml/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_saml_used_by_listParams,
    response: {
      200: SourcesModel.sources_saml_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_saml_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_scim_listQuery,
    response: { 200: 'PaginatedSCIMSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      operationId: 'sources_scim_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/scim', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMSourceRequest',
    response: { 201: 'SCIMSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      operationId: 'sources_scim_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_retrieveParams,
    response: { 200: 'SCIMSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      operationId: 'sources_scim_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/scim/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_updateParams,
    body: 'SCIMSourceRequest',
    response: { 200: 'SCIMSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      operationId: 'sources_scim_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/scim/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      operationId: 'sources_scim_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/scim/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_partial_updateParams,
    body: 'PatchedSCIMSourceRequest',
    response: { 200: 'SCIMSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      operationId: 'sources_scim_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_used_by_listParams,
    response: {
      200: SourcesModel.sources_scim_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_scim_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_scim_groups_listQuery,
    response: { 200: 'PaginatedSCIMSourceGroupList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      operationId: 'sources_scim_groups_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/scim_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMSourceGroupRequest',
    response: { 201: 'SCIMSourceGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      operationId: 'sources_scim_groups_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_groups_retrieveParams,
    response: { 200: 'SCIMSourceGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      operationId: 'sources_scim_groups_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/scim_groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_groups_updateParams,
    body: 'SCIMSourceGroupRequest',
    response: { 200: 'SCIMSourceGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      operationId: 'sources_scim_groups_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/scim_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_groups_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      operationId: 'sources_scim_groups_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/scim_groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_groups_partial_updateParams,
    body: 'PatchedSCIMSourceGroupRequest',
    response: { 200: 'SCIMSourceGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      operationId: 'sources_scim_groups_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim_groups/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_groups_used_by_listParams,
    response: {
      200: SourcesModel.sources_scim_groups_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_scim_groups_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_scim_users_listQuery,
    response: { 200: 'PaginatedSCIMSourceUserList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      operationId: 'sources_scim_users_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/scim_users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMSourceUserRequest',
    response: { 201: 'SCIMSourceUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      operationId: 'sources_scim_users_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_users_retrieveParams,
    response: { 200: 'SCIMSourceUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      operationId: 'sources_scim_users_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/scim_users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_users_updateParams,
    body: 'SCIMSourceUserRequest',
    response: { 200: 'SCIMSourceUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      operationId: 'sources_scim_users_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/scim_users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_users_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      operationId: 'sources_scim_users_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/scim_users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_users_partial_updateParams,
    body: 'PatchedSCIMSourceUserRequest',
    response: { 200: 'SCIMSourceUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      operationId: 'sources_scim_users_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/scim_users/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_scim_users_used_by_listParams,
    response: {
      200: SourcesModel.sources_scim_users_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_scim_users_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/telegram', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_telegram_listQuery,
    response: { 200: 'PaginatedTelegramSourceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'sources_telegram_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/telegram', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TelegramSourceRequest',
    response: { 201: 'TelegramSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'sources_telegram_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/telegram/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_telegram_retrieveParams,
    response: { 200: 'TelegramSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'sources_telegram_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/telegram/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_telegram_updateParams,
    body: 'TelegramSourceRequest',
    response: { 200: 'TelegramSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'sources_telegram_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/telegram/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_telegram_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'sources_telegram_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/telegram/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_telegram_partial_updateParams,
    body: 'PatchedTelegramSourceRequest',
    response: { 200: 'TelegramSource', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'sources_telegram_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/telegram/:slug/connect_user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_telegram_connect_user_createParams,
    body: 'TelegramAuthRequest',
    response: { 201: 'UserTelegramSourceConnection', 400: 'ValidationError', 403: t.Void() },
    detail: {
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'sources_telegram_connect_user_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/telegram/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_telegram_used_by_listParams,
    response: {
      200: SourcesModel.sources_telegram_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_telegram_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_user_connections_all_listQuery,
    response: {
      200: 'PaginatedUserSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/all/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_all_retrieveParams,
    response: { 200: 'UserSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/user_connections/all/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_all_updateParams,
    body: 'UserSourceConnectionRequest',
    response: { 200: 'UserSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_all_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/user_connections/all/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/user_connections/all/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_all_partial_updateParams,
    body: 'PatchedUserSourceConnectionRequest',
    response: { 200: 'UserSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_all_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/all/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_all_used_by_listParams,
    response: {
      200: SourcesModel.sources_user_connections_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_user_connections_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/kerberos', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_user_connections_kerberos_listQuery,
    response: {
      200: 'PaginatedUserKerberosSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_kerberos_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/user_connections/kerberos', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserKerberosSourceConnectionRequest',
    response: { 201: 'UserKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_kerberos_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/kerberos/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_kerberos_retrieveParams,
    response: { 200: 'UserKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_kerberos_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/user_connections/kerberos/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_kerberos_updateParams,
    body: 'UserKerberosSourceConnectionRequest',
    response: { 200: 'UserKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_kerberos_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/user_connections/kerberos/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_kerberos_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_kerberos_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/user_connections/kerberos/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_kerberos_partial_updateParams,
    body: 'PatchedUserKerberosSourceConnectionRequest',
    response: { 200: 'UserKerberosSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_kerberos_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/kerberos/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_kerberos_used_by_listParams,
    response: {
      200: SourcesModel.sources_user_connections_kerberos_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_user_connections_kerberos_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/ldap', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_user_connections_ldap_listQuery,
    response: {
      200: 'PaginatedUserLDAPSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_ldap_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/user_connections/ldap', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserLDAPSourceConnectionRequest',
    response: { 201: 'UserLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_ldap_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/ldap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_ldap_retrieveParams,
    response: { 200: 'UserLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_ldap_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/user_connections/ldap/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_ldap_updateParams,
    body: 'UserLDAPSourceConnectionRequest',
    response: { 200: 'UserLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_ldap_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/user_connections/ldap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_ldap_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_ldap_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/user_connections/ldap/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_ldap_partial_updateParams,
    body: 'PatchedUserLDAPSourceConnectionRequest',
    response: { 200: 'UserLDAPSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_ldap_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/ldap/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_ldap_used_by_listParams,
    response: {
      200: SourcesModel.sources_user_connections_ldap_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_user_connections_ldap_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/oauth', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_user_connections_oauth_listQuery,
    response: {
      200: 'PaginatedUserOAuthSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_oauth_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/user_connections/oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserOAuthSourceConnectionRequest',
    response: { 201: 'UserOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_oauth_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/oauth/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_oauth_retrieveParams,
    response: { 200: 'UserOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_oauth_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/user_connections/oauth/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_oauth_updateParams,
    body: 'UserOAuthSourceConnectionRequest',
    response: { 200: 'UserOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_oauth_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/user_connections/oauth/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_oauth_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_oauth_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/user_connections/oauth/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_oauth_partial_updateParams,
    body: 'PatchedUserOAuthSourceConnectionRequest',
    response: { 200: 'UserOAuthSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_oauth_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/oauth/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_oauth_used_by_listParams,
    response: {
      200: SourcesModel.sources_user_connections_oauth_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_user_connections_oauth_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/plex', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_user_connections_plex_listQuery,
    response: {
      200: 'PaginatedUserPlexSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_plex_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/user_connections/plex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserPlexSourceConnectionRequest',
    response: { 201: 'UserPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_plex_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/plex/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_plex_retrieveParams,
    response: { 200: 'UserPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_plex_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/user_connections/plex/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_plex_updateParams,
    body: 'UserPlexSourceConnectionRequest',
    response: { 200: 'UserPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_plex_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/user_connections/plex/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_plex_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_plex_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/user_connections/plex/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_plex_partial_updateParams,
    body: 'PatchedUserPlexSourceConnectionRequest',
    response: { 200: 'UserPlexSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_plex_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/plex/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_plex_used_by_listParams,
    response: {
      200: SourcesModel.sources_user_connections_plex_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_user_connections_plex_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/saml', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_user_connections_saml_listQuery,
    response: {
      200: 'PaginatedUserSAMLSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_saml_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/user_connections/saml', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserSAMLSourceConnectionRequest',
    response: { 201: 'UserSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_saml_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/saml/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_saml_retrieveParams,
    response: { 200: 'UserSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_saml_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/user_connections/saml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_saml_updateParams,
    body: 'UserSAMLSourceConnectionRequest',
    response: { 200: 'UserSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_saml_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/user_connections/saml/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_saml_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_saml_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/user_connections/saml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_saml_partial_updateParams,
    body: 'PatchedUserSAMLSourceConnectionRequest',
    response: { 200: 'UserSAMLSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_saml_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/saml/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_saml_used_by_listParams,
    response: {
      200: SourcesModel.sources_user_connections_saml_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_user_connections_saml_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/telegram', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.sources_user_connections_telegram_listQuery,
    response: {
      200: 'PaginatedUserTelegramSourceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_telegram_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/sources/user_connections/telegram', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserTelegramSourceConnectionRequest',
    response: { 201: 'UserTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_telegram_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/telegram/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_telegram_retrieveParams,
    response: { 200: 'UserTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_telegram_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/sources/user_connections/telegram/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_telegram_updateParams,
    body: 'UserTelegramSourceConnectionRequest',
    response: { 200: 'UserTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_telegram_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/sources/user_connections/telegram/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_telegram_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_telegram_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/sources/user_connections/telegram/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_telegram_partial_updateParams,
    body: 'PatchedUserTelegramSourceConnectionRequest',
    response: { 200: 'UserTelegramSourceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['sources'],
      description: 'User-source connection Viewset',
      operationId: 'sources_user_connections_telegram_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/sources/user_connections/telegram/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.sources_user_connections_telegram_used_by_listParams,
    response: {
      200: SourcesModel.sources_user_connections_telegram_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
      operationId: 'sources_user_connections_telegram_used_by_list',
      security: [{ authentik: [] }],
    },
  })
