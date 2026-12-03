import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbstractPolicyRepresentationSchema,
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  ApplicationRepresentationSchema,
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  AuthorizationSchemaSchema,
  BruteForceStrategySchema,
  CertificateRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientPoliciesRepresentationSchema,
  ClientPolicyRepresentationSchema,
  ClientProfileRepresentationSchema,
  ClientProfilesRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ClientTemplateRepresentationSchema,
  ClientTypeRepresentationSchema,
  ClientTypesRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CompositesSchema,
  ConfigPropertyRepresentationSchema,
  CredentialRepresentationSchema,
  DecisionStrategySchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IDTokenSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  IssuedVerifiableCredentialRepresentationSchema,
  KeysMetadataRepresentationSchema,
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
  PolicyEnforcementModeSchema,
  PolicyEvaluationResponseSchema,
  PolicyProviderRepresentationSchema,
  PolicyRepresentationSchema,
  ProtocolMapperEvaluationRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionConfigInfoRepresentationSchema,
  RequiredActionConfigRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  RolesRepresentationSchema,
  SamlExampleResponseSchema,
  ScopeMappingRepresentationSchema,
  ScopeRepresentationSchema,
  SocialLinkRepresentationSchema,
  UPAttributeSchema,
  UPConfigSchema,
  UPGroupSchema,
  UnmanagedAttributePolicySchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserProfileMetadataSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
  UserVerifiableCredentialRepresentationSchema,
  WorkflowConcurrencyRepresentationSchema,
  WorkflowRepresentationSchema,
  WorkflowScheduleRepresentationSchema,
  WorkflowStateRepresentationSchema,
  WorkflowStepRepresentationSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminRealms: t.procedure
    .input(type({ 'briefRepresentation?': 'boolean' }))
    .output(type(RealmRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealms: t.procedure.input(type('File')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealm: t.procedure
    .input(type({ realm: 'string' }))
    .output(RealmRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'displayName?': 'string',
        'displayNameHtml?': 'string',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'defaultSignatureAlgorithm?': 'string',
        'revokeRefreshToken?': 'boolean',
        'refreshTokenMaxReuse?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessTokenLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessTokenLifespanForImplicitFlow?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ssoSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ssoSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ssoSessionIdleTimeoutRememberMe?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ssoSessionMaxLifespanRememberMe?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offlineSessionIdleTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offlineSessionMaxLifespanEnabled?': 'boolean',
        'offlineSessionMaxLifespan?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'clientSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'clientSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'clientOfflineSessionIdleTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'clientOfflineSessionMaxLifespan?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessCodeLifespanUserAction?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessCodeLifespanLogin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'actionTokenGeneratedByAdminLifespan?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'actionTokenGeneratedByUserLifespan?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'oauth2DeviceCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'oauth2DevicePollingInterval?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enabled?': 'boolean',
        'sslRequired?': 'string',
        'passwordCredentialGrantAllowed?': 'boolean',
        'registrationAllowed?': 'boolean',
        'registrationEmailAsUsername?': 'boolean',
        'rememberMe?': 'boolean',
        'verifyEmail?': 'boolean',
        'loginWithEmailAllowed?': 'boolean',
        'duplicateEmailsAllowed?': 'boolean',
        'resetPasswordAllowed?': 'boolean',
        'editUsernameAllowed?': 'boolean',
        'userCacheEnabled?': 'boolean',
        'realmCacheEnabled?': 'boolean',
        'bruteForceProtected?': 'boolean',
        'permanentLockout?': 'boolean',
        'maxTemporaryLockouts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bruteForceStrategy?': BruteForceStrategySchema,
        'maxFailureWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minimumQuickLoginWaitSeconds?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'waitIncrementSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quickLoginCheckMilliSeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxDeltaTimeSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'failureFactor?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxSecondaryAuthFailures?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'privateKey?': 'string',
        'publicKey?': 'string',
        'certificate?': 'string',
        'codeSecret?': 'string',
        'roles?': RolesRepresentationSchema,
        'groups?': type(GroupRepresentationSchema).array(),
        'defaultRoles?': 'string[]',
        'defaultRole?': RoleRepresentationSchema,
        'adminPermissionsClient?': ClientRepresentationSchema,
        'defaultGroups?': 'string[]',
        'requiredCredentials?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'passwordPolicy?': 'string',
        'otpPolicyType?': 'string',
        'otpPolicyAlgorithm?': 'string',
        'otpPolicyInitialCounter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyDigits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyLookAheadWindow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyCodeReusable?': 'boolean',
        'otpSupportedApplications?': 'string[]',
        'localizationTexts?': type({ '[string]': type({ '[string]': 'string' }) }),
        'webAuthnPolicyRpEntityName?': 'string',
        'webAuthnPolicySignatureAlgorithms?': 'string[]',
        'webAuthnPolicyRpId?': 'string',
        'webAuthnPolicyAttestationConveyancePreference?': 'string',
        'webAuthnPolicyAuthenticatorAttachment?': 'string',
        'webAuthnPolicyRequireResidentKey?': 'string',
        'webAuthnPolicyResidentKey?': 'string',
        'webAuthnPolicyUserVerificationRequirement?': 'string',
        'webAuthnPolicyCreateTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'webAuthnPolicyAvoidSameAuthenticatorRegister?': 'boolean',
        'webAuthnPolicyAcceptableAaguids?': 'string[]',
        'webAuthnPolicyExtraOrigins?': 'string[]',
        'webAuthnPolicyPasswordlessRpEntityName?': 'string',
        'webAuthnPolicyPasswordlessSignatureAlgorithms?': 'string[]',
        'webAuthnPolicyPasswordlessRpId?': 'string',
        'webAuthnPolicyPasswordlessAttestationConveyancePreference?': 'string',
        'webAuthnPolicyPasswordlessAuthenticatorAttachment?': 'string',
        'webAuthnPolicyPasswordlessRequireResidentKey?': 'string',
        'webAuthnPolicyPasswordlessResidentKey?': 'string',
        'webAuthnPolicyPasswordlessUserVerificationRequirement?': 'string',
        'webAuthnPolicyPasswordlessCreateTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister?': 'boolean',
        'webAuthnPolicyPasswordlessAcceptableAaguids?': 'string[]',
        'webAuthnPolicyPasswordlessExtraOrigins?': 'string[]',
        'webAuthnPolicyPasswordlessPasskeysEnabled?': 'boolean',
        'webAuthnPolicyPasswordlessMediation?': 'string',
        'clientProfiles?': ClientProfilesRepresentationSchema,
        'clientPolicies?': ClientPoliciesRepresentationSchema,
        'users?': type(UserRepresentationSchema).array(),
        'federatedUsers?': type(UserRepresentationSchema).array(),
        'scopeMappings?': type(ScopeMappingRepresentationSchema).array(),
        'clientScopeMappings?': type({
          '[string]': type(ScopeMappingRepresentationSchema).array(),
        }),
        'clients?': type(ClientRepresentationSchema).array(),
        'clientScopes?': type(ClientScopeRepresentationSchema).array(),
        'defaultDefaultClientScopes?': 'string[]',
        'defaultOptionalClientScopes?': 'string[]',
        'browserSecurityHeaders?': type({ '[string]': 'string' }),
        'smtpServer?': type({ '[string]': 'string' }),
        'userFederationProviders?': type(UserFederationProviderRepresentationSchema).array(),
        'userFederationMappers?': type(UserFederationMapperRepresentationSchema).array(),
        'loginTheme?': 'string',
        'accountTheme?': 'string',
        'adminTheme?': 'string',
        'emailTheme?': 'string',
        'eventsEnabled?': 'boolean',
        'eventsExpiration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'eventsListeners?': 'string[]',
        'enabledEventTypes?': 'string[]',
        'adminEventsEnabled?': 'boolean',
        'adminEventsDetailsEnabled?': 'boolean',
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'identityProviderMappers?': type(IdentityProviderMapperRepresentationSchema).array(),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'components?': MultivaluedHashMapStringComponentExportRepresentationSchema,
        'internationalizationEnabled?': 'boolean',
        'supportedLocales?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'defaultLocale?': 'string',
        'authenticationFlows?': type(AuthenticationFlowRepresentationSchema).array(),
        'authenticatorConfig?': type(AuthenticatorConfigRepresentationSchema).array(),
        'requiredActions?': type(RequiredActionProviderRepresentationSchema).array(),
        'browserFlow?': 'string',
        'registrationFlow?': 'string',
        'directGrantFlow?': 'string',
        'resetCredentialsFlow?': 'string',
        'clientAuthenticationFlow?': 'string',
        'dockerAuthenticationFlow?': 'string',
        'firstBrokerLoginFlow?': 'string',
        'attributes?': type({ '[string]': 'string' }),
        'keycloakVersion?': 'string',
        'userManagedAccessAllowed?': 'boolean',
        'organizationsEnabled?': 'boolean',
        'organizations?': type(OrganizationRepresentationSchema).array(),
        'verifiableCredentialsEnabled?': 'boolean',
        'adminPermissionsEnabled?': 'boolean',
        'social?': 'boolean',
        'updateProfileOnInitialSocialLogin?': 'boolean',
        'socialProviders?': type({ '[string]': 'string' }),
        'applicationScopeMappings?': type({
          '[string]': type(ScopeMappingRepresentationSchema).array(),
        }),
        'applications?': type(ApplicationRepresentationSchema).array(),
        'oauthClients?': type(OAuthClientRepresentationSchema).array(),
        'clientTemplates?': type(ClientTemplateRepresentationSchema).array(),
        'scimApiEnabled?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealm: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealmAdminEvents: t.procedure
    .input(
      type({
        realm: 'string',
        'authClient?': 'string',
        'authIpAddress?': 'string',
        'authRealm?': 'string',
        'authUser?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
        'direction?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'operationTypes?': 'string[]',
        'resourcePath?': 'string',
        'resourceTypes?': 'string[]',
      }),
    )
    .output(type(AdminEventRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAdminEvents: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsers: t.procedure
    .input(type({ realm: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(type({ realm: 'string', userId: 'string' }))
    .output(type({ '[string]': 'unknown' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(type({ realm: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(type({ '[string]': 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(type({ '[string]': 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationConfig: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'alias?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(type({ realm: 'string', providerId: 'string' }))
    .output(AuthenticatorConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'alias?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutions: t.procedure
    .input(
      type({
        realm: 'string',
        'authenticatorConfig?': 'string',
        'authenticator?': 'string',
        'authenticatorFlow?': 'boolean',
        'requirement?': 'string',
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'autheticatorFlow?': 'boolean',
        'id?': 'string',
        'flowId?': 'string',
        'parentFlow?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .output(AuthenticationExecutionRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      type({
        realm: 'string',
        executionId: 'string',
        'id?': 'string',
        'alias?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId: t.procedure
    .input(type({ realm: 'string', executionId: 'string', id: 'string' }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlows: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(AuthenticationFlowRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlows: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'alias?': 'string',
        'description?': 'string',
        'providerId?': 'string',
        'topLevel?': 'boolean',
        'builtIn?': 'boolean',
        'authenticationExecutions?': type(
          AuthenticationExecutionExportRepresentationSchema,
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string', body: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string' }))
    .output(type(AuthenticationExecutionInfoRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      type({
        realm: 'string',
        flowAlias: 'string',
        'id?': 'string',
        'requirement?': 'string',
        'displayName?': 'string',
        'alias?': 'string',
        'description?': 'string',
        'requirementChoices?': 'string[]',
        'configurable?': 'boolean',
        'authenticationFlow?': 'boolean',
        'providerId?': 'string',
        'authenticationConfig?': 'string',
        'flowId?': 'string',
        'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string', body: type({ '[string]': 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string', body: type({ '[string]': 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(AuthenticationFlowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'alias?': 'string',
        'description?': 'string',
        'providerId?': 'string',
        'topLevel?': 'boolean',
        'builtIn?': 'boolean',
        'authenticationExecutions?': type(
          AuthenticationExecutionExportRepresentationSchema,
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormActionProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(type({ '[string]': 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(type({ '[string]': 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(type({ realm: 'string' }))
    .output(type({ '[string]': type(ConfigPropertyRepresentationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(type({ realm: 'string', body: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActions: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(RequiredActionProviderRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(RequiredActionProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'name?': 'string',
        'providerId?': 'string',
        'enabled?': 'boolean',
        'defaultAction?': 'boolean',
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(RequiredActionConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(type({ realm: 'string', alias: 'string', 'config?': type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(RequiredActionConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(type({ '[string]': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientDescriptionConverter: t.procedure
    .input(type({ realm: 'string', body: 'string' }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(type({ realm: 'string', 'include-global-policies?': 'boolean' }))
    .output(ClientPoliciesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(
      type({
        realm: 'string',
        'policies?': type(ClientPolicyRepresentationSchema).array(),
        'globalPolicies?': type(ClientPolicyRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(type({ realm: 'string', 'include-global-profiles?': 'boolean' }))
    .output(ClientProfilesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(
      type({
        realm: 'string',
        'profiles?': type(ClientProfileRepresentationSchema).array(),
        'globalProfiles?': type(ClientProfileRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientRegistrationPolicyProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ComponentTypeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopes: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopes: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'protocol?': 'string',
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'protocol?': 'string',
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        body: type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
        'consentRequired?': 'boolean',
        'consentText?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', id: 'string' }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        id: 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
        'consentRequired?': 'boolean',
        'consentText?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', protocol: 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappings: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        client: 'string',
        'briefRepresentation?': 'boolean',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      type({ realm: 'string', 'client-scope-id': 'string', 'briefRepresentation?': 'boolean' }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientSessionStats: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(type({ '[string]': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplates: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplates: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'protocol?': 'string',
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'protocol?': 'string',
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        body: type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
        'consentRequired?': 'boolean',
        'consentText?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', id: 'string' }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        id: 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
        'consentRequired?': 'boolean',
        'consentText?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', protocol: 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappings: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        client: 'string',
        'briefRepresentation?': 'boolean',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'client-scope-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', 'client-scope-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      type({ realm: 'string', 'client-scope-id': 'string', 'briefRepresentation?': 'boolean' }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTypes: t.procedure
    .input(type({ realm: 'string' }))
    .output(ClientTypesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTypes: t.procedure
    .input(
      type({
        realm: 'string',
        'client-types?': type(ClientTypeRepresentationSchema).array(),
        'global-client-types?': type(ClientTypeRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClients: t.procedure
    .input(
      type({
        realm: 'string',
        'clientId?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'q?': 'string',
        'search?': 'boolean',
        'viewableOnly?': 'boolean',
      }),
    )
    .output(type(ClientRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClients: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'clientId?': 'string',
        'name?': 'string',
        'description?': 'string',
        'type?': 'string',
        'rootUrl?': 'string',
        'adminUrl?': 'string',
        'baseUrl?': 'string',
        'surrogateAuthRequired?': 'boolean',
        'enabled?': 'boolean',
        'alwaysDisplayInConsole?': 'boolean',
        'clientAuthenticatorType?': 'string',
        'secret?': 'string',
        'registrationAccessToken?': 'string',
        'defaultRoles?': 'string[]',
        'redirectUris?': 'string[]',
        'webOrigins?': 'string[]',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bearerOnly?': 'boolean',
        'consentRequired?': 'boolean',
        'standardFlowEnabled?': 'boolean',
        'implicitFlowEnabled?': 'boolean',
        'directAccessGrantsEnabled?': 'boolean',
        'serviceAccountsEnabled?': 'boolean',
        'authorizationServicesEnabled?': 'boolean',
        'directGrantsOnly?': 'boolean',
        'publicClient?': 'boolean',
        'frontchannelLogout?': 'boolean',
        'protocol?': 'string',
        'attributes?': type({ '[string]': 'string' }),
        'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
        'fullScopeAllowed?': 'boolean',
        'nodeReRegistrationTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'registeredNodes?': type({
          '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'clientTemplate?': 'string',
        'useTemplateConfig?': 'boolean',
        'useTemplateScope?': 'boolean',
        'useTemplateMappers?': 'boolean',
        'defaultClientScopes?': 'string[]',
        'optionalClientScopes?': 'string[]',
        'authorizationSettings?': ResourceServerRepresentationSchema,
        'access?': type({ '[string]': 'boolean' }),
        'origin?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsInitialAccess: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientInitialAccessPresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsInitialAccess: t.procedure
    .input(
      type({
        realm: 'string',
        'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'webOrigins?': 'string[]',
      }),
    )
    .output(ClientInitialAccessCreatePresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsInitialAccessId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuid: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(ClientRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuid: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'id?': 'string',
        'clientId?': 'string',
        'name?': 'string',
        'description?': 'string',
        'type?': 'string',
        'rootUrl?': 'string',
        'adminUrl?': 'string',
        'baseUrl?': 'string',
        'surrogateAuthRequired?': 'boolean',
        'enabled?': 'boolean',
        'alwaysDisplayInConsole?': 'boolean',
        'clientAuthenticatorType?': 'string',
        'secret?': 'string',
        'registrationAccessToken?': 'string',
        'defaultRoles?': 'string[]',
        'redirectUris?': 'string[]',
        'webOrigins?': 'string[]',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bearerOnly?': 'boolean',
        'consentRequired?': 'boolean',
        'standardFlowEnabled?': 'boolean',
        'implicitFlowEnabled?': 'boolean',
        'directAccessGrantsEnabled?': 'boolean',
        'serviceAccountsEnabled?': 'boolean',
        'authorizationServicesEnabled?': 'boolean',
        'directGrantsOnly?': 'boolean',
        'publicClient?': 'boolean',
        'frontchannelLogout?': 'boolean',
        'protocol?': 'string',
        'attributes?': type({ '[string]': 'string' }),
        'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
        'fullScopeAllowed?': 'boolean',
        'nodeReRegistrationTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'registeredNodes?': type({
          '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'clientTemplate?': 'string',
        'useTemplateConfig?': 'boolean',
        'useTemplateScope?': 'boolean',
        'useTemplateMappers?': 'boolean',
        'defaultClientScopes?': 'string[]',
        'optionalClientScopes?': 'string[]',
        'authorizationSettings?': ResourceServerRepresentationSchema,
        'access?': type({ '[string]': 'boolean' }),
        'origin?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuid: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(ResourceServerRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'id?': 'string',
        'clientId?': 'string',
        'name?': 'string',
        'allowRemoteResourceManagement?': 'boolean',
        'policyEnforcementMode?': PolicyEnforcementModeSchema,
        'resources?': type(ResourceRepresentationSchema).array(),
        'policies?': type(PolicyRepresentationSchema).array(),
        'scopes?': type(ScopeRepresentationSchema).array(),
        'decisionStrategy?': DecisionStrategySchema,
        'authorizationSchema?': AuthorizationSchemaSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'id?': 'string',
        'clientId?': 'string',
        'name?': 'string',
        'allowRemoteResourceManagement?': 'boolean',
        'policyEnforcementMode?': PolicyEnforcementModeSchema,
        'resources?': type(ResourceRepresentationSchema).array(),
        'policies?': type(PolicyRepresentationSchema).array(),
        'scopes?': type(ScopeRepresentationSchema).array(),
        'decisionStrategy?': DecisionStrategySchema,
        'authorizationSchema?': AuthorizationSchemaSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'fields?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'permission?': 'boolean',
        'policyId?': 'string',
        'resource?': 'string',
        'resourceType?': 'string',
        'scope?': 'string',
        'type?': 'string',
      }),
    )
    .output(type(AbstractPolicyRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluate: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'context?': type({ '[string]': type({ '[string]': 'string' }) }),
        'resources?': type(ResourceRepresentationSchema).array(),
        'resourceType?': 'string',
        'clientId?': 'string',
        'userId?': 'string',
        'roleIds?': 'string[]',
        'entitlements?': 'boolean',
      }),
    )
    .output(PolicyEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProviders: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(type(PolicyProviderRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch: t.procedure
    .input(
      type({ realm: 'string', 'client-uuid': 'string', 'fields?': 'string', 'name?': 'string' }),
    )
    .output(AbstractPolicyRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'fields?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'permission?': 'boolean',
        'policyId?': 'string',
        'resource?': 'string',
        'resourceType?': 'string',
        'scope?': 'string',
        'type?': 'string',
      }),
    )
    .output(type(AbstractPolicyRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluate: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'context?': type({ '[string]': type({ '[string]': 'string' }) }),
        'resources?': type(ResourceRepresentationSchema).array(),
        'resourceType?': 'string',
        'clientId?': 'string',
        'userId?': 'string',
        'roleIds?': 'string[]',
        'entitlements?': 'boolean',
      }),
    )
    .output(PolicyEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProviders: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(type(PolicyProviderRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch: t.procedure
    .input(
      type({ realm: 'string', 'client-uuid': 'string', 'fields?': 'string', 'name?': 'string' }),
    )
    .output(AbstractPolicyRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    )
    .output(type(ResourceRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
        'uris?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'scopes?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'icon_uri?': 'string',
        'ownerManagedAccess?': 'boolean',
        'displayName?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
        'scopesUma?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(ResourceRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
      }),
    )
    .output(ResourceRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
        'resource-id': 'string',
      }),
    )
    .output(ResourceRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
        'resource-id': 'string',
        'uris?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'scopes?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'icon_uri?': 'string',
        'ownerManagedAccess?': 'boolean',
        'displayName?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
        'scopesUma?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
        'resource-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
        'resource-id': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
        'resource-id': 'string',
      }),
    )
    .output(type(PolicyRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        '_id?': 'string',
        'deep?': 'boolean',
        'exactName?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchingUri?': 'boolean',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'owner?': 'string',
        'scope?': 'string',
        'type?': 'string',
        'uri?': 'string',
        'resource-id': 'string',
      }),
    )
    .output(type(ScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'scopeId?': 'string',
      }),
    )
    .output(type(ScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'id?': 'string',
        'name?': 'string',
        'iconUri?': 'string',
        'policies?': type(PolicyRepresentationSchema).array(),
        'resources?': type(ResourceRepresentationSchema).array(),
        'displayName?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'name?': 'string' }))
    .output(type(ScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' }))
    .output(ScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'scope-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'iconUri?': 'string',
        'policies?': type(PolicyRepresentationSchema).array(),
        'resources?': type(ResourceRepresentationSchema).array(),
        'displayName?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' }))
    .output(type(PolicyRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResources: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'scope-id': 'string' }))
    .output(type(ResourceRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettings: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(ResourceServerRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidCertificatesAttr: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrDownload: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        attr: 'string',
        'realmCertificate?': 'boolean',
        'storePassword?': 'string',
        'keyPassword?': 'string',
        'keyAlias?': 'string',
        'realmAlias?': 'string',
        'format?': 'string',
        'keySize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'validity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerate: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownload: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        attr: 'string',
        'realmCertificate?': 'boolean',
        'storePassword?': 'string',
        'keyPassword?': 'string',
        'keyAlias?': 'string',
        'realmAlias?': 'string',
        'format?': 'string',
        'keySize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'validity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUpload: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificate: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(CredentialRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidDefaultClientScopes: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'audience?': 'string',
        'scope?': 'string',
        'userId?': 'string',
      }),
    )
    .output(AccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'audience?': 'string',
        'scope?': 'string',
        'userId?': 'string',
      }),
    )
    .output(IDTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponse: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'audience?': 'string',
        'scope?': 'string',
        'userId?': 'string',
      }),
    )
    .output(SamlExampleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo: t.procedure
    .input(
      type({ realm: 'string', 'client-uuid': 'string', 'scope?': 'string', 'userId?': 'string' }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappers: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'scope?': 'string' }))
    .output(type(ProtocolMapperEvaluationRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        roleContainerId: 'string',
        'scope?': 'string',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGranted:
    t.procedure
      .input(
        type({
          realm: 'string',
          'client-uuid': 'string',
          roleContainerId: 'string',
          'scope?': 'string',
        }),
      )
      .output(type(RoleRepresentationSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', providerId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidNodes: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', body: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidNodesNode: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', node: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessionCount: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessions: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOptionalClientScopes: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersAddModels: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        body: type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
        'consentRequired?': 'boolean',
        'consentText?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', id: 'string' }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        id: 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
        'consentRequired?': 'boolean',
        'consentText?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocol: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', protocol: 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidPushRevocation: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRegistrationAccessToken: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRoles: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRoles: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'scopeParamRequired?': 'boolean',
        'composite?': 'boolean',
        'composites?': CompositesSchema,
        'clientRole?': 'boolean',
        'containerId?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'scopeParamRequired?': 'boolean',
        'composite?': 'boolean',
        'composites?': CompositesSchema,
        'clientRole?': 'boolean',
        'containerId?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        targetClientUuid: 'string',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'role-name': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameUsers: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'role-name': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappings: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailable: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientComposite: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        client: 'string',
        'briefRepresentation?': 'boolean',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmComposite: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string', 'briefRepresentation?': 'boolean' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidServiceAccountUser: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidSessionCount: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidTestNodesAvailable: t.procedure
    .input(type({ realm: 'string', 'client-uuid': 'string' }))
    .output(GlobalRequestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidUserSessions: t.procedure
    .input(
      type({
        realm: 'string',
        'client-uuid': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponents: t.procedure
    .input(
      type({
        realm: 'string',
        'name?': 'string',
        'parent?': 'string',
        'providerId?': 'string',
        'type?': 'string',
      }),
    )
    .output(type(ComponentRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmComponents: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'name?': 'string',
        'providerId?': 'string',
        'providerType?': 'string',
        'parentId?': 'string',
        'subType?': 'string',
        'config?': MultivaluedHashMapStringStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(ComponentRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmComponentsId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'name?': 'string',
        'providerId?': 'string',
        'providerType?': 'string',
        'parentId?': 'string',
        'subType?': 'string',
        'config?': MultivaluedHashMapStringStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmComponentsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsIdSubComponentTypes: t.procedure
    .input(type({ realm: 'string', id: 'string', 'type?': 'string' }))
    .output(type(ComponentTypeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmCredentialRegistrators: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultDefaultClientScopes: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultGroups: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(type({ realm: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(type({ realm: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultOptionalClientScopes: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmEvents: t.procedure
    .input(
      type({
        realm: 'string',
        'client?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
        'direction?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ipAddress?': 'string',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string[]',
        'user?': 'string',
      }),
    )
    .output(type(EventRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmEvents: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealmEventsConfig: t.procedure
    .input(type({ realm: 'string' }))
    .output(RealmEventsConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmEventsConfig: t.procedure
    .input(
      type({
        realm: 'string',
        'eventsEnabled?': 'boolean',
        'eventsExpiration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'eventsListeners?': 'string[]',
        'enabledEventTypes?': 'string[]',
        'adminEventsEnabled?': 'boolean',
        'adminEventsDetailsEnabled?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupByPathPath: t.procedure
    .input(type({ realm: 'string', path: type('string').and(/.*/) }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'briefRepresentation?': 'boolean',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'populateHierarchy?': 'boolean',
        'q?': 'string',
        'search?': 'string',
        'subGroupsCount?': 'boolean',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'path?': 'string',
        'parentId?': 'string',
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsCount: t.procedure
    .input(type({ realm: 'string', 'search?': 'string', 'top?': 'boolean' }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupId: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string' }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupId: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'path?': 'string',
        'parentId?': 'string',
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupId: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdChildren: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'briefRepresentation?': 'boolean',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
        'subGroupsCount?': 'boolean',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdChildren: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'path?': 'string',
        'parentId?': 'string',
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdMembers: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappings: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'client-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'client-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string', 'client-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      type({
        realm: 'string',
        'group-id': 'string',
        'client-id': 'string',
        'briefRepresentation?': 'boolean',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      type({ realm: 'string', 'group-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      type({ realm: 'string', 'group-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(type({ realm: 'string', 'group-id': 'string', 'briefRepresentation?': 'boolean' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderImportConfig: t.procedure
    .input(type({ realm: 'string', body: type({ '[string]': 'unknown' }) }))
    .output(type({ '[string]': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      type({
        realm: 'string',
        'briefRepresentation?': 'boolean',
        'capability?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'realmOnly?': 'boolean',
        'search?': 'string',
        'type?': 'string',
      }),
    )
    .output(type(IdentityProviderRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      type({
        realm: 'string',
        'alias?': 'string',
        'displayName?': 'string',
        'internalId?': 'string',
        'providerId?': 'string',
        'enabled?': 'boolean',
        'updateProfileFirstLoginMode?': 'string',
        'trustEmail?': 'boolean',
        'storeToken?': 'boolean',
        'addReadTokenRoleOnCreate?': 'boolean',
        'authenticateByDefault?': 'boolean',
        'linkOnly?': 'boolean',
        'hideOnLogin?': 'boolean',
        'firstBrokerLoginFlowAlias?': 'string',
        'postBrokerLoginFlowAlias?': 'string',
        'organizationLinks?': type(OrganizationIdentityProviderLinkRepresentationSchema).array(),
        'config?': type({ '[string]': 'string' }),
        'types?': 'string[]',
        'updateProfileFirstLogin?': 'boolean',
        'organizationId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'displayName?': 'string',
        'internalId?': 'string',
        'providerId?': 'string',
        'enabled?': 'boolean',
        'updateProfileFirstLoginMode?': 'string',
        'trustEmail?': 'boolean',
        'storeToken?': 'boolean',
        'addReadTokenRoleOnCreate?': 'boolean',
        'authenticateByDefault?': 'boolean',
        'linkOnly?': 'boolean',
        'hideOnLogin?': 'boolean',
        'firstBrokerLoginFlowAlias?': 'string',
        'postBrokerLoginFlowAlias?': 'string',
        'organizationLinks?': type(OrganizationIdentityProviderLinkRepresentationSchema).array(),
        'config?': type({ '[string]': 'string' }),
        'types?': 'string[]',
        'updateProfileFirstLogin?': 'boolean',
        'organizationId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasExport: t.procedure
    .input(type({ realm: 'string', alias: 'string', 'format?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(type(IdentityProviderMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'id?': 'string',
        'name?': 'string',
        'identityProviderAlias?': 'string',
        'identityProviderMapper?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(type({ realm: 'string', alias: 'string', id: 'string' }))
    .output(IdentityProviderMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        id: 'string',
        'name?': 'string',
        'identityProviderAlias?': 'string',
        'identityProviderMapper?': 'string',
        'config?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(type({ realm: 'string', alias: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeys: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderProvidersProviderId: t.procedure
    .input(type({ realm: 'string', provider_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderUploadCertificate: t.procedure
    .input(type({ realm: 'string' }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmKeys: t.procedure
    .input(type({ realm: 'string' }))
    .output(KeysMetadataRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalization: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocale: t.procedure
    .input(type({ realm: 'string', locale: 'string', 'useRealmDefaultLocaleFallback?': 'boolean' }))
    .output(type({ '[string]': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLocalizationLocale: t.procedure
    .input(type({ realm: 'string', locale: 'string', body: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocale: t.procedure
    .input(type({ realm: 'string', locale: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(type({ realm: 'string', key: 'string', locale: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(type({ realm: 'string', key: 'string', locale: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(type({ realm: 'string', key: 'string', locale: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLogoutAll: t.procedure
    .input(type({ realm: 'string' }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizations: t.procedure
    .input(
      type({
        realm: 'string',
        'briefRepresentation?': 'boolean',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'identityProvider?': 'string',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'q?': 'string',
        'search?': 'string',
      }),
    )
    .output(type(OrganizationRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizations: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'name?': 'string',
        'alias?': 'string',
        'enabled?': 'boolean',
        'description?': 'string',
        'redirectUrl?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
        'domains?': type(OrganizationDomainRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'members?': type(MemberRepresentationSchema).array(),
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'groups?': type(GroupRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsCount: t.procedure
    .input(
      type({
        realm: 'string',
        'exact?': 'boolean',
        'identityProvider?': 'string',
        'q?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsMembersMemberIdOrganizations: t.procedure
    .input(type({ realm: 'string', 'member-id': 'string', 'briefRepresentation?': 'boolean' }))
    .output(type(OrganizationRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string' }))
    .output(OrganizationRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'alias?': 'string',
        'enabled?': 'boolean',
        'description?': 'string',
        'redirectUrl?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
        'domains?': type(OrganizationDomainRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'members?': type(MemberRepresentationSchema).array(),
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'groups?': type(GroupRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'briefRepresentation?': 'boolean',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'populateHierarchy?': 'boolean',
        'q?': 'string',
        'search?': 'string',
        'subGroupsCount?': 'boolean',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'path?': 'string',
        'parentId?': 'string',
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPath: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        path: type('string').and(/.*/),
        'briefRepresentation?': 'boolean',
        'subGroupsCount?': 'boolean',
      }),
    )
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'subGroupsCount?': 'boolean',
      }),
    )
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'path?': 'string',
        'parentId?': 'string',
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
        'subGroupsCount?': 'boolean',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'path?': 'string',
        'parentId?': 'string',
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembers: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(MemberRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappings: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', 'client-id': 'string' }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'client-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'client-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailable:
    t.procedure
      .input(
        type({ realm: 'string', 'org-id': 'string', 'group-id': 'string', 'client-id': 'string' }),
      )
      .output(type(RoleRepresentationSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdComposite:
    t.procedure
      .input(
        type({
          realm: 'string',
          'org-id': 'string',
          'group-id': 'string',
          'client-id': 'string',
          'briefRepresentation?': 'boolean',
        }),
      )
      .output(type(RoleRepresentationSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'group-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'group-id': 'string',
        'briefRepresentation?': 'boolean',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string' }))
    .output(type(IdentityProviderRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', alias: 'string' }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        alias: 'string',
        'organizationId?': 'string',
        'autoMembership?': 'boolean',
        'membershipType?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        alias: 'string',
        'briefRepresentation?': 'boolean',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'q?': 'string',
        'search?': 'string',
        'subGroupsCount?': 'boolean',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitations: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'email?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'firstName?': 'string',
        'lastName?': 'string',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
        'status?': 'string',
      }),
    )
    .output(type(OrganizationInvitationRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', id: 'string' }))
    .output(OrganizationInvitationRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResend: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'briefRepresentation?': 'boolean',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'membershipType?': 'string',
        'search?': 'string',
      }),
    )
    .output(type(MemberRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersCount: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string' }))
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'client_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' }))
    .output(MemberRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(type({ realm: 'string', 'org-id': 'string', 'member-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'member-id': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipType: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'member-id': 'string',
        body: MembershipTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations: t.procedure
    .input(
      type({
        realm: 'string',
        'org-id': 'string',
        'member-id': 'string',
        'briefRepresentation?': 'boolean',
      }),
    )
    .output(type(OrganizationRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialExport: t.procedure
    .input(
      type({ realm: 'string', 'exportClients?': 'boolean', 'exportGroupsAndRoles?': 'boolean' }),
    )
    .output(RealmRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialImport: t.procedure
    .input(type({ realm: 'string', body: 'File' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPushRevocation: t.procedure
    .input(type({ realm: 'string' }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRoles: t.procedure
    .input(
      type({
        realm: 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRoles: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'scopeParamRequired?': 'boolean',
        'composite?': 'boolean',
        'composites?': CompositesSchema,
        'clientRole?': 'boolean',
        'containerId?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(
      type({
        realm: 'string',
        'role-id': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'scopeParamRequired?': 'boolean',
        'composite?': 'boolean',
        'composites?': CompositesSchema,
        'clientRole?': 'boolean',
        'containerId?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      type({
        realm: 'string',
        'role-id': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      type({ realm: 'string', 'role-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      type({ realm: 'string', 'role-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid: t.procedure
    .input(type({ realm: 'string', clientUuid: 'string', 'role-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'role-id': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleName: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleName: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        'id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'scopeParamRequired?': 'boolean',
        'composite?': 'boolean',
        'composites?': CompositesSchema,
        'clientRole?': 'boolean',
        'containerId?': 'string',
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleName: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string', targetClientUuid: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesRealm: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameUsers: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmSessionsSession: t.procedure
    .input(type({ realm: 'string', session: 'string', 'isOffline?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmTestSMTPConnection: t.procedure
    .input(type({ realm: 'string', body: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsers: t.procedure
    .input(
      type({
        realm: 'string',
        'briefRepresentation?': 'boolean',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
        'email?': 'string',
        'emailVerified?': 'boolean',
        'enabled?': 'boolean',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'firstName?': 'string',
        'idpAlias?': 'string',
        'idpUserId?': 'string',
        'lastName?': 'string',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'q?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsers: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'username?': 'string',
        'firstName?': 'string',
        'lastName?': 'string',
        'email?': 'string',
        'emailVerified?': 'boolean',
        'attributes?': type({ '[string]': 'string[]' }),
        'userProfileMetadata?': UserProfileMetadataSchema,
        'enabled?': 'boolean',
        'self?': 'string',
        'origin?': 'string',
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'totp?': 'boolean',
        'federationLink?': 'string',
        'serviceAccountClientId?': 'string',
        'credentials?': type(CredentialRepresentationSchema).array(),
        'disableableCredentialTypes?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'requiredActions?': 'string[]',
        'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'clientConsents?': type(UserConsentRepresentationSchema).array(),
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
        'issuedVerifiableCredentials?': type(
          IssuedVerifiableCredentialRepresentationSchema,
        ).array(),
        'applicationRoles?': type({ '[string]': 'string[]' }),
        'socialLinks?': type(SocialLinkRepresentationSchema).array(),
        'groups?': 'string[]',
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(type({ realm: 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersCount: t.procedure
    .input(
      type({
        realm: 'string',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
        'email?': 'string',
        'emailVerified?': 'boolean',
        'enabled?': 'boolean',
        'exact?': 'boolean',
        'firstName?': 'string',
        'idpAlias?': 'string',
        'idpUserId?': 'string',
        'lastName?': 'string',
        'q?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfile: t.procedure
    .input(type({ realm: 'string' }))
    .output(UPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersProfile: t.procedure
    .input(
      type({
        realm: 'string',
        'attributes?': type(UPAttributeSchema).array(),
        'groups?': type(UPGroupSchema).array(),
        'unmanagedAttributePolicy?': UnmanagedAttributePolicySchema,
      }),
    )
    .output(UPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfileMetadata: t.procedure
    .input(type({ realm: 'string' }))
    .output(UserProfileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserId: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', 'userProfileMetadata?': 'boolean' }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserId: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'id?': 'string',
        'username?': 'string',
        'firstName?': 'string',
        'lastName?': 'string',
        'email?': 'string',
        'emailVerified?': 'boolean',
        'attributes?': type({ '[string]': 'string[]' }),
        'userProfileMetadata?': UserProfileMetadataSchema,
        'enabled?': 'boolean',
        'self?': 'string',
        'origin?': 'string',
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'totp?': 'boolean',
        'federationLink?': 'string',
        'serviceAccountClientId?': 'string',
        'credentials?': type(CredentialRepresentationSchema).array(),
        'disableableCredentialTypes?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'requiredActions?': 'string[]',
        'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
        'realmRoles?': 'string[]',
        'clientRoles?': type({ '[string]': 'string[]' }),
        'clientConsents?': type(UserConsentRepresentationSchema).array(),
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
        'issuedVerifiableCredentials?': type(
          IssuedVerifiableCredentialRepresentationSchema,
        ).array(),
        'applicationRoles?': type({ '[string]': 'string[]' }),
        'socialLinks?': type(SocialLinkRepresentationSchema).array(),
        'groups?': 'string[]',
        'access?': type({ '[string]': 'boolean' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserId: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConsents: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type(type({ '[string]': 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdConsentsClient: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', client: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdCredentials: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type(CredentialRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', credentialId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId:
    t.procedure
      .input(
        type({
          realm: 'string',
          'user-id': 'string',
          credentialId: 'string',
          newPreviousCredentialId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', credentialId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabel: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', credentialId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdDisableCredentialTypes: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdExecuteActionsEmail: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'client_id?': 'string',
        'lifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'redirect_uri?': 'string',
        body: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdFederatedIdentity: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type(FederatedIdentityRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        provider: 'string',
        'identityProvider?': 'string',
        'userId?': 'string',
        'userName?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', provider: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
      }),
    )
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroupsCount: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', 'search?': 'string' }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdImpersonation: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type({ '[string]': 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdLogout: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', clientUuid: 'string' }))
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPassword: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'id?': 'string',
        'type?': 'string',
        'userLabel?': 'string',
        'createdDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'secretData?': 'string',
        'credentialData?': 'string',
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'value?': 'string',
        'temporary?': 'boolean',
        'device?': 'string',
        'hashedSaltedValue?': 'string',
        'salt?': 'string',
        'hashIterations?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'counter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'algorithm?': 'string',
        'digits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'period?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'config?': MultivaluedHashMapStringStringSchema,
        'federationLink?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPasswordEmail: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'client_id?': 'string',
        'redirect_uri?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappings: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'client-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'client-id': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', 'client-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'client-id': 'string',
        'briefRepresentation?': 'boolean',
      }),
    )
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      type({ realm: 'string', 'user-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      type({ realm: 'string', 'user-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmComposite: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string', 'briefRepresentation?': 'boolean' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdSendVerifyEmail: t.procedure
    .input(
      type({
        realm: 'string',
        'user-id': 'string',
        'client_id?': 'string',
        'lifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'redirect_uri?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdSessions: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdUnmanagedAttributes: t.procedure
    .input(type({ realm: 'string', 'user-id': 'string' }))
    .output(type({ '[string]': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflows: t.procedure
    .input(
      type({
        realm: 'string',
        'exact?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
      }),
    )
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflows: t.procedure
    .input(
      type({
        realm: 'string',
        'id?': 'string',
        'name?': 'string',
        'enabled?': 'boolean',
        'on?': 'string',
        'schedule?': WorkflowScheduleRepresentationSchema,
        'concurrency?': WorkflowConcurrencyRepresentationSchema,
        'if?': 'string',
        'steps?': type(WorkflowStepRepresentationSchema).array(),
        'state?': WorkflowStateRepresentationSchema,
        'with?': MultivaluedHashMapStringStringSchema,
        'cancelInProgress?': 'string',
        'restartInProgress?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsMigrate: t.procedure
    .input(type({ realm: 'string', 'from?': 'string', 'to?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsScheduledResourceId: t.procedure
    .input(type({ realm: 'string', 'resource-id': 'string' }))
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsId: t.procedure
    .input(type({ realm: 'string', id: 'string', 'includeId?': 'boolean' }))
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmWorkflowsId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'name?': 'string',
        'enabled?': 'boolean',
        'on?': 'string',
        'schedule?': WorkflowScheduleRepresentationSchema,
        'concurrency?': WorkflowConcurrencyRepresentationSchema,
        'if?': 'string',
        'steps?': type(WorkflowStepRepresentationSchema).array(),
        'state?': WorkflowStateRepresentationSchema,
        'with?': MultivaluedHashMapStringStringSchema,
        'cancelInProgress?': 'string',
        'restartInProgress?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmWorkflowsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdActivateTypeResourceId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        resourceId: 'string',
        type: type({}),
        'notBefore?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceId: t.procedure
    .input(type({ realm: 'string', id: 'string', resourceId: 'string', type: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
