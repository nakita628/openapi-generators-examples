import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  CertificateRepresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientRepresentationSchema,
  ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
  ClientScopeRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CredentialRepresentationSchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  KeysMetadataRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  MultivaluedHashMapSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationCompositesSchema,
  RoleRepresentationSchema,
  RolesRepresentationSchema,
  ScopeMappingRepresentationSchema,
  ServerInfoRepresentationSchema,
  SynchronizationResultSchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(ServerInfoRepresentationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post: t.procedure.input(RealmRepresentationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdName: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealm: t.procedure
    .input(type({ realm: 'string' }))
    .output(RealmRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealm: t.procedure
    .input(
      type({
        realm: 'string',
        'accessCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessCodeLifespanLogin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessCodeLifespanUserAction?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessTokenLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accessTokenLifespanForImplicitFlow?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accountTheme?': 'string',
        'actionTokenGeneratedByAdminLifespan?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'actionTokenGeneratedByUserLifespan?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'adminEventsDetailsEnabled?': 'boolean',
        'adminEventsEnabled?': 'boolean',
        'adminTheme?': 'string',
        'attributes?': 'unknown',
        'authenticationFlows?': type(AuthenticationFlowRepresentationSchema).array(),
        'authenticatorConfig?': type(AuthenticatorConfigRepresentationSchema).array(),
        'browserFlow?': 'string',
        'browserSecurityHeaders?': 'unknown',
        'bruteForceProtected?': 'boolean',
        'clientAuthenticationFlow?': 'string',
        'clientScopeMappings?': 'unknown',
        'clientScopes?': type(ClientScopeRepresentationSchema).array(),
        'clientSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'clientSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'clients?': type(ClientRepresentationSchema).array(),
        'components?': MultivaluedHashMapSchema,
        'defaultDefaultClientScopes?': 'string[]',
        'defaultGroups?': 'string[]',
        'defaultLocale?': 'string',
        'defaultOptionalClientScopes?': 'string[]',
        'defaultRoles?': 'string[]',
        'defaultSignatureAlgorithm?': 'string',
        'directGrantFlow?': 'string',
        'displayName?': 'string',
        'displayNameHtml?': 'string',
        'dockerAuthenticationFlow?': 'string',
        'duplicateEmailsAllowed?': 'boolean',
        'editUsernameAllowed?': 'boolean',
        'emailTheme?': 'string',
        'enabled?': 'boolean',
        'enabledEventTypes?': 'string[]',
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
        'failureFactor?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'federatedUsers?': type(UserRepresentationSchema).array(),
        'groups?': type(GroupRepresentationSchema).array(),
        'id?': 'string',
        'identityProviderMappers?': type(IdentityProviderMapperRepresentationSchema).array(),
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'internationalizationEnabled?': 'boolean',
        'keycloakVersion?': 'string',
        'loginTheme?': 'string',
        'loginWithEmailAllowed?': 'boolean',
        'maxDeltaTimeSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxFailureWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minimumQuickLoginWaitSeconds?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offlineSessionIdleTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offlineSessionMaxLifespan?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offlineSessionMaxLifespanEnabled?': 'boolean',
        'otpPolicyAlgorithm?': 'string',
        'otpPolicyDigits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyInitialCounter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyLookAheadWindow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'otpPolicyType?': 'string',
        'otpSupportedApplications?': 'string[]',
        'passwordPolicy?': 'string',
        'permanentLockout?': 'boolean',
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'quickLoginCheckMilliSeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'refreshTokenMaxReuse?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'registrationAllowed?': 'boolean',
        'registrationEmailAsUsername?': 'boolean',
        'registrationFlow?': 'string',
        'rememberMe?': 'boolean',
        'requiredActions?': type(RequiredActionProviderRepresentationSchema).array(),
        'resetCredentialsFlow?': 'string',
        'resetPasswordAllowed?': 'boolean',
        'revokeRefreshToken?': 'boolean',
        'roles?': RolesRepresentationSchema,
        'scopeMappings?': type(ScopeMappingRepresentationSchema).array(),
        'smtpServer?': 'unknown',
        'sslRequired?': 'string',
        'ssoSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ssoSessionIdleTimeoutRememberMe?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ssoSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ssoSessionMaxLifespanRememberMe?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'supportedLocales?': 'string[]',
        'userFederationMappers?': type(UserFederationMapperRepresentationSchema).array(),
        'userFederationProviders?': type(UserFederationProviderRepresentationSchema).array(),
        'userManagedAccessAllowed?': 'boolean',
        'users?': type(UserRepresentationSchema).array(),
        'verifyEmail?': 'boolean',
        'waitIncrementSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'webAuthnPolicyAcceptableAaguids?': 'string[]',
        'webAuthnPolicyAttestationConveyancePreference?': 'string',
        'webAuthnPolicyAuthenticatorAttachment?': 'string',
        'webAuthnPolicyAvoidSameAuthenticatorRegister?': 'boolean',
        'webAuthnPolicyCreateTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'webAuthnPolicyPasswordlessAcceptableAaguids?': 'string[]',
        'webAuthnPolicyPasswordlessAttestationConveyancePreference?': 'string',
        'webAuthnPolicyPasswordlessAuthenticatorAttachment?': 'string',
        'webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister?': 'boolean',
        'webAuthnPolicyPasswordlessCreateTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'webAuthnPolicyPasswordlessRequireResidentKey?': 'string',
        'webAuthnPolicyPasswordlessRpEntityName?': 'string',
        'webAuthnPolicyPasswordlessRpId?': 'string',
        'webAuthnPolicyPasswordlessSignatureAlgorithms?': 'string[]',
        'webAuthnPolicyPasswordlessUserVerificationRequirement?': 'string',
        'webAuthnPolicyRequireResidentKey?': 'string',
        'webAuthnPolicyRpEntityName?': 'string',
        'webAuthnPolicyRpId?': 'string',
        'webAuthnPolicySignatureAlgorithms?': 'string[]',
        'webAuthnPolicyUserVerificationRequirement?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealm: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmAdminEvents: t.procedure
    .input(
      type({
        realm: 'string',
        'authClient?': 'string',
        'authIpAddress?': 'string',
        'authRealm?': 'string',
        'authUser?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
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
  deleteRealmAdminEvents: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteRealmAttackDetectionBruteForceUsers: t.procedure
    .input(type({ realm: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(type({ realm: 'string', userId: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(type({ realm: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(type({ realm: 'string', providerId: 'string' }))
    .output(AuthenticatorConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationConfigId: t.procedure
    .input(type({ realm: 'string', id: 'string', 'alias?': 'string', 'config?': 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationConfigId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutions: t.procedure
    .input(
      type({
        realm: 'string',
        'authenticator?': 'string',
        'authenticatorConfig?': 'string',
        'authenticatorFlow?': 'boolean',
        'autheticatorFlow?': 'boolean',
        'flowId?': 'string',
        'id?': 'string',
        'parentFlow?': 'string',
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'requirement?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      type({
        realm: 'string',
        executionId: 'string',
        'alias?': 'string',
        'config?': 'unknown',
        'id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(type({ realm: 'string', executionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlows: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(AuthenticationFlowRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlows: t.procedure
    .input(
      type({
        realm: 'string',
        'alias?': 'string',
        'authenticationExecutions?': type(
          AuthenticationExecutionExportRepresentationSchema,
        ).array(),
        'builtIn?': 'boolean',
        'description?': 'string',
        'id?': 'string',
        'providerId?': 'string',
        'topLevel?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      type({
        realm: 'string',
        flowAlias: 'string',
        'alias?': 'string',
        'authenticationConfig?': 'string',
        'authenticationFlow?': 'boolean',
        'configurable?': 'boolean',
        'displayName?': 'string',
        'flowId?': 'string',
        'id?': 'string',
        'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'providerId?': 'string',
        'requirement?': 'string',
        'requirementChoices?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(type({ realm: 'string', flowAlias: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(AuthenticationFlowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'alias?': 'string',
        'authenticationExecutions?': type(
          AuthenticationExecutionExportRepresentationSchema,
        ).array(),
        'builtIn?': 'boolean',
        'description?': 'string',
        'providerId?': 'string',
        'topLevel?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationFlowsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormActionProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(type({ realm: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActions: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(RequiredActionProviderRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(RequiredActionProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'config?': 'unknown',
        'defaultAction?': 'boolean',
        'enabled?': 'boolean',
        'name?': 'string',
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'providerId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClearKeysCache: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClearRealmCache: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClearUserCache: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClientDescriptionConverter: t.procedure
    .input(type({ realm: 'string' }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientRegistrationPolicyProviders: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ComponentTypeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopes: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopes: t.procedure
    .input(
      type({
        realm: 'string',
        'attributes?': 'unknown',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(type({ realm: 'string', id1: 'string', id2: 'string' }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(
      type({
        realm: 'string',
        id1: 'string',
        id2: 'string',
        'config?': 'unknown',
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(type({ realm: 'string', id1: 'string', id2: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'attributes?': 'unknown',
        'description?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersAddModels: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        body: type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'config?': 'unknown',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersProtocolProtocol: t.procedure
    .input(type({ realm: 'string', id: 'string', protocol: 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappings: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientComposite: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmComposite: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientSessionStats: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClients: t.procedure
    .input(
      type({
        realm: 'string',
        'clientId?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'boolean',
        'viewableOnly?': 'boolean',
      }),
    )
    .output(type(ClientRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClients: t.procedure
    .input(
      type({
        realm: 'string',
        'access?': 'unknown',
        'adminUrl?': 'string',
        'alwaysDisplayInConsole?': 'boolean',
        'attributes?': 'unknown',
        'authenticationFlowBindingOverrides?': 'unknown',
        'authorizationServicesEnabled?': 'boolean',
        'authorizationSettings?': ResourceServerRepresentationSchema,
        'baseUrl?': 'string',
        'bearerOnly?': 'boolean',
        'clientAuthenticatorType?': 'string',
        'clientId?': 'string',
        'consentRequired?': 'boolean',
        'defaultClientScopes?': 'string[]',
        'defaultRoles?': 'string[]',
        'description?': 'string',
        'directAccessGrantsEnabled?': 'boolean',
        'enabled?': 'boolean',
        'frontchannelLogout?': 'boolean',
        'fullScopeAllowed?': 'boolean',
        'id?': 'string',
        'implicitFlowEnabled?': 'boolean',
        'name?': 'string',
        'nodeReRegistrationTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'optionalClientScopes?': 'string[]',
        'origin?': 'string',
        'protocol?': 'string',
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'publicClient?': 'boolean',
        'redirectUris?': 'string[]',
        'registeredNodes?': 'unknown',
        'registrationAccessToken?': 'string',
        'rootUrl?': 'string',
        'secret?': 'string',
        'serviceAccountsEnabled?': 'boolean',
        'standardFlowEnabled?': 'boolean',
        'surrogateAuthRequired?': 'boolean',
        'webOrigins?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsInitialAccess: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientInitialAccessPresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsInitialAccess: t.procedure
    .input(
      type({
        realm: 'string',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ClientInitialAccessPresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsInitialAccessId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(type({ realm: 'string', id1: 'string', id2: 'string' }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(
      type({
        realm: 'string',
        id1: 'string',
        id2: 'string',
        'config?': 'unknown',
        'id?': 'string',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(type({ realm: 'string', id1: 'string', id2: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(ClientRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'access?': 'unknown',
        'adminUrl?': 'string',
        'alwaysDisplayInConsole?': 'boolean',
        'attributes?': 'unknown',
        'authenticationFlowBindingOverrides?': 'unknown',
        'authorizationServicesEnabled?': 'boolean',
        'authorizationSettings?': ResourceServerRepresentationSchema,
        'baseUrl?': 'string',
        'bearerOnly?': 'boolean',
        'clientAuthenticatorType?': 'string',
        'clientId?': 'string',
        'consentRequired?': 'boolean',
        'defaultClientScopes?': 'string[]',
        'defaultRoles?': 'string[]',
        'description?': 'string',
        'directAccessGrantsEnabled?': 'boolean',
        'enabled?': 'boolean',
        'frontchannelLogout?': 'boolean',
        'fullScopeAllowed?': 'boolean',
        'implicitFlowEnabled?': 'boolean',
        'name?': 'string',
        'nodeReRegistrationTimeout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'optionalClientScopes?': 'string[]',
        'origin?': 'string',
        'protocol?': 'string',
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'publicClient?': 'boolean',
        'redirectUris?': 'string[]',
        'registeredNodes?': 'unknown',
        'registrationAccessToken?': 'string',
        'rootUrl?': 'string',
        'secret?': 'string',
        'serviceAccountsEnabled?': 'boolean',
        'standardFlowEnabled?': 'boolean',
        'surrogateAuthRequired?': 'boolean',
        'webOrigins?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId: t.procedure.input(type({ realm: 'string', id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmClientsIdCertificatesAttr: t.procedure
    .input(type({ realm: 'string', id: 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrDownload: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        attr: 'string',
        'format?': 'string',
        'keyAlias?': 'string',
        'keyPassword?': 'string',
        'realmAlias?': 'string',
        'realmCertificate?': 'boolean',
        'storePassword?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerate: t.procedure
    .input(type({ realm: 'string', id: 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerateAndDownload: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        attr: 'string',
        'format?': 'string',
        'keyAlias?': 'string',
        'keyPassword?': 'string',
        'realmAlias?': 'string',
        'realmCertificate?': 'boolean',
        'storePassword?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUpload: t.procedure
    .input(type({ realm: 'string', id: 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUploadCertificate: t.procedure
    .input(type({ realm: 'string', id: 'string', attr: 'string' }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdClientSecret: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdClientSecret: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(CredentialRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdDefaultClientScopes: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', id: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', id: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesGenerateExampleAccessToken: t.procedure
    .input(type({ realm: 'string', id: 'string', 'scope?': 'string', 'userId?': 'string' }))
    .output(AccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesProtocolMappers: t.procedure
    .input(type({ realm: 'string', id: 'string', 'scope?': 'string' }))
    .output(type(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(type({ realm: 'string', id: 'string', roleContainerId: 'string', 'scope?': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted: t.procedure
    .input(type({ realm: 'string', id: 'string', roleContainerId: 'string', 'scope?': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdInstallationProvidersProviderId: t.procedure
    .input(type({ realm: 'string', id: 'string', providerId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdManagementPermissions: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': 'unknown',
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdNodes: t.procedure
    .input(type({ realm: 'string', id: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdNodesNode: t.procedure
    .input(type({ realm: 'string', id: 'string', node: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessionCount: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessions: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOptionalClientScopes: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', id: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', id: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersAddModels: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        body: type(ProtocolMapperRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersModels: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersModels: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'config?': 'unknown',
        'name?': 'string',
        'protocol?': 'string',
        'protocolMapper?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersProtocolProtocol: t.procedure
    .input(type({ realm: 'string', id: 'string', protocol: 'string' }))
    .output(type(ProtocolMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdPushRevocation: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRegistrationAccessToken: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRoles: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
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
  postRealmClientsIdRoles: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'attributes?': 'unknown',
        'clientRole?': 'boolean',
        'composite?': 'boolean',
        'composites?': RoleRepresentationCompositesSchema,
        'containerId?': 'string',
        'description?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleName: t.procedure
    .input(type({ realm: 'string', id: 'string', 'role-name': 'string' }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleName: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'role-name': 'string',
        'attributes?': 'unknown',
        'clientRole?': 'boolean',
        'composite?': 'boolean',
        'composites?': RoleRepresentationCompositesSchema,
        'containerId?': 'string',
        'description?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleName: t.procedure
    .input(type({ realm: 'string', id: 'string', 'role-name': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(type({ realm: 'string', id: 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'role-name': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'role-name': 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesClientsClient: t.procedure
    .input(type({ realm: 'string', id: 'string', 'role-name': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameGroups: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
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
  getRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(type({ realm: 'string', id: 'string', 'role-name': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'role-name': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': 'unknown',
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameUsers: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'role-name': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappings: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientComposite: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmComposite: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdServiceAccountUser: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdSessionCount: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdTestNodesAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(GlobalRequestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdUserSessions: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponents: t.procedure
    .input(type({ realm: 'string', 'name?': 'string', 'parent?': 'string', 'type?': 'string' }))
    .output(type(ComponentRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmComponents: t.procedure
    .input(
      type({
        realm: 'string',
        'config?': MultivaluedHashMapSchema,
        'id?': 'string',
        'name?': 'string',
        'parentId?': 'string',
        'providerId?': 'string',
        'providerType?': 'string',
        'subType?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(ComponentRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmComponentsId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'config?': MultivaluedHashMapSchema,
        'name?': 'string',
        'parentId?': 'string',
        'providerId?': 'string',
        'providerType?': 'string',
        'subType?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmComponentsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsIdSubComponentTypes: t.procedure
    .input(type({ realm: 'string', id: 'string', 'type?': 'string' }))
    .output(type(ComponentTypeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmCredentialRegistrators: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultDefaultClientScopes: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultGroups: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(GroupRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultGroupsGroupId: t.procedure
    .input(type({ realm: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultGroupsGroupId: t.procedure
    .input(type({ realm: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultOptionalClientScopes: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(ClientScopeRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(type({ realm: 'string', clientScopeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmEvents: t.procedure
    .input(
      type({
        realm: 'string',
        'client?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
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
  deleteRealmEvents: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmEventsConfig: t.procedure
    .input(type({ realm: 'string' }))
    .output(RealmEventsConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmEventsConfig: t.procedure
    .input(
      type({
        realm: 'string',
        'adminEventsDetailsEnabled?': 'boolean',
        'adminEventsEnabled?': 'boolean',
        'enabledEventTypes?': 'string[]',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupByPathPath: t.procedure
    .input(type({ realm: 'string', path: 'string' }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroups: t.procedure
    .input(
      type({
        realm: 'string',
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
  postRealmGroups: t.procedure
    .input(
      type({
        realm: 'string',
        'access?': 'unknown',
        'attributes?': 'unknown',
        'clientRoles?': 'unknown',
        'id?': 'string',
        'name?': 'string',
        'path?': 'string',
        'realmRoles?': 'string[]',
        'subGroups?': type(GroupRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsCount: t.procedure
    .input(type({ realm: 'string', 'search?': 'string', 'top?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'access?': 'unknown',
        'attributes?': 'unknown',
        'clientRoles?': 'unknown',
        'name?': 'string',
        'path?': 'string',
        'realmRoles?': 'string[]',
        'subGroups?': type(GroupRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsId: t.procedure.input(type({ realm: 'string', id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmGroupsIdChildren: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'access?': 'unknown',
        'attributes?': 'unknown',
        'clientRoles?': 'unknown',
        'name?': 'string',
        'path?': 'string',
        'realmRoles?': 'string[]',
        'subGroups?': type(GroupRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdManagementPermissions: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsIdManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': 'unknown',
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdMembers: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'briefRepresentation?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappings: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientComposite: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmComposite: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderImportConfig: t.procedure
    .input(type({ realm: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstances: t.procedure
    .input(type({ realm: 'string' }))
    .output(type(IdentityProviderRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstances: t.procedure
    .input(
      type({
        realm: 'string',
        'addReadTokenRoleOnCreate?': 'boolean',
        'alias?': 'string',
        'config?': 'unknown',
        'displayName?': 'string',
        'enabled?': 'boolean',
        'firstBrokerLoginFlowAlias?': 'string',
        'internalId?': 'string',
        'linkOnly?': 'boolean',
        'postBrokerLoginFlowAlias?': 'string',
        'providerId?': 'string',
        'storeToken?': 'boolean',
        'trustEmail?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'addReadTokenRoleOnCreate?': 'boolean',
        'config?': 'unknown',
        'displayName?': 'string',
        'enabled?': 'boolean',
        'firstBrokerLoginFlowAlias?': 'string',
        'internalId?': 'string',
        'linkOnly?': 'boolean',
        'postBrokerLoginFlowAlias?': 'string',
        'providerId?': 'string',
        'storeToken?': 'boolean',
        'trustEmail?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAlias: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasExport: t.procedure
    .input(type({ realm: 'string', alias: 'string', 'format?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': 'unknown',
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(type({ realm: 'string', alias: 'string' }))
    .output(type(IdentityProviderMapperRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        'config?': 'unknown',
        'id?': 'string',
        'identityProviderAlias?': 'string',
        'identityProviderMapper?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(type({ realm: 'string', alias: 'string', id: 'string' }))
    .output(IdentityProviderMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      type({
        realm: 'string',
        alias: 'string',
        id: 'string',
        'config?': 'unknown',
        'identityProviderAlias?': 'string',
        'identityProviderMapper?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(type({ realm: 'string', alias: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderProvidersProviderId: t.procedure
    .input(type({ realm: 'string', provider_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmKeys: t.procedure
    .input(type({ realm: 'string' }))
    .output(KeysMetadataRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmLogoutAll: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmPartialExport: t.procedure
    .input(
      type({ realm: 'string', 'exportClients?': 'boolean', 'exportGroupsAndRoles?': 'boolean' }),
    )
    .output(RealmRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPartialImport: t.procedure
    .input(
      type({
        realm: 'string',
        'clients?': type(ClientRepresentationSchema).array(),
        'groups?': type(GroupRepresentationSchema).array(),
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'ifResourceExists?': 'string',
        'policy?': "'SKIP' | 'OVERWRITE' | 'FAIL'",
        'roles?': RolesRepresentationSchema,
        'users?': type(UserRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPushRevocation: t.procedure.input(type({ realm: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmRoles: t.procedure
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
  postRealmRoles: t.procedure
    .input(
      type({
        realm: 'string',
        'attributes?': 'unknown',
        'clientRole?': 'boolean',
        'composite?': 'boolean',
        'composites?': RoleRepresentationCompositesSchema,
        'containerId?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleId: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleId: t.procedure
    .input(
      type({
        realm: 'string',
        'role-id': 'string',
        'attributes?': 'unknown',
        'clientRole?': 'boolean',
        'composite?': 'boolean',
        'composites?': RoleRepresentationCompositesSchema,
        'containerId?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesByIdRoleId: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdComposites: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      type({ realm: 'string', 'role-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      type({ realm: 'string', 'role-id': 'string', body: type(RoleRepresentationSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdCompositesClientsClient: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(type({ realm: 'string', 'role-id': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'role-id': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': 'unknown',
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleName: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleName: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        'attributes?': 'unknown',
        'clientRole?': 'boolean',
        'composite?': 'boolean',
        'composites?': RoleRepresentationCompositesSchema,
        'containerId?': 'string',
        'description?': 'string',
        'id?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesRoleName: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameComposites: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesRoleNameComposites: t.procedure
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
  deleteRealmRolesRoleNameComposites: t.procedure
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
  getRealmRolesRoleNameCompositesClientsClient: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameCompositesRealm: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameGroups: t.procedure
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
  getRealmRolesRoleNameManagementPermissions: t.procedure
    .input(type({ realm: 'string', 'role-name': 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': 'unknown',
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameUsers: t.procedure
    .input(
      type({
        realm: 'string',
        'role-name': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmSessionsSession: t.procedure
    .input(type({ realm: 'string', session: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestLDAPConnection: t.procedure
    .input(
      type({
        realm: 'string',
        'action?': 'string',
        'bindCredential?': 'string',
        'bindDn?': 'string',
        'componentId?': 'string',
        'connectionTimeout?': 'string',
        'connectionUrl?': 'string',
        'startTls?': 'string',
        'useTruststoreSpi?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestSMTPConnection: t.procedure
    .input(type({ realm: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUserStorageIdName: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdRemoveImportedUsers: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdSync: t.procedure
    .input(type({ realm: 'string', id: 'string', 'action?': 'string' }))
    .output(SynchronizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdUnlinkUsers: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageParentIdMappersIdSync: t.procedure
    .input(type({ realm: 'string', parentId: 'string', id: 'string', 'direction?': 'string' }))
    .output(SynchronizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsers: t.procedure
    .input(
      type({
        realm: 'string',
        'briefRepresentation?': 'boolean',
        'email?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'firstName?': 'string',
        'lastName?': 'string',
        'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'search?': 'string',
        'username?': 'string',
      }),
    )
    .output(type(UserRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsers: t.procedure
    .input(
      type({
        realm: 'string',
        'access?': 'unknown',
        'attributes?': 'unknown',
        'clientConsents?': type(UserConsentRepresentationSchema).array(),
        'clientRoles?': 'unknown',
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'credentials?': type(CredentialRepresentationSchema).array(),
        'disableableCredentialTypes?': 'string[]',
        'email?': 'string',
        'emailVerified?': 'boolean',
        'enabled?': 'boolean',
        'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
        'federationLink?': 'string',
        'firstName?': 'string',
        'groups?': 'string[]',
        'id?': 'string',
        'lastName?': 'string',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'origin?': 'string',
        'realmRoles?': 'string[]',
        'requiredActions?': 'string[]',
        'self?': 'string',
        'serviceAccountClientId?': 'string',
        'username?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersManagementPermissions: t.procedure
    .input(type({ realm: 'string' }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersManagementPermissions: t.procedure
    .input(
      type({
        realm: 'string',
        'enabled?': 'boolean',
        'resource?': 'string',
        'scopePermissions?': 'unknown',
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersCount: t.procedure
    .input(
      type({
        realm: 'string',
        'email?': 'string',
        'firstName?': 'string',
        'lastName?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersId: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'access?': 'unknown',
        'attributes?': 'unknown',
        'clientConsents?': type(UserConsentRepresentationSchema).array(),
        'clientRoles?': 'unknown',
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'credentials?': type(CredentialRepresentationSchema).array(),
        'disableableCredentialTypes?': 'string[]',
        'email?': 'string',
        'emailVerified?': 'boolean',
        'enabled?': 'boolean',
        'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
        'federationLink?': 'string',
        'firstName?': 'string',
        'groups?': 'string[]',
        'lastName?': 'string',
        'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'origin?': 'string',
        'realmRoles?': 'string[]',
        'requiredActions?': 'string[]',
        'self?': 'string',
        'serviceAccountClientId?': 'string',
        'username?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersId: t.procedure.input(type({ realm: 'string', id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmUsersIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdConsents: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdConsentsClient: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdCredentials: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(CredentialRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdCredentialsCredentialId: t.procedure
    .input(type({ realm: 'string', id: 'string', credentialId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        credentialId: 'string',
        newPreviousCredentialId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(type({ realm: 'string', id: 'string', credentialId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdCredentialsCredentialIdUserLabel: t.procedure
    .input(type({ realm: 'string', id: 'string', credentialId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdDisableCredentialTypes: t.procedure
    .input(type({ realm: 'string', id: 'string', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdExecuteActionsEmail: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'client_id?': 'string',
        'lifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'redirect_uri?': 'string',
        body: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdFederatedIdentity: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(FederatedIdentityRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        provider: 'string',
        'identityProvider?': 'string',
        'userId?': 'string',
        'userName?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(type({ realm: 'string', id: 'string', provider: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdGroups: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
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
  getRealmUsersIdGroupsCount: t.procedure
    .input(type({ realm: 'string', id: 'string', 'search?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdGroupsGroupId: t.procedure
    .input(type({ realm: 'string', id: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdGroupsGroupId: t.procedure
    .input(type({ realm: 'string', id: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdImpersonation: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdLogout: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdOfflineSessionsClientId: t.procedure
    .input(type({ realm: 'string', id: 'string', clientId: 'string' }))
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdResetPassword: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        'createdDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'credentialData?': 'string',
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'secretData?': 'string',
        'temporary?': 'boolean',
        'type?': 'string',
        'userLabel?': 'string',
        'value?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappings: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      type({
        realm: 'string',
        id: 'string',
        client: 'string',
        body: type(RoleRepresentationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientComposite: t.procedure
    .input(type({ realm: 'string', id: 'string', client: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsRealm: t.procedure
    .input(type({ realm: 'string', id: 'string', body: type(RoleRepresentationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmAvailable: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmComposite: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(RoleRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdSendVerifyEmail: t.procedure
    .input(
      type({ realm: 'string', id: 'string', 'client_id?': 'string', 'redirect_uri?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdSessions: t.procedure
    .input(type({ realm: 'string', id: 'string' }))
    .output(type(UserSessionRepresentationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
