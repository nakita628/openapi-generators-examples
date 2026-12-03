import { Elysia, t } from 'elysia'
import {
  ApplicationSchema,
  ApplicationEntitlementSchema,
  ApplicationEntitlementRequestSchema,
  ApplicationRequestSchema,
  AuthenticatedSessionSchema,
  AutocompleteSchema,
  BrandSchema,
  BrandRequestSchema,
  BulkDeleteSessionResponseSchema,
  ClientTypeEnumSchema,
  CompatibilityModeEnumSchema,
  ContentTypeSchema,
  CurrentBrandSchema,
  DataExportSchema,
  DigestAlgorithmEnumSchema,
  EncryptionAlgorithmEnumSchema,
  FooterLinkSchema,
  GenericErrorSchema,
  GoogleWorkspaceProviderRequestSchema,
  GrantTypeEnumSchema,
  GroupSchema,
  GroupRequestSchema,
  ImpersonationRequestSchema,
  IntentEnumSchema,
  IssuerModeEnumSchema,
  LDAPAPIAccessModeSchema,
  LDAPProviderRequestSchema,
  LinkSchema,
  LogEventSchema,
  LogLevelEnumSchema,
  MatchingModeEnumSchema,
  MicrosoftEntraProviderRequestSchema,
  OAuth2ProviderLogoutMethodEnumSchema,
  OAuth2ProviderRequestSchema,
  ObjectAttributeSchema,
  ObjectAttributeRequestSchema,
  ObjectAttributeTypeEnumSchema,
  OutgoingSyncDeleteActionSchema,
  PaginatedApplicationEntitlementListSchema,
  PaginatedApplicationListSchema,
  PaginatedAuthenticatedSessionListSchema,
  PaginatedBrandListSchema,
  PaginatedGroupListSchema,
  PaginatedObjectAttributeListSchema,
  PaginatedRequestableTargetListSchema,
  PaginatedTokenListSchema,
  PaginatedUserConsentListSchema,
  PaginatedUserListSchema,
  PaginationSchema,
  PartialGroupSchema,
  PartialUserSchema,
  PatchedApplicationEntitlementRequestSchema,
  PatchedApplicationRequestSchema,
  PatchedBrandRequestSchema,
  PatchedGroupRequestSchema,
  PatchedObjectAttributeRequestSchema,
  PatchedTokenRequestSchema,
  PatchedUserRequestSchema,
  PolicyEngineModeSchema,
  PolicyTestResultSchema,
  ProviderSchema,
  ProviderModelEnumSchema,
  ProxyModeSchema,
  ProxyProviderRequestSchema,
  RACProviderAuthModeEnumSchema,
  RACProviderRequestSchema,
  RadiusProviderRequestSchema,
  RedirectURIRequestSchema,
  RedirectURITypeEnumSchema,
  RelatedGroupSchema,
  RequestableTargetSchema,
  RoleSchema,
  SAMLBindingsEnumSchema,
  SAMLLogoutMethodsSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLProviderRequestSchema,
  SCIMAuthenticationModeEnumSchema,
  SCIMProviderRequestSchema,
  SSFProviderRequestSchema,
  SessionUserSchema,
  SignatureAlgorithmEnumSchema,
  SubModeEnumSchema,
  ThemedUrlsSchema,
  TokenSchema,
  TokenRequestSchema,
  TokenSetKeyRequestSchema,
  TokenViewSchema,
  TransactionApplicationRequestSchema,
  TransactionApplicationResponseSchema,
  TransactionPolicyBindingRequestSchema,
  UiThemeEnumSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  UserSchema,
  UserAccountLockdownRequestSchema,
  UserAccountRequestSchema,
  UserConsentSchema,
  UserPasswordHashSetRequestSchema,
  UserPasswordSetRequestSchema,
  UserPathSchema,
  UserRecoveryEmailRequestSchema,
  UserRecoveryLinkRequestSchema,
  UserRequestSchema,
  UserSelfSchema,
  UserSelfGroupsSchema,
  UserSelfRolesSchema,
  UserServiceAccountRequestSchema,
  UserServiceAccountResponseSchema,
  UserSwitchActionEnumSchema,
  UserSwitchRequestSchema,
  UserSwitchResponseSchema,
  UserTypeEnumSchema,
  ValidationErrorSchema,
  WSFedSAMLVersionEnumSchema,
  WSFederationProviderRequestSchema,
  ModelRequestSchema,
} from '../../components/schemas'
import { CoreModel } from './model'

export const core = new Elysia()
  .model({
    Application: ApplicationSchema,
    ApplicationEntitlement: ApplicationEntitlementSchema,
    ApplicationEntitlementRequest: ApplicationEntitlementRequestSchema,
    ApplicationRequest: ApplicationRequestSchema,
    AuthenticatedSession: AuthenticatedSessionSchema,
    Autocomplete: AutocompleteSchema,
    Brand: BrandSchema,
    BrandRequest: BrandRequestSchema,
    BulkDeleteSessionResponse: BulkDeleteSessionResponseSchema,
    ClientTypeEnum: ClientTypeEnumSchema,
    CompatibilityModeEnum: CompatibilityModeEnumSchema,
    ContentType: ContentTypeSchema,
    CurrentBrand: CurrentBrandSchema,
    DataExport: DataExportSchema,
    DigestAlgorithmEnum: DigestAlgorithmEnumSchema,
    EncryptionAlgorithmEnum: EncryptionAlgorithmEnumSchema,
    FooterLink: FooterLinkSchema,
    GenericError: GenericErrorSchema,
    GoogleWorkspaceProviderRequest: GoogleWorkspaceProviderRequestSchema,
    GrantTypeEnum: GrantTypeEnumSchema,
    Group: GroupSchema,
    GroupRequest: GroupRequestSchema,
    ImpersonationRequest: ImpersonationRequestSchema,
    IntentEnum: IntentEnumSchema,
    IssuerModeEnum: IssuerModeEnumSchema,
    LDAPAPIAccessMode: LDAPAPIAccessModeSchema,
    LDAPProviderRequest: LDAPProviderRequestSchema,
    Link: LinkSchema,
    LogEvent: LogEventSchema,
    LogLevelEnum: LogLevelEnumSchema,
    MatchingModeEnum: MatchingModeEnumSchema,
    MicrosoftEntraProviderRequest: MicrosoftEntraProviderRequestSchema,
    OAuth2ProviderLogoutMethodEnum: OAuth2ProviderLogoutMethodEnumSchema,
    OAuth2ProviderRequest: OAuth2ProviderRequestSchema,
    ObjectAttribute: ObjectAttributeSchema,
    ObjectAttributeRequest: ObjectAttributeRequestSchema,
    ObjectAttributeTypeEnum: ObjectAttributeTypeEnumSchema,
    OutgoingSyncDeleteAction: OutgoingSyncDeleteActionSchema,
    PaginatedApplicationEntitlementList: PaginatedApplicationEntitlementListSchema,
    PaginatedApplicationList: PaginatedApplicationListSchema,
    PaginatedAuthenticatedSessionList: PaginatedAuthenticatedSessionListSchema,
    PaginatedBrandList: PaginatedBrandListSchema,
    PaginatedGroupList: PaginatedGroupListSchema,
    PaginatedObjectAttributeList: PaginatedObjectAttributeListSchema,
    PaginatedRequestableTargetList: PaginatedRequestableTargetListSchema,
    PaginatedTokenList: PaginatedTokenListSchema,
    PaginatedUserConsentList: PaginatedUserConsentListSchema,
    PaginatedUserList: PaginatedUserListSchema,
    Pagination: PaginationSchema,
    PartialGroup: PartialGroupSchema,
    PartialUser: PartialUserSchema,
    PatchedApplicationEntitlementRequest: PatchedApplicationEntitlementRequestSchema,
    PatchedApplicationRequest: PatchedApplicationRequestSchema,
    PatchedBrandRequest: PatchedBrandRequestSchema,
    PatchedGroupRequest: PatchedGroupRequestSchema,
    PatchedObjectAttributeRequest: PatchedObjectAttributeRequestSchema,
    PatchedTokenRequest: PatchedTokenRequestSchema,
    PatchedUserRequest: PatchedUserRequestSchema,
    PolicyEngineMode: PolicyEngineModeSchema,
    PolicyTestResult: PolicyTestResultSchema,
    Provider: ProviderSchema,
    ProviderModelEnum: ProviderModelEnumSchema,
    ProxyMode: ProxyModeSchema,
    ProxyProviderRequest: ProxyProviderRequestSchema,
    RACProviderAuthModeEnum: RACProviderAuthModeEnumSchema,
    RACProviderRequest: RACProviderRequestSchema,
    RadiusProviderRequest: RadiusProviderRequestSchema,
    RedirectURIRequest: RedirectURIRequestSchema,
    RedirectURITypeEnum: RedirectURITypeEnumSchema,
    RelatedGroup: RelatedGroupSchema,
    RequestableTarget: RequestableTargetSchema,
    Role: RoleSchema,
    SAMLBindingsEnum: SAMLBindingsEnumSchema,
    SAMLLogoutMethods: SAMLLogoutMethodsSchema,
    SAMLNameIDPolicyEnum: SAMLNameIDPolicyEnumSchema,
    SAMLProviderRequest: SAMLProviderRequestSchema,
    SCIMAuthenticationModeEnum: SCIMAuthenticationModeEnumSchema,
    SCIMProviderRequest: SCIMProviderRequestSchema,
    SSFProviderRequest: SSFProviderRequestSchema,
    SessionUser: SessionUserSchema,
    SignatureAlgorithmEnum: SignatureAlgorithmEnumSchema,
    SubModeEnum: SubModeEnumSchema,
    ThemedUrls: ThemedUrlsSchema,
    Token: TokenSchema,
    TokenRequest: TokenRequestSchema,
    TokenSetKeyRequest: TokenSetKeyRequestSchema,
    TokenView: TokenViewSchema,
    TransactionApplicationRequest: TransactionApplicationRequestSchema,
    TransactionApplicationResponse: TransactionApplicationResponseSchema,
    TransactionPolicyBindingRequest: TransactionPolicyBindingRequestSchema,
    UiThemeEnum: UiThemeEnumSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    User: UserSchema,
    UserAccountLockdownRequest: UserAccountLockdownRequestSchema,
    UserAccountRequest: UserAccountRequestSchema,
    UserConsent: UserConsentSchema,
    UserPasswordHashSetRequest: UserPasswordHashSetRequestSchema,
    UserPasswordSetRequest: UserPasswordSetRequestSchema,
    UserPath: UserPathSchema,
    UserRecoveryEmailRequest: UserRecoveryEmailRequestSchema,
    UserRecoveryLinkRequest: UserRecoveryLinkRequestSchema,
    UserRequest: UserRequestSchema,
    UserSelf: UserSelfSchema,
    UserSelfGroups: UserSelfGroupsSchema,
    UserSelfRoles: UserSelfRolesSchema,
    UserServiceAccountRequest: UserServiceAccountRequestSchema,
    UserServiceAccountResponse: UserServiceAccountResponseSchema,
    UserSwitchActionEnum: UserSwitchActionEnumSchema,
    UserSwitchRequest: UserSwitchRequestSchema,
    UserSwitchResponse: UserSwitchResponseSchema,
    UserTypeEnum: UserTypeEnumSchema,
    ValidationError: ValidationErrorSchema,
    WSFedSAMLVersionEnum: WSFedSAMLVersionEnumSchema,
    WSFederationProviderRequest: WSFederationProviderRequestSchema,
    ModelRequest: ModelRequestSchema,
  })
  .get('/core/application_entitlements', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_application_entitlements_listQuery,
    response: {
      200: 'PaginatedApplicationEntitlementList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      operationId: 'core_application_entitlements_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/core/application_entitlements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationEntitlementRequest',
    response: { 201: 'ApplicationEntitlement', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      operationId: 'core_application_entitlements_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/application_entitlements/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_application_entitlements_retrieveParams,
    response: { 200: 'ApplicationEntitlement', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      operationId: 'core_application_entitlements_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/core/application_entitlements/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_application_entitlements_updateParams,
    body: 'ApplicationEntitlementRequest',
    response: { 200: 'ApplicationEntitlement', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      operationId: 'core_application_entitlements_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/application_entitlements/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_application_entitlements_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      operationId: 'core_application_entitlements_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/core/application_entitlements/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_application_entitlements_partial_updateParams,
    body: 'PatchedApplicationEntitlementRequest',
    response: { 200: 'ApplicationEntitlement', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      operationId: 'core_application_entitlements_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/application_entitlements/:pbm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_application_entitlements_used_by_listParams,
    response: {
      200: CoreModel.core_application_entitlements_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_application_entitlements_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/application_entitlements/requestable', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_application_entitlements_requestable_listQuery,
    response: {
      200: 'PaginatedRequestableTargetList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'List application entitlements which the current user can request access to',
      operationId: 'core_application_entitlements_requestable_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_applications_listQuery,
    response: { 200: 'PaginatedApplicationList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Application Viewset',
      operationId: 'core_applications_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/core/applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationRequest',
    response: { 201: 'Application', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Application Viewset',
      operationId: 'core_applications_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/applications/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_applications_retrieveParams,
    response: { 200: 'Application', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Application Viewset',
      operationId: 'core_applications_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/core/applications/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_applications_updateParams,
    body: 'ApplicationRequest',
    response: { 200: 'Application', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Application Viewset',
      operationId: 'core_applications_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/applications/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_applications_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Application Viewset',
      operationId: 'core_applications_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/core/applications/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_applications_partial_updateParams,
    body: 'PatchedApplicationRequest',
    response: { 200: 'Application', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Application Viewset',
      operationId: 'core_applications_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/applications/:slug/check_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_applications_check_access_retrieveParams,
    query: CoreModel.core_applications_check_access_retrieveQuery,
    response: { 200: 'PolicyTestResult', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Check access to a single application by slug',
      operationId: 'core_applications_check_access_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/applications/:slug/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_applications_used_by_listParams,
    response: {
      200: CoreModel.core_applications_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_applications_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/applications/@accessible', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_applications_accessible_listQuery,
    response: { 200: 'PaginatedApplicationList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'List applications the user passes policies for, regardless of RBAC permissions',
      operationId: 'core_applications_accessible_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/applications/requestable', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_applications_requestable_listQuery,
    response: { 200: 'PaginatedApplicationList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'List applications which the current user can request access to',
      operationId: 'core_applications_requestable_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/authenticated_sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_authenticated_sessions_listQuery,
    response: {
      200: 'PaginatedAuthenticatedSessionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'AuthenticatedSession Viewset',
      operationId: 'core_authenticated_sessions_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/authenticated_sessions/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_authenticated_sessions_retrieveParams,
    response: { 200: 'AuthenticatedSession', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'AuthenticatedSession Viewset',
      operationId: 'core_authenticated_sessions_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/authenticated_sessions/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_authenticated_sessions_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'AuthenticatedSession Viewset',
      operationId: 'core_authenticated_sessions_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/authenticated_sessions/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_authenticated_sessions_used_by_listParams,
    response: {
      200: CoreModel.core_authenticated_sessions_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_authenticated_sessions_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/authenticated_sessions/bulk_delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_authenticated_sessions_bulk_delete_destroyQuery,
    response: { 200: 'BulkDeleteSessionResponse', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Bulk revoke all sessions for multiple users',
      operationId: 'core_authenticated_sessions_bulk_delete_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/brands', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_brands_listQuery,
    response: { 200: 'PaginatedBrandList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Brand Viewset',
      operationId: 'core_brands_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/core/brands', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BrandRequest',
    response: { 201: 'Brand', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Brand Viewset',
      operationId: 'core_brands_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/brands/:brand_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_brands_retrieveParams,
    response: { 200: 'Brand', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Brand Viewset',
      operationId: 'core_brands_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/core/brands/:brand_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_brands_updateParams,
    body: 'BrandRequest',
    response: { 200: 'Brand', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Brand Viewset',
      operationId: 'core_brands_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/brands/:brand_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_brands_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Brand Viewset',
      operationId: 'core_brands_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/core/brands/:brand_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_brands_partial_updateParams,
    body: 'PatchedBrandRequest',
    response: { 200: 'Brand', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Brand Viewset',
      operationId: 'core_brands_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/brands/:brand_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_brands_used_by_listParams,
    response: {
      200: CoreModel.core_brands_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_brands_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/brands/current', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CurrentBrand', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Get current brand',
      operationId: 'core_brands_current_retrieve',
      security: [{ authentik: [] }, {}],
    },
  })
  .get('/core/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_groups_listQuery,
    response: { 200: 'PaginatedGroupList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Group Viewset',
      operationId: 'core_groups_list',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupRequest',
    response: { 201: 'Group', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Group Viewset',
      operationId: 'core_groups_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/groups/:group_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_groups_retrieveParams,
    query: CoreModel.core_groups_retrieveQuery,
    response: { 200: 'Group', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Group Viewset',
      operationId: 'core_groups_retrieve',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .put('/core/groups/:group_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_groups_updateParams,
    body: 'GroupRequest',
    response: { 200: 'Group', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Group Viewset',
      operationId: 'core_groups_update',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .delete('/core/groups/:group_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_groups_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Group Viewset',
      operationId: 'core_groups_destroy',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .patch('/core/groups/:group_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_groups_partial_updateParams,
    body: 'PatchedGroupRequest',
    response: { 200: 'Group', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Group Viewset',
      operationId: 'core_groups_partial_update',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/groups/:group_uuid/add_user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_groups_add_user_createParams,
    body: 'UserAccountRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['core'],
      description: 'Add user to group',
      operationId: 'core_groups_add_user_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/groups/:group_uuid/remove_user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_groups_remove_user_createParams,
    body: 'UserAccountRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['core'],
      description: 'Remove user from group',
      operationId: 'core_groups_remove_user_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/groups/:group_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_groups_used_by_listParams,
    response: {
      200: CoreModel.core_groups_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_groups_used_by_list',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/object_attributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_object_attributes_listQuery,
    response: { 200: 'PaginatedObjectAttributeList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      operationId: 'core_object_attributes_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/core/object_attributes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ObjectAttributeRequest',
    response: { 201: 'ObjectAttribute', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      operationId: 'core_object_attributes_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/object_attributes/:attribute_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_object_attributes_retrieveParams,
    response: { 200: 'ObjectAttribute', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      operationId: 'core_object_attributes_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/core/object_attributes/:attribute_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_object_attributes_updateParams,
    body: 'ObjectAttributeRequest',
    response: { 200: 'ObjectAttribute', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      operationId: 'core_object_attributes_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/object_attributes/:attribute_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_object_attributes_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      operationId: 'core_object_attributes_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/core/object_attributes/:attribute_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_object_attributes_partial_updateParams,
    body: 'PatchedObjectAttributeRequest',
    response: { 200: 'ObjectAttribute', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      operationId: 'core_object_attributes_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_tokens_listQuery,
    response: { 200: 'PaginatedTokenList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Token Viewset',
      operationId: 'core_tokens_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/core/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenRequest',
    response: { 201: 'Token', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Token Viewset',
      operationId: 'core_tokens_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/tokens/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_tokens_retrieveParams,
    response: { 200: 'Token', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Token Viewset',
      operationId: 'core_tokens_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/core/tokens/:identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_tokens_updateParams,
    body: 'TokenRequest',
    response: { 200: 'Token', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Token Viewset',
      operationId: 'core_tokens_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/tokens/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_tokens_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Token Viewset',
      operationId: 'core_tokens_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/core/tokens/:identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_tokens_partial_updateParams,
    body: 'PatchedTokenRequest',
    response: { 200: 'Token', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Token Viewset',
      operationId: 'core_tokens_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/core/tokens/:identifier/set_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_tokens_set_key_createParams,
    body: 'TokenSetKeyRequest',
    response: { 204: t.Void(), 400: t.Void(), 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['core'],
      description:
        'Set token key. Action is logged as event. `authentik_core.set_token_key` permission\nis required.',
      operationId: 'core_tokens_set_key_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/tokens/:identifier/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_tokens_used_by_listParams,
    response: {
      200: CoreModel.core_tokens_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_tokens_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/tokens/:identifier/view_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_tokens_view_key_retrieveParams,
    response: { 200: 'TokenView', 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['core'],
      description: 'Return token key and log access',
      operationId: 'core_tokens_view_key_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/core/transactional/applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionApplicationRequest',
    response: {
      200: 'TransactionApplicationResponse',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Convert data into a blueprint, validate it and apply it',
      operationId: 'core_transactional_applications_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/user_consent', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_user_consent_listQuery,
    response: { 200: 'PaginatedUserConsentList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'UserConsent Viewset',
      operationId: 'core_user_consent_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/user_consent/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_user_consent_retrieveParams,
    response: { 200: 'UserConsent', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'UserConsent Viewset',
      operationId: 'core_user_consent_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/core/user_consent/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_user_consent_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'UserConsent Viewset',
      operationId: 'core_user_consent_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/user_consent/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_user_consent_used_by_listParams,
    response: {
      200: CoreModel.core_user_consent_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_user_consent_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/core/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_users_listQuery,
    response: { 200: 'PaginatedUserList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'User Viewset',
      operationId: 'core_users_list',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequest',
    response: { 201: 'User', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'User Viewset',
      operationId: 'core_users_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_retrieveParams,
    response: { 200: 'User', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'User Viewset',
      operationId: 'core_users_retrieve',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .put('/core/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_updateParams,
    body: 'UserRequest',
    response: { 200: 'User', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'User Viewset',
      operationId: 'core_users_update',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .delete('/core/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'User Viewset',
      operationId: 'core_users_destroy',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .patch('/core/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_partial_updateParams,
    body: 'PatchedUserRequest',
    response: { 200: 'User', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'User Viewset',
      operationId: 'core_users_partial_update',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/:id/impersonate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_impersonate_createParams,
    body: 'ImpersonationRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Impersonate a user',
      operationId: 'core_users_impersonate_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/:id/recovery', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_recovery_createParams,
    body: 'UserRecoveryLinkRequest',
    response: { 200: 'Link', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Create a temporary link that a user can use to recover their account',
      operationId: 'core_users_recovery_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/:id/recovery_email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_recovery_email_createParams,
    body: 'UserRecoveryEmailRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description:
        'Send an email with a temporary link that a user can use to recover their account',
      operationId: 'core_users_recovery_email_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/:id/set_password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_set_password_createParams,
    body: 'UserPasswordSetRequest',
    response: { 204: t.Void(), 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Set password for user',
      operationId: 'core_users_set_password_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/:id/set_password_hash', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_set_password_hash_createParams,
    body: 'UserPasswordHashSetRequest',
    response: { 204: t.Void(), 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description:
        "Set a user's password from a pre-hashed Django password value.\n\nSubmit the Django password hash in the shared ``password`` request field.\n\nThis updates authentik's local password verifier only. It does not attempt\nto propagate the password change to LDAP or Kerberos because no raw password\nis available from the request payload.",
      operationId: 'core_users_set_password_hash_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/users/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoreModel.core_users_used_by_listParams,
    response: {
      200: CoreModel.core_users_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
      operationId: 'core_users_used_by_list',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/account_lockdown', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserAccountLockdownRequest',
    response: { 200: 'Link', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['core'],
      description: 'Choose the target account, then return a flow link.',
      operationId: 'core_users_account_lockdown_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_users_export_createQuery,
    response: { 201: 'DataExport', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description:
        'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
      operationId: 'core_users_export_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/users/impersonate_end', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'End Impersonation a user',
      operationId: 'core_users_impersonate_end_retrieve',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SessionUser', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Get information about current user',
      operationId: 'core_users_me_retrieve',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .get('/core/users/paths', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_users_paths_retrieveQuery,
    response: { 200: 'UserPath', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Get all user paths',
      operationId: 'core_users_paths_retrieve',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/service_account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserServiceAccountRequest',
    response: { 200: 'UserServiceAccountResponse', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Create a new user account that is marked as a service account',
      operationId: 'core_users_service_account_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
  .post('/core/users/switch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CoreModel.core_users_switch_createQuery,
    body: 'UserSwitchRequest',
    response: { 200: 'UserSwitchResponse', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['core'],
      description: 'Start browser user switching.',
      operationId: 'core_users_switch_create',
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
    },
  })
