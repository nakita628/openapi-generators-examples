import { Elysia, t } from 'elysia'
import {
  AbstractPolicyRepresentationSchema,
  AccessSchema,
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  ApplicationRepresentationSchema,
  AuthDetailsRepresentationSchema,
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  AuthorizationSchema,
  AuthorizationDetailsJSONRepresentationSchema,
  AuthorizationSchemaSchema,
  BruteForceStrategySchema,
  CertificateRepresentationSchema,
  ClaimRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientMappingsRepresentationSchema,
  ClientPoliciesRepresentationSchema,
  ClientPolicyConditionRepresentationSchema,
  ClientPolicyExecutorRepresentationSchema,
  ClientPolicyRepresentationSchema,
  ClientProfileRepresentationSchema,
  ClientProfilesRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ClientTemplateRepresentationSchema,
  ClientTypeRepresentationSchema,
  ClientTypesRepresentationSchema,
  ComponentExportRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CompositesSchema,
  ConfigPropertyRepresentationSchema,
  ConfirmationSchema,
  CredentialRepresentationSchema,
  DecisionEffectSchema,
  DecisionStrategySchema,
  ErrorRepresentationSchema,
  EvaluationResultRepresentationSchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IDTokenSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  IssuedVerifiableCredentialRepresentationSchema,
  KeyMetadataRepresentationSchema,
  KeyStoreConfigSchema,
  KeyUseSchema,
  KeysMetadataRepresentationSchema,
  LogicSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  MemberRepresentationSchema,
  MembershipTypeSchema,
  MultivaluedHashMapStringComponentExportRepresentationSchema,
  MultivaluedHashMapStringStringSchema,
  OAuthClientRepresentationSchema,
  OrganizationDomainRepresentationSchema,
  OrganizationIdentityProviderLinkRepresentationSchema,
  OrganizationInvitationRepresentationSchema,
  OrganizationRepresentationSchema,
  PermissionSchema,
  PolicyEnforcementModeSchema,
  PolicyEvaluationRequestSchema,
  PolicyEvaluationResponseSchema,
  PolicyProviderRepresentationSchema,
  PolicyRepresentationSchema,
  PolicyResultRepresentationSchema,
  PropertyConfigSchema,
  ProtocolMapperEvaluationRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RawJsonValueSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionConfigInfoRepresentationSchema,
  RequiredActionConfigRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceOwnerRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  ResourceTypeSchema,
  RoleRepresentationSchema,
  RolesRepresentationSchema,
  SamlExampleResponseSchema,
  ScopeMappingRepresentationSchema,
  ScopeRepresentationSchema,
  SocialLinkRepresentationSchema,
  StatusSchema,
  StepExecutionStatusSchema,
  UPAttributeSchema,
  UPAttributePermissionsSchema,
  UPAttributeRequiredSchema,
  UPAttributeSelectorSchema,
  UPConfigSchema,
  UPGroupSchema,
  UnmanagedAttributePolicySchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserProfileAttributeGroupMetadataSchema,
  UserProfileAttributeMetadataSchema,
  UserProfileMetadataSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
  UserVerifiableCredentialRepresentationSchema,
  WorkflowConcurrencyRepresentationSchema,
  WorkflowRepresentationSchema,
  WorkflowScheduleRepresentationSchema,
  WorkflowStateRepresentationSchema,
  WorkflowStepRepresentationSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AbstractPolicyRepresentation: AbstractPolicyRepresentationSchema,
    Access: AccessSchema,
    AccessToken: AccessTokenSchema,
    AdminEventRepresentation: AdminEventRepresentationSchema,
    ApplicationRepresentation: ApplicationRepresentationSchema,
    AuthDetailsRepresentation: AuthDetailsRepresentationSchema,
    AuthenticationExecutionExportRepresentation: AuthenticationExecutionExportRepresentationSchema,
    AuthenticationExecutionInfoRepresentation: AuthenticationExecutionInfoRepresentationSchema,
    AuthenticationExecutionRepresentation: AuthenticationExecutionRepresentationSchema,
    AuthenticationFlowRepresentation: AuthenticationFlowRepresentationSchema,
    AuthenticatorConfigInfoRepresentation: AuthenticatorConfigInfoRepresentationSchema,
    AuthenticatorConfigRepresentation: AuthenticatorConfigRepresentationSchema,
    Authorization: AuthorizationSchema,
    AuthorizationDetailsJSONRepresentation: AuthorizationDetailsJSONRepresentationSchema,
    AuthorizationSchema: AuthorizationSchemaSchema,
    BruteForceStrategy: BruteForceStrategySchema,
    CertificateRepresentation: CertificateRepresentationSchema,
    ClaimRepresentation: ClaimRepresentationSchema,
    ClientInitialAccessCreatePresentation: ClientInitialAccessCreatePresentationSchema,
    ClientInitialAccessPresentation: ClientInitialAccessPresentationSchema,
    ClientMappingsRepresentation: ClientMappingsRepresentationSchema,
    ClientPoliciesRepresentation: ClientPoliciesRepresentationSchema,
    ClientPolicyConditionRepresentation: ClientPolicyConditionRepresentationSchema,
    ClientPolicyExecutorRepresentation: ClientPolicyExecutorRepresentationSchema,
    ClientPolicyRepresentation: ClientPolicyRepresentationSchema,
    ClientProfileRepresentation: ClientProfileRepresentationSchema,
    ClientProfilesRepresentation: ClientProfilesRepresentationSchema,
    ClientRepresentation: ClientRepresentationSchema,
    ClientScopeRepresentation: ClientScopeRepresentationSchema,
    ClientTemplateRepresentation: ClientTemplateRepresentationSchema,
    ClientTypeRepresentation: ClientTypeRepresentationSchema,
    ClientTypesRepresentation: ClientTypesRepresentationSchema,
    ComponentExportRepresentation: ComponentExportRepresentationSchema,
    ComponentRepresentation: ComponentRepresentationSchema,
    ComponentTypeRepresentation: ComponentTypeRepresentationSchema,
    Composites: CompositesSchema,
    ConfigPropertyRepresentation: ConfigPropertyRepresentationSchema,
    Confirmation: ConfirmationSchema,
    CredentialRepresentation: CredentialRepresentationSchema,
    DecisionEffect: DecisionEffectSchema,
    DecisionStrategy: DecisionStrategySchema,
    ErrorRepresentation: ErrorRepresentationSchema,
    EvaluationResultRepresentation: EvaluationResultRepresentationSchema,
    EventRepresentation: EventRepresentationSchema,
    FederatedIdentityRepresentation: FederatedIdentityRepresentationSchema,
    GlobalRequestResult: GlobalRequestResultSchema,
    GroupRepresentation: GroupRepresentationSchema,
    IDToken: IDTokenSchema,
    IdentityProviderMapperRepresentation: IdentityProviderMapperRepresentationSchema,
    IdentityProviderRepresentation: IdentityProviderRepresentationSchema,
    IssuedVerifiableCredentialRepresentation: IssuedVerifiableCredentialRepresentationSchema,
    KeyMetadataRepresentation: KeyMetadataRepresentationSchema,
    KeyStoreConfig: KeyStoreConfigSchema,
    KeyUse: KeyUseSchema,
    KeysMetadataRepresentation: KeysMetadataRepresentationSchema,
    Logic: LogicSchema,
    ManagementPermissionReference: ManagementPermissionReferenceSchema,
    MappingsRepresentation: MappingsRepresentationSchema,
    MemberRepresentation: MemberRepresentationSchema,
    MembershipType: MembershipTypeSchema,
    MultivaluedHashMapStringComponentExportRepresentation:
      MultivaluedHashMapStringComponentExportRepresentationSchema,
    MultivaluedHashMapStringString: MultivaluedHashMapStringStringSchema,
    OAuthClientRepresentation: OAuthClientRepresentationSchema,
    OrganizationDomainRepresentation: OrganizationDomainRepresentationSchema,
    OrganizationIdentityProviderLinkRepresentation:
      OrganizationIdentityProviderLinkRepresentationSchema,
    OrganizationInvitationRepresentation: OrganizationInvitationRepresentationSchema,
    OrganizationRepresentation: OrganizationRepresentationSchema,
    Permission: PermissionSchema,
    PolicyEnforcementMode: PolicyEnforcementModeSchema,
    PolicyEvaluationRequest: PolicyEvaluationRequestSchema,
    PolicyEvaluationResponse: PolicyEvaluationResponseSchema,
    PolicyProviderRepresentation: PolicyProviderRepresentationSchema,
    PolicyRepresentation: PolicyRepresentationSchema,
    PolicyResultRepresentation: PolicyResultRepresentationSchema,
    PropertyConfig: PropertyConfigSchema,
    ProtocolMapperEvaluationRepresentation: ProtocolMapperEvaluationRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
    RawJsonValue: RawJsonValueSchema,
    RealmEventsConfigRepresentation: RealmEventsConfigRepresentationSchema,
    RealmRepresentation: RealmRepresentationSchema,
    RequiredActionConfigInfoRepresentation: RequiredActionConfigInfoRepresentationSchema,
    RequiredActionConfigRepresentation: RequiredActionConfigRepresentationSchema,
    RequiredActionProviderRepresentation: RequiredActionProviderRepresentationSchema,
    ResourceOwnerRepresentation: ResourceOwnerRepresentationSchema,
    ResourceRepresentation: ResourceRepresentationSchema,
    ResourceServerRepresentation: ResourceServerRepresentationSchema,
    ResourceType: ResourceTypeSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RolesRepresentation: RolesRepresentationSchema,
    SamlExampleResponse: SamlExampleResponseSchema,
    ScopeMappingRepresentation: ScopeMappingRepresentationSchema,
    ScopeRepresentation: ScopeRepresentationSchema,
    SocialLinkRepresentation: SocialLinkRepresentationSchema,
    Status: StatusSchema,
    StepExecutionStatus: StepExecutionStatusSchema,
    UPAttribute: UPAttributeSchema,
    UPAttributePermissions: UPAttributePermissionsSchema,
    UPAttributeRequired: UPAttributeRequiredSchema,
    UPAttributeSelector: UPAttributeSelectorSchema,
    UPConfig: UPConfigSchema,
    UPGroup: UPGroupSchema,
    UnmanagedAttributePolicy: UnmanagedAttributePolicySchema,
    UserConsentRepresentation: UserConsentRepresentationSchema,
    UserFederationMapperRepresentation: UserFederationMapperRepresentationSchema,
    UserFederationProviderRepresentation: UserFederationProviderRepresentationSchema,
    UserProfileAttributeGroupMetadata: UserProfileAttributeGroupMetadataSchema,
    UserProfileAttributeMetadata: UserProfileAttributeMetadataSchema,
    UserProfileMetadata: UserProfileMetadataSchema,
    UserRepresentation: UserRepresentationSchema,
    UserSessionRepresentation: UserSessionRepresentationSchema,
    UserVerifiableCredentialRepresentation: UserVerifiableCredentialRepresentationSchema,
    WorkflowConcurrencyRepresentation: WorkflowConcurrencyRepresentationSchema,
    WorkflowRepresentation: WorkflowRepresentationSchema,
    WorkflowScheduleRepresentation: WorkflowScheduleRepresentationSchema,
    WorkflowStateRepresentation: WorkflowStateRepresentationSchema,
    WorkflowStepRepresentation: WorkflowStepRepresentationSchema,
  })
  .get('/admin/realms', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getAdminRealmsQuery,
    response: { 200: AdminModel.getAdminRealmsResponse200, 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get accessible realms Returns a list of accessible realms. The list is filtered based on what realms the caller is allowed to view.',
      operationId: 'getAdminRealms',
    },
  })
  .post('/admin/realms', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.postAdminRealmsBody,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Import a realm. Imports a realm from a full representation of that realm.',
      description: 'Realm name must be unique.',
      operationId: 'postAdminRealms',
    },
  })
  .get('/admin/realms/:realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmParams,
    response: { 200: 'RealmRepresentation', 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get the top-level representation of the realm It will not include nested information like User and Client representations.',
      operationId: 'getAdminRealmsByRealm',
    },
  })
  .put('/admin/realms/:realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmParams,
    body: 'RealmRepresentation',
    response: {
      204: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Update the top-level information of the realm Any user, roles or client information in the representation will be ignored.',
      description: 'This will only update top-level attributes of the realm.',
      operationId: 'putAdminRealmsByRealm',
    },
  })
  .delete('/admin/realms/:realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Delete the realm',
      operationId: 'deleteAdminRealmsByRealm',
    },
  })
  .get('/admin/realms/:realm/admin-events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAdminEventsParams,
    query: AdminModel.getAdminRealmsByRealmAdminEventsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmAdminEventsResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get admin events Returns all admin events, or filters events based on URL query parameters listed here',
      operationId: 'getAdminRealmsByRealmAdminEvents',
    },
  })
  .delete('/admin/realms/:realm/admin-events', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmAdminEventsParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Delete all admin events',
      operationId: 'deleteAdminRealmsByRealmAdminEvents',
    },
  })
  .delete('/admin/realms/:realm/attack-detection/brute-force/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmAttackDetectionBruteForceUsersParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for all users This can release temporary disabled users',
      operationId: 'deleteAdminRealmsByRealmAttackDetectionBruteForceUsers',
    },
  })
  .get('/admin/realms/:realm/attack-detection/brute-force/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAttackDetectionBruteForceUsersByUserIdParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmAttackDetectionBruteForceUsersByUserIdResponse200,
    },
    detail: {
      tags: ['Attack Detection'],
      summary: 'Get status of a username in brute force detection',
      operationId: 'getAdminRealmsByRealmAttackDetectionBruteForceUsersByUserId',
    },
  })
  .delete('/admin/realms/:realm/attack-detection/brute-force/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmAttackDetectionBruteForceUsersByUserIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for the user This can release temporary disabled user',
      operationId: 'deleteAdminRealmsByRealmAttackDetectionBruteForceUsersByUserId',
    },
  })
  .get('/admin/realms/:realm/authentication/authenticator-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationAuthenticatorProvidersParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmAuthenticationAuthenticatorProvidersResponse200,
    },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authenticator providers Returns a stream of authenticator providers.',
      operationId: 'getAdminRealmsByRealmAuthenticationAuthenticatorProviders',
    },
  })
  .get('/admin/realms/:realm/authentication/client-authenticator-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationClientAuthenticatorProvidersParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmAuthenticationClientAuthenticatorProvidersResponse200,
    },
    detail: {
      tags: ['Authentication Management'],
      summary:
        'Get client authenticator providers Returns a stream of client authenticator providers.',
      operationId: 'getAdminRealmsByRealmAuthenticationClientAuthenticatorProviders',
    },
  })
  .post('/admin/realms/:realm/authentication/config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmAuthenticationConfigParams,
    body: 'AuthenticatorConfigRepresentation',
    response: { 201: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Create new authenticator configuration',
      operationId: 'postAdminRealmsByRealmAuthenticationConfig',
    },
  })
  .get('/admin/realms/:realm/authentication/config-description/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationConfigDescriptionByProviderIdParams,
    response: { 200: 'AuthenticatorConfigInfoRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: "Get authenticator provider's configuration description",
      operationId: 'getAdminRealmsByRealmAuthenticationConfigDescriptionByProviderId',
    },
  })
  .get('/admin/realms/:realm/authentication/config/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationConfigByIdParams,
    response: { 200: 'AuthenticatorConfigRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authenticator configuration',
      operationId: 'getAdminRealmsByRealmAuthenticationConfigById',
    },
  })
  .put('/admin/realms/:realm/authentication/config/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmAuthenticationConfigByIdParams,
    body: 'AuthenticatorConfigRepresentation',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update authenticator configuration',
      operationId: 'putAdminRealmsByRealmAuthenticationConfigById',
    },
  })
  .delete('/admin/realms/:realm/authentication/config/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmAuthenticationConfigByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete authenticator configuration',
      operationId: 'deleteAdminRealmsByRealmAuthenticationConfigById',
    },
  })
  .post('/admin/realms/:realm/authentication/executions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmAuthenticationExecutionsParams,
    body: 'AuthenticationExecutionRepresentation',
    response: { 201: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution',
      operationId: 'postAdminRealmsByRealmAuthenticationExecutions',
    },
  })
  .get('/admin/realms/:realm/authentication/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationExecutionsByExecutionIdParams,
    response: { 200: 'AuthenticationExecutionRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get Single Execution',
      operationId: 'getAdminRealmsByRealmAuthenticationExecutionsByExecutionId',
    },
  })
  .delete('/admin/realms/:realm/authentication/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmAuthenticationExecutionsByExecutionIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete execution',
      operationId: 'deleteAdminRealmsByRealmAuthenticationExecutionsByExecutionId',
    },
  })
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/config',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdConfigParams,
      body: 'AuthenticatorConfigRepresentation',
      response: { 201: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: 'Update execution with new configuration',
        operationId: 'postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdConfig',
      },
    },
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId/config/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmAuthenticationExecutionsByExecutionIdConfigByIdParams,
      response: { 200: 'AuthenticatorConfigRepresentation' },
      detail: {
        tags: ['Authentication Management'],
        summary: "Get execution's configuration",
        operationId: 'getAdminRealmsByRealmAuthenticationExecutionsByExecutionIdConfigById',
      },
    },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/lower-priority',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdLowerPriorityParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: "Lower execution's priority",
        operationId: 'postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdLowerPriority',
      },
    },
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/raise-priority',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdRaisePriorityParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: "Raise execution's priority",
        operationId: 'postAdminRealmsByRealmAuthenticationExecutionsByExecutionIdRaisePriority',
      },
    },
  )
  .get('/admin/realms/:realm/authentication/flows', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationFlowsParams,
    response: { 200: AdminModel.getAdminRealmsByRealmAuthenticationFlowsResponse200 },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authentication flows Returns a stream of authentication flows.',
      operationId: 'getAdminRealmsByRealmAuthenticationFlows',
    },
  })
  .post('/admin/realms/:realm/authentication/flows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmAuthenticationFlowsParams,
    body: 'AuthenticationFlowRepresentation',
    response: { 201: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Create a new authentication flow',
      operationId: 'postAdminRealmsByRealmAuthenticationFlows',
    },
  })
  .post('/admin/realms/:realm/authentication/flows/:flowAlias/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmAuthenticationFlowsByFlowAliasCopyParams,
    body: AdminModel.postAdminRealmsByRealmAuthenticationFlowsByFlowAliasCopyBody,
    response: { 201: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary:
        "Copy existing authentication flow under a new name The new name is given as 'newName' attribute of the passed JSON object",
      operationId: 'postAdminRealmsByRealmAuthenticationFlowsByFlowAliasCopy',
    },
  })
  .get('/admin/realms/:realm/authentication/flows/:flowAlias/executions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsResponse200,
    },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authentication executions for a flow',
      operationId: 'getAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutions',
    },
  })
  .put(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsParams,
      body: 'AuthenticationExecutionInfoRepresentation',
      response: { 204: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: 'Update authentication executions of a Flow',
        operationId: 'putAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutions',
      },
    },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/execution',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionParams,
      body: AdminModel.postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionBody,
      response: { 201: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: 'Add new authentication execution to a flow',
        operationId: 'postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsExecution',
      },
    },
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/flow',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsFlowParams,
      body: AdminModel.postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsFlowBody,
      response: { 201: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: 'Add new flow with new execution to existing flow',
        operationId: 'postAdminRealmsByRealmAuthenticationFlowsByFlowAliasExecutionsFlow',
      },
    },
  )
  .get('/admin/realms/:realm/authentication/flows/:flowAlias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationFlowsByFlowAliasParams,
    response: { 200: 'AuthenticationFlowRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authentication flow for id',
      operationId: 'getAdminRealmsByRealmAuthenticationFlowsByFlowAlias',
    },
  })
  .put('/admin/realms/:realm/authentication/flows/:flowAlias', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmAuthenticationFlowsByFlowAliasParams,
    body: 'AuthenticationFlowRepresentation',
    response: { 204: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update an authentication flow',
      operationId: 'putAdminRealmsByRealmAuthenticationFlowsByFlowAlias',
    },
  })
  .delete('/admin/realms/:realm/authentication/flows/:flowAlias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmAuthenticationFlowsByFlowAliasParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete an authentication flow',
      operationId: 'deleteAdminRealmsByRealmAuthenticationFlowsByFlowAlias',
    },
  })
  .get('/admin/realms/:realm/authentication/form-action-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationFormActionProvidersParams,
    response: { 200: AdminModel.getAdminRealmsByRealmAuthenticationFormActionProvidersResponse200 },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get form action providers Returns a stream of form action providers.',
      operationId: 'getAdminRealmsByRealmAuthenticationFormActionProviders',
    },
  })
  .get('/admin/realms/:realm/authentication/form-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationFormProvidersParams,
    response: { 200: AdminModel.getAdminRealmsByRealmAuthenticationFormProvidersResponse200 },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get form providers Returns a stream of form providers.',
      operationId: 'getAdminRealmsByRealmAuthenticationFormProviders',
    },
  })
  .get('/admin/realms/:realm/authentication/per-client-config-description', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationPerClientConfigDescriptionParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmAuthenticationPerClientConfigDescriptionResponse200,
    },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get configuration descriptions for all clients',
      operationId: 'getAdminRealmsByRealmAuthenticationPerClientConfigDescription',
    },
  })
  .post('/admin/realms/:realm/authentication/register-required-action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmAuthenticationRegisterRequiredActionParams,
    body: AdminModel.postAdminRealmsByRealmAuthenticationRegisterRequiredActionBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Register a new required actions',
      operationId: 'postAdminRealmsByRealmAuthenticationRegisterRequiredAction',
    },
  })
  .get('/admin/realms/:realm/authentication/required-actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationRequiredActionsParams,
    response: { 200: AdminModel.getAdminRealmsByRealmAuthenticationRequiredActionsResponse200 },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get required actions Returns a stream of required actions.',
      operationId: 'getAdminRealmsByRealmAuthenticationRequiredActions',
    },
  })
  .get('/admin/realms/:realm/authentication/required-actions/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationRequiredActionsByAliasParams,
    response: { 200: 'RequiredActionProviderRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get required action for alias',
      operationId: 'getAdminRealmsByRealmAuthenticationRequiredActionsByAlias',
    },
  })
  .put('/admin/realms/:realm/authentication/required-actions/:alias', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmAuthenticationRequiredActionsByAliasParams,
    body: 'RequiredActionProviderRepresentation',
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update required action',
      operationId: 'putAdminRealmsByRealmAuthenticationRequiredActionsByAlias',
    },
  })
  .delete('/admin/realms/:realm/authentication/required-actions/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmAuthenticationRequiredActionsByAliasParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete required action',
      operationId: 'deleteAdminRealmsByRealmAuthenticationRequiredActionsByAlias',
    },
  })
  .get('/admin/realms/:realm/authentication/required-actions/:alias/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigParams,
    response: { 200: 'RequiredActionConfigRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get RequiredAction configuration',
      operationId: 'getAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfig',
    },
  })
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigParams,
      body: 'RequiredActionConfigRepresentation',
      response: { 204: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: 'Update RequiredAction configuration',
        operationId: 'putAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfig',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: 'Delete RequiredAction configuration',
        operationId: 'deleteAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfig',
      },
    },
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config-description',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigDescriptionParams,
      response: { 200: 'RequiredActionConfigInfoRepresentation' },
      detail: {
        tags: ['Authentication Management'],
        summary: 'Get RequiredAction provider configuration description',
        operationId: 'getAdminRealmsByRealmAuthenticationRequiredActionsByAliasConfigDescription',
      },
    },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/lower-priority',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmAuthenticationRequiredActionsByAliasLowerPriorityParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: "Lower required action's priority",
        operationId: 'postAdminRealmsByRealmAuthenticationRequiredActionsByAliasLowerPriority',
      },
    },
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/raise-priority',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmAuthenticationRequiredActionsByAliasRaisePriorityParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Authentication Management'],
        summary: "Raise required action's priority",
        operationId: 'postAdminRealmsByRealmAuthenticationRequiredActionsByAliasRaisePriority',
      },
    },
  )
  .get('/admin/realms/:realm/authentication/unregistered-required-actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmAuthenticationUnregisteredRequiredActionsParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmAuthenticationUnregisteredRequiredActionsResponse200,
    },
    detail: {
      tags: ['Authentication Management'],
      summary:
        'Get unregistered required actions Returns a stream of unregistered required actions.',
      operationId: 'getAdminRealmsByRealmAuthenticationUnregisteredRequiredActions',
    },
  })
  .post('/admin/realms/:realm/client-description-converter', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientDescriptionConverterParams,
    body: AdminModel.postAdminRealmsByRealmClientDescriptionConverterBody,
    response: { 200: 'ClientRepresentation', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Base path for importing clients under this realm.',
      operationId: 'postAdminRealmsByRealmClientDescriptionConverter',
    },
  })
  .get('/admin/realms/:realm/client-policies/policies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientPoliciesPoliciesParams,
    query: AdminModel.getAdminRealmsByRealmClientPoliciesPoliciesQuery,
    response: { 200: 'ClientPoliciesRepresentation' },
    detail: { tags: ['Realms Admin'], operationId: 'getAdminRealmsByRealmClientPoliciesPolicies' },
  })
  .put('/admin/realms/:realm/client-policies/policies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmClientPoliciesPoliciesParams,
    body: 'ClientPoliciesRepresentation',
    response: { 200: t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'putAdminRealmsByRealmClientPoliciesPolicies' },
  })
  .get('/admin/realms/:realm/client-policies/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientPoliciesProfilesParams,
    query: AdminModel.getAdminRealmsByRealmClientPoliciesProfilesQuery,
    response: { 200: 'ClientProfilesRepresentation' },
    detail: { tags: ['Realms Admin'], operationId: 'getAdminRealmsByRealmClientPoliciesProfiles' },
  })
  .put('/admin/realms/:realm/client-policies/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmClientPoliciesProfilesParams,
    body: 'ClientProfilesRepresentation',
    response: { 200: t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'putAdminRealmsByRealmClientPoliciesProfiles' },
  })
  .get('/admin/realms/:realm/client-registration-policy/providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientRegistrationPolicyProvidersParams,
    response: { 200: AdminModel.getAdminRealmsByRealmClientRegistrationPolicyProvidersResponse200 },
    detail: {
      tags: ['Client Registration Policy'],
      summary: 'Base path for retrieve providers with the configProperties properly filled',
      operationId: 'getAdminRealmsByRealmClientRegistrationPolicyProviders',
    },
  })
  .get('/admin/realms/:realm/client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientScopesParams,
    response: { 200: AdminModel.getAdminRealmsByRealmClientScopesResponse200, 403: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
      operationId: 'getAdminRealmsByRealmClientScopes',
    },
  })
  .post('/admin/realms/:realm/client-scopes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientScopesParams,
    body: 'ClientScopeRepresentation',
    response: { 201: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Create a new client scope Client Scope’s name must be unique!',
      operationId: 'postAdminRealmsByRealmClientScopes',
    },
  })
  .get('/admin/realms/:realm/client-scopes/:client-scope-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdParams,
    response: { 200: 'ClientScopeRepresentation', 403: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
      operationId: 'getAdminRealmsByRealmClientScopesByClientScopeId',
    },
  })
  .put('/admin/realms/:realm/client-scopes/:client-scope-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmClientScopesByClientScopeIdParams,
    body: 'ClientScopeRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
      operationId: 'putAdminRealmsByRealmClientScopesByClientScopeId',
    },
  })
  .delete('/admin/realms/:realm/client-scopes/:client-scope-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmClientScopesByClientScopeIdParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      operationId: 'deleteAdminRealmsByRealmClientScopesByClientScopeId',
    },
  })
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/add-models',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersAddModelsParams,
      body: AdminModel.postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersAddModelsBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Create multiple mappers',
        operationId: 'postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersAddModels',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsResponse200,
      },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mappers',
        operationId: 'getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModels',
      },
    },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsParams,
      body: 'ProtocolMapperRepresentation',
      response: { 201: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Create a mapper',
        operationId: 'postAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModels',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsByIdParams,
      response: { 200: 'ProtocolMapperRepresentation' },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mapper by id',
        operationId: 'getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsById',
      },
    },
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsByIdParams,
      body: 'ProtocolMapperRepresentation',
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Update the mapper',
        operationId: 'putAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsById',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsByIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Delete the mapper',
        operationId: 'deleteAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersModelsById',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/protocol/:protocol',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersProtocolByProtocolParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersProtocolByProtocolResponse200,
      },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mappers by name for a specific protocol',
        operationId:
          'getAdminRealmsByRealmClientScopesByClientScopeIdProtocolMappersProtocolByProtocol',
      },
    },
  )
  .get('/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsParams,
    response: { 200: 'MappingsRepresentation' },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      operationId: 'getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappings',
    },
  })
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get the roles associated with a client's scope Returns roles for the client.",
        operationId: 'getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClient',
      },
    },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientParams,
      body: AdminModel.postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Add client-level roles to the client's scope",
        operationId:
          'postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClient',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientParams,
      body: AdminModel.deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Remove client-level roles from the client's scope.",
        operationId:
          'deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClient',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientAvailableResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
        operationId:
          'getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientCompositeResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
        operationId:
          'getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsClientsByClientComposite',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get realm-level roles associated with the client's scope",
        operationId: 'getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealm',
      },
    },
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmParams,
      body: AdminModel.postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Add a set of realm-level roles to the client's scope",
        operationId: 'postAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealm',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmParams,
      body: AdminModel.deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Remove a set of realm-level roles from the client's scope",
        operationId: 'deleteAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealm',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmAvailableResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get realm-level roles that are available to attach to this client's scope",
        operationId: 'getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmCompositeResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
        description:
          'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
        operationId: 'getAdminRealmsByRealmClientScopesByClientScopeIdScopeMappingsRealmComposite',
      },
    },
  )
  .get('/admin/realms/:realm/client-session-stats', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientSessionStatsParams,
    response: { 200: AdminModel.getAdminRealmsByRealmClientSessionStatsResponse200, 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get client session stats Returns a JSON map.',
      description:
        'The key is the client id, the value is the number of sessions that currently are active with that client. Only clients that actually have a session associated with them will be in this map.',
      operationId: 'getAdminRealmsByRealmClientSessionStats',
    },
  })
  .get('/admin/realms/:realm/client-templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientTemplatesParams,
    response: { 200: AdminModel.getAdminRealmsByRealmClientTemplatesResponse200, 403: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
      operationId: 'getAdminRealmsByRealmClientTemplates',
    },
  })
  .post('/admin/realms/:realm/client-templates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientTemplatesParams,
    body: 'ClientScopeRepresentation',
    response: { 201: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Create a new client scope Client Scope’s name must be unique!',
      operationId: 'postAdminRealmsByRealmClientTemplates',
    },
  })
  .get('/admin/realms/:realm/client-templates/:client-scope-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdParams,
    response: { 200: 'ClientScopeRepresentation', 403: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
      operationId: 'getAdminRealmsByRealmClientTemplatesByClientScopeId',
    },
  })
  .put('/admin/realms/:realm/client-templates/:client-scope-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmClientTemplatesByClientScopeIdParams,
    body: 'ClientScopeRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
      operationId: 'putAdminRealmsByRealmClientTemplatesByClientScopeId',
    },
  })
  .delete('/admin/realms/:realm/client-templates/:client-scope-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmClientTemplatesByClientScopeIdParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      operationId: 'deleteAdminRealmsByRealmClientTemplatesByClientScopeId',
    },
  })
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/add-models',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersAddModelsParams,
      body: AdminModel.postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersAddModelsBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Create multiple mappers',
        operationId: 'postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersAddModels',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsResponse200,
      },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mappers',
        operationId: 'getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModels',
      },
    },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsParams,
      body: 'ProtocolMapperRepresentation',
      response: { 201: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Create a mapper',
        operationId: 'postAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModels',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsByIdParams,
      response: { 200: 'ProtocolMapperRepresentation' },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mapper by id',
        operationId: 'getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsById',
      },
    },
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsByIdParams,
      body: 'ProtocolMapperRepresentation',
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Update the mapper',
        operationId: 'putAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsById',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsByIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Delete the mapper',
        operationId:
          'deleteAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersModelsById',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/protocol/:protocol',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersProtocolByProtocolParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersProtocolByProtocolResponse200,
      },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mappers by name for a specific protocol',
        operationId:
          'getAdminRealmsByRealmClientTemplatesByClientScopeIdProtocolMappersProtocolByProtocol',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsParams,
      response: { 200: 'MappingsRepresentation' },
      detail: {
        tags: ['Scope Mappings'],
        summary: 'Get all scope mappings for the client',
        operationId: 'getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappings',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get the roles associated with a client's scope Returns roles for the client.",
        operationId:
          'getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClient',
      },
    },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientParams,
      body: AdminModel.postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Add client-level roles to the client's scope",
        operationId:
          'postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClient',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientParams,
      body: AdminModel.deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Remove client-level roles from the client's scope.",
        operationId:
          'deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClient',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientAvailableResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
        operationId:
          'getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientCompositeResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
        operationId:
          'getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsClientsByClientComposite',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get realm-level roles associated with the client's scope",
        operationId: 'getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealm',
      },
    },
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmParams,
      body: AdminModel.postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Add a set of realm-level roles to the client's scope",
        operationId: 'postAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealm',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmParams,
      body: AdminModel.deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Remove a set of realm-level roles from the client's scope",
        operationId: 'deleteAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealm',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmAvailableResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get realm-level roles that are available to attach to this client's scope",
        operationId:
          'getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmCompositeResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
        description:
          'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
        operationId:
          'getAdminRealmsByRealmClientTemplatesByClientScopeIdScopeMappingsRealmComposite',
      },
    },
  )
  .get('/admin/realms/:realm/client-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientTypesParams,
    response: { 200: 'ClientTypesRepresentation' },
    detail: {
      tags: ['Realms Admin'],
      summary: 'List all client types available in the current realm',
      description:
        'This endpoint returns a list of both global and realm level client types and the attributes they set',
      operationId: 'getAdminRealmsByRealmClientTypes',
    },
  })
  .put('/admin/realms/:realm/client-types', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmClientTypesParams,
    body: 'ClientTypesRepresentation',
    response: { 204: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Update a client type',
      description: 'This endpoint allows you to update a realm level client type',
      operationId: 'putAdminRealmsByRealmClientTypes',
    },
  })
  .get('/admin/realms/:realm/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsParams,
    query: AdminModel.getAdminRealmsByRealmClientsQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmClientsResponse200 },
    detail: {
      tags: ['Clients'],
      summary: 'Get clients belonging to the realm.',
      description:
        'If a client can’t be retrieved from the storage due to a problem with the underlying storage, it is silently removed from the returned list. This ensures that concurrent modifications to the list don’t prevent callers from retrieving this list.',
      operationId: 'getAdminRealmsByRealmClients',
    },
  })
  .post('/admin/realms/:realm/clients', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsParams,
    body: 'ClientRepresentation',
    response: { 201: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Create a new client Client’s client_id must be unique!',
      operationId: 'postAdminRealmsByRealmClients',
    },
  })
  .get('/admin/realms/:realm/clients-initial-access', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsInitialAccessParams,
    response: { 200: AdminModel.getAdminRealmsByRealmClientsInitialAccessResponse200 },
    detail: {
      tags: ['Client Initial Access'],
      operationId: 'getAdminRealmsByRealmClientsInitialAccess',
    },
  })
  .post('/admin/realms/:realm/clients-initial-access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsInitialAccessParams,
    body: 'ClientInitialAccessCreatePresentation',
    response: { 201: 'ClientInitialAccessCreatePresentation' },
    detail: {
      tags: ['Client Initial Access'],
      summary: 'Create a new initial access token.',
      operationId: 'postAdminRealmsByRealmClientsInitialAccess',
    },
  })
  .delete('/admin/realms/:realm/clients-initial-access/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmClientsInitialAccessByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Client Initial Access'],
      operationId: 'deleteAdminRealmsByRealmClientsInitialAccessById',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidParams,
    response: { 200: 'ClientRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Get representation of the client',
      operationId: 'getAdminRealmsByRealmClientsByClientUuid',
    },
  })
  .put('/admin/realms/:realm/clients/:client-uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmClientsByClientUuidParams,
    body: 'ClientRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Update the client',
      operationId: 'putAdminRealmsByRealmClientsByClientUuid',
    },
  })
  .delete('/admin/realms/:realm/clients/:client-uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Delete the client',
      operationId: 'deleteAdminRealmsByRealmClientsByClientUuid',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/authz/resource-server', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerParams,
    response: { 200: 'ResourceServerRepresentation' },
    detail: {
      tags: [],
      operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServer',
    },
  })
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerParams,
      body: 'ResourceServerRepresentation',
      response: { 204: t.Void() },
      detail: {
        tags: [],
        operationId: 'putAdminRealmsByRealmClientsByClientUuidAuthzResourceServer',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/import',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerImportParams,
      body: 'ResourceServerRepresentation',
      response: { 204: t.Void() },
      detail: {
        tags: [],
        operationId: 'postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerImport',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionResponse200,
        204: t.Void(),
      },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermission',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionParams,
      body: AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionBody,
      response: { 201: t.Void() },
      detail: {
        tags: [],
        operationId: 'postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermission',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/evaluate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionEvaluateParams,
      body: 'PolicyEvaluationRequest',
      response: { 200: 'PolicyEvaluationResponse', 403: t.Void(), 500: t.Void() },
      detail: {
        tags: [],
        operationId:
          'postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionEvaluate',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/providers',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionProvidersParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionProvidersResponse200,
      },
      detail: {
        tags: [],
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionProviders',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/search',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionSearchParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionSearchQuery,
      response: { 200: 'AbstractPolicyRepresentation', 204: t.Void(), 400: t.Void() },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPermissionSearch',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyResponse200,
        204: t.Void(),
      },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicy',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyParams,
      body: AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyBody,
      response: { 201: t.Void() },
      detail: {
        tags: [],
        operationId: 'postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicy',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/evaluate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyEvaluateParams,
      body: 'PolicyEvaluationRequest',
      response: { 200: 'PolicyEvaluationResponse', 403: t.Void(), 500: t.Void() },
      detail: {
        tags: [],
        operationId: 'postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyEvaluate',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/providers',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyProvidersParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyProvidersResponse200,
      },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicyProviders',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/search',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicySearchParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicySearchQuery,
      response: { 200: 'AbstractPolicyRepresentation', 204: t.Void(), 400: t.Void() },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerPolicySearch',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceResponse200,
      },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResource',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceParams,
      query: AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceQuery,
      body: 'ResourceRepresentation',
      response: { 201: 'ResourceRepresentation', 400: t.Void() },
      detail: {
        tags: [],
        operationId: 'postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResource',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/search',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceSearchParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceSearchQuery,
      response: { 200: 'ResourceRepresentation', 204: t.Void(), 400: t.Void() },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceSearch',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdQuery,
      response: { 200: 'ResourceRepresentation', 404: t.Void() },
      detail: {
        tags: [],
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceId',
      },
    },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdParams,
      query:
        AdminModel.putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdQuery,
      body: 'ResourceRepresentation',
      response: { 204: t.Void(), 404: t.Void() },
      detail: {
        tags: [],
        operationId:
          'putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdParams,
      query:
        AdminModel.deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdQuery,
      response: { 204: t.Void(), 404: t.Void() },
      detail: {
        tags: [],
        operationId:
          'deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceId',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/attributes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdAttributesParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdAttributesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdAttributes',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/permissions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdPermissionsParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdPermissionsQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdPermissionsResponse200,
        404: t.Void(),
      },
      detail: {
        tags: [],
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdPermissions',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/scopes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdScopesParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdScopesQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdScopesResponse200,
        404: t.Void(),
      },
      detail: {
        tags: [],
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerResourceByResourceIdScopes',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeResponse200,
      },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScope',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeParams,
      body: 'ScopeRepresentation',
      response: { 200: t.Void() },
      detail: {
        tags: [],
        operationId: 'postAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScope',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/search',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeSearchParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeSearchQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeSearchResponse200,
        204: t.Void(),
        400: t.Void(),
      },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeSearch',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdParams,
      response: { 200: 'ScopeRepresentation', 404: t.Void() },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeId',
      },
    },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdParams,
      body: 'ScopeRepresentation',
      response: { 200: t.Void() },
      detail: {
        tags: [],
        operationId: 'putAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdParams,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        operationId: 'deleteAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeId',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/permissions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdPermissionsParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdPermissionsResponse200,
        404: t.Void(),
      },
      detail: {
        tags: [],
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdPermissions',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/resources',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdResourcesParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdResourcesResponse200,
        404: t.Void(),
      },
      detail: {
        tags: [],
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerScopeByScopeIdResources',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/settings',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerSettingsParams,
      response: { 200: 'ResourceServerRepresentation' },
      detail: {
        tags: [],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidAuthzResourceServerSettings',
      },
    },
  )
  .get('/admin/realms/:realm/clients/:client-uuid/certificates/:attr', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidCertificatesByAttrParams,
    response: { 200: 'CertificateRepresentation' },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary: 'Get key info',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidCertificatesByAttr',
    },
  })
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/download',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrDownloadParams,
      body: 'KeyStoreConfig',
      response: { 200: t.Void() },
      detail: {
        tags: ['Client Attribute Certificate'],
        summary: 'Get a keystore file for the client, containing the public certificate',
        operationId: 'postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrDownload',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrGenerateParams,
      response: { 200: 'CertificateRepresentation' },
      detail: {
        tags: ['Client Attribute Certificate'],
        summary: 'Generate a new certificate with new key pair',
        operationId: 'postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrGenerate',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate-and-download',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrGenerateAndDownloadParams,
      body: 'KeyStoreConfig',
      response: { 200: t.Void() },
      detail: {
        tags: ['Client Attribute Certificate'],
        summary:
          'Generate a new keypair and certificate, and get the private key file\n\nGenerates a keypair and certificate and serves the private key in a specified keystore format.\nOnly generated public certificate is saved in Keycloak DB - the private key is not.',
        operationId:
          'postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrGenerateAndDownload',
      },
    },
  )
  .post('/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrUploadParams,
    response: { 200: 'CertificateRepresentation' },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary: 'Upload only certificate, not private key',
      operationId: 'postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrUpload',
    },
  })
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload-certificate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrUploadCertificateParams,
      response: { 200: 'CertificateRepresentation' },
      detail: {
        tags: ['Client Attribute Certificate'],
        summary: 'Upload only certificate, not private key',
        operationId: 'postAdminRealmsByRealmClientsByClientUuidCertificatesByAttrUploadCertificate',
      },
    },
  )
  .get('/admin/realms/:realm/clients/:client-uuid/client-secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidClientSecretParams,
    response: { 200: 'CredentialRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Get the client secret',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidClientSecret',
    },
  })
  .post('/admin/realms/:realm/clients/:client-uuid/client-secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsByClientUuidClientSecretParams,
    response: { 200: 'CredentialRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Generate a new secret for the client',
      operationId: 'postAdminRealmsByRealmClientsByClientUuidClientSecret',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/client-secret/rotated', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidClientSecretRotatedParams,
    response: { 200: 'CredentialRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Get the rotated client secret',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidClientSecretRotated',
    },
  })
  .delete('/admin/realms/:realm/clients/:client-uuid/client-secret/rotated', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidClientSecretRotatedParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Invalidate the rotated secret for the client',
      operationId: 'deleteAdminRealmsByRealmClientsByClientUuidClientSecretRotated',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/default-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidDefaultClientScopesParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmClientsByClientUuidDefaultClientScopesResponse200,
    },
    detail: {
      tags: ['Clients'],
      summary: 'Get default client scopes.  Only name and ids are returned.',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidDefaultClientScopes',
    },
  })
  .put(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmClientsByClientUuidDefaultClientScopesByClientScopeIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Clients'],
        operationId: 'putAdminRealmsByRealmClientsByClientUuidDefaultClientScopesByClientScopeId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientsByClientUuidDefaultClientScopesByClientScopeIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Clients'],
        operationId:
          'deleteAdminRealmsByRealmClientsByClientUuidDefaultClientScopesByClientScopeId',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-access-token',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleAccessTokenParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleAccessTokenQuery,
      response: { 200: 'AccessToken', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Clients'],
        summary: 'Create JSON with payload of example access token',
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleAccessToken',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-id-token',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleIdTokenParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleIdTokenQuery,
      response: { 200: 'IDToken', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Clients'],
        summary: 'Create JSON with payload of example id token',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleIdToken',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-saml-response',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleSamlResponseParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleSamlResponseQuery,
      response: { 200: 'SamlExampleResponse' },
      detail: {
        tags: ['Clients'],
        summary: 'Create JSON with an example SAML response as payload',
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleSamlResponse',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-userinfo',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleUserinfoParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleUserinfoQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleUserinfoResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Clients'],
        summary: 'Create JSON with payload of example user info',
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidEvaluateScopesGenerateExampleUserinfo',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/protocol-mappers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesProtocolMappersParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesProtocolMappersQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesProtocolMappersResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Clients'],
        summary:
          'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
        description:
          'This means protocol mappers assigned to this client directly and protocol mappers assigned to all client scopes of this client.',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidEvaluateScopesProtocolMappers',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdGrantedParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdGrantedQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdGrantedResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Clients'],
        summary:
          'Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.',
        description:
          'This contains scope mappings, which this client has directly, as well as scope mappings, which are granted to all client scopes, which are linked with this client.',
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdGranted',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdNotGrantedParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdNotGrantedQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdNotGrantedResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Clients'],
        summary:
          "Get roles, which this client doesn't have scope for and can't have them in the accessToken issued for him.",
        description:
          'Defacto all the other roles of particular role container, which are not in {@link #getGrantedScopeMappings()}',
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidEvaluateScopesScopeMappingsByRoleContainerIdNotGranted',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/installation/providers/:providerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidInstallationProvidersByProviderIdParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Clients'],
        operationId: 'getAdminRealmsByRealmClientsByClientUuidInstallationProvidersByProviderId',
      },
    },
  )
  .get('/admin/realms/:realm/clients/:client-uuid/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidManagementPermissionsParams,
    response: { 200: 'ManagementPermissionReference' },
    detail: {
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidManagementPermissions',
    },
  })
  .put(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmClientsByClientUuidManagementPermissionsParams,
      body: 'ManagementPermissionReference',
      response: { 200: 'ManagementPermissionReference' },
      detail: {
        tags: ['Clients'],
        summary:
          'Return object stating whether client Authorization permissions have been initialized or not and a reference',
        operationId: 'putAdminRealmsByRealmClientsByClientUuidManagementPermissions',
      },
    },
  )
  .post('/admin/realms/:realm/clients/:client-uuid/nodes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsByClientUuidNodesParams,
    body: AdminModel.postAdminRealmsByRealmClientsByClientUuidNodesBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Clients'],
      summary:
        'Register a cluster node with the client Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle by sending registration request to Keycloak',
      operationId: 'postAdminRealmsByRealmClientsByClientUuidNodes',
    },
  })
  .delete('/admin/realms/:realm/clients/:client-uuid/nodes/:node', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidNodesByNodeParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Clients'],
      summary: 'Unregister a cluster node from the client',
      operationId: 'deleteAdminRealmsByRealmClientsByClientUuidNodesByNode',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/offline-session-count', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidOfflineSessionCountParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmClientsByClientUuidOfflineSessionCountResponse200,
    },
    detail: {
      tags: ['Clients'],
      summary:
        'Get application offline session count Returns a number of offline user sessions associated with this client { "count": number }',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidOfflineSessionCount',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/offline-sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidOfflineSessionsParams,
    query: AdminModel.getAdminRealmsByRealmClientsByClientUuidOfflineSessionsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmClientsByClientUuidOfflineSessionsResponse200,
    },
    detail: {
      tags: ['Clients'],
      summary:
        'Get offline sessions for client. Returns a list of offline user sessions associated with this client',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidOfflineSessions',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/optional-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidOptionalClientScopesParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmClientsByClientUuidOptionalClientScopesResponse200,
    },
    detail: {
      tags: ['Clients'],
      summary: 'Get optional client scopes.  Only name and ids are returned.',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidOptionalClientScopes',
    },
  })
  .put(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmClientsByClientUuidOptionalClientScopesByClientScopeIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Clients'],
        operationId: 'putAdminRealmsByRealmClientsByClientUuidOptionalClientScopesByClientScopeId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientsByClientUuidOptionalClientScopesByClientScopeIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Clients'],
        operationId:
          'deleteAdminRealmsByRealmClientsByClientUuidOptionalClientScopesByClientScopeId',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/add-models',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidProtocolMappersAddModelsParams,
      body: AdminModel.postAdminRealmsByRealmClientsByClientUuidProtocolMappersAddModelsBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Create multiple mappers',
        operationId: 'postAdminRealmsByRealmClientsByClientUuidProtocolMappersAddModels',
      },
    },
  )
  .get('/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsResponse200,
    },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidProtocolMappersModels',
    },
  })
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsParams,
      body: 'ProtocolMapperRepresentation',
      response: { 201: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Create a mapper',
        operationId: 'postAdminRealmsByRealmClientsByClientUuidProtocolMappersModels',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsByIdParams,
      response: { 200: 'ProtocolMapperRepresentation' },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mapper by id',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsById',
      },
    },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsByIdParams,
      body: 'ProtocolMapperRepresentation',
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Update the mapper',
        operationId: 'putAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsById',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsByIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Delete the mapper',
        operationId: 'deleteAdminRealmsByRealmClientsByClientUuidProtocolMappersModelsById',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/protocol/:protocol',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidProtocolMappersProtocolByProtocolParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidProtocolMappersProtocolByProtocolResponse200,
      },
      detail: {
        tags: ['Protocol Mappers'],
        summary: 'Get mappers by name for a specific protocol',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidProtocolMappersProtocolByProtocol',
      },
    },
  )
  .post('/admin/realms/:realm/clients/:client-uuid/push-revocation', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsByClientUuidPushRevocationParams,
    response: { 200: 'GlobalRequestResult' },
    detail: {
      tags: ['Clients'],
      summary:
        "Push the client's revocation policy to its admin URL If the client has an admin URL, push revocation policy to it.",
      operationId: 'postAdminRealmsByRealmClientsByClientUuidPushRevocation',
    },
  })
  .post('/admin/realms/:realm/clients/:client-uuid/registration-access-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsByClientUuidRegistrationAccessTokenParams,
    response: { 200: 'ClientRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Generate a new registration access token for the client',
      operationId: 'postAdminRealmsByRealmClientsByClientUuidRegistrationAccessToken',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesParams,
    query: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidRoles',
    },
  })
  .post('/admin/realms/:realm/clients/:client-uuid/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmClientsByClientUuidRolesParams,
    body: 'RoleRepresentation',
    response: {
      201: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      operationId: 'postAdminRealmsByRealmClientsByClientUuidRoles',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameParams,
    response: { 200: 'RoleRepresentation', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Get a role by name',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidRolesByRoleName',
    },
  })
  .put('/admin/realms/:realm/clients/:client-uuid/roles/:role-name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmClientsByClientUuidRolesByRoleNameParams,
    body: 'RoleRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Update a role by name',
      operationId: 'putAdminRealmsByRealmClientsByClientUuidRolesByRoleName',
    },
  })
  .delete('/admin/realms/:realm/clients/:client-uuid/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleNameParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Delete a role by name',
      operationId: 'deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleName',
    },
  })
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Roles'],
        summary: 'Get composites of the role',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameComposites',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesParams,
      body: AdminModel.postAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesBody,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Roles'],
        summary: 'Add a composite to the role',
        operationId: 'postAdminRealmsByRealmClientsByClientUuidRolesByRoleNameComposites',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesParams,
      body: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesBody,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Roles'],
        summary: "Remove roles from the role's composite",
        operationId: 'deleteAdminRealmsByRealmClientsByClientUuidRolesByRoleNameComposites',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/clients/:targetClientUuid',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesClientsByTargetClientUuidParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesClientsByTargetClientUuidResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Roles'],
        summary: "Get client-level roles for the client that are in the role's composite",
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesClientsByTargetClientUuid',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/realm',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesRealmParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesRealmResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Roles'],
        summary: "Get realm-level roles of the role's composite",
        operationId: 'getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameCompositesRealm',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/groups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameGroupsParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameGroupsQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameGroupsResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Roles'],
        summary: 'Returns a stream of groups that have the specified role name',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameGroups',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameManagementPermissionsParams,
      response: { 200: 'ManagementPermissionReference', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Roles'],
        summary:
          'Return object stating whether role Authorization permissions have been initialized or not and a reference',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameManagementPermissions',
      },
    },
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmClientsByClientUuidRolesByRoleNameManagementPermissionsParams,
      body: 'ManagementPermissionReference',
      response: { 200: 'ManagementPermissionReference', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Roles'],
        summary:
          'Return object stating whether role Authorization permissions have been initialized or not and a reference',
        operationId: 'putAdminRealmsByRealmClientsByClientUuidRolesByRoleNameManagementPermissions',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/users',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameUsersParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameUsersQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameUsersResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Roles'],
        summary: 'Returns a stream of users that have the specified role name.',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidRolesByRoleNameUsers',
      },
    },
  )
  .get('/admin/realms/:realm/clients/:client-uuid/scope-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsParams,
    response: { 200: 'MappingsRepresentation' },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidScopeMappings',
    },
  })
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get the roles associated with a client's scope Returns roles for the client.",
        operationId: 'getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClient',
      },
    },
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientParams,
      body: AdminModel.postAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Add client-level roles to the client's scope",
        operationId: 'postAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClient',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientParams,
      body: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Remove client-level roles from the client's scope.",
        operationId: 'deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClient',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientAvailableResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientCompositeResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
        operationId:
          'getAdminRealmsByRealmClientsByClientUuidScopeMappingsClientsByClientComposite',
      },
    },
  )
  .get('/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmResponse200,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles associated with the client's scope",
      operationId: 'getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealm',
    },
  })
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmParams,
      body: AdminModel.postAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Add a set of realm-level roles to the client's scope",
        operationId: 'postAdminRealmsByRealmClientsByClientUuidScopeMappingsRealm',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmParams,
      body: AdminModel.deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Remove a set of realm-level roles from the client's scope",
        operationId: 'deleteAdminRealmsByRealmClientsByClientUuidScopeMappingsRealm',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmAvailableResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary: "Get realm-level roles that are available to attach to this client's scope",
        operationId: 'getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmCompositeParams,
      query: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmCompositeResponse200,
      },
      detail: {
        tags: ['Scope Mappings'],
        summary:
          'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
        description:
          'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
        operationId: 'getAdminRealmsByRealmClientsByClientUuidScopeMappingsRealmComposite',
      },
    },
  )
  .get('/admin/realms/:realm/clients/:client-uuid/service-account-user', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidServiceAccountUserParams,
    response: { 200: 'UserRepresentation' },
    detail: {
      tags: ['Clients'],
      summary: 'Get a user dedicated to the service account',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidServiceAccountUser',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/session-count', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidSessionCountParams,
    response: { 200: AdminModel.getAdminRealmsByRealmClientsByClientUuidSessionCountResponse200 },
    detail: {
      tags: ['Clients'],
      summary:
        'Get application session count Returns a number of user sessions associated with this client { "count": number }',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidSessionCount',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/test-nodes-available', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidTestNodesAvailableParams,
    response: { 200: 'GlobalRequestResult' },
    detail: {
      tags: ['Clients'],
      summary:
        "Test if registered cluster nodes are available Tests availability by sending 'ping' request to all cluster nodes.",
      operationId: 'getAdminRealmsByRealmClientsByClientUuidTestNodesAvailable',
    },
  })
  .get('/admin/realms/:realm/clients/:client-uuid/user-sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmClientsByClientUuidUserSessionsParams,
    query: AdminModel.getAdminRealmsByRealmClientsByClientUuidUserSessionsQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmClientsByClientUuidUserSessionsResponse200 },
    detail: {
      tags: ['Clients'],
      summary:
        'Get user sessions for client. Returns a list of user sessions associated with this client.\n',
      operationId: 'getAdminRealmsByRealmClientsByClientUuidUserSessions',
    },
  })
  .get('/admin/realms/:realm/components', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmComponentsParams,
    query: AdminModel.getAdminRealmsByRealmComponentsQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmComponentsResponse200 },
    detail: { tags: ['Component'], operationId: 'getAdminRealmsByRealmComponents' },
  })
  .post('/admin/realms/:realm/components', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmComponentsParams,
    body: 'ComponentRepresentation',
    response: { 200: t.Void() },
    detail: { tags: ['Component'], operationId: 'postAdminRealmsByRealmComponents' },
  })
  .get('/admin/realms/:realm/components/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmComponentsByIdParams,
    response: { 200: 'ComponentRepresentation' },
    detail: { tags: ['Component'], operationId: 'getAdminRealmsByRealmComponentsById' },
  })
  .put('/admin/realms/:realm/components/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmComponentsByIdParams,
    body: 'ComponentRepresentation',
    response: { 200: t.Void() },
    detail: { tags: ['Component'], operationId: 'putAdminRealmsByRealmComponentsById' },
  })
  .delete('/admin/realms/:realm/components/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmComponentsByIdParams,
    response: { 204: t.Void() },
    detail: { tags: ['Component'], operationId: 'deleteAdminRealmsByRealmComponentsById' },
  })
  .get('/admin/realms/:realm/components/:id/sub-component-types', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmComponentsByIdSubComponentTypesParams,
    query: AdminModel.getAdminRealmsByRealmComponentsByIdSubComponentTypesQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmComponentsByIdSubComponentTypesResponse200 },
    detail: {
      tags: ['Component'],
      summary:
        'List of subcomponent types that are available to configure for a particular parent component.',
      operationId: 'getAdminRealmsByRealmComponentsByIdSubComponentTypes',
    },
  })
  .get('/admin/realms/:realm/credential-registrators', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmCredentialRegistratorsParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmCredentialRegistratorsResponse200,
      403: t.Void(),
    },
    detail: { tags: ['Realms Admin'], operationId: 'getAdminRealmsByRealmCredentialRegistrators' },
  })
  .get('/admin/realms/:realm/default-default-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmDefaultDefaultClientScopesParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmDefaultDefaultClientScopesResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get realm default client scopes. Only name and ids are returned.',
      operationId: 'getAdminRealmsByRealmDefaultDefaultClientScopes',
    },
  })
  .put('/admin/realms/:realm/default-default-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmDefaultDefaultClientScopesByClientScopeIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'putAdminRealmsByRealmDefaultDefaultClientScopesByClientScopeId',
    },
  })
  .delete('/admin/realms/:realm/default-default-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmDefaultDefaultClientScopesByClientScopeIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'deleteAdminRealmsByRealmDefaultDefaultClientScopesByClientScopeId',
    },
  })
  .get('/admin/realms/:realm/default-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmDefaultGroupsParams,
    response: { 200: AdminModel.getAdminRealmsByRealmDefaultGroupsResponse200, 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get group hierarchy.  Only name and ids are returned.',
      operationId: 'getAdminRealmsByRealmDefaultGroups',
    },
  })
  .put('/admin/realms/:realm/default-groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmDefaultGroupsByGroupIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'putAdminRealmsByRealmDefaultGroupsByGroupId' },
  })
  .delete('/admin/realms/:realm/default-groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmDefaultGroupsByGroupIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'deleteAdminRealmsByRealmDefaultGroupsByGroupId',
    },
  })
  .get('/admin/realms/:realm/default-optional-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmDefaultOptionalClientScopesParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmDefaultOptionalClientScopesResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get realm optional client scopes. Only name and ids are returned.',
      operationId: 'getAdminRealmsByRealmDefaultOptionalClientScopes',
    },
  })
  .put('/admin/realms/:realm/default-optional-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmDefaultOptionalClientScopesByClientScopeIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'putAdminRealmsByRealmDefaultOptionalClientScopesByClientScopeId',
    },
  })
  .delete(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmDefaultOptionalClientScopesByClientScopeIdParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Realms Admin'],
        operationId: 'deleteAdminRealmsByRealmDefaultOptionalClientScopesByClientScopeId',
      },
    },
  )
  .get('/admin/realms/:realm/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmEventsParams,
    query: AdminModel.getAdminRealmsByRealmEventsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmEventsResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get events Returns all events, or filters them based on URL query parameters listed here',
      operationId: 'getAdminRealmsByRealmEvents',
    },
  })
  .delete('/admin/realms/:realm/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmEventsParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Delete all events',
      operationId: 'deleteAdminRealmsByRealmEvents',
    },
  })
  .get('/admin/realms/:realm/events/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmEventsConfigParams,
    response: { 200: 'RealmEventsConfigRepresentation', 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get the events provider configuration Returns JSON object with events provider configuration',
      operationId: 'getAdminRealmsByRealmEventsConfig',
    },
  })
  .put('/admin/realms/:realm/events/config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmEventsConfigParams,
    body: 'RealmEventsConfigRepresentation',
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      description: 'Update the events provider Change the events provider and/or its configuration',
      operationId: 'putAdminRealmsByRealmEventsConfig',
    },
  })
  .get('/admin/realms/:realm/group-by-path/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupByPathByPathParams,
    response: { 200: 'GroupRepresentation', 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'getAdminRealmsByRealmGroupByPathByPath' },
  })
  .get('/admin/realms/:realm/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsParams,
    query: AdminModel.getAdminRealmsByRealmGroupsQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmGroupsResponse200 },
    detail: {
      tags: ['Groups'],
      summary:
        'Get group hierarchy.  Only `name` and `id` are returned.  `subGroups` are only returned when using the `search` or `q` parameter. If none of these parameters is provided, the top-level groups are returned without `subGroups` being filled.',
      operationId: 'getAdminRealmsByRealmGroups',
    },
  })
  .post('/admin/realms/:realm/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmGroupsParams,
    body: 'GroupRepresentation',
    response: { 201: t.Void(), 204: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'create or add a top level realm groupSet or create child.',
      description:
        'This will update the group and set the parent if it exists. Create it and set the parent if the group doesn’t exist.',
      operationId: 'postAdminRealmsByRealmGroups',
    },
  })
  .get('/admin/realms/:realm/groups/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsCountParams,
    query: AdminModel.getAdminRealmsByRealmGroupsCountQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmGroupsCountResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Returns the groups counts.',
      operationId: 'getAdminRealmsByRealmGroupsCount',
    },
  })
  .get('/admin/realms/:realm/groups/:group-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdParams,
    response: { 200: 'GroupRepresentation' },
    detail: { tags: ['Groups'], operationId: 'getAdminRealmsByRealmGroupsByGroupId' },
  })
  .put('/admin/realms/:realm/groups/:group-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmGroupsByGroupIdParams,
    body: 'GroupRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Update group, ignores subgroups.',
      operationId: 'putAdminRealmsByRealmGroupsByGroupId',
    },
  })
  .delete('/admin/realms/:realm/groups/:group-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmGroupsByGroupIdParams,
    response: { 204: t.Void() },
    detail: { tags: ['Groups'], operationId: 'deleteAdminRealmsByRealmGroupsByGroupId' },
  })
  .get('/admin/realms/:realm/groups/:group-id/children', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdChildrenParams,
    query: AdminModel.getAdminRealmsByRealmGroupsByGroupIdChildrenQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdChildrenResponse200 },
    detail: {
      tags: ['Groups'],
      summary:
        'Return a paginated list of subgroups that have a parent group corresponding to the group on the URL',
      operationId: 'getAdminRealmsByRealmGroupsByGroupIdChildren',
    },
  })
  .post('/admin/realms/:realm/groups/:group-id/children', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmGroupsByGroupIdChildrenParams,
    body: 'GroupRepresentation',
    response: { 201: t.Void(), 204: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Set or create child.',
      description:
        'This will just set the parent if it exists. Create it and set the parent if the group doesn’t exist.',
      operationId: 'postAdminRealmsByRealmGroupsByGroupIdChildren',
    },
  })
  .get('/admin/realms/:realm/groups/:group-id/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdManagementPermissionsParams,
    response: { 200: 'ManagementPermissionReference' },
    detail: {
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'getAdminRealmsByRealmGroupsByGroupIdManagementPermissions',
    },
  })
  .put('/admin/realms/:realm/groups/:group-id/management/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmGroupsByGroupIdManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { 200: 'ManagementPermissionReference' },
    detail: {
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'putAdminRealmsByRealmGroupsByGroupIdManagementPermissions',
    },
  })
  .get('/admin/realms/:realm/groups/:group-id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdMembersParams,
    query: AdminModel.getAdminRealmsByRealmGroupsByGroupIdMembersQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdMembersResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Get users Returns a stream of users, filtered according to query parameters',
      operationId: 'getAdminRealmsByRealmGroupsByGroupIdMembers',
    },
  })
  .get('/admin/realms/:realm/groups/:group-id/role-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsParams,
    response: { 200: 'MappingsRepresentation', 403: t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
      operationId: 'getAdminRealmsByRealmGroupsByGroupIdRoleMappings',
    },
  })
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get client-level role mappings for the user or group, and the app',
        operationId: 'getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientId',
      },
    },
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdParams,
      body: AdminModel.postAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Add client-level roles to the user or group role mapping',
        operationId: 'postAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdParams,
      body: AdminModel.deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Delete client-level roles from user or group role mapping',
        operationId: 'deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientId',
      },
    },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdAvailableResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get available client-level roles that can be mapped to the user or group',
        operationId: 'getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdCompositeResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get effective client-level role mappings This recurses any composite roles',
        operationId: 'getAdminRealmsByRealmGroupsByGroupIdRoleMappingsClientsByClientIdComposite',
      },
    },
  )
  .get('/admin/realms/:realm/groups/:group-id/role-mappings/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
      operationId: 'getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealm',
    },
  })
  .post('/admin/realms/:realm/groups/:group-id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmParams,
    body: AdminModel.postAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      operationId: 'postAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealm',
    },
  })
  .delete('/admin/realms/:realm/groups/:group-id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmParams,
    body: AdminModel.deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      operationId: 'deleteAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealm',
    },
  })
  .get('/admin/realms/:realm/groups/:group-id/role-mappings/realm/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmAvailableParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmAvailableResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
      operationId: 'getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmAvailable',
    },
  })
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmCompositeParams,
      query: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmCompositeResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Role Mapper'],
        summary:
          'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
        operationId: 'getAdminRealmsByRealmGroupsByGroupIdRoleMappingsRealmComposite',
      },
    },
  )
  .post('/admin/realms/:realm/identity-provider/import-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmIdentityProviderImportConfigParams,
    body: AdminModel.postAdminRealmsByRealmIdentityProviderImportConfigBody,
    response: { 200: AdminModel.postAdminRealmsByRealmIdentityProviderImportConfigResponse200 },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Import identity provider from JSON body',
      description: 'Import identity provider from uploaded JSON file',
      operationId: 'postAdminRealmsByRealmIdentityProviderImportConfig',
    },
  })
  .get('/admin/realms/:realm/identity-provider/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesParams,
    query: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesResponse200 },
    detail: {
      tags: ['Identity Providers'],
      summary: 'List identity providers',
      operationId: 'getAdminRealmsByRealmIdentityProviderInstances',
    },
  })
  .post('/admin/realms/:realm/identity-provider/instances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmIdentityProviderInstancesParams,
    body: 'IdentityProviderRepresentation',
    response: { 201: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Create a new identity provider',
      operationId: 'postAdminRealmsByRealmIdentityProviderInstances',
    },
  })
  .get('/admin/realms/:realm/identity-provider/instances/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasParams,
    response: { 200: 'IdentityProviderRepresentation' },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get the identity provider',
      operationId: 'getAdminRealmsByRealmIdentityProviderInstancesByAlias',
    },
  })
  .put('/admin/realms/:realm/identity-provider/instances/:alias', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmIdentityProviderInstancesByAliasParams,
    body: 'IdentityProviderRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Update the identity provider',
      operationId: 'putAdminRealmsByRealmIdentityProviderInstancesByAlias',
    },
  })
  .delete('/admin/realms/:realm/identity-provider/instances/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmIdentityProviderInstancesByAliasParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Delete the identity provider',
      operationId: 'deleteAdminRealmsByRealmIdentityProviderInstancesByAlias',
    },
  })
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/export',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasExportParams,
      query: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasExportQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Identity Providers'],
        summary: 'Export public broker configuration for identity provider',
        operationId: 'getAdminRealmsByRealmIdentityProviderInstancesByAliasExport',
      },
    },
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasManagementPermissionsParams,
      response: { 200: 'ManagementPermissionReference' },
      detail: {
        tags: ['Identity Providers'],
        summary:
          'Return object stating whether client Authorization permissions have been initialized or not and a reference',
        operationId: 'getAdminRealmsByRealmIdentityProviderInstancesByAliasManagementPermissions',
      },
    },
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmIdentityProviderInstancesByAliasManagementPermissionsParams,
      body: 'ManagementPermissionReference',
      response: { 200: 'ManagementPermissionReference' },
      detail: {
        tags: ['Identity Providers'],
        summary:
          'Return object stating whether client Authorization permissions have been initialized or not and a reference',
        operationId: 'putAdminRealmsByRealmIdentityProviderInstancesByAliasManagementPermissions',
      },
    },
  )
  .get('/admin/realms/:realm/identity-provider/instances/:alias/mapper-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasMapperTypesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get mapper types for identity provider',
      operationId: 'getAdminRealmsByRealmIdentityProviderInstancesByAliasMapperTypes',
    },
  })
  .get('/admin/realms/:realm/identity-provider/instances/:alias/mappers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasMappersParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasMappersResponse200,
    },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get mappers for identity provider',
      operationId: 'getAdminRealmsByRealmIdentityProviderInstancesByAliasMappers',
    },
  })
  .post(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmIdentityProviderInstancesByAliasMappersParams,
      body: 'IdentityProviderMapperRepresentation',
      response: { 200: t.Void() },
      detail: {
        tags: ['Identity Providers'],
        summary: 'Add a mapper to identity provider',
        operationId: 'postAdminRealmsByRealmIdentityProviderInstancesByAliasMappers',
      },
    },
  )
  .get('/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasMappersByIdParams,
    response: { 200: 'IdentityProviderMapperRepresentation' },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get mapper by id for the identity provider',
      operationId: 'getAdminRealmsByRealmIdentityProviderInstancesByAliasMappersById',
    },
  })
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmIdentityProviderInstancesByAliasMappersByIdParams,
      body: 'IdentityProviderMapperRepresentation',
      response: { 204: t.Void() },
      detail: {
        tags: ['Identity Providers'],
        summary: 'Update a mapper for the identity provider',
        operationId: 'putAdminRealmsByRealmIdentityProviderInstancesByAliasMappersById',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmIdentityProviderInstancesByAliasMappersByIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Identity Providers'],
        summary: 'Delete a mapper for the identity provider',
        operationId: 'deleteAdminRealmsByRealmIdentityProviderInstancesByAliasMappersById',
      },
    },
  )
  .get('/admin/realms/:realm/identity-provider/instances/:alias/reload-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasReloadKeysParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmIdentityProviderInstancesByAliasReloadKeysResponse200,
    },
    detail: {
      tags: ['Identity Providers'],
      summary:
        'Reaload keys for the identity provider if the provider supports it, "true" is returned if reload was performed, "false" if not.',
      operationId: 'getAdminRealmsByRealmIdentityProviderInstancesByAliasReloadKeys',
    },
  })
  .get('/admin/realms/:realm/identity-provider/providers/:provider_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmIdentityProviderProvidersByProvider_idParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmIdentityProviderProvidersByProvider_idResponse200,
    },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get the identity provider factory for that provider id',
      operationId: 'getAdminRealmsByRealmIdentityProviderProvidersByProvider_id',
    },
  })
  .post('/admin/realms/:realm/identity-provider/upload-certificate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmIdentityProviderUploadCertificateParams,
    response: { 200: 'CertificateRepresentation' },
    detail: {
      tags: ['Client Attribute Certificate'],
      summary:
        'Uploads a certificate, prepares the jwks or public key associated, and returns the certificate representation.',
      operationId: 'postAdminRealmsByRealmIdentityProviderUploadCertificate',
    },
  })
  .get('/admin/realms/:realm/keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmKeysParams,
    response: { 200: 'KeysMetadataRepresentation' },
    detail: { tags: ['Key'], operationId: 'getAdminRealmsByRealmKeys' },
  })
  .get('/admin/realms/:realm/localization', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmLocalizationParams,
    response: { 200: AdminModel.getAdminRealmsByRealmLocalizationResponse200, 403: t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'getAdminRealmsByRealmLocalization' },
  })
  .get('/admin/realms/:realm/localization/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmLocalizationByLocaleParams,
    query: AdminModel.getAdminRealmsByRealmLocalizationByLocaleQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmLocalizationByLocaleResponse200,
      403: t.Void(),
    },
    detail: { tags: ['Realms Admin'], operationId: 'getAdminRealmsByRealmLocalizationByLocale' },
  })
  .post('/admin/realms/:realm/localization/:locale', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmLocalizationByLocaleParams,
    body: AdminModel.postAdminRealmsByRealmLocalizationByLocaleBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Import localization from uploaded JSON file',
      operationId: 'postAdminRealmsByRealmLocalizationByLocale',
    },
  })
  .delete('/admin/realms/:realm/localization/:locale', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmLocalizationByLocaleParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'deleteAdminRealmsByRealmLocalizationByLocale' },
  })
  .get('/admin/realms/:realm/localization/:locale/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmLocalizationByLocaleByKeyParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'getAdminRealmsByRealmLocalizationByLocaleByKey',
    },
  })
  .put('/admin/realms/:realm/localization/:locale/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmLocalizationByLocaleByKeyParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'putAdminRealmsByRealmLocalizationByLocaleByKey',
    },
  })
  .delete('/admin/realms/:realm/localization/:locale/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmLocalizationByLocaleByKeyParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'deleteAdminRealmsByRealmLocalizationByLocaleByKey',
    },
  })
  .post('/admin/realms/:realm/logout-all', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmLogoutAllParams,
    response: { 200: 'GlobalRequestResult', 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Removes all user sessions.',
      description:
        'Any client that has an admin url will also be told to invalidate any sessions they have.',
      operationId: 'postAdminRealmsByRealmLogoutAll',
    },
  })
  .get('/admin/realms/:realm/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsParams,
    query: AdminModel.getAdminRealmsByRealmOrganizationsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmOrganizationsResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary:
        'Returns a paginated list of organizations filtered according to the specified parameters',
      operationId: 'getAdminRealmsByRealmOrganizations',
    },
  })
  .post('/admin/realms/:realm/organizations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmOrganizationsParams,
    body: 'OrganizationRepresentation',
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Creates a new organization',
      operationId: 'postAdminRealmsByRealmOrganizations',
    },
  })
  .get('/admin/realms/:realm/organizations/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsCountParams,
    query: AdminModel.getAdminRealmsByRealmOrganizationsCountQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmOrganizationsCountResponse200, 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Returns the organizations counts.',
      operationId: 'getAdminRealmsByRealmOrganizationsCount',
    },
  })
  .get(
    '/admin/realms/:realm/organizations/members/:member-id/organizations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmOrganizationsMembersByMemberIdOrganizationsParams,
      query: AdminModel.getAdminRealmsByRealmOrganizationsMembersByMemberIdOrganizationsQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsMembersByMemberIdOrganizationsResponse200,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Returns the organizations associated with the user that has the specified id',
        operationId: 'getAdminRealmsByRealmOrganizationsMembersByMemberIdOrganizations',
      },
    },
  )
  .get('/admin/realms/:realm/organizations/:org-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdParams,
    response: { 200: 'OrganizationRepresentation', 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Returns the organization representation',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgId',
    },
  })
  .put('/admin/realms/:realm/organizations/:org-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmOrganizationsByOrgIdParams,
    body: 'OrganizationRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Updates the organization',
      operationId: 'putAdminRealmsByRealmOrganizationsByOrgId',
    },
  })
  .delete('/admin/realms/:realm/organizations/:org-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Deletes the organization',
      operationId: 'deleteAdminRealmsByRealmOrganizationsByOrgId',
    },
  })
  .get('/admin/realms/:realm/organizations/:org-id/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsParams,
    query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization groups',
      description:
        'Returns organization groups. When `search` parameter is provided, groups are searched by name. When `q` parameter is provided, groups are searched by attributes. If neither parameter is provided, top-level groups are returned.',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdGroups',
    },
  })
  .post('/admin/realms/:realm/organizations/:org-id/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdGroupsParams,
    body: 'GroupRepresentation',
    response: {
      201: t.Void(),
      204: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Creates a new top-level group or moves an existing group to top-level',
      description:
        'Creates a new top-level group in the organization. If the group representation includes an ID, moves the existing organization group to be a top-level group. If no ID is provided, creates a new top-level group.',
      operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdGroups',
    },
  })
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/group-by-path/:path',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsGroupByPathByPathParams,
      query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsGroupByPathByPathQuery,
      response: { 200: 'GroupRepresentation', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary: 'Get organization group by path',
        description: 'Returns the organization group with the specified path',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdGroupsGroupByPathByPath',
      },
    },
  )
  .get('/admin/realms/:realm/organizations/:org-id/groups/:group-id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdParams,
    query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdQuery,
    response: { 200: 'GroupRepresentation', 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization group representation',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupId',
    },
  })
  .put('/admin/realms/:realm/organizations/:org-id/groups/:group-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdParams,
    body: 'GroupRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Update organization group',
      description:
        "Updates the organization group's name, description, and attributes. Subgroups are not affected.",
      operationId: 'putAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupId',
    },
  })
  .delete('/admin/realms/:realm/organizations/:org-id/groups/:group-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete the organization group',
      description: 'Deletes the organization group and all its subgroups',
      operationId: 'deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupId',
    },
  })
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenParams,
      query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Get subgroups of this organization group',
        description:
          'Returns a paginated stream of subgroups that belong to this organization group',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildren',
      },
    },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildrenParams,
      body: 'GroupRepresentation',
      response: {
        201: t.Void(),
        204: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Create or move a subgroup',
        description:
          'Creates a new subgroup under this organization group. If the group representation includes an ID, moves the existing group to be a child of this group. If no ID is provided, creates a new subgroup.',
        operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdChildren',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersParams,
      query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Get members of this organization group',
        description: 'Returns a paginated list of organization members that belong to this group',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembers',
      },
    },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersByUserIdParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary: 'Add a user to this organization group',
        description:
          'Adds an organization member to this group. The user must be a member of the organization.',
        operationId: 'putAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersByUserId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersByUserIdParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary: 'Remove a user from this organization group',
        description:
          'Removes a user from this organization group. The user remains a member of the organization.',
        operationId: 'deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdMembersByUserId',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsParams,
      response: { 200: 'MappingsRepresentation', 403: t.Void() },
      detail: {
        tags: ['Role Mapper'],
        summary: 'Get role mappings',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappings',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get client-level role mappings for the user or group, and the app',
        operationId:
          'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientId',
      },
    },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdParams,
      body: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Add client-level roles to the user or group role mapping',
        operationId:
          'postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdParams,
      body: AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Delete client-level roles from user or group role mapping',
        operationId:
          'deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientId',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdAvailableResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get available client-level roles that can be mapped to the user or group',
        operationId:
          'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdCompositeResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get effective client-level role mappings This recurses any composite roles',
        operationId:
          'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsClientsByClientIdComposite',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Role Mapper'],
        summary: 'Get realm-level role mappings',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealm',
      },
    },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmParams,
      body: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmBody,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Role Mapper'],
        summary: 'Add realm-level role mappings to the user',
        operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealm',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmParams,
      body: AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmBody,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Role Mapper'],
        summary: 'Delete realm-level role mappings',
        operationId: 'deleteAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealm',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmAvailableResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Role Mapper'],
        summary: 'Get realm-level roles that can be mapped',
        operationId:
          'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmCompositeResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Role Mapper'],
        summary:
          'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
        operationId:
          'getAdminRealmsByRealmOrganizationsByOrgIdGroupsByGroupIdRoleMappingsRealmComposite',
      },
    },
  )
  .get('/admin/realms/:realm/organizations/:org-id/identity-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Returns all identity providers associated with the organization',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdIdentityProviders',
    },
  })
  .post('/admin/realms/:realm/organizations/:org-id/identity-providers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersParams,
    body: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Adds the identity provider with the specified id to the organization',
      description:
        'Adds, or associates, an existing identity provider with the organization. If no identity provider is found, or if it is already associated with the organization, an error response is returned',
      operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdIdentityProviders',
    },
  })
  .get('/admin/realms/:realm/organizations/:org-id/identity-providers/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasParams,
    response: { 200: 'IdentityProviderRepresentation', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary:
        'Returns the identity provider associated with the organization that has the specified alias',
      description:
        'Searches for an identity provider with the given alias. If one is found and is associated with the organization, it is returned. Otherwise, an error response with status NOT_FOUND is returned',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAlias',
    },
  })
  .put(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasParams,
      body: 'OrganizationIdentityProviderLinkRepresentation',
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary:
          'Updates the per-association config for the identity provider linked to the organization',
        description:
          'Updates the autoMembership and membershipType settings for the link between the organization and the identity provider with the given alias. If the provider is not linked to the organization, a NOT_FOUND error is returned',
        operationId: 'putAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAlias',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary: 'Removes the identity provider with the specified alias from the organization',
        description:
          'Breaks the association between the identity provider and the organization. The provider itself is not deleted. If no provider is found, or if it is not currently associated with the org, an error response is returned',
        operationId: 'deleteAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAlias',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias/groups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasGroupsParams,
      query:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasGroupsQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasGroupsResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Returns organization groups for the identity provider',
        description:
          'Returns organization groups that can be used in identity provider mappers. Only returns groups if the identity provider is associated with the organization.',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdIdentityProvidersByAliasGroups',
      },
    },
  )
  .get('/admin/realms/:realm/organizations/:org-id/invitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdInvitationsParams,
    query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdInvitationsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdInvitationsResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get invitations for the organization',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdInvitations',
    },
  })
  .get('/admin/realms/:realm/organizations/:org-id/invitations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdInvitationsByIdParams,
    response: { 200: 'OrganizationInvitationRepresentation', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Get invitation by ID',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdInvitationsById',
    },
  })
  .delete('/admin/realms/:realm/organizations/:org-id/invitations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdInvitationsByIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete an invitation',
      operationId: 'deleteAdminRealmsByRealmOrganizationsByOrgIdInvitationsById',
    },
  })
  .post('/admin/realms/:realm/organizations/:org-id/invitations/:id/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdInvitationsByIdResendParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Resend an invitation',
      operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdInvitationsByIdResend',
    },
  })
  .get('/admin/realms/:realm/organizations/:org-id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersParams,
    query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary:
        'Returns a paginated list of organization members filtered according to the specified parameters',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdMembers',
    },
  })
  .post('/admin/realms/:realm/organizations/:org-id/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdMembersParams,
    body: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdMembersBody,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Adds the user with the specified id as a member of the organization',
      description:
        'Adds, or associates, an existing user with the organization. If no user is found, or if it is already associated with the organization, an error response is returned',
      operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdMembers',
    },
  })
  .get('/admin/realms/:realm/organizations/:org-id/members/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersCountParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersCountResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Returns number of members in the organization.',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdMembersCount',
    },
  })
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-existing-user',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteExistingUserParams,
      body: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteExistingUserBody,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary: 'Invites an existing user to the organization, using the specified user id',
        operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteExistingUser',
      },
    },
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-user',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteUserParams,
      query: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteUserQuery,
      body: AdminModel.postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteUserBody,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary:
          'Invites an existing user or sends a registration link to a new user, based on the provided e-mail address.',
        description:
          "If the user with the given e-mail address exists, it sends an invitation link, otherwise it sends a registration link. The client_id query parameter is optional. If no client_id is provided, the account client is used. After accepting the invitation the user is redirected to the selected client's home URL; for the account client the organization redirect URL is used instead when configured.",
        operationId: 'postAdminRealmsByRealmOrganizationsByOrgIdMembersInviteUser',
      },
    },
  )
  .get('/admin/realms/:realm/organizations/:org-id/members/:member-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdParams,
    response: { 200: 'MemberRepresentation', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Returns the member of the organization with the specified id',
      description:
        'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns it. Otherwise,an error response with status NOT_FOUND is returned',
      operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberId',
    },
  })
  .delete('/admin/realms/:realm/organizations/:org-id/members/:member-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Removes the user with the specified id from the organization',
      description:
        'Breaks the association between the user and organization. The user itself is deleted in case the membership is managed, otherwise the user is not deleted. If no user is found, or if they are not a member of the organization, an error response is returned',
      operationId: 'deleteAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberId',
    },
  })
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/groups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdGroupsParams,
      query: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdGroupsQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdGroupsResponse200,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Returns the organization group memberships for a member with the specified id',
        description:
          'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns the groups from the organizationwhere the user is member of. Otherwise, an error response with status NOT_FOUND is returned',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdGroups',
      },
    },
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/membership-type',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.putAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdMembershipTypeParams,
      body: 'MembershipType',
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Organizations'],
        summary: 'Updates the membership type of the member with the specified id',
        operationId: 'putAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdMembershipType',
      },
    },
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/organizations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdOrganizationsParams,
      query:
        AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdOrganizationsQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdOrganizationsResponse200,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: 'Returns the organizations associated with the user that has the specified id',
        operationId: 'getAdminRealmsByRealmOrganizationsByOrgIdMembersByMemberIdOrganizations',
      },
    },
  )
  .post('/admin/realms/:realm/partial-export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmPartialExportParams,
    query: AdminModel.postAdminRealmsByRealmPartialExportQuery,
    response: { 200: 'RealmRepresentation', 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Partial export of existing realm into a JSON file.',
      operationId: 'postAdminRealmsByRealmPartialExport',
    },
  })
  .post('/admin/realms/:realm/partialImport', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmPartialImportParams,
    body: AdminModel.postAdminRealmsByRealmPartialImportBody,
    response: {
      200: AdminModel.postAdminRealmsByRealmPartialImportResponse200,
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Partial import from a JSON file to an existing realm.',
      operationId: 'postAdminRealmsByRealmPartialImport',
    },
  })
  .post('/admin/realms/:realm/push-revocation', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmPushRevocationParams,
    response: { 200: 'GlobalRequestResult', 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary:
        "Push the realm's revocation policy to any client that has an admin url associated with it.",
      operationId: 'postAdminRealmsByRealmPushRevocation',
    },
  })
  .get('/admin/realms/:realm/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesParams,
    query: AdminModel.getAdminRealmsByRealmRolesQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmRolesResponse200, 403: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
      operationId: 'getAdminRealmsByRealmRoles',
    },
  })
  .post('/admin/realms/:realm/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmRolesParams,
    body: 'RoleRepresentation',
    response: {
      201: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      operationId: 'postAdminRealmsByRealmRoles',
    },
  })
  .get('/admin/realms/:realm/roles-by-id/:role-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdParams,
    response: { 200: 'RoleRepresentation', 403: t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: "Get a specific role's representation",
      operationId: 'getAdminRealmsByRealmRolesByIdByRoleId',
    },
  })
  .put('/admin/realms/:realm/roles-by-id/:role-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmRolesByIdByRoleIdParams,
    body: 'RoleRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Update the role',
      operationId: 'putAdminRealmsByRealmRolesByIdByRoleId',
    },
  })
  .delete('/admin/realms/:realm/roles-by-id/:role-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmRolesByIdByRoleIdParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Delete the role',
      operationId: 'deleteAdminRealmsByRealmRolesByIdByRoleId',
    },
  })
  .get('/admin/realms/:realm/roles-by-id/:role-id/composites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdCompositesParams,
    query: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdCompositesQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdCompositesResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Roles (by ID)'],
      summary:
        "Get role's children Returns a set of role's children provided the role is a composite.",
      operationId: 'getAdminRealmsByRealmRolesByIdByRoleIdComposites',
    },
  })
  .post('/admin/realms/:realm/roles-by-id/:role-id/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmRolesByIdByRoleIdCompositesParams,
    body: AdminModel.postAdminRealmsByRealmRolesByIdByRoleIdCompositesBody,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Make the role a composite role by associating some child roles',
      operationId: 'postAdminRealmsByRealmRolesByIdByRoleIdComposites',
    },
  })
  .delete('/admin/realms/:realm/roles-by-id/:role-id/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmRolesByIdByRoleIdCompositesParams,
    body: AdminModel.deleteAdminRealmsByRealmRolesByIdByRoleIdCompositesBody,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: "Remove a set of roles from the role's composite",
      operationId: 'deleteAdminRealmsByRealmRolesByIdByRoleIdComposites',
    },
  })
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/clients/:clientUuid',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdCompositesClientsByClientUuidParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdCompositesClientsByClientUuidResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Roles (by ID)'],
        summary: "Get client-level roles for the client that are in the role's composite",
        operationId: 'getAdminRealmsByRealmRolesByIdByRoleIdCompositesClientsByClientUuid',
      },
    },
  )
  .get('/admin/realms/:realm/roles-by-id/:role-id/composites/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdCompositesRealmParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdCompositesRealmResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Roles (by ID)'],
      summary: "Get realm-level roles that are in the role's composite",
      operationId: 'getAdminRealmsByRealmRolesByIdByRoleIdCompositesRealm',
    },
  })
  .get('/admin/realms/:realm/roles-by-id/:role-id/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByIdByRoleIdManagementPermissionsParams,
    response: { 200: 'ManagementPermissionReference', 403: t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      operationId: 'getAdminRealmsByRealmRolesByIdByRoleIdManagementPermissions',
    },
  })
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmRolesByIdByRoleIdManagementPermissionsParams,
      body: 'ManagementPermissionReference',
      response: { 200: 'ManagementPermissionReference', 403: t.Void() },
      detail: {
        tags: ['Roles (by ID)'],
        summary:
          'Return object stating whether role Authorization permissions have been initialized or not and a reference',
        operationId: 'putAdminRealmsByRealmRolesByIdByRoleIdManagementPermissions',
      },
    },
  )
  .get('/admin/realms/:realm/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByRoleNameParams,
    response: { 200: 'RoleRepresentation', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Get a role by name',
      operationId: 'getAdminRealmsByRealmRolesByRoleName',
    },
  })
  .put('/admin/realms/:realm/roles/:role-name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmRolesByRoleNameParams,
    body: 'RoleRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Update a role by name',
      operationId: 'putAdminRealmsByRealmRolesByRoleName',
    },
  })
  .delete('/admin/realms/:realm/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmRolesByRoleNameParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Delete a role by name',
      operationId: 'deleteAdminRealmsByRealmRolesByRoleName',
    },
  })
  .get('/admin/realms/:realm/roles/:role-name/composites', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByRoleNameCompositesParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmRolesByRoleNameCompositesResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get composites of the role',
      operationId: 'getAdminRealmsByRealmRolesByRoleNameComposites',
    },
  })
  .post('/admin/realms/:realm/roles/:role-name/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmRolesByRoleNameCompositesParams,
    body: AdminModel.postAdminRealmsByRealmRolesByRoleNameCompositesBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      operationId: 'postAdminRealmsByRealmRolesByRoleNameComposites',
    },
  })
  .delete('/admin/realms/:realm/roles/:role-name/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmRolesByRoleNameCompositesParams,
    body: AdminModel.deleteAdminRealmsByRealmRolesByRoleNameCompositesBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: "Remove roles from the role's composite",
      operationId: 'deleteAdminRealmsByRealmRolesByRoleNameComposites',
    },
  })
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/clients/:targetClientUuid',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmRolesByRoleNameCompositesClientsByTargetClientUuidParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmRolesByRoleNameCompositesClientsByTargetClientUuidResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Roles'],
        summary: "Get client-level roles for the client that are in the role's composite",
        operationId: 'getAdminRealmsByRealmRolesByRoleNameCompositesClientsByTargetClientUuid',
      },
    },
  )
  .get('/admin/realms/:realm/roles/:role-name/composites/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByRoleNameCompositesRealmParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmRolesByRoleNameCompositesRealmResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: "Get realm-level roles of the role's composite",
      operationId: 'getAdminRealmsByRealmRolesByRoleNameCompositesRealm',
    },
  })
  .get('/admin/realms/:realm/roles/:role-name/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByRoleNameGroupsParams,
    query: AdminModel.getAdminRealmsByRealmRolesByRoleNameGroupsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmRolesByRoleNameGroupsResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: 'Returns a stream of groups that have the specified role name',
      operationId: 'getAdminRealmsByRealmRolesByRoleNameGroups',
    },
  })
  .get('/admin/realms/:realm/roles/:role-name/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByRoleNameManagementPermissionsParams,
    response: { 200: 'ManagementPermissionReference', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      operationId: 'getAdminRealmsByRealmRolesByRoleNameManagementPermissions',
    },
  })
  .put('/admin/realms/:realm/roles/:role-name/management/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmRolesByRoleNameManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { 200: 'ManagementPermissionReference', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
      operationId: 'putAdminRealmsByRealmRolesByRoleNameManagementPermissions',
    },
  })
  .get('/admin/realms/:realm/roles/:role-name/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmRolesByRoleNameUsersParams,
    query: AdminModel.getAdminRealmsByRealmRolesByRoleNameUsersQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmRolesByRoleNameUsersResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: 'Returns a stream of users that have the specified role name.',
      operationId: 'getAdminRealmsByRealmRolesByRoleNameUsers',
    },
  })
  .delete('/admin/realms/:realm/sessions/:session', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmSessionsBySessionParams,
    query: AdminModel.deleteAdminRealmsByRealmSessionsBySessionQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Remove a specific user session.',
      description:
        'Any client that has an admin url will also be told to invalidate this particular session.',
      operationId: 'deleteAdminRealmsByRealmSessionsBySession',
    },
  })
  .post('/admin/realms/:realm/testSMTPConnection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmTestSMTPConnectionParams,
    body: AdminModel.postAdminRealmsByRealmTestSMTPConnectionBody,
    response: { 204: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Test SMTP connection with current logged in user',
      operationId: 'postAdminRealmsByRealmTestSMTPConnection',
    },
  })
  .get('/admin/realms/:realm/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersParams,
    query: AdminModel.getAdminRealmsByRealmUsersQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmUsersResponse200, 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get users Returns a stream of users, filtered according to query parameters.',
      description:
        "Returns a stream of users. Note that the 'credentials' field in the returned UserRepresentation objects is typically not populated for performance reasons. If specific credential metadata is required, use the dedicated 'GET /admin/realms/{realm}/users/{user-id}/credentials' endpoint.",
      operationId: 'getAdminRealmsByRealmUsers',
    },
  })
  .post('/admin/realms/:realm/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmUsersParams,
    body: 'UserRepresentation',
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Create a new user Username must be unique.',
      operationId: 'postAdminRealmsByRealmUsers',
    },
  })
  .get('/admin/realms/:realm/users-management-permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersManagementPermissionsParams,
    response: { 200: 'ManagementPermissionReference', 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'getAdminRealmsByRealmUsersManagementPermissions',
    },
  })
  .put('/admin/realms/:realm/users-management-permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { 200: 'ManagementPermissionReference', 403: t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'putAdminRealmsByRealmUsersManagementPermissions',
    },
  })
  .get('/admin/realms/:realm/users/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersCountParams,
    query: AdminModel.getAdminRealmsByRealmUsersCountQuery,
    response: { 200: AdminModel.getAdminRealmsByRealmUsersCountResponse200, 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns the number of users that match the given criteria.',
      description:
        'It can be called in three different ways. 1. Don’t specify any criteria and pass {@code null}. The number of all users within that realm will be returned. <p> 2. If {@code search} is specified other criteria such as {@code last} will be ignored even though you set them. The {@code search} string will be matched against the first and last name, the username and the email of a user. <p> 3. If {@code search} is unspecified but any of {@code last}, {@code first}, {@code email} or {@code username} those criteria are matched against their respective fields on a user entity. Combined with a logical and.',
      operationId: 'getAdminRealmsByRealmUsersCount',
    },
  })
  .get('/admin/realms/:realm/users/profile', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersProfileParams,
    response: { 200: 'UPConfig', 403: t.Void() },
    detail: {
      tags: ['Users'],
      description: 'Get the configuration for the user profile',
      operationId: 'getAdminRealmsByRealmUsersProfile',
    },
  })
  .put('/admin/realms/:realm/users/profile', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersProfileParams,
    body: 'UPConfig',
    response: { 200: 'UPConfig', 403: t.Void() },
    detail: {
      tags: ['Users'],
      description: 'Set the configuration for the user profile',
      operationId: 'putAdminRealmsByRealmUsersProfile',
    },
  })
  .get('/admin/realms/:realm/users/profile/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersProfileMetadataParams,
    response: { 200: 'UserProfileMetadata', 403: t.Void() },
    detail: {
      tags: ['Users'],
      description: 'Get the UserProfileMetadata from the configuration',
      operationId: 'getAdminRealmsByRealmUsersProfileMetadata',
    },
  })
  .get('/admin/realms/:realm/users/:user-id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdParams,
    query: AdminModel.getAdminRealmsByRealmUsersByUserIdQuery,
    response: { 200: 'UserRepresentation', 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get representation of the user',
      operationId: 'getAdminRealmsByRealmUsersByUserId',
    },
  })
  .put('/admin/realms/:realm/users/:user-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersByUserIdParams,
    body: 'UserRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update the user',
      operationId: 'putAdminRealmsByRealmUsersByUserId',
    },
  })
  .delete('/admin/realms/:realm/users/:user-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmUsersByUserIdParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete the user',
      operationId: 'deleteAdminRealmsByRealmUsersByUserId',
    },
  })
  .get(
    '/admin/realms/:realm/users/:user-id/configured-user-storage-credential-types',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmUsersByUserIdConfiguredUserStorageCredentialTypesParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmUsersByUserIdConfiguredUserStorageCredentialTypesResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Users'],
        summary:
          'Return credential types, which are provided by the user storage where user is stored.',
        description:
          'Returned values can contain for example "password", "otp" etc. This will always return empty list for "local" users, which are not backed by any user storage',
        operationId: 'getAdminRealmsByRealmUsersByUserIdConfiguredUserStorageCredentialTypes',
      },
    },
  )
  .get('/admin/realms/:realm/users/:user-id/consents', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdConsentsParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdConsentsResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get consents granted by the user',
      operationId: 'getAdminRealmsByRealmUsersByUserIdConsents',
    },
  })
  .delete('/admin/realms/:realm/users/:user-id/consents/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmUsersByUserIdConsentsByClientParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Revoke consent and offline tokens for particular client from user',
      operationId: 'deleteAdminRealmsByRealmUsersByUserIdConsentsByClient',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdCredentialsParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdCredentialsResponse200,
      403: t.Void(),
    },
    detail: { tags: ['Users'], operationId: 'getAdminRealmsByRealmUsersByUserIdCredentials' },
  })
  .delete('/admin/realms/:realm/users/:user-id/credentials/:credentialId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Remove a credential for a user',
      operationId: 'deleteAdminRealmsByRealmUsersByUserIdCredentialsByCredentialId',
    },
  })
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdMoveAfterByNewPreviousCredentialIdParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Users'],
        summary: 'Move a credential to a position behind another credential',
        operationId:
          'postAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdMoveAfterByNewPreviousCredentialId',
      },
    },
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveToFirst',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.postAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdMoveToFirstParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Users'],
        summary: 'Move a credential to a first position in the credentials list of the user',
        operationId: 'postAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdMoveToFirst',
      },
    },
  )
  .put(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/userLabel',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdUserLabelParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Users'],
        summary: 'Update a credential label for a user',
        operationId: 'putAdminRealmsByRealmUsersByUserIdCredentialsByCredentialIdUserLabel',
      },
    },
  )
  .put('/admin/realms/:realm/users/:user-id/disable-credential-types', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersByUserIdDisableCredentialTypesParams,
    body: AdminModel.putAdminRealmsByRealmUsersByUserIdDisableCredentialTypesBody,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Disable all credentials for a user of a specific type',
      operationId: 'putAdminRealmsByRealmUsersByUserIdDisableCredentialTypes',
    },
  })
  .put(
    '/admin/realms/:realm/users/:user-id/execute-actions-email',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.putAdminRealmsByRealmUsersByUserIdExecuteActionsEmailParams,
      query: AdminModel.putAdminRealmsByRealmUsersByUserIdExecuteActionsEmailQuery,
      body: AdminModel.putAdminRealmsByRealmUsersByUserIdExecuteActionsEmailBody,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Users'],
        summary:
          'Send an email to the user with a link they can click to execute particular actions.',
        description:
          'An email contains a link the user can click to perform a set of required actions. The redirectUri and clientId parameters are optional. If no redirect is given, then there will be no link back to click after actions have completed. Redirect uri must be a valid uri for the particular clientId.',
        operationId: 'putAdminRealmsByRealmUsersByUserIdExecuteActionsEmail',
      },
    },
  )
  .get('/admin/realms/:realm/users/:user-id/federated-identity', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdFederatedIdentityParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdFederatedIdentityResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get social logins associated with the user',
      operationId: 'getAdminRealmsByRealmUsersByUserIdFederatedIdentity',
    },
  })
  .post(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmUsersByUserIdFederatedIdentityByProviderParams,
      body: 'FederatedIdentityRepresentation',
      response: { 204: t.Void(), 403: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Users'],
        summary: 'Add a social login provider to the user',
        operationId: 'postAdminRealmsByRealmUsersByUserIdFederatedIdentityByProvider',
      },
    },
  )
  .delete('/admin/realms/:realm/users/:user-id/federated-identity/:provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmUsersByUserIdFederatedIdentityByProviderParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Remove a social login provider from user',
      operationId: 'deleteAdminRealmsByRealmUsersByUserIdFederatedIdentityByProvider',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdGroupsParams,
    query: AdminModel.getAdminRealmsByRealmUsersByUserIdGroupsQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdGroupsResponse200,
      403: t.Void(),
    },
    detail: { tags: ['Users'], operationId: 'getAdminRealmsByRealmUsersByUserIdGroups' },
  })
  .get('/admin/realms/:realm/users/:user-id/groups/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdGroupsCountParams,
    query: AdminModel.getAdminRealmsByRealmUsersByUserIdGroupsCountQuery,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdGroupsCountResponse200,
      403: t.Void(),
    },
    detail: { tags: ['Users'], operationId: 'getAdminRealmsByRealmUsersByUserIdGroupsCount' },
  })
  .put('/admin/realms/:realm/users/:user-id/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersByUserIdGroupsByGroupIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Users'], operationId: 'putAdminRealmsByRealmUsersByUserIdGroupsByGroupId' },
  })
  .delete('/admin/realms/:realm/users/:user-id/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmUsersByUserIdGroupsByGroupIdParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Users'],
      operationId: 'deleteAdminRealmsByRealmUsersByUserIdGroupsByGroupId',
    },
  })
  .post('/admin/realms/:realm/users/:user-id/impersonation', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmUsersByUserIdImpersonationParams,
    response: {
      200: AdminModel.postAdminRealmsByRealmUsersByUserIdImpersonationResponse200,
      400: 'ErrorRepresentation',
      403: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Impersonate the user',
      operationId: 'postAdminRealmsByRealmUsersByUserIdImpersonation',
    },
  })
  .post('/admin/realms/:realm/users/:user-id/logout', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmUsersByUserIdLogoutParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Remove all user sessions associated with the user Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
      operationId: 'postAdminRealmsByRealmUsersByUserIdLogout',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/offline-sessions/:clientUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdOfflineSessionsByClientUuidParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdOfflineSessionsByClientUuidResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get offline sessions associated with the user and client',
      operationId: 'getAdminRealmsByRealmUsersByUserIdOfflineSessionsByClientUuid',
    },
  })
  .put('/admin/realms/:realm/users/:user-id/reset-password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersByUserIdResetPasswordParams,
    body: 'CredentialRepresentation',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Set up a new password for the user.',
      operationId: 'putAdminRealmsByRealmUsersByUserIdResetPassword',
    },
  })
  .put('/admin/realms/:realm/users/:user-id/reset-password-email', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersByUserIdResetPasswordEmailParams,
    query: AdminModel.putAdminRealmsByRealmUsersByUserIdResetPasswordEmailQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Send an email to the user with a link they can click to reset their password.',
      description:
        'The redirectUri and clientId parameters are optional. The default for the redirect is the account client. This endpoint has been deprecated.  Please use the execute-actions-email passing a list with UPDATE_PASSWORD within it.',
      operationId: 'putAdminRealmsByRealmUsersByUserIdResetPasswordEmail',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/role-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsParams,
    response: { 200: 'MappingsRepresentation', 403: t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
      operationId: 'getAdminRealmsByRealmUsersByUserIdRoleMappings',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdResponse200,
    },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user or group, and the app',
      operationId: 'getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientId',
    },
  })
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdParams,
      body: AdminModel.postAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Add client-level roles to the user or group role mapping',
        operationId: 'postAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientId',
      },
    },
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.deleteAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdParams,
      body: AdminModel.deleteAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Delete client-level roles from user or group role mapping',
        operationId: 'deleteAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientId',
      },
    },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdAvailableParams,
      response: {
        200: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdAvailableResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get available client-level roles that can be mapped to the user or group',
        operationId: 'getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdAvailable',
      },
    },
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdCompositeParams,
      query:
        AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdCompositeResponse200,
      },
      detail: {
        tags: ['Client Role Mappings'],
        summary: 'Get effective client-level role mappings This recurses any composite roles',
        operationId: 'getAdminRealmsByRealmUsersByUserIdRoleMappingsClientsByClientIdComposite',
      },
    },
  )
  .get('/admin/realms/:realm/users/:user-id/role-mappings/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
      operationId: 'getAdminRealmsByRealmUsersByUserIdRoleMappingsRealm',
    },
  })
  .post('/admin/realms/:realm/users/:user-id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmUsersByUserIdRoleMappingsRealmParams,
    body: AdminModel.postAdminRealmsByRealmUsersByUserIdRoleMappingsRealmBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      operationId: 'postAdminRealmsByRealmUsersByUserIdRoleMappingsRealm',
    },
  })
  .delete('/admin/realms/:realm/users/:user-id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmUsersByUserIdRoleMappingsRealmParams,
    body: AdminModel.deleteAdminRealmsByRealmUsersByUserIdRoleMappingsRealmBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      operationId: 'deleteAdminRealmsByRealmUsersByUserIdRoleMappingsRealm',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/role-mappings/realm/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmAvailableParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmAvailableResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
      operationId: 'getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmAvailable',
    },
  })
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/composite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmCompositeParams,
      query: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmCompositeQuery,
      response: {
        200: AdminModel.getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmCompositeResponse200,
        403: t.Void(),
      },
      detail: {
        tags: ['Role Mapper'],
        summary:
          'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
        operationId: 'getAdminRealmsByRealmUsersByUserIdRoleMappingsRealmComposite',
      },
    },
  )
  .put('/admin/realms/:realm/users/:user-id/send-verify-email', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmUsersByUserIdSendVerifyEmailParams,
    query: AdminModel.putAdminRealmsByRealmUsersByUserIdSendVerifyEmailQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Send an email-verification email to the user An email contains a link the user can click to verify their email address.',
      description:
        'The redirectUri, clientId and lifespan parameters are optional. The default for the redirect is the account client. The default for the lifespan is 12 hours',
      operationId: 'putAdminRealmsByRealmUsersByUserIdSendVerifyEmail',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdSessionsParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdSessionsResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get sessions associated with the user',
      operationId: 'getAdminRealmsByRealmUsersByUserIdSessions',
    },
  })
  .get('/admin/realms/:realm/users/:user-id/unmanagedAttributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmUsersByUserIdUnmanagedAttributesParams,
    response: {
      200: AdminModel.getAdminRealmsByRealmUsersByUserIdUnmanagedAttributesResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['Users'],
      operationId: 'getAdminRealmsByRealmUsersByUserIdUnmanagedAttributes',
    },
  })
  .get('/admin/realms/:realm/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmWorkflowsParams,
    query: AdminModel.getAdminRealmsByRealmWorkflowsQuery,
    response: { 200: 'WorkflowRepresentation', 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflows',
      description: 'List workflows filtered by name and paginated using first and max parameters.',
      operationId: 'getAdminRealmsByRealmWorkflows',
    },
  })
  .post('/admin/realms/:realm/workflows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmWorkflowsParams,
    body: 'WorkflowRepresentation',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Create workflow',
      description: 'Create a new workflow from the provided representation.',
      operationId: 'postAdminRealmsByRealmWorkflows',
    },
  })
  .post('/admin/realms/:realm/workflows/migrate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmWorkflowsMigrateParams,
    query: AdminModel.postAdminRealmsByRealmWorkflowsMigrateQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Migrate scheduled resources from one step to another',
      description:
        'Migrate scheduled resources from one step to another step in the same or in a different workflow.',
      operationId: 'postAdminRealmsByRealmWorkflowsMigrate',
    },
  })
  .get('/admin/realms/:realm/workflows/scheduled/:resource-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmWorkflowsScheduledByResourceIdParams,
    response: { 200: 'WorkflowRepresentation', 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'List scheduled workflows for resource',
      description: 'Return workflows that have scheduled steps for the given resource identifier.',
      operationId: 'getAdminRealmsByRealmWorkflowsScheduledByResourceId',
    },
  })
  .get('/admin/realms/:realm/workflows/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRealmsByRealmWorkflowsByIdParams,
    query: AdminModel.getAdminRealmsByRealmWorkflowsByIdQuery,
    response: { 200: 'WorkflowRepresentation', 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Get workflow',
      description:
        'Get the workflow representation. Optionally exclude the workflow id from the response.',
      operationId: 'getAdminRealmsByRealmWorkflowsById',
    },
  })
  .put('/admin/realms/:realm/workflows/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminRealmsByRealmWorkflowsByIdParams,
    body: 'WorkflowRepresentation',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Update workflow',
      description:
        'Update the workflow configuration. This method does not update the workflow steps.',
      operationId: 'putAdminRealmsByRealmWorkflowsById',
    },
  })
  .delete('/admin/realms/:realm/workflows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRealmsByRealmWorkflowsByIdParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Delete workflow',
      description: 'Delete the workflow and its configuration.',
      operationId: 'deleteAdminRealmsByRealmWorkflowsById',
    },
  })
  .post(
    '/admin/realms/:realm/workflows/:id/activate/:type/:resourceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.postAdminRealmsByRealmWorkflowsByIdActivateByTypeByResourceIdParams,
      query: AdminModel.postAdminRealmsByRealmWorkflowsByIdActivateByTypeByResourceIdQuery,
      response: { 204: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Workflows'],
        summary: 'Activate workflow for resource',
        description:
          'Activate the workflow for the given resource type and identifier. Optionally schedule the first step using the notBefore parameter.',
        operationId: 'postAdminRealmsByRealmWorkflowsByIdActivateByTypeByResourceId',
      },
    },
  )
  .post('/admin/realms/:realm/workflows/:id/deactivate/:type/:resourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminRealmsByRealmWorkflowsByIdDeactivateByTypeByResourceIdParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Deactivate workflow for resource',
      description: 'Deactivate the workflow for the given resource type and identifier.',
      operationId: 'postAdminRealmsByRealmWorkflowsByIdDeactivateByTypeByResourceId',
    },
  })
