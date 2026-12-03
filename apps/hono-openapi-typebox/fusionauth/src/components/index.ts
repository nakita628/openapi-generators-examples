import { Type, type Static } from 'typebox'

export const ZonedDateTimeSchema = Type.Integer({
  ref: 'ZonedDateTime',
  description:
    'The number of milliseconds since the unix epoch: January 1, 1970 00:00:00 UTC. This value is always in UTC.',
  examples: ['1659380719000'],
})

export type ZonedDateTime = Static<typeof ZonedDateTimeSchema>

export const APIKeyMetaDataSchema = Type.Object(
  { attributes: Type.Optional(Type.Record(Type.String(), Type.String())) },
  { ref: 'APIKeyMetaData' },
)

export type APIKeyMetaData = Static<typeof APIKeyMetaDataSchema>

export const APIKeyPermissionsSchema = Type.Object(
  {
    endpoints: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.Any(), { uniqueItems: true })),
    ),
  },
  { ref: 'APIKeyPermissions' },
)

export type APIKeyPermissions = Static<typeof APIKeyPermissionsSchema>

export const APIKeySchema = Type.Object(
  {
    expirationInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    ipAccessControlListId: Type.Optional(Type.String({ format: 'uuid' })),
    key: Type.Optional(Type.String()),
    keyManager: Type.Optional(Type.Boolean()),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    metaData: Type.Optional(APIKeyMetaDataSchema),
    name: Type.Optional(Type.String()),
    permissions: Type.Optional(APIKeyPermissionsSchema),
    retrievable: Type.Optional(Type.Boolean()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'APIKey', description: 'domain POJO to represent AuthenticationKey' },
)

export type APIKey = Static<typeof APIKeySchema>

export const APIKeyRequestSchema = Type.Object(
  {
    apiKey: Type.Optional(APIKeySchema),
    sourceKeyId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'APIKeyRequest', description: 'Authentication key request object.' },
)

export type APIKeyRequest = Static<typeof APIKeyRequestSchema>

export const APIKeyResponseSchema = Type.Object(
  { apiKey: Type.Optional(APIKeySchema) },
  { ref: 'APIKeyResponse', description: 'Authentication key response object.' },
)

export type APIKeyResponse = Static<typeof APIKeyResponseSchema>

export const TokenTypeSchema = Type.Union(
  [Type.Literal('Bearer'), Type.Literal('MAC'), Type.Literal('DPoP')],
  {
    ref: 'TokenType',
    description:
      '<ul>  <li>Bearer Token type as defined by <a href="https:tools.ietf.orghtmlrfc6750">RFC 6750<a>.<li>  <li>MAC Token type as referenced by <a href="https:tools.ietf.orghtmlrfc6749">RFC 6749<a> and  <a href="https:tools.ietf.orghtmldraft-ietf-oauth-v2-http-mac-05">  Draft RFC on OAuth 2.0 Message Authentication Code (MAC) Tokens<a>  <li>  <li>DPoP Token type as defined by <a href="https:datatracker.ietf.orgdochtmlrfc9449">RFC 9449<a><li>  <ul>',
  },
)

export type TokenType = Static<typeof TokenTypeSchema>

export const AccessTokenSchema = Type.Object(
  {
    expires_in: Type.Optional(Type.Integer()),
    id_token: Type.Optional(Type.String()),
    issued_token_type: Type.Optional(Type.String()),
    refresh_token: Type.Optional(Type.String()),
    refresh_token_id: Type.Optional(Type.String({ format: 'uuid' })),
    scope: Type.Optional(Type.String()),
    access_token: Type.Optional(Type.String()),
    token_type: Type.Optional(TokenTypeSchema),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'AccessToken', description: '' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AccessTokenIntrospectRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    token_type_hint: Type.Optional(Type.String()),
  },
  {
    ref: 'AccessTokenIntrospectRequest',
    description: 'The request object for introspecting an access token.',
  },
)

export type AccessTokenIntrospectRequest = Static<typeof AccessTokenIntrospectRequestSchema>

export const ActionDataSchema = Type.Object(
  {
    actioneeUserId: Type.Optional(Type.String({ format: 'uuid' })),
    actionerUserId: Type.Optional(Type.String({ format: 'uuid' })),
    applicationIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    comment: Type.Optional(Type.String()),
    emailUser: Type.Optional(Type.Boolean()),
    expiry: Type.Optional(ZonedDateTimeSchema),
    notifyUser: Type.Optional(Type.Boolean()),
    option: Type.Optional(Type.String()),
    reasonId: Type.Optional(Type.String({ format: 'uuid' })),
    userActionId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'ActionData' },
)

export type ActionData = Static<typeof ActionDataSchema>

export const LocationSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    region: Type.Optional(Type.String()),
    zipcode: Type.Optional(Type.String()),
    displayString: Type.Optional(Type.String()),
  },
  {
    ref: 'Location',
    description:
      'Location information. Useful for IP addresses and other displayable data objects.',
  },
)

export type Location = Static<typeof LocationSchema>

export const EventInfoSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    deviceDescription: Type.Optional(Type.String()),
    deviceName: Type.Optional(Type.String()),
    deviceType: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    location: Type.Optional(LocationSchema),
    os: Type.Optional(Type.String()),
    userAgent: Type.Optional(Type.String()),
  },
  {
    ref: 'EventInfo',
    description:
      'Information about a user event (login, register, etc) that helps identify the source of the event (location, device type, OS, etc).',
  },
)

export type EventInfo = Static<typeof EventInfoSchema>

export const ActionRequestSchema = Type.Object(
  {
    action: Type.Optional(ActionDataSchema),
    broadcast: Type.Optional(Type.Boolean()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'ActionRequest', description: 'The user action request object.' },
)

export type ActionRequest = Static<typeof ActionRequestSchema>

export const HistoryItemSchema = Type.Object(
  {
    actionerUserId: Type.Optional(Type.String({ format: 'uuid' })),
    comment: Type.Optional(Type.String()),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    expiry: Type.Optional(ZonedDateTimeSchema),
  },
  { ref: 'HistoryItem' },
)

export type HistoryItem = Static<typeof HistoryItemSchema>

export const LogHistorySchema = Type.Object(
  { historyItems: Type.Optional(Type.Array(HistoryItemSchema)) },
  {
    ref: 'LogHistory',
    description:
      'A historical state of a user log event. Since events can be modified, this stores the historical state.',
  },
)

export type LogHistory = Static<typeof LogHistorySchema>

export const UserActionLogSchema = Type.Object(
  {
    actioneeUserId: Type.Optional(Type.String({ format: 'uuid' })),
    actionerUserId: Type.Optional(Type.String({ format: 'uuid' })),
    applicationIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    comment: Type.Optional(Type.String()),
    emailUserOnEnd: Type.Optional(Type.Boolean()),
    endEventSent: Type.Optional(Type.Boolean()),
    expiry: Type.Optional(ZonedDateTimeSchema),
    history: Type.Optional(LogHistorySchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    localizedName: Type.Optional(Type.String()),
    localizedOption: Type.Optional(Type.String()),
    localizedReason: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    notifyUserOnEnd: Type.Optional(Type.Boolean()),
    option: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    reasonCode: Type.Optional(Type.String()),
    userActionId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'UserActionLog', description: 'A log for an action that was taken on a User.' },
)

export type UserActionLog = Static<typeof UserActionLogSchema>

export const ActionResponseSchema = Type.Object(
  {
    action: Type.Optional(UserActionLogSchema),
    actions: Type.Optional(Type.Array(UserActionLogSchema)),
  },
  { ref: 'ActionResponse', description: 'The user action response object.' },
)

export type ActionResponse = Static<typeof ActionResponseSchema>

export const AlgorithmSchema = Type.Union(
  [
    Type.Literal('ES256'),
    Type.Literal('ES384'),
    Type.Literal('ES512'),
    Type.Literal('HS256'),
    Type.Literal('HS384'),
    Type.Literal('HS512'),
    Type.Literal('PS256'),
    Type.Literal('PS384'),
    Type.Literal('PS512'),
    Type.Literal('RS256'),
    Type.Literal('RS384'),
    Type.Literal('RS512'),
    Type.Literal('none'),
  ],
  {
    ref: 'Algorithm',
    description:
      'Available JSON Web Algorithms (JWA) as described in RFC 7518 available for this JWT implementation.',
  },
)

export type Algorithm = Static<typeof AlgorithmSchema>

export const AppleApplicationConfigurationSchema = Type.Object(
  {
    bundleId: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    scope: Type.Optional(Type.String()),
    servicesId: Type.Optional(Type.String()),
    teamId: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppleApplicationConfiguration', description: '' },
)

export type AppleApplicationConfiguration = Static<typeof AppleApplicationConfigurationSchema>

export const ProviderLambdaConfigurationSchema = Type.Object(
  { reconcileId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'ProviderLambdaConfiguration' },
)

export type ProviderLambdaConfiguration = Static<typeof ProviderLambdaConfigurationSchema>

export const IdentityProviderLinkingStrategySchema = Type.Union(
  [
    Type.Literal('CreatePendingLink'),
    Type.Literal('Disabled'),
    Type.Literal('LinkAnonymously'),
    Type.Literal('LinkByEmail'),
    Type.Literal('LinkByEmailForExistingUser'),
    Type.Literal('LinkByUsername'),
    Type.Literal('LinkByUsernameForExistingUser'),
    Type.Literal('Unsupported'),
  ],
  {
    ref: 'IdentityProviderLinkingStrategy',
    description: 'The IdP behavior when no user link has been made yet.',
  },
)

export type IdentityProviderLinkingStrategy = Static<typeof IdentityProviderLinkingStrategySchema>

export const IdentityProviderLimitUserLinkingPolicySchema = Type.Object(
  { maximumLinks: Type.Optional(Type.Integer()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'IdentityProviderLimitUserLinkingPolicy', description: '' },
)

export type IdentityProviderLimitUserLinkingPolicy = Static<
  typeof IdentityProviderLimitUserLinkingPolicySchema
>

export const IdentityProviderTenantConfigurationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    limitUserLinkCount: Type.Optional(IdentityProviderLimitUserLinkingPolicySchema),
  },
  { ref: 'IdentityProviderTenantConfiguration', description: '' },
)

export type IdentityProviderTenantConfiguration = Static<
  typeof IdentityProviderTenantConfigurationSchema
>

export const IdentityProviderTypeSchema = Type.Union(
  [
    Type.Literal('Apple'),
    Type.Literal('EpicGames'),
    Type.Literal('ExternalJWT'),
    Type.Literal('Facebook'),
    Type.Literal('Google'),
    Type.Literal('HYPR'),
    Type.Literal('LinkedIn'),
    Type.Literal('Nintendo'),
    Type.Literal('OpenIDConnect'),
    Type.Literal('SAMLv2'),
    Type.Literal('SAMLv2IdPInitiated'),
    Type.Literal('SonyPSN'),
    Type.Literal('Steam'),
    Type.Literal('Twitch'),
    Type.Literal('Twitter'),
    Type.Literal('Xbox'),
  ],
  { ref: 'IdentityProviderType', description: '' },
)

export type IdentityProviderType = Static<typeof IdentityProviderTypeSchema>

export const AppleIdentityProviderSchema = Type.Object(
  {
    bundleId: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    scope: Type.Optional(Type.String()),
    servicesId: Type.Optional(Type.String()),
    teamId: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), AppleApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'AppleIdentityProvider', description: '' },
)

export type AppleIdentityProvider = Static<typeof AppleIdentityProviderSchema>

export const ApplicationAccessControlConfigurationSchema = Type.Object(
  { uiIPAccessControlListId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'ApplicationAccessControlConfiguration', description: '' },
)

export type ApplicationAccessControlConfiguration = Static<
  typeof ApplicationAccessControlConfigurationSchema
>

export const AuthenticationTokenConfigurationSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'AuthenticationTokenConfiguration' },
)

export type AuthenticationTokenConfiguration = Static<typeof AuthenticationTokenConfigurationSchema>

export const UsernameModerationSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'UsernameModeration' },
)

export type UsernameModeration = Static<typeof UsernameModerationSchema>

export const CleanSpeakConfigurationSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.String()),
    applicationIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    url: Type.Optional(Type.String()),
    usernameModeration: Type.Optional(UsernameModerationSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'CleanSpeakConfiguration',
    description: 'CleanSpeak configuration at the system and application level.',
  },
)

export type CleanSpeakConfiguration = Static<typeof CleanSpeakConfigurationSchema>

export const ApplicationEmailConfigurationSchema = Type.Object(
  {
    emailUpdateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    emailVerificationEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    emailVerifiedEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    forgotPasswordEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginIdInUseOnCreateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginIdInUseOnUpdateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginNewDeviceEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginSuspiciousEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordResetSuccessEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordUpdateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordlessEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    setPasswordEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodAddEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodRemoveEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'ApplicationEmailConfiguration' },
)

export type ApplicationEmailConfiguration = Static<typeof ApplicationEmailConfigurationSchema>

export const ApplicationExternalIdentifierConfigurationSchema = Type.Object(
  { twoFactorTrustIdTimeToLiveInSeconds: Type.Optional(Type.Integer()) },
  { ref: 'ApplicationExternalIdentifierConfiguration', description: '' },
)

export type ApplicationExternalIdentifierConfiguration = Static<
  typeof ApplicationExternalIdentifierConfigurationSchema
>

export const SelfServiceFormConfigurationSchema = Type.Object(
  { requireCurrentPasswordOnPasswordChange: Type.Optional(Type.Boolean()) },
  { ref: 'SelfServiceFormConfiguration', description: '' },
)

export type SelfServiceFormConfiguration = Static<typeof SelfServiceFormConfigurationSchema>

export const ApplicationFormConfigurationSchema = Type.Object(
  {
    adminRegistrationFormId: Type.Optional(Type.String({ format: 'uuid' })),
    selfServiceFormConfiguration: Type.Optional(SelfServiceFormConfigurationSchema),
    selfServiceFormId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'ApplicationFormConfiguration', description: '' },
)

export type ApplicationFormConfiguration = Static<typeof ApplicationFormConfigurationSchema>

export const RefreshTokenExpirationPolicySchema = Type.Union(
  [
    Type.Literal('Fixed'),
    Type.Literal('SlidingWindow'),
    Type.Literal('SlidingWindowWithMaximumLifetime'),
  ],
  { ref: 'RefreshTokenExpirationPolicy', description: '' },
)

export type RefreshTokenExpirationPolicy = Static<typeof RefreshTokenExpirationPolicySchema>

export const RefreshTokenOneTimeUseConfigurationSchema = Type.Object(
  { gracePeriodInSeconds: Type.Optional(Type.Integer()) },
  {
    ref: 'RefreshTokenOneTimeUseConfiguration',
    description:
      'Refresh token one-time use configuration. This configuration is utilized when the usage policy is  configured for one-time use.',
  },
)

export type RefreshTokenOneTimeUseConfiguration = Static<
  typeof RefreshTokenOneTimeUseConfigurationSchema
>

export const RefreshTokenRevocationPolicySchema = Type.Object(
  {
    onLoginPrevented: Type.Optional(Type.Boolean()),
    onMultiFactorEnable: Type.Optional(Type.Boolean()),
    onOneTimeTokenReuse: Type.Optional(Type.Boolean()),
    onPasswordChanged: Type.Optional(Type.Boolean()),
  },
  { ref: 'RefreshTokenRevocationPolicy', description: '' },
)

export type RefreshTokenRevocationPolicy = Static<typeof RefreshTokenRevocationPolicySchema>

export const RefreshTokenSlidingWindowConfigurationSchema = Type.Object(
  { maximumTimeToLiveInMinutes: Type.Optional(Type.Integer()) },
  { ref: 'RefreshTokenSlidingWindowConfiguration', description: '' },
)

export type RefreshTokenSlidingWindowConfiguration = Static<
  typeof RefreshTokenSlidingWindowConfigurationSchema
>

export const RefreshTokenUsagePolicySchema = Type.Union(
  [Type.Literal('Reusable'), Type.Literal('OneTimeUse')],
  { ref: 'RefreshTokenUsagePolicy', description: '' },
)

export type RefreshTokenUsagePolicy = Static<typeof RefreshTokenUsagePolicySchema>

export const JWTConfigurationSchema = Type.Object(
  {
    accessTokenKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    accessTokenVerificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    idTokenKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    idTokenVerificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    refreshTokenExpirationPolicy: Type.Optional(RefreshTokenExpirationPolicySchema),
    refreshTokenOneTimeUseConfiguration: Type.Optional(RefreshTokenOneTimeUseConfigurationSchema),
    refreshTokenRevocationPolicy: Type.Optional(RefreshTokenRevocationPolicySchema),
    refreshTokenSlidingWindowConfiguration: Type.Optional(
      RefreshTokenSlidingWindowConfigurationSchema,
    ),
    refreshTokenTimeToLiveInMinutes: Type.Optional(Type.Integer()),
    refreshTokenUsagePolicy: Type.Optional(RefreshTokenUsagePolicySchema),
    timeToLiveInSeconds: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'JWTConfiguration',
    description:
      'JWT Configuration. A JWT Configuration for an Application may not be active if it is using the global configuration, the configuration  may be <code>enabled = false<code>.',
  },
)

export type JWTConfiguration = Static<typeof JWTConfigurationSchema>

export const LambdaConfigurationSchema = Type.Object(
  {
    accessTokenPopulateId: Type.Optional(Type.String({ format: 'uuid' })),
    idTokenPopulateId: Type.Optional(Type.String({ format: 'uuid' })),
    multiFactorRequirementId: Type.Optional(Type.String({ format: 'uuid' })),
    samlv2PopulateId: Type.Optional(Type.String({ format: 'uuid' })),
    selfServiceRegistrationValidationId: Type.Optional(Type.String({ format: 'uuid' })),
    userinfoPopulateId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'LambdaConfiguration' },
)

export type LambdaConfiguration = Static<typeof LambdaConfigurationSchema>

export const LoginConfigurationSchema = Type.Object(
  {
    allowTokenRefresh: Type.Optional(Type.Boolean()),
    generateRefreshTokens: Type.Optional(Type.Boolean()),
    requireAuthentication: Type.Optional(Type.Boolean()),
  },
  { ref: 'LoginConfiguration' },
)

export type LoginConfiguration = Static<typeof LoginConfigurationSchema>

export const MultiFactorEmailTemplateSchema = Type.Object(
  { templateId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'MultiFactorEmailTemplate' },
)

export type MultiFactorEmailTemplate = Static<typeof MultiFactorEmailTemplateSchema>

export const MultiFactorLoginPolicySchema = Type.Union(
  [
    Type.Literal('ChallengeOnHighRisk'),
    Type.Literal('ChallengeOnMediumRisk'),
    Type.Literal('Disabled'),
    Type.Literal('Enabled'),
    Type.Literal('Required'),
  ],
  { ref: 'MultiFactorLoginPolicy', description: '' },
)

export type MultiFactorLoginPolicy = Static<typeof MultiFactorLoginPolicySchema>

export const MultiFactorSMSTemplateSchema = Type.Object(
  { templateId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'MultiFactorSMSTemplate' },
)

export type MultiFactorSMSTemplate = Static<typeof MultiFactorSMSTemplateSchema>

export const ApplicationMultiFactorTrustPolicySchema = Type.Union(
  [Type.Literal('Any'), Type.Literal('This'), Type.Literal('None')],
  { ref: 'ApplicationMultiFactorTrustPolicy', description: '' },
)

export type ApplicationMultiFactorTrustPolicy = Static<
  typeof ApplicationMultiFactorTrustPolicySchema
>

export const MultiFactorVoiceTemplateSchema = Type.Object(
  { templateId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'MultiFactorVoiceTemplate' },
)

export type MultiFactorVoiceTemplate = Static<typeof MultiFactorVoiceTemplateSchema>

export const ApplicationMultiFactorConfigurationSchema = Type.Object(
  {
    email: Type.Optional(MultiFactorEmailTemplateSchema),
    loginPolicy: Type.Optional(MultiFactorLoginPolicySchema),
    sms: Type.Optional(MultiFactorSMSTemplateSchema),
    trustPolicy: Type.Optional(ApplicationMultiFactorTrustPolicySchema),
    voice: Type.Optional(MultiFactorVoiceTemplateSchema),
  },
  { ref: 'ApplicationMultiFactorConfiguration', description: '' },
)

export type ApplicationMultiFactorConfiguration = Static<
  typeof ApplicationMultiFactorConfigurationSchema
>

export const Oauth2AuthorizedURLValidationPolicySchema = Type.Union(
  [Type.Literal('AllowWildcards'), Type.Literal('ExactMatch')],
  { ref: 'Oauth2AuthorizedURLValidationPolicy', description: '' },
)

export type Oauth2AuthorizedURLValidationPolicy = Static<
  typeof Oauth2AuthorizedURLValidationPolicySchema
>

export const ClientAuthenticationPolicySchema = Type.Union(
  [Type.Literal('Required'), Type.Literal('NotRequired'), Type.Literal('NotRequiredWhenUsingPKCE')],
  { ref: 'ClientAuthenticationPolicy', description: '' },
)

export type ClientAuthenticationPolicy = Static<typeof ClientAuthenticationPolicySchema>

export const OAuthScopeConsentModeSchema = Type.Union(
  [Type.Literal('AlwaysPrompt'), Type.Literal('RememberDecision'), Type.Literal('NeverPrompt')],
  {
    ref: 'OAuthScopeConsentMode',
    description:
      'Controls the policy for requesting user permission to grant access to requested scopes during an OAuth workflow  for a third-party application.',
  },
)

export type OAuthScopeConsentMode = Static<typeof OAuthScopeConsentModeSchema>

export const LogoutBehaviorSchema = Type.Union(
  [Type.Literal('RedirectOnly'), Type.Literal('AllApplications')],
  { ref: 'LogoutBehavior', description: '' },
)

export type LogoutBehavior = Static<typeof LogoutBehaviorSchema>

export const ProofKeyForCodeExchangePolicySchema = Type.Union(
  [
    Type.Literal('Required'),
    Type.Literal('NotRequired'),
    Type.Literal('NotRequiredWhenUsingClientAuthentication'),
  ],
  { ref: 'ProofKeyForCodeExchangePolicy', description: '' },
)

export type ProofKeyForCodeExchangePolicy = Static<typeof ProofKeyForCodeExchangePolicySchema>

export const RequirableSchema = Type.Object(
  { required: Type.Optional(Type.Boolean()), enabled: Type.Optional(Type.Boolean()) },
  {
    ref: 'Requirable',
    description:
      'Something that can be required and thus also optional. This currently extends Enableable because anything that is  requiredoptional is almost always enableable as well.',
  },
)

export type Requirable = Static<typeof RequirableSchema>

export const ProvidedScopePolicySchema = Type.Object(
  {
    address: Type.Optional(RequirableSchema),
    email: Type.Optional(RequirableSchema),
    phone: Type.Optional(RequirableSchema),
    profile: Type.Optional(RequirableSchema),
  },
  {
    ref: 'ProvidedScopePolicy',
    description: 'The handling policy for scopes provided by FusionAuth',
  },
)

export type ProvidedScopePolicy = Static<typeof ProvidedScopePolicySchema>

export const OAuthApplicationRelationshipSchema = Type.Union(
  [Type.Literal('FirstParty'), Type.Literal('ThirdParty')],
  {
    ref: 'OAuthApplicationRelationship',
    description:
      "The application's relationship to the authorization server. First-party applications will be granted implicit permission for requested scopes.  Third-party applications will use the {@link OAuthScopeConsentMode} policy.",
  },
)

export type OAuthApplicationRelationship = Static<typeof OAuthApplicationRelationshipSchema>

export const OAuthScopeHandlingPolicySchema = Type.Union(
  [Type.Literal('Compatibility'), Type.Literal('Strict')],
  {
    ref: 'OAuthScopeHandlingPolicy',
    description:
      'Controls the policy for whether OAuth workflows will more strictly adhere to the OAuth and OIDC specification  or run in backwards compatibility mode.',
  },
)

export type OAuthScopeHandlingPolicy = Static<typeof OAuthScopeHandlingPolicySchema>

export const UnknownScopePolicySchema = Type.Union(
  [Type.Literal('Allow'), Type.Literal('Remove'), Type.Literal('Reject')],
  {
    ref: 'UnknownScopePolicy',
    description: 'Policy for handling unknown OAuth scopes in the request',
  },
)

export type UnknownScopePolicy = Static<typeof UnknownScopePolicySchema>

export const OAuth2ConfigurationSchema = Type.Object(
  {
    authorizedOriginURLs: Type.Optional(Type.Array(Type.String())),
    authorizedRedirectURLs: Type.Optional(Type.Array(Type.String())),
    authorizedResourceUris: Type.Optional(Type.Array(Type.String())),
    authorizedURLValidationPolicy: Type.Optional(Oauth2AuthorizedURLValidationPolicySchema),
    clientAuthenticationPolicy: Type.Optional(ClientAuthenticationPolicySchema),
    clientId: Type.Optional(Type.String()),
    clientSecret: Type.Optional(Type.String()),
    consentMode: Type.Optional(OAuthScopeConsentModeSchema),
    debug: Type.Optional(Type.Boolean()),
    deviceVerificationURL: Type.Optional(Type.String()),
    enabledGrants: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    generateRefreshTokens: Type.Optional(Type.Boolean()),
    logoutBehavior: Type.Optional(LogoutBehaviorSchema),
    logoutURL: Type.Optional(Type.String()),
    proofKeyForCodeExchangePolicy: Type.Optional(ProofKeyForCodeExchangePolicySchema),
    providedScopePolicy: Type.Optional(ProvidedScopePolicySchema),
    relationship: Type.Optional(OAuthApplicationRelationshipSchema),
    requireClientAuthentication: Type.Optional(Type.Boolean()),
    requireRegistration: Type.Optional(Type.Boolean()),
    scopeHandlingPolicy: Type.Optional(OAuthScopeHandlingPolicySchema),
    unknownScopePolicy: Type.Optional(UnknownScopePolicySchema),
  },
  { ref: 'OAuth2Configuration', description: '' },
)

export type OAuth2Configuration = Static<typeof OAuth2ConfigurationSchema>

export const PasswordlessStrategySchema = Type.Union(
  [Type.Literal('ClickableLink'), Type.Literal('FormField')],
  { ref: 'PasswordlessStrategy', description: '' },
)

export type PasswordlessStrategy = Static<typeof PasswordlessStrategySchema>

export const PasswordlessConfigurationSchema = Type.Object(
  {
    emailLoginStrategy: Type.Optional(PasswordlessStrategySchema),
    phoneLoginStrategy: Type.Optional(PasswordlessStrategySchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PasswordlessConfiguration' },
)

export type PasswordlessConfiguration = Static<typeof PasswordlessConfigurationSchema>

export const ApplicationPhoneConfigurationSchema = Type.Object(
  {
    forgotPasswordTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    identityUpdateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginIdInUseOnCreateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginIdInUseOnUpdateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginNewDeviceTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginSuspiciousTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordResetSuccessTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordUpdateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordlessTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    setPasswordTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodAddTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodRemoveTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationCompleteTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'ApplicationPhoneConfiguration',
    description: 'Hold application phone configuration for template overrides.',
  },
)

export type ApplicationPhoneConfiguration = Static<typeof ApplicationPhoneConfigurationSchema>

export const LoginIdTypeSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('phoneNumber'), Type.Literal('username')],
  { ref: 'LoginIdType', description: 'This is separate from IdentityType.' },
)

export type LoginIdType = Static<typeof LoginIdTypeSchema>

export const RegistrationTypeSchema = Type.Union(
  [Type.Literal('basic'), Type.Literal('advanced')],
  { ref: 'RegistrationType' },
)

export type RegistrationType = Static<typeof RegistrationTypeSchema>

export const RegistrationConfigurationSchema = Type.Object(
  {
    birthDate: Type.Optional(RequirableSchema),
    completeRegistration: Type.Optional(Type.Boolean()),
    confirmPassword: Type.Optional(Type.Boolean()),
    firstName: Type.Optional(RequirableSchema),
    formId: Type.Optional(Type.String({ format: 'uuid' })),
    fullName: Type.Optional(RequirableSchema),
    lastName: Type.Optional(RequirableSchema),
    loginIdType: Type.Optional(LoginIdTypeSchema),
    middleName: Type.Optional(RequirableSchema),
    mobilePhone: Type.Optional(RequirableSchema),
    preferredLanguages: Type.Optional(RequirableSchema),
    type: Type.Optional(RegistrationTypeSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'RegistrationConfiguration' },
)

export type RegistrationConfiguration = Static<typeof RegistrationConfigurationSchema>

export const TimeBasedDeletePolicySchema = Type.Object(
  {
    enabledInstant: Type.Optional(ZonedDateTimeSchema),
    numberOfDaysToRetain: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'TimeBasedDeletePolicy',
    description: 'A policy for deleting Users based upon some external criteria.',
  },
)

export type TimeBasedDeletePolicy = Static<typeof TimeBasedDeletePolicySchema>

export const ApplicationRegistrationDeletePolicySchema = Type.Object(
  { unverified: Type.Optional(TimeBasedDeletePolicySchema) },
  {
    ref: 'ApplicationRegistrationDeletePolicy',
    description: 'A Application-level policy for deleting Users.',
  },
)

export type ApplicationRegistrationDeletePolicy = Static<
  typeof ApplicationRegistrationDeletePolicySchema
>

export const ApplicationRoleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    isDefault: Type.Optional(Type.Boolean()),
    isSuperRole: Type.Optional(Type.Boolean()),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'ApplicationRole', description: 'A role given to a user for a specific application.' },
)

export type ApplicationRole = Static<typeof ApplicationRoleSchema>

export const SAMLv2AssertionEncryptionConfigurationSchema = Type.Object(
  {
    digestAlgorithm: Type.Optional(Type.String()),
    encryptionAlgorithm: Type.Optional(Type.String()),
    keyLocation: Type.Optional(Type.String()),
    keyTransportAlgorithm: Type.Optional(Type.String()),
    keyTransportEncryptionKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    maskGenerationFunction: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'SAMLv2AssertionEncryptionConfiguration' },
)

export type SAMLv2AssertionEncryptionConfiguration = Static<
  typeof SAMLv2AssertionEncryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedLoginConfigurationSchema = Type.Object(
  { nameIdFormat: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'SAMLv2IdPInitiatedLoginConfiguration', description: 'IdP Initiated login configuration' },
)

export type SAMLv2IdPInitiatedLoginConfiguration = Static<
  typeof SAMLv2IdPInitiatedLoginConfigurationSchema
>

export const LoginHintConfigurationSchema = Type.Object(
  { parameterName: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'LoginHintConfiguration', description: '' },
)

export type LoginHintConfiguration = Static<typeof LoginHintConfigurationSchema>

export const SAMLLogoutBehaviorSchema = Type.Union(
  [Type.Literal('AllParticipants'), Type.Literal('OnlyOriginator')],
  { ref: 'SAMLLogoutBehavior' },
)

export type SAMLLogoutBehavior = Static<typeof SAMLLogoutBehaviorSchema>

export const CanonicalizationMethodSchema = Type.Union(
  [
    Type.Literal('exclusive'),
    Type.Literal('exclusive_with_comments'),
    Type.Literal('inclusive'),
    Type.Literal('inclusive_with_comments'),
  ],
  {
    ref: 'CanonicalizationMethod',
    description:
      'XML canonicalization method enumeration. This is used for the IdP and SP side of FusionAuth SAML.',
  },
)

export type CanonicalizationMethod = Static<typeof CanonicalizationMethodSchema>

export const SAMLv2SingleLogoutSchema = Type.Object(
  {
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    url: Type.Optional(Type.String()),
    xmlSignatureC14nMethod: Type.Optional(CanonicalizationMethodSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'SAMLv2SingleLogout' },
)

export type SAMLv2SingleLogout = Static<typeof SAMLv2SingleLogoutSchema>

export const SAMLv2LogoutSchema = Type.Object(
  {
    behavior: Type.Optional(SAMLLogoutBehaviorSchema),
    defaultVerificationKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    requireSignedRequests: Type.Optional(Type.Boolean()),
    singleLogout: Type.Optional(SAMLv2SingleLogoutSchema),
    verificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    xmlSignatureC14nMethod: Type.Optional(CanonicalizationMethodSchema),
  },
  { ref: 'SAMLv2Logout' },
)

export type SAMLv2Logout = Static<typeof SAMLv2LogoutSchema>

export const XMLSignatureLocationSchema = Type.Union(
  [Type.Literal('Assertion'), Type.Literal('Response')],
  { ref: 'XMLSignatureLocation' },
)

export type XMLSignatureLocation = Static<typeof XMLSignatureLocationSchema>

export const SAMLv2ConfigurationSchema = Type.Object(
  {
    assertionEncryptionConfiguration: Type.Optional(SAMLv2AssertionEncryptionConfigurationSchema),
    audience: Type.Optional(Type.String()),
    authorizedRedirectURLs: Type.Optional(Type.Array(Type.String())),
    debug: Type.Optional(Type.Boolean()),
    defaultVerificationKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    initiatedLogin: Type.Optional(SAMLv2IdPInitiatedLoginConfigurationSchema),
    issuer: Type.Optional(Type.String()),
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    loginHintConfiguration: Type.Optional(LoginHintConfigurationSchema),
    logout: Type.Optional(SAMLv2LogoutSchema),
    logoutURL: Type.Optional(Type.String()),
    requireSignedRequests: Type.Optional(Type.Boolean()),
    verificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    xmlSignatureC14nMethod: Type.Optional(CanonicalizationMethodSchema),
    xmlSignatureLocation: Type.Optional(XMLSignatureLocationSchema),
    callbackURL: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'SAMLv2Configuration' },
)

export type SAMLv2Configuration = Static<typeof SAMLv2ConfigurationSchema>

export const ApplicationOAuthScopeSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    defaultConsentDetail: Type.Optional(Type.String()),
    defaultConsentMessage: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'ApplicationOAuthScope', description: 'A custom OAuth scope for a specific application.' },
)

export type ApplicationOAuthScope = Static<typeof ApplicationOAuthScopeSchema>

export const ObjectStateSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive'), Type.Literal('PendingDelete')],
  { ref: 'ObjectState', description: '' },
)

export type ObjectState = Static<typeof ObjectStateSchema>

export const UniversalApplicationConfigurationSchema = Type.Object(
  { universal: Type.Optional(Type.Boolean()) },
  { ref: 'UniversalApplicationConfiguration', description: '' },
)

export type UniversalApplicationConfiguration = Static<
  typeof UniversalApplicationConfigurationSchema
>

export const UnverifiedBehaviorSchema = Type.Union([Type.Literal('Allow'), Type.Literal('Gated')], {
  ref: 'UnverifiedBehavior',
  description: '',
})

export type UnverifiedBehavior = Static<typeof UnverifiedBehaviorSchema>

export const RegistrationUnverifiedOptionsSchema = Type.Object(
  { behavior: Type.Optional(UnverifiedBehaviorSchema) },
  { ref: 'RegistrationUnverifiedOptions', description: '' },
)

export type RegistrationUnverifiedOptions = Static<typeof RegistrationUnverifiedOptionsSchema>

export const VerificationStrategySchema = Type.Union(
  [Type.Literal('ClickableLink'), Type.Literal('FormField')],
  { ref: 'VerificationStrategy', description: '' },
)

export type VerificationStrategy = Static<typeof VerificationStrategySchema>

export const ApplicationWebAuthnWorkflowConfigurationSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'ApplicationWebAuthnWorkflowConfiguration', description: '' },
)

export type ApplicationWebAuthnWorkflowConfiguration = Static<
  typeof ApplicationWebAuthnWorkflowConfigurationSchema
>

export const ApplicationWebAuthnConfigurationSchema = Type.Object(
  {
    bootstrapWorkflow: Type.Optional(ApplicationWebAuthnWorkflowConfigurationSchema),
    reauthenticationWorkflow: Type.Optional(ApplicationWebAuthnWorkflowConfigurationSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'ApplicationWebAuthnConfiguration',
    description: 'Application-level configuration for WebAuthn',
  },
)

export type ApplicationWebAuthnConfiguration = Static<typeof ApplicationWebAuthnConfigurationSchema>

export const ApplicationSchema = Type.Object(
  {
    accessControlConfiguration: Type.Optional(ApplicationAccessControlConfigurationSchema),
    active: Type.Optional(Type.Boolean()),
    authenticationTokenConfiguration: Type.Optional(AuthenticationTokenConfigurationSchema),
    baseURL: Type.Optional(Type.String()),
    cleanSpeakConfiguration: Type.Optional(CleanSpeakConfigurationSchema),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    emailConfiguration: Type.Optional(ApplicationEmailConfigurationSchema),
    externalIdentifierConfiguration: Type.Optional(
      ApplicationExternalIdentifierConfigurationSchema,
    ),
    formConfiguration: Type.Optional(ApplicationFormConfigurationSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    jwtConfiguration: Type.Optional(JWTConfigurationSchema),
    lambdaConfiguration: Type.Optional(LambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    loginConfiguration: Type.Optional(LoginConfigurationSchema),
    multiFactorConfiguration: Type.Optional(ApplicationMultiFactorConfigurationSchema),
    name: Type.Optional(Type.String()),
    oauthConfiguration: Type.Optional(OAuth2ConfigurationSchema),
    passwordlessConfiguration: Type.Optional(PasswordlessConfigurationSchema),
    phoneConfiguration: Type.Optional(ApplicationPhoneConfigurationSchema),
    registrationConfiguration: Type.Optional(RegistrationConfigurationSchema),
    registrationDeletePolicy: Type.Optional(ApplicationRegistrationDeletePolicySchema),
    roles: Type.Optional(Type.Array(ApplicationRoleSchema)),
    samlv2Configuration: Type.Optional(SAMLv2ConfigurationSchema),
    scopes: Type.Optional(Type.Array(ApplicationOAuthScopeSchema)),
    state: Type.Optional(ObjectStateSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    themeId: Type.Optional(Type.String({ format: 'uuid' })),
    universalConfiguration: Type.Optional(UniversalApplicationConfigurationSchema),
    unverified: Type.Optional(RegistrationUnverifiedOptionsSchema),
    verificationEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationStrategy: Type.Optional(VerificationStrategySchema),
    verifyRegistration: Type.Optional(Type.Boolean()),
    webAuthnConfiguration: Type.Optional(ApplicationWebAuthnConfigurationSchema),
  },
  { ref: 'Application', description: '' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationEventSchema = Type.Object(
  {},
  { ref: 'ApplicationEvent', description: 'Events that are bound to applications.' },
)

export type ApplicationEvent = Static<typeof ApplicationEventSchema>

export const ApplicationOAuthScopeRequestSchema = Type.Object(
  { scope: Type.Optional(ApplicationOAuthScopeSchema) },
  { ref: 'ApplicationOAuthScopeRequest', description: 'The Application Scope API request object.' },
)

export type ApplicationOAuthScopeRequest = Static<typeof ApplicationOAuthScopeRequestSchema>

export const ApplicationOAuthScopeResponseSchema = Type.Object(
  { scope: Type.Optional(ApplicationOAuthScopeSchema) },
  { ref: 'ApplicationOAuthScopeResponse', description: 'The Application Scope API response.' },
)

export type ApplicationOAuthScopeResponse = Static<typeof ApplicationOAuthScopeResponseSchema>

export const ApplicationRequestSchema = Type.Object(
  {
    application: Type.Optional(ApplicationSchema),
    role: Type.Optional(ApplicationRoleSchema),
    sourceApplicationId: Type.Optional(Type.String({ format: 'uuid' })),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'ApplicationRequest', description: 'The Application API request object.' },
)

export type ApplicationRequest = Static<typeof ApplicationRequestSchema>

export const ApplicationResponseSchema = Type.Object(
  {
    application: Type.Optional(ApplicationSchema),
    applications: Type.Optional(Type.Array(ApplicationSchema)),
    role: Type.Optional(ApplicationRoleSchema),
  },
  { ref: 'ApplicationResponse', description: 'The Application API response.' },
)

export type ApplicationResponse = Static<typeof ApplicationResponseSchema>

export const ApplicationSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    state: Type.Optional(ObjectStateSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    universal: Type.Optional(Type.Boolean()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'ApplicationSearchCriteria', description: 'Search criteria for Applications' },
)

export type ApplicationSearchCriteria = Static<typeof ApplicationSearchCriteriaSchema>

export const ApplicationSearchRequestSchema = Type.Object(
  {
    search: Type.Optional(ApplicationSearchCriteriaSchema),
    expand: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ApplicationSearchRequest', description: 'Search request for Applications' },
)

export type ApplicationSearchRequest = Static<typeof ApplicationSearchRequestSchema>

export const ApplicationSearchResponseSchema = Type.Object(
  {
    applications: Type.Optional(Type.Array(ApplicationSchema)),
    total: Type.Optional(Type.Integer()),
    expandable: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ApplicationSearchResponse', description: 'Application search response' },
)

export type ApplicationSearchResponse = Static<typeof ApplicationSearchResponseSchema>

export const AttachmentSchema = Type.Object(
  {
    attachment: Type.Optional(Type.String()),
    mime: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'Attachment',
    description: 'This class is a simple attachment with a byte array, name and MIME type.',
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttestationConveyancePreferenceSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('indirect'),
    Type.Literal('direct'),
    Type.Literal('enterprise'),
  ],
  {
    ref: 'AttestationConveyancePreference',
    description:
      'Used to communicate whether and how authenticator attestation should be delivered to the Relying Party',
  },
)

export type AttestationConveyancePreference = Static<typeof AttestationConveyancePreferenceSchema>

export const AttestationTypeSchema = Type.Union(
  [
    Type.Literal('basic'),
    Type.Literal('self'),
    Type.Literal('attestationCa'),
    Type.Literal('anonymizationCa'),
    Type.Literal('none'),
  ],
  {
    ref: 'AttestationType',
    description:
      'Used to indicate what type of attestation was included in the authenticator response for a given WebAuthn credential at the time it was created',
  },
)

export type AttestationType = Static<typeof AttestationTypeSchema>

export const AuditLogSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.Integer()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    insertUser: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    newValue: Type.Optional(Type.Object({})),
    oldValue: Type.Optional(Type.Object({})),
    reason: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'AuditLog', description: 'An audit log.' },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const DeleteConfigurationSchema = Type.Object(
  { numberOfDaysToRetain: Type.Optional(Type.Integer()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'DeleteConfiguration' },
)

export type DeleteConfiguration = Static<typeof DeleteConfigurationSchema>

export const AuditLogConfigurationSchema = Type.Object(
  { delete: Type.Optional(DeleteConfigurationSchema) },
  { ref: 'AuditLogConfiguration' },
)

export type AuditLogConfiguration = Static<typeof AuditLogConfigurationSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('JWTPublicKeyUpdate'),
    Type.Literal('JWTRefreshTokenRevoke'),
    Type.Literal('JWTRefresh'),
    Type.Literal('AuditLogCreate'),
    Type.Literal('EventLogCreate'),
    Type.Literal('KickstartSuccess'),
    Type.Literal('GroupCreate'),
    Type.Literal('GroupCreateComplete'),
    Type.Literal('GroupDelete'),
    Type.Literal('GroupDeleteComplete'),
    Type.Literal('GroupMemberAdd'),
    Type.Literal('GroupMemberAddComplete'),
    Type.Literal('GroupMemberRemove'),
    Type.Literal('GroupMemberRemoveComplete'),
    Type.Literal('GroupMemberUpdate'),
    Type.Literal('GroupMemberUpdateComplete'),
    Type.Literal('GroupUpdate'),
    Type.Literal('GroupUpdateComplete'),
    Type.Literal('UserAction'),
    Type.Literal('UserBulkCreate'),
    Type.Literal('UserCreate'),
    Type.Literal('UserCreateComplete'),
    Type.Literal('UserDeactivate'),
    Type.Literal('UserDelete'),
    Type.Literal('UserDeleteComplete'),
    Type.Literal('UserEmailUpdate'),
    Type.Literal('UserEmailVerified'),
    Type.Literal('UserIdentityProviderLink'),
    Type.Literal('UserIdentityProviderUnlink'),
    Type.Literal('UserLoginIdDuplicateOnCreate'),
    Type.Literal('UserLoginIdDuplicateOnUpdate'),
    Type.Literal('UserLoginFailed'),
    Type.Literal('UserLoginNewDevice'),
    Type.Literal('UserLoginSuccess'),
    Type.Literal('UserLoginSuspicious'),
    Type.Literal('UserTwoFactorChallenge'),
    Type.Literal('UserPasswordBreach'),
    Type.Literal('UserPasswordResetSend'),
    Type.Literal('UserPasswordResetStart'),
    Type.Literal('UserPasswordResetSuccess'),
    Type.Literal('UserPasswordUpdate'),
    Type.Literal('UserReactivate'),
    Type.Literal('UserRegistrationCreate'),
    Type.Literal('UserRegistrationCreateComplete'),
    Type.Literal('UserRegistrationDelete'),
    Type.Literal('UserRegistrationDeleteComplete'),
    Type.Literal('UserRegistrationUpdate'),
    Type.Literal('UserRegistrationUpdateComplete'),
    Type.Literal('UserRegistrationVerified'),
    Type.Literal('UserTwoFactorMethodAdd'),
    Type.Literal('UserTwoFactorMethodRemove'),
    Type.Literal('UserUpdate'),
    Type.Literal('UserUpdateComplete'),
    Type.Literal('Test'),
    Type.Literal('UserIdentityVerified'),
    Type.Literal('UserIdentityUpdate'),
    Type.Literal('UserTwoFactorFailedAttempt'),
    Type.Literal('UserTwoFactorSuccess'),
    Type.Literal('EntityCreate'),
    Type.Literal('EntityCreateComplete'),
    Type.Literal('EntityDelete'),
    Type.Literal('EntityDeleteComplete'),
    Type.Literal('EntityUpdate'),
    Type.Literal('EntityUpdateComplete'),
    Type.Literal('TokenExchange'),
    Type.Literal('TokenExchangeComplete'),
    Type.Literal('CimdRegistrationSuccess'),
    Type.Literal('CimdRegistrationFailed'),
  ],
  { ref: 'EventType', description: 'Models the event types that FusionAuth produces.' },
)

export type EventType = Static<typeof EventTypeSchema>

export const AuditLogCreateEventSchema = Type.Object(
  {
    auditLog: Type.Optional(AuditLogSchema),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'AuditLogCreateEvent', description: 'Event to indicate an audit log was created.' },
)

export type AuditLogCreateEvent = Static<typeof AuditLogCreateEventSchema>

export const AuditLogSearchCriteriaSchema = Type.Object(
  {
    end: Type.Optional(ZonedDateTimeSchema),
    message: Type.Optional(Type.String()),
    newValue: Type.Optional(Type.String()),
    oldValue: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    start: Type.Optional(ZonedDateTimeSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    user: Type.Optional(Type.String()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'AuditLogSearchCriteria', description: '' },
)

export type AuditLogSearchCriteria = Static<typeof AuditLogSearchCriteriaSchema>

export const ZoneIdSchema = Type.String({
  ref: 'ZoneId',
  pattern: '^w+/w+$',
  description: 'Timezone Identifier',
  examples: ['America/Denver'],
})

export type ZoneId = Static<typeof ZoneIdSchema>

export const AuditLogExportRequestSchema = Type.Object(
  {
    criteria: Type.Optional(AuditLogSearchCriteriaSchema),
    dateTimeSecondsFormat: Type.Optional(Type.String()),
    zoneId: Type.Optional(ZoneIdSchema),
  },
  { ref: 'AuditLogExportRequest', description: '' },
)

export type AuditLogExportRequest = Static<typeof AuditLogExportRequestSchema>

export const AuditLogRequestSchema = Type.Object(
  { auditLog: Type.Optional(AuditLogSchema), eventInfo: Type.Optional(EventInfoSchema) },
  { ref: 'AuditLogRequest', description: '' },
)

export type AuditLogRequest = Static<typeof AuditLogRequestSchema>

export const AuditLogResponseSchema = Type.Object(
  { auditLog: Type.Optional(AuditLogSchema) },
  { ref: 'AuditLogResponse', description: 'Audit log response.' },
)

export type AuditLogResponse = Static<typeof AuditLogResponseSchema>

export const AuditLogSearchRequestSchema = Type.Object(
  { search: Type.Optional(AuditLogSearchCriteriaSchema) },
  { ref: 'AuditLogSearchRequest', description: '' },
)

export type AuditLogSearchRequest = Static<typeof AuditLogSearchRequestSchema>

export const AuditLogSearchResponseSchema = Type.Object(
  { auditLogs: Type.Optional(Type.Array(AuditLogSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'AuditLogSearchResponse', description: 'Audit log response.' },
)

export type AuditLogSearchResponse = Static<typeof AuditLogSearchResponseSchema>

export const AuthenticationThreatsSchema = Type.Union(
  [
    Type.Literal('BotDetected'),
    Type.Literal('BlocklistedIp'),
    Type.Literal('DormantAccount'),
    Type.Literal('DormantPassword'),
    Type.Literal('ImpossibleTravel'),
    Type.Literal('RecentIdentityChange'),
    Type.Literal('RecentPasswordChange'),
    Type.Literal('SuspiciousUserAgent'),
    Type.Literal('UnrecognizedDevice'),
    Type.Literal('UntrustedDevice'),
  ],
  { ref: 'AuthenticationThreats', description: '' },
)

export type AuthenticationThreats = Static<typeof AuthenticationThreatsSchema>

export const AuthenticatorAttachmentSchema = Type.Union(
  [Type.Literal('platform'), Type.Literal('crossPlatform')],
  {
    ref: 'AuthenticatorAttachment',
    description:
      'Describes the <a href="https:www.w3.orgTRwebauthn-2#authenticator-attachment-modality">authenticator attachment modality<a>.',
  },
)

export type AuthenticatorAttachment = Static<typeof AuthenticatorAttachmentSchema>

export const AuthenticatorAttachmentPreferenceSchema = Type.Union(
  [Type.Literal('any'), Type.Literal('platform'), Type.Literal('crossPlatform')],
  {
    ref: 'AuthenticatorAttachmentPreference',
    description:
      'Describes the authenticator attachment modality preference for a WebAuthn workflow. See {@link AuthenticatorAttachment}',
  },
)

export type AuthenticatorAttachmentPreference = Static<
  typeof AuthenticatorAttachmentPreferenceSchema
>

export const TOTPAlgorithmSchema = Type.Union(
  [Type.Literal('HmacSHA1'), Type.Literal('HmacSHA256'), Type.Literal('HmacSHA512')],
  { ref: 'TOTPAlgorithm' },
)

export type TOTPAlgorithm = Static<typeof TOTPAlgorithmSchema>

export const AuthenticatorConfigurationSchema = Type.Object(
  {
    algorithm: Type.Optional(TOTPAlgorithmSchema),
    codeLength: Type.Optional(Type.Integer()),
    timeStep: Type.Optional(Type.Integer()),
  },
  { ref: 'AuthenticatorConfiguration', description: '' },
)

export type AuthenticatorConfiguration = Static<typeof AuthenticatorConfigurationSchema>

export const ResidentKeyRequirementSchema = Type.Union(
  [Type.Literal('discouraged'), Type.Literal('preferred'), Type.Literal('required')],
  {
    ref: 'ResidentKeyRequirement',
    description:
      'Describes the Relying Party\'s requirements for <a href="https:www.w3.orgTRwebauthn-2#client-side-discoverable-credential">client-side  discoverable credentials<a> (formerly known as "resident keys")',
  },
)

export type ResidentKeyRequirement = Static<typeof ResidentKeyRequirementSchema>

export const UserVerificationRequirementSchema = Type.Union(
  [Type.Literal('required'), Type.Literal('preferred'), Type.Literal('discouraged')],
  {
    ref: 'UserVerificationRequirement',
    description:
      'Used to express whether the Relying Party requires <a href="https:www.w3.orgTRwebauthn-2#user-verification">user verification<a> for the  current operation.',
  },
)

export type UserVerificationRequirement = Static<typeof UserVerificationRequirementSchema>

export const AuthenticatorSelectionCriteriaSchema = Type.Object(
  {
    authenticatorAttachment: Type.Optional(AuthenticatorAttachmentSchema),
    requireResidentKey: Type.Optional(Type.Boolean()),
    residentKey: Type.Optional(ResidentKeyRequirementSchema),
    userVerification: Type.Optional(UserVerificationRequirementSchema),
  },
  {
    ref: 'AuthenticatorSelectionCriteria',
    description:
      'Used by the Relying Party to specify their requirements for authenticator attributes. Fields use the deprecated "resident key" terminology to refer  to client-side discoverable credentials to maintain backwards compatibility with WebAuthn Level 1.',
  },
)

export type AuthenticatorSelectionCriteria = Static<typeof AuthenticatorSelectionCriteriaSchema>

export const ConnectorTypeSchema = Type.Union(
  [Type.Literal('FusionAuth'), Type.Literal('Generic'), Type.Literal('LDAP')],
  {
    ref: 'ConnectorType',
    description:
      'The types of connectors. This enum is stored as an ordinal on the <code>identities<code> table, order must be maintained.',
  },
)

export type ConnectorType = Static<typeof ConnectorTypeSchema>

export const BaseConnectorConfigurationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(ConnectorTypeSchema),
  },
  {
    ref: 'BaseConnectorConfiguration',
    description:
      "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  },
)

export type BaseConnectorConfiguration = Static<typeof BaseConnectorConfigurationSchema>

export const SortSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'Sort',
  description: '',
})

export type Sort = Static<typeof SortSchema>

export const SortFieldSchema = Type.Object(
  {
    missing: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    order: Type.Optional(SortSchema),
  },
  { ref: 'SortField', description: '' },
)

export type SortField = Static<typeof SortFieldSchema>

export const BaseElasticSearchCriteriaSchema = Type.Object(
  {
    accurateTotal: Type.Optional(Type.Boolean()),
    ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    nextResults: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    queryString: Type.Optional(Type.String()),
    sortFields: Type.Optional(Type.Array(SortFieldSchema)),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'BaseElasticSearchCriteria', description: '' },
)

export type BaseElasticSearchCriteria = Static<typeof BaseElasticSearchCriteriaSchema>

export const EntityJWTConfigurationSchema = Type.Object(
  {
    accessTokenKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    accessTokenVerificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    timeToLiveInSeconds: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'EntityJWTConfiguration', description: 'JWT Configuration for entities.' },
)

export type EntityJWTConfiguration = Static<typeof EntityJWTConfigurationSchema>

export const EntityTypePermissionSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    isDefault: Type.Optional(Type.Boolean()),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'EntityTypePermission',
    description:
      'Models a specific entity type permission. This permission can be granted to users or other entities.',
  },
)

export type EntityTypePermission = Static<typeof EntityTypePermissionSchema>

export const EntityTypeSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    jwtConfiguration: Type.Optional(EntityJWTConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    permissions: Type.Optional(Type.Array(EntityTypePermissionSchema)),
  },
  {
    ref: 'EntityType',
    description:
      'Models an entity type that has a specific set of permissions. These are global objects and can be used across tenants.',
  },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const EntitySchema = Type.Object(
  {
    actAsTokenExchangeClient: Type.Optional(Type.Boolean()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    clientId: Type.Optional(Type.String()),
    clientSecret: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    parentId: Type.Optional(Type.String({ format: 'uuid' })),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EntityTypeSchema),
  },
  {
    ref: 'Entity',
    description:
      'Models an entity that a user can be granted permissions to. Or an entity that can be granted permissions to another entity.',
  },
)

export type Entity = Static<typeof EntitySchema>

export const BaseEntityEventSchema = Type.Object(
  {
    entity: Type.Optional(EntitySchema),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'BaseEntityEvent', description: 'Base class for all {@link Entity}-related events.' },
)

export type BaseEntityEvent = Static<typeof BaseEntityEventSchema>

export const BaseEventSchema = Type.Object(
  {
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'BaseEvent', description: 'Base class for all FusionAuth events.' },
)

export type BaseEvent = Static<typeof BaseEventSchema>

export const BaseEventRequestSchema = Type.Object(
  { eventInfo: Type.Optional(EventInfoSchema) },
  {
    ref: 'BaseEventRequest',
    description:
      'Base class for requests that can contain event information. This event information is used when sending Webhooks or emails  during the transaction. The caller is responsible for ensuring that the event information is correct.',
  },
)

export type BaseEventRequest = Static<typeof BaseEventRequestSchema>

export const BaseExportRequestSchema = Type.Object(
  { dateTimeSecondsFormat: Type.Optional(Type.String()), zoneId: Type.Optional(ZoneIdSchema) },
  { ref: 'BaseExportRequest', description: '' },
)

export type BaseExportRequest = Static<typeof BaseExportRequestSchema>

export const GroupSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    roles: Type.Optional(Type.Record(Type.String(), Type.Array(ApplicationRoleSchema))),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'Group', description: '' },
)

export type Group = Static<typeof GroupSchema>

export const BaseGroupEventSchema = Type.Object(
  {
    group: Type.Optional(GroupSchema),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'BaseGroupEvent',
    description: 'Base class for all {@link Group} and {@link GroupMember} events.',
  },
)

export type BaseGroupEvent = Static<typeof BaseGroupEventSchema>

export const BaseIdentityProviderApplicationConfigurationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'BaseIdentityProviderApplicationConfiguration', description: '' },
)

export type BaseIdentityProviderApplicationConfiguration = Static<
  typeof BaseIdentityProviderApplicationConfigurationSchema
>

export const DeviceInfoSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    lastAccessedAddress: Type.Optional(Type.String()),
    lastAccessedInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'DeviceInfo', description: '' },
)

export type DeviceInfo = Static<typeof DeviceInfoSchema>

export const MetaDataSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    device: Type.Optional(DeviceInfoSchema),
    resources: Type.Optional(Type.Array(Type.String())),
    scopes: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
  },
  { ref: 'MetaData' },
)

export type MetaData = Static<typeof MetaDataSchema>

export const BaseLoginRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'BaseLoginRequest', description: '' },
)

export type BaseLoginRequest = Static<typeof BaseLoginRequestSchema>

export const MessengerTypeSchema = Type.Union(
  [Type.Literal('Generic'), Type.Literal('Kafka'), Type.Literal('Twilio')],
  { ref: 'MessengerType', description: '' },
)

export type MessengerType = Static<typeof MessengerTypeSchema>

export const BaseMessengerConfigurationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    messageTypes: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    name: Type.Optional(Type.String()),
    transport: Type.Optional(Type.String()),
    type: Type.Optional(MessengerTypeSchema),
  },
  {
    ref: 'BaseMessengerConfiguration',
    description:
      "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  },
)

export type BaseMessengerConfiguration = Static<typeof BaseMessengerConfigurationSchema>

export const BaseSearchCriteriaSchema = Type.Object(
  {
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'BaseSearchCriteria', description: '' },
)

export type BaseSearchCriteria = Static<typeof BaseSearchCriteriaSchema>

export const LocaleSchema = Type.String({
  ref: 'Locale',
  description: 'A Locale object represents a specific geographical, political, or cultural region.',
  examples: ['en_US'],
})

export type Locale = Static<typeof LocaleSchema>

export const LocalDateSchema = Type.String({
  ref: 'LocalDate',
  pattern: '^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$',
  description: 'A date without a time-zone in the ISO-8601 calendar system, such as 2007-12-03.',
  examples: ['2007-12-03'],
})

export type LocalDate = Static<typeof LocalDateSchema>

export const TwoFactorMethodSchema = Type.Object(
  {
    authenticator: Type.Optional(AuthenticatorConfigurationSchema),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastUsed: Type.Optional(Type.Boolean()),
    method: Type.Optional(Type.String()),
    mobilePhone: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'TwoFactorMethod', description: '' },
)

export type TwoFactorMethod = Static<typeof TwoFactorMethodSchema>

export const UserTwoFactorConfigurationSchema = Type.Object(
  {
    methods: Type.Optional(Type.Array(TwoFactorMethodSchema)),
    recoveryCodes: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'UserTwoFactorConfiguration', description: '' },
)

export type UserTwoFactorConfiguration = Static<typeof UserTwoFactorConfigurationSchema>

export const GroupMemberSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    groupId: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'GroupMember', description: "A User's membership into a Group" },
)

export type GroupMember = Static<typeof GroupMemberSchema>

export const ContentStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('PENDING'), Type.Literal('REJECTED')],
  {
    ref: 'ContentStatus',
    description: 'Status for content like usernames, profile attributes, etc.',
  },
)

export type ContentStatus = Static<typeof ContentStatusSchema>

export const UserRegistrationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    preferredLanguages: Type.Optional(Type.Array(LocaleSchema)),
    tokens: Type.Optional(Type.Record(Type.String(), Type.String())),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    authenticationToken: Type.Optional(Type.String()),
    cleanSpeakId: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastLoginInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    roles: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    timezone: Type.Optional(ZoneIdSchema),
    username: Type.Optional(Type.String()),
    usernameStatus: Type.Optional(ContentStatusSchema),
    verified: Type.Optional(Type.Boolean()),
    verifiedInstant: Type.Optional(ZonedDateTimeSchema),
  },
  {
    ref: 'UserRegistration',
    description: 'User registration information for a single application.',
  },
)

export type UserRegistration = Static<typeof UserRegistrationSchema>

export const IdentityTypeSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'IdentityType', description: 'Model identity types provided by FusionAuth.' },
)

export type IdentityType = Static<typeof IdentityTypeSchema>

export const IdentityVerifiedReasonSchema = Type.Union(
  [
    Type.Literal('Skipped'),
    Type.Literal('Trusted'),
    Type.Literal('Unverifiable'),
    Type.Literal('Implicit'),
    Type.Literal('Pending'),
    Type.Literal('Completed'),
    Type.Literal('Disabled'),
    Type.Literal('Administrative'),
    Type.Literal('Import'),
  ],
  {
    ref: 'IdentityVerifiedReason',
    description: 'Models the reason that {@link UserIdentity#verified} was set to true or false.',
  },
)

export type IdentityVerifiedReason = Static<typeof IdentityVerifiedReasonSchema>

export const UserIdentitySchema = Type.Object(
  {
    displayValue: Type.Optional(Type.String()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastLoginInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    moderationStatus: Type.Optional(ContentStatusSchema),
    primary: Type.Optional(Type.Boolean()),
    type: Type.Optional(IdentityTypeSchema),
    value: Type.Optional(Type.String()),
    verified: Type.Optional(Type.Boolean()),
    verifiedInstant: Type.Optional(ZonedDateTimeSchema),
    verifiedReason: Type.Optional(IdentityVerifiedReasonSchema),
  },
  { ref: 'UserIdentity', description: '' },
)

export type UserIdentity = Static<typeof UserIdentitySchema>

export const BreachedPasswordStatusSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('ExactMatch'),
    Type.Literal('SubAddressMatch'),
    Type.Literal('PasswordOnly'),
    Type.Literal('CommonPassword'),
  ],
  { ref: 'BreachedPasswordStatus', description: '' },
)

export type BreachedPasswordStatus = Static<typeof BreachedPasswordStatusSchema>

export const ChangePasswordReasonSchema = Type.Union(
  [
    Type.Literal('Administrative'),
    Type.Literal('Breached'),
    Type.Literal('Expired'),
    Type.Literal('Validation'),
  ],
  { ref: 'ChangePasswordReason', description: '' },
)

export type ChangePasswordReason = Static<typeof ChangePasswordReasonSchema>

export const UserSchema = Type.Object(
  {
    preferredLanguages: Type.Optional(Type.Array(LocaleSchema)),
    active: Type.Optional(Type.Boolean()),
    birthDate: Type.Optional(LocalDateSchema),
    cleanSpeakId: Type.Optional(Type.String({ format: 'uuid' })),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    email: Type.Optional(Type.String()),
    expiry: Type.Optional(ZonedDateTimeSchema),
    firstName: Type.Optional(Type.String()),
    fullName: Type.Optional(Type.String()),
    imageUrl: Type.Optional(Type.String()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastName: Type.Optional(Type.String()),
    legacyIdentifier: Type.Optional(Type.String()),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    middleName: Type.Optional(Type.String()),
    mobilePhone: Type.Optional(Type.String()),
    parentEmail: Type.Optional(Type.String()),
    phoneNumber: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    timezone: Type.Optional(ZoneIdSchema),
    twoFactor: Type.Optional(UserTwoFactorConfigurationSchema),
    memberships: Type.Optional(Type.Array(GroupMemberSchema)),
    registrations: Type.Optional(Type.Array(UserRegistrationSchema)),
    identities: Type.Optional(Type.Array(UserIdentitySchema)),
    breachedPasswordLastCheckedInstant: Type.Optional(ZonedDateTimeSchema),
    breachedPasswordStatus: Type.Optional(BreachedPasswordStatusSchema),
    connectorId: Type.Optional(Type.String({ format: 'uuid' })),
    encryptionScheme: Type.Optional(Type.String()),
    factor: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    lastLoginInstant: Type.Optional(ZonedDateTimeSchema),
    password: Type.Optional(Type.String()),
    passwordChangeReason: Type.Optional(ChangePasswordReasonSchema),
    passwordChangeRequired: Type.Optional(Type.Boolean()),
    passwordLastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    salt: Type.Optional(Type.String()),
    uniqueUsername: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    usernameStatus: Type.Optional(ContentStatusSchema),
    verified: Type.Optional(Type.Boolean()),
    verifiedInstant: Type.Optional(ZonedDateTimeSchema),
  },
  {
    ref: 'User',
    description:
      'The public, global view of a User. This object contains all global information about the user including birthdate, registration information  preferred languages, global attributes, etc.',
  },
)

export type User = Static<typeof UserSchema>

export const BaseUserEventSchema = Type.Object(
  {
    user: Type.Optional(UserSchema),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'BaseUserEvent', description: 'Base class for all {@link User}-related events.' },
)

export type BaseUserEvent = Static<typeof BaseUserEventSchema>

export const BreachActionSchema = Type.Union(
  [
    Type.Literal('Off'),
    Type.Literal('RecordOnly'),
    Type.Literal('NotifyUser'),
    Type.Literal('RequireChange'),
  ],
  { ref: 'BreachAction' },
)

export type BreachAction = Static<typeof BreachActionSchema>

export const BreachMatchModeSchema = Type.Union(
  [Type.Literal('Low'), Type.Literal('Medium'), Type.Literal('High')],
  { ref: 'BreachMatchMode' },
)

export type BreachMatchMode = Static<typeof BreachMatchModeSchema>

export const BreachedPasswordTenantMetricSchema = Type.Object(
  {
    actionRequired: Type.Optional(Type.Integer()),
    matchedCommonPasswordCount: Type.Optional(Type.Integer()),
    matchedExactCount: Type.Optional(Type.Integer()),
    matchedPasswordCount: Type.Optional(Type.Integer()),
    matchedSubAddressCount: Type.Optional(Type.Integer()),
    passwordsCheckedCount: Type.Optional(Type.Integer()),
  },
  { ref: 'BreachedPasswordTenantMetric', description: '' },
)

export type BreachedPasswordTenantMetric = Static<typeof BreachedPasswordTenantMetricSchema>

export const HTTPMethodSchema = Type.Union(
  [
    Type.Literal('GET'),
    Type.Literal('POST'),
    Type.Literal('PUT'),
    Type.Literal('DELETE'),
    Type.Literal('HEAD'),
    Type.Literal('OPTIONS'),
    Type.Literal('PATCH'),
  ],
  { ref: 'HTTPMethod', description: '' },
)

export type HTTPMethod = Static<typeof HTTPMethodSchema>

export const CORSConfigurationSchema = Type.Object(
  {
    allowCredentials: Type.Optional(Type.Boolean()),
    allowedHeaders: Type.Optional(Type.Array(Type.String())),
    allowedMethods: Type.Optional(Type.Array(HTTPMethodSchema)),
    allowedOrigins: Type.Optional(Type.Array(Type.String())),
    debug: Type.Optional(Type.Boolean()),
    exposedHeaders: Type.Optional(Type.Array(Type.String())),
    preflightMaxAgeInSeconds: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'CORSConfiguration', description: '' },
)

export type CORSConfiguration = Static<typeof CORSConfigurationSchema>

export const CaptchaMethodSchema = Type.Union(
  [
    Type.Literal('GoogleRecaptchaV2'),
    Type.Literal('GoogleRecaptchaV3'),
    Type.Literal('HCaptcha'),
    Type.Literal('HCaptchaEnterprise'),
  ],
  { ref: 'CaptchaMethod', description: '' },
)

export type CaptchaMethod = Static<typeof CaptchaMethodSchema>

export const CertificateInformationSchema = Type.Object(
  {
    issuer: Type.Optional(Type.String()),
    md5Fingerprint: Type.Optional(Type.String()),
    serialNumber: Type.Optional(Type.String()),
    sha1Fingerprint: Type.Optional(Type.String()),
    sha1Thumbprint: Type.Optional(Type.String()),
    sha256Fingerprint: Type.Optional(Type.String()),
    sha256Thumbprint: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    validFrom: Type.Optional(ZonedDateTimeSchema),
    validTo: Type.Optional(ZonedDateTimeSchema),
  },
  { ref: 'CertificateInformation' },
)

export type CertificateInformation = Static<typeof CertificateInformationSchema>

export const ChangePasswordRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    changePasswordId: Type.Optional(Type.String()),
    currentPassword: Type.Optional(Type.String()),
    loginId: Type.Optional(Type.String()),
    loginIdTypes: Type.Optional(Type.Array(Type.String())),
    password: Type.Optional(Type.String()),
    refreshToken: Type.Optional(Type.String()),
    trustChallenge: Type.Optional(Type.String()),
    trustToken: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'ChangePasswordRequest', description: 'Change password request object.' },
)

export type ChangePasswordRequest = Static<typeof ChangePasswordRequestSchema>

export const ChangePasswordResponseSchema = Type.Object(
  {
    oneTimePassword: Type.Optional(Type.String()),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
  },
  { ref: 'ChangePasswordResponse', description: 'Change password response object.' },
)

export type ChangePasswordResponse = Static<typeof ChangePasswordResponseSchema>

export const CimdClientRegistrationResourceOverrideSchema = Type.Object(
  {
    providedScopePolicy: Type.Optional(ProvidedScopePolicySchema),
    scopes: Type.Optional(Type.Array(ApplicationOAuthScopeSchema)),
  },
  {
    ref: 'CimdClientRegistrationResourceOverride',
    description:
      'Application configuration overrides for one OAuth resource requested by a CIMD client registration.',
  },
)

export type CimdClientRegistrationResourceOverride = Static<
  typeof CimdClientRegistrationResourceOverrideSchema
>

export const CimdClientRegistrationStateSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Grace'), Type.Literal('Expired')],
  {
    ref: 'CimdClientRegistrationState',
    description:
      'The computed lifecycle state of a {@link CimdClientRegistration}. Never persisted; derived at read time from  {@code cacheExpirationInstant} and {@code graceExpirationInstant}.',
  },
)

export type CimdClientRegistrationState = Static<typeof CimdClientRegistrationStateSchema>

export const CimdClientRegistrationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    cacheExpirationInstant: Type.Optional(ZonedDateTimeSchema),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    clientIdUrl: Type.Optional(Type.String()),
    clientName: Type.Optional(Type.String()),
    clientUri: Type.Optional(Type.String()),
    graceExpirationInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    jwtPopulateLambdaId: Type.Optional(Type.String({ format: 'uuid' })),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    overridesByResource: Type.Optional(
      Type.Record(Type.String(), CimdClientRegistrationResourceOverrideSchema),
    ),
    redirectUris: Type.Optional(Type.Array(Type.String())),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    state: Type.Optional(CimdClientRegistrationStateSchema),
  },
  {
    ref: 'CimdClientRegistration',
    description:
      'A CIMD (Client ID Metadata Document) client registration. Represents one concrete, fetched {@code client_id} URL registered against  a {@link CimdDomain}.',
  },
)

export type CimdClientRegistration = Static<typeof CimdClientRegistrationSchema>

export const CimdClientRegistrationDecisionSchema = Type.Union(
  [Type.Literal('ALLOW'), Type.Literal('DENY'), Type.Literal('REVOKE')],
  {
    ref: 'CimdClientRegistrationDecision',
    description: 'The decision returned by a CIMD Client Registration lambda.',
  },
)

export type CimdClientRegistrationDecision = Static<typeof CimdClientRegistrationDecisionSchema>

export const CimdClientRegistrationResponseSchema = Type.Object(
  { registration: Type.Optional(CimdClientRegistrationSchema) },
  {
    ref: 'CimdClientRegistrationResponse',
    description: 'CIMD client registration API response object.',
  },
)

export type CimdClientRegistrationResponse = Static<typeof CimdClientRegistrationResponseSchema>

export const CimdClientRegistrationSearchCriteriaSchema = Type.Object(
  {
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    clientId: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  {
    ref: 'CimdClientRegistrationSearchCriteria',
    description: 'Search criteria for CIMD client registrations.',
  },
)

export type CimdClientRegistrationSearchCriteria = Static<
  typeof CimdClientRegistrationSearchCriteriaSchema
>

export const CimdClientRegistrationSearchRequestSchema = Type.Object(
  { search: Type.Optional(CimdClientRegistrationSearchCriteriaSchema) },
  {
    ref: 'CimdClientRegistrationSearchRequest',
    description: 'Search request for CIMD client registrations.',
  },
)

export type CimdClientRegistrationSearchRequest = Static<
  typeof CimdClientRegistrationSearchRequestSchema
>

export const CimdClientRegistrationSearchResponseSchema = Type.Object(
  {
    registrations: Type.Optional(Type.Array(CimdClientRegistrationSchema)),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'CimdClientRegistrationSearchResponse',
    description: 'CIMD client registration search response.',
  },
)

export type CimdClientRegistrationSearchResponse = Static<
  typeof CimdClientRegistrationSearchResponseSchema
>

export const CimdDomainOAuthScopeSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    defaultConsentDetail: Type.Optional(Type.String()),
    defaultConsentMessage: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    domainId: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'CimdDomainOAuthScope', description: 'A custom OAuth scope for a CIMD domain.' },
)

export type CimdDomainOAuthScope = Static<typeof CimdDomainOAuthScopeSchema>

export const CimdDomainSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    allowLocalhostRedirectUris: Type.Optional(Type.Boolean()),
    authorizedResourceUris: Type.Optional(Type.Array(Type.String())),
    consentMode: Type.Optional(OAuthScopeConsentModeSchema),
    debug: Type.Optional(Type.Boolean()),
    domain: Type.Optional(Type.String()),
    gracePeriodInSeconds: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    jwtPopulateLambdaId: Type.Optional(Type.String({ format: 'uuid' })),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    maxCacheTtlInSeconds: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    providedScopePolicy: Type.Optional(ProvidedScopePolicySchema),
    registrationLambdaId: Type.Optional(Type.String({ format: 'uuid' })),
    scopes: Type.Optional(Type.Array(CimdDomainOAuthScopeSchema)),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'CimdDomain',
    description:
      'A CIMD (Client ID Metadata Document) domain. Represents one trusted {@code client_id} domain (or the wildcard {@code } for open mode)  within a tenant.',
  },
)

export type CimdDomain = Static<typeof CimdDomainSchema>

export const CimdDomainOAuthScopeRequestSchema = Type.Object(
  { scope: Type.Optional(CimdDomainOAuthScopeSchema) },
  {
    ref: 'CimdDomainOAuthScopeRequest',
    description: 'The CIMD domain OAuth scope API request object.',
  },
)

export type CimdDomainOAuthScopeRequest = Static<typeof CimdDomainOAuthScopeRequestSchema>

export const CimdDomainOAuthScopeResponseSchema = Type.Object(
  { scope: Type.Optional(CimdDomainOAuthScopeSchema) },
  {
    ref: 'CimdDomainOAuthScopeResponse',
    description: 'The CIMD domain OAuth scope API response object.',
  },
)

export type CimdDomainOAuthScopeResponse = Static<typeof CimdDomainOAuthScopeResponseSchema>

export const CimdDomainRequestSchema = Type.Object(
  { domain: Type.Optional(CimdDomainSchema) },
  { ref: 'CimdDomainRequest', description: 'CIMD domain API request object.' },
)

export type CimdDomainRequest = Static<typeof CimdDomainRequestSchema>

export const CimdDomainResponseSchema = Type.Object(
  { domain: Type.Optional(CimdDomainSchema), domains: Type.Optional(Type.Array(CimdDomainSchema)) },
  { ref: 'CimdDomainResponse', description: 'CIMD domain API response object.' },
)

export type CimdDomainResponse = Static<typeof CimdDomainResponseSchema>

export const CimdDomainSearchCriteriaSchema = Type.Object(
  {
    domain: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'CimdDomainSearchCriteria', description: 'Search criteria for CIMD domains.' },
)

export type CimdDomainSearchCriteria = Static<typeof CimdDomainSearchCriteriaSchema>

export const CimdDomainSearchRequestSchema = Type.Object(
  { search: Type.Optional(CimdDomainSearchCriteriaSchema) },
  { ref: 'CimdDomainSearchRequest', description: 'Search request for CIMD domains.' },
)

export type CimdDomainSearchRequest = Static<typeof CimdDomainSearchRequestSchema>

export const CimdDomainSearchResponseSchema = Type.Object(
  { domains: Type.Optional(Type.Array(CimdDomainSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'CimdDomainSearchResponse', description: 'CIMD domain search response.' },
)

export type CimdDomainSearchResponse = Static<typeof CimdDomainSearchResponseSchema>

export const CimdRegistrationFailedReasonSchema = Type.Object(
  { code: Type.Optional(Type.String()) },
  {
    ref: 'CimdRegistrationFailedReason',
    description: 'Information about why a CIMD client registration failed.',
  },
)

export type CimdRegistrationFailedReason = Static<typeof CimdRegistrationFailedReasonSchema>

export const CimdRegistrationFailedEventSchema = Type.Object(
  {
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    clientId: Type.Optional(Type.String()),
    reason: Type.Optional(CimdRegistrationFailedReasonSchema),
    resource: Type.Optional(Type.String()),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'CimdRegistrationFailedEvent',
    description:
      'Models the CIMD Registration Failed Event.  <p>  This event is fired when a CIMD client registration fails. This event cannot be made transactional.',
  },
)

export type CimdRegistrationFailedEvent = Static<typeof CimdRegistrationFailedEventSchema>

export const CimdRegistrationFailedReasonCodeSchema = Type.Object(
  {},
  {
    ref: 'CimdRegistrationFailedReasonCode',
    description: 'Reasons why a CIMD client registration failed.',
  },
)

export type CimdRegistrationFailedReasonCode = Static<typeof CimdRegistrationFailedReasonCodeSchema>

export const CimdRegistrationSuccessEventSchema = Type.Object(
  {
    cimdClientRegistrationId: Type.Optional(Type.String({ format: 'uuid' })),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    clientId: Type.Optional(Type.String()),
    clientName: Type.Optional(Type.String()),
    resource: Type.Optional(Type.String()),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'CimdRegistrationSuccessEvent',
    description:
      'Models the CIMD Registration Success Event.  <p>  This event is fired when a CIMD client registration succeeds. This event cannot be made transactional.',
  },
)

export type CimdRegistrationSuccessEvent = Static<typeof CimdRegistrationSuccessEventSchema>

export const ClientAuthenticationMethodSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('client_secret_basic'), Type.Literal('client_secret_post')],
  { ref: 'ClientAuthenticationMethod' },
)

export type ClientAuthenticationMethod = Static<typeof ClientAuthenticationMethodSchema>

export const ClientCredentialsAccessTokenIntrospectRequestSchema = Type.Object(
  { tenantId: Type.Optional(Type.String()), token: Type.Optional(Type.String()) },
  {
    ref: 'ClientCredentialsAccessTokenIntrospectRequest',
    description:
      'Contains the parameters used to introspect an access token that was obtained via the client credentials grant.',
  },
)

export type ClientCredentialsAccessTokenIntrospectRequest = Static<
  typeof ClientCredentialsAccessTokenIntrospectRequestSchema
>

export const ClientCredentialsGrantRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    grant_type: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String()),
  },
  {
    ref: 'ClientCredentialsGrantRequest',
    description:
      'The request object to make a Client Credentials grant request to obtain an access token.',
  },
)

export type ClientCredentialsGrantRequest = Static<typeof ClientCredentialsGrantRequestSchema>

export const ClientMetadataSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    clientIdHost: Type.Optional(Type.String()),
    clientIdPath: Type.Optional(Type.String()),
    clientName: Type.Optional(Type.String()),
    clientUri: Type.Optional(Type.String()),
    clientUriHost: Type.Optional(Type.String()),
    clientUriPath: Type.Optional(Type.String()),
    redirectUris: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'ClientMetadata',
    description:
      "Represents the inbound lambda parameter 'clientMetadata' for CIMD Client Registration lambdas.",
  },
)

export type ClientMetadata = Static<typeof ClientMetadataSchema>

export const ClientRegistrationContextSchema = Type.Object(
  {
    authenticationThreats: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    eventInfo: Type.Optional(EventInfoSchema),
    resource: Type.Optional(Type.String()),
  },
  {
    ref: 'ClientRegistrationContext',
    description:
      "Represents the inbound lambda parameter 'context' for CIMD Client Registration lambdas.",
  },
)

export type ClientRegistrationContext = Static<typeof ClientRegistrationContextSchema>

export const ClientRegistrationLambdaResultSchema = Type.Object(
  {
    decision: Type.Optional(CimdClientRegistrationDecisionSchema),
    jwtPopulateLambdaId: Type.Optional(Type.String({ format: 'uuid' })),
    providedScopePolicy: Type.Optional(ProvidedScopePolicySchema),
    scopes: Type.Optional(Type.Array(CimdDomainOAuthScopeSchema)),
    ttlInSeconds: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ClientRegistrationLambdaResult',
    description:
      "Represents the outbound parameter 'result' for CIMD Client Registration lambdas. The parameter is pre-populated with defaults from the CIMD Domain  configuration",
  },
)

export type ClientRegistrationLambdaResult = Static<typeof ClientRegistrationLambdaResultSchema>

export const ClientRiskSchema = Type.Object(
  { status: Type.Optional(Type.String()) },
  {
    ref: 'ClientRisk',
    description:
      "Represents the inbound lambda parameter 'clientRisk' inside the 'context' parameter for MFA Required lambdas.",
  },
)

export type ClientRisk = Static<typeof ClientRiskSchema>

export const ClientRiskConfigurationSchema = Type.Object(
  {
    blocklistedIp: Type.Optional(Type.Boolean()),
    botDetected: Type.Optional(Type.Boolean()),
    dormantAccount: Type.Optional(Type.Boolean()),
    dormantPassword: Type.Optional(Type.Boolean()),
    impossibleTravel: Type.Optional(Type.Boolean()),
    recentIdentityChange: Type.Optional(Type.Boolean()),
    recentPasswordChange: Type.Optional(Type.Boolean()),
    suspiciousUserAgent: Type.Optional(Type.Boolean()),
    unrecognizedDevice: Type.Optional(Type.Boolean()),
    untrustedDevice: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'ClientRiskConfiguration',
    description:
      'Flags to enable or disable specific risk signals that contribute to the composite client risk calculation.',
  },
)

export type ClientRiskConfiguration = Static<typeof ClientRiskConfigurationSchema>

export const ConnectorLambdaConfigurationSchema = Type.Object(
  { reconcileId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'ConnectorLambdaConfiguration' },
)

export type ConnectorLambdaConfiguration = Static<typeof ConnectorLambdaConfigurationSchema>

export const ConnectorPolicySchema = Type.Object(
  {
    connectorId: Type.Optional(Type.String({ format: 'uuid' })),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    domains: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    migrate: Type.Optional(Type.Boolean()),
  },
  { ref: 'ConnectorPolicy', description: '' },
)

export type ConnectorPolicy = Static<typeof ConnectorPolicySchema>

export const ConnectorRequestSchema = Type.Object(
  { connector: Type.Optional(BaseConnectorConfigurationSchema) },
  { ref: 'ConnectorRequest', description: '' },
)

export type ConnectorRequest = Static<typeof ConnectorRequestSchema>

export const ConnectorResponseSchema = Type.Object(
  {
    connector: Type.Optional(BaseConnectorConfigurationSchema),
    connectors: Type.Optional(Type.Array(BaseConnectorConfigurationSchema)),
  },
  { ref: 'ConnectorResponse', description: '' },
)

export type ConnectorResponse = Static<typeof ConnectorResponseSchema>

export const LocalizedIntegersSchema = Type.Object(
  {},
  {
    ref: 'LocalizedIntegers',
    description: 'Models a set of localized Integers that can be stored as JSON.',
  },
)

export type LocalizedIntegers = Static<typeof LocalizedIntegersSchema>

export const EmailPlusSchema = Type.Object(
  {
    emailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    maximumTimeToSendEmailInHours: Type.Optional(Type.Integer()),
    minimumTimeToSendEmailInHours: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'EmailPlus' },
)

export type EmailPlus = Static<typeof EmailPlusSchema>

export const ConsentSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    consentEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    countryMinimumAgeForSelfConsent: Type.Optional(LocalizedIntegersSchema),
    defaultMinimumAgeForSelfConsent: Type.Optional(Type.Integer()),
    emailPlus: Type.Optional(EmailPlusSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    multipleValuesAllowed: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    values: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Consent', description: 'Models a consent.' },
)

export type Consent = Static<typeof ConsentSchema>

export const ConsentRequestSchema = Type.Object(
  { consent: Type.Optional(ConsentSchema) },
  { ref: 'ConsentRequest', description: 'API request for User consent types.' },
)

export type ConsentRequest = Static<typeof ConsentRequestSchema>

export const ConsentResponseSchema = Type.Object(
  { consent: Type.Optional(ConsentSchema), consents: Type.Optional(Type.Array(ConsentSchema)) },
  { ref: 'ConsentResponse', description: 'API response for consent.' },
)

export type ConsentResponse = Static<typeof ConsentResponseSchema>

export const ConsentSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'ConsentSearchCriteria', description: 'Search criteria for Consents' },
)

export type ConsentSearchCriteria = Static<typeof ConsentSearchCriteriaSchema>

export const ConsentSearchRequestSchema = Type.Object(
  { search: Type.Optional(ConsentSearchCriteriaSchema) },
  { ref: 'ConsentSearchRequest', description: 'Search request for Consents' },
)

export type ConsentSearchRequest = Static<typeof ConsentSearchRequestSchema>

export const ConsentSearchResponseSchema = Type.Object(
  { consents: Type.Optional(Type.Array(ConsentSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'ConsentSearchResponse', description: 'Consent search response' },
)

export type ConsentSearchResponse = Static<typeof ConsentSearchResponseSchema>

export const ConsentStatusSchema = Type.Union([Type.Literal('Active'), Type.Literal('Revoked')], {
  ref: 'ConsentStatus',
  description: 'Models a consent.',
})

export type ConsentStatus = Static<typeof ConsentStatusSchema>

export const MultiFactorActionSchema = Type.Union(
  [Type.Literal('changePassword'), Type.Literal('login'), Type.Literal('stepUp')],
  {
    ref: 'MultiFactorAction',
    description:
      'Communicate various actionscontexts in which multi-factor authentication can be used.',
  },
)

export type MultiFactorAction = Static<typeof MultiFactorActionSchema>

export const StartInstantSchema = Type.Object(
  {
    applications: Type.Optional(Type.Record(Type.String(), ZonedDateTimeSchema)),
    tenant: Type.Optional(ZonedDateTimeSchema),
  },
  { ref: 'StartInstant' },
)

export type StartInstant = Static<typeof StartInstantSchema>

export const TrustSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    expirationInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    startInstants: Type.Optional(StartInstantSchema),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'Trust',
    description:
      "Represents the inbound lambda parameter 'mfaTrust' inside the 'context' parameter for MFA Required lambdas.",
  },
)

export type Trust = Static<typeof TrustSchema>

export const PoliciesSchema = Type.Object(
  {
    applicationLoginPolicy: Type.Optional(MultiFactorLoginPolicySchema),
    applicationMultiFactorTrustPolicy: Type.Optional(ApplicationMultiFactorTrustPolicySchema),
    tenantLoginPolicy: Type.Optional(MultiFactorLoginPolicySchema),
  },
  {
    ref: 'Policies',
    description: "Represents the inbound lambda parameter 'policies' for MFA Required lambdas.",
  },
)

export type Policies = Static<typeof PoliciesSchema>

export const ContextSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.String()),
    action: Type.Optional(MultiFactorActionSchema),
    application: Type.Optional(ApplicationSchema),
    authenticationThreats: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    authenticationType: Type.Optional(Type.String()),
    clientRisk: Type.Optional(ClientRiskSchema),
    eventInfo: Type.Optional(EventInfoSchema),
    mfaTrust: Type.Optional(TrustSchema),
    policies: Type.Optional(PoliciesSchema),
  },
  {
    ref: 'Context',
    description: "Represents the inbound lambda parameter 'context' for MFA Required lambdas.",
  },
)

export type Context = Static<typeof ContextSchema>

export const CoseAlgorithmIdentifierSchema = Type.Union(
  [
    Type.Literal('ES256'),
    Type.Literal('ES384'),
    Type.Literal('ES512'),
    Type.Literal('RS256'),
    Type.Literal('RS384'),
    Type.Literal('RS512'),
    Type.Literal('PS256'),
    Type.Literal('PS384'),
    Type.Literal('PS512'),
  ],
  {
    ref: 'CoseAlgorithmIdentifier',
    description:
      'A number identifying a cryptographic algorithm. Values should be registered with the <a  href="https:www.iana.orgassignmentscosecose.xhtml#algorithms">IANA COSE Algorithms registry<a>',
  },
)

export type CoseAlgorithmIdentifier = Static<typeof CoseAlgorithmIdentifierSchema>

export const CoseEllipticCurveSchema = Type.Union(
  [
    Type.Literal('Reserved'),
    Type.Literal('P256'),
    Type.Literal('P384'),
    Type.Literal('P521'),
    Type.Literal('X25519'),
    Type.Literal('X448'),
    Type.Literal('Ed25519'),
    Type.Literal('Ed448'),
    Type.Literal('Secp256k1'),
  ],
  {
    ref: 'CoseEllipticCurve',
    description:
      'COSE Elliptic Curve identifier to determine which elliptic curve to use with a given key',
  },
)

export type CoseEllipticCurve = Static<typeof CoseEllipticCurveSchema>

export const CoseKeyTypeSchema = Type.Union(
  [
    Type.Literal('Reserved'),
    Type.Literal('OKP'),
    Type.Literal('EC2'),
    Type.Literal('RSA'),
    Type.Literal('Symmetric'),
  ],
  { ref: 'CoseKeyType', description: 'COSE key type' },
)

export type CoseKeyType = Static<typeof CoseKeyTypeSchema>

export const CountSchema = Type.Object(
  { count: Type.Optional(Type.Integer()), interval: Type.Optional(Type.Integer()) },
  { ref: 'Count', description: '' },
)

export type Count = Static<typeof CountSchema>

export const CredentialPropertiesOutputSchema = Type.Object(
  { rk: Type.Optional(Type.Boolean()) },
  {
    ref: 'CredentialPropertiesOutput',
    description: 'Contains the output for the {@code credProps} extension',
  },
)

export type CredentialPropertiesOutput = Static<typeof CredentialPropertiesOutputSchema>

export const DailyActiveUserReportResponseSchema = Type.Object(
  {
    dailyActiveUsers: Type.Optional(Type.Array(CountSchema)),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'DailyActiveUserReportResponse',
    description: 'Response for the daily active user report.',
  },
)

export type DailyActiveUserReportResponse = Static<typeof DailyActiveUserReportResponseSchema>

export const DenialSchema = Type.Object(
  { error_code: Type.Optional(Type.String()), error_description: Type.Optional(Type.String()) },
  { ref: 'Denial' },
)

export type Denial = Static<typeof DenialSchema>

export const DeviceApprovalRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    token: Type.Optional(Type.String()),
    user_code: Type.Optional(Type.String()),
  },
  { ref: 'DeviceApprovalRequest', description: 'The request object to approve a device grant.' },
)

export type DeviceApprovalRequest = Static<typeof DeviceApprovalRequestSchema>

export const IdentityProviderLinkSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    displayName: Type.Optional(Type.String()),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderName: Type.Optional(Type.String()),
    identityProviderType: Type.Optional(IdentityProviderTypeSchema),
    identityProviderUserId: Type.Optional(Type.String()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastLoginInstant: Type.Optional(ZonedDateTimeSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    token: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'IdentityProviderLink', description: '' },
)

export type IdentityProviderLink = Static<typeof IdentityProviderLinkSchema>

export const DeviceApprovalResponseSchema = Type.Object(
  {
    deviceGrantStatus: Type.Optional(Type.String()),
    deviceInfo: Type.Optional(DeviceInfoSchema),
    identityProviderLink: Type.Optional(IdentityProviderLinkSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'DeviceApprovalResponse', description: '' },
)

export type DeviceApprovalResponse = Static<typeof DeviceApprovalResponseSchema>

export const DeviceAuthorizationRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'DeviceAuthorizationRequest', description: '' },
)

export type DeviceAuthorizationRequest = Static<typeof DeviceAuthorizationRequestSchema>

export const DeviceResponseSchema = Type.Object(
  {
    device_code: Type.Optional(Type.String()),
    expires_in: Type.Optional(Type.Integer()),
    interval: Type.Optional(Type.Integer()),
    user_code: Type.Optional(Type.String()),
    verification_uri: Type.Optional(Type.String()),
    verification_uri_complete: Type.Optional(Type.String()),
  },
  { ref: 'DeviceResponse', description: '' },
)

export type DeviceResponse = Static<typeof DeviceResponseSchema>

export const DeviceTypeSchema = Type.Union(
  [
    Type.Literal('BROWSER'),
    Type.Literal('DESKTOP'),
    Type.Literal('LAPTOP'),
    Type.Literal('MOBILE'),
    Type.Literal('OTHER'),
    Type.Literal('SERVER'),
    Type.Literal('TABLET'),
    Type.Literal('TV'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'DeviceType' },
)

export type DeviceType = Static<typeof DeviceTypeSchema>

export const PendingIdPLinkSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderLinks: Type.Optional(Type.Array(IdentityProviderLinkSchema)),
    identityProviderName: Type.Optional(Type.String()),
    identityProviderTenantConfiguration: Type.Optional(IdentityProviderTenantConfigurationSchema),
    identityProviderType: Type.Optional(IdentityProviderTypeSchema),
    identityProviderUserId: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
    username: Type.Optional(Type.String()),
  },
  { ref: 'PendingIdPLink', description: '' },
)

export type PendingIdPLink = Static<typeof PendingIdPLinkSchema>

export const DeviceUserCodeResponseSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    deviceInfo: Type.Optional(DeviceInfoSchema),
    expires_in: Type.Optional(Type.Integer()),
    pendingIdPLink: Type.Optional(PendingIdPLinkSchema),
    scope: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    user_code: Type.Optional(Type.String()),
  },
  { ref: 'DeviceUserCodeResponse', description: '' },
)

export type DeviceUserCodeResponse = Static<typeof DeviceUserCodeResponseSchema>

export const DisplayableRawLoginSchema = Type.Object(
  {
    applicationName: Type.Optional(Type.String()),
    location: Type.Optional(LocationSchema),
    loginId: Type.Optional(Type.String()),
    loginIdType: Type.Optional(IdentityTypeSchema),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    instant: Type.Optional(ZonedDateTimeSchema),
    ipAddress: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'DisplayableRawLogin',
    description: 'A displayable raw login that includes application name and user loginId.',
  },
)

export type DisplayableRawLogin = Static<typeof DisplayableRawLoginSchema>

export const DomainBasedIdentityProviderSchema = Type.Object(
  {},
  {
    ref: 'DomainBasedIdentityProvider',
    description: 'Interface for all identity providers that can be domain based.',
  },
)

export type DomainBasedIdentityProvider = Static<typeof DomainBasedIdentityProviderSchema>

export const EmailAddressSchema = Type.Object(
  { address: Type.Optional(Type.String()), display: Type.Optional(Type.String()) },
  { ref: 'EmailAddress', description: 'An email address.' },
)

export type EmailAddress = Static<typeof EmailAddressSchema>

export const EmailSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(AttachmentSchema)),
    bcc: Type.Optional(Type.Array(EmailAddressSchema)),
    cc: Type.Optional(Type.Array(EmailAddressSchema)),
    from: Type.Optional(EmailAddressSchema),
    html: Type.Optional(Type.String()),
    replyTo: Type.Optional(EmailAddressSchema),
    subject: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
    to: Type.Optional(Type.Array(EmailAddressSchema)),
  },
  { ref: 'Email', description: 'This class is an abstraction of a simple email message.' },
)

export type Email = Static<typeof EmailSchema>

export const EmailHeaderSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'EmailHeader', description: '' },
)

export type EmailHeader = Static<typeof EmailHeaderSchema>

export const EmailSecurityTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SSL'), Type.Literal('TLS')],
  { ref: 'EmailSecurityType' },
)

export type EmailSecurityType = Static<typeof EmailSecurityTypeSchema>

export const EmailUnverifiedOptionsSchema = Type.Object(
  {
    allowEmailChangeWhenGated: Type.Optional(Type.Boolean()),
    behavior: Type.Optional(UnverifiedBehaviorSchema),
  },
  { ref: 'EmailUnverifiedOptions', description: '' },
)

export type EmailUnverifiedOptions = Static<typeof EmailUnverifiedOptionsSchema>

export const EmailConfigurationSchema = Type.Object(
  {
    additionalHeaders: Type.Optional(Type.Array(EmailHeaderSchema)),
    adminTwoFactorMethodRemoveEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    debug: Type.Optional(Type.Boolean()),
    defaultFromEmail: Type.Optional(Type.String()),
    defaultFromName: Type.Optional(Type.String()),
    emailUpdateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    emailVerifiedEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    forgotPasswordEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    host: Type.Optional(Type.String()),
    implicitEmailVerificationAllowed: Type.Optional(Type.Boolean()),
    loginIdInUseOnCreateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginIdInUseOnUpdateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginNewDeviceEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginSuspiciousEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    password: Type.Optional(Type.String()),
    passwordResetSuccessEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordUpdateEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordlessEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    port: Type.Optional(Type.Integer()),
    properties: Type.Optional(Type.String()),
    security: Type.Optional(EmailSecurityTypeSchema),
    setPasswordEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodAddEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodRemoveEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    unverified: Type.Optional(EmailUnverifiedOptionsSchema),
    username: Type.Optional(Type.String()),
    verificationEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationStrategy: Type.Optional(VerificationStrategySchema),
    verifyEmail: Type.Optional(Type.Boolean()),
    verifyEmailWhenChanged: Type.Optional(Type.Boolean()),
  },
  { ref: 'EmailConfiguration', description: '' },
)

export type EmailConfiguration = Static<typeof EmailConfigurationSchema>

export const LocalizedStringsSchema = Type.Object(
  {},
  {
    ref: 'LocalizedStrings',
    description: 'Models a set of localized Strings that can be stored as JSON.',
  },
)

export type LocalizedStrings = Static<typeof LocalizedStringsSchema>

export const EmailTemplateSchema = Type.Object(
  {
    defaultFromName: Type.Optional(Type.String()),
    defaultHtmlTemplate: Type.Optional(Type.String()),
    defaultSubject: Type.Optional(Type.String()),
    defaultTextTemplate: Type.Optional(Type.String()),
    fromEmail: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    localizedFromNames: Type.Optional(LocalizedStringsSchema),
    localizedHtmlTemplates: Type.Optional(LocalizedStringsSchema),
    localizedSubjects: Type.Optional(LocalizedStringsSchema),
    localizedTextTemplates: Type.Optional(LocalizedStringsSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'EmailTemplate', description: 'Stores an email template used to send emails to users.' },
)

export type EmailTemplate = Static<typeof EmailTemplateSchema>

export const EmailTemplateErrorsSchema = Type.Object(
  {
    parseErrors: Type.Optional(Type.Record(Type.String(), Type.String())),
    renderErrors: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'EmailTemplateErrors' },
)

export type EmailTemplateErrors = Static<typeof EmailTemplateErrorsSchema>

export const EmailTemplateRequestSchema = Type.Object(
  { emailTemplate: Type.Optional(EmailTemplateSchema) },
  { ref: 'EmailTemplateRequest', description: 'Email template request.' },
)

export type EmailTemplateRequest = Static<typeof EmailTemplateRequestSchema>

export const EmailTemplateResponseSchema = Type.Object(
  {
    emailTemplate: Type.Optional(EmailTemplateSchema),
    emailTemplates: Type.Optional(Type.Array(EmailTemplateSchema)),
  },
  { ref: 'EmailTemplateResponse', description: 'Email template response.' },
)

export type EmailTemplateResponse = Static<typeof EmailTemplateResponseSchema>

export const EmailTemplateSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'EmailTemplateSearchCriteria', description: 'Search criteria for Email templates' },
)

export type EmailTemplateSearchCriteria = Static<typeof EmailTemplateSearchCriteriaSchema>

export const EmailTemplateSearchRequestSchema = Type.Object(
  { search: Type.Optional(EmailTemplateSearchCriteriaSchema) },
  { ref: 'EmailTemplateSearchRequest', description: 'Search request for email templates' },
)

export type EmailTemplateSearchRequest = Static<typeof EmailTemplateSearchRequestSchema>

export const EmailTemplateSearchResponseSchema = Type.Object(
  {
    emailTemplates: Type.Optional(Type.Array(EmailTemplateSchema)),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'EmailTemplateSearchResponse', description: 'Email template search response' },
)

export type EmailTemplateSearchResponse = Static<typeof EmailTemplateSearchResponseSchema>

export const EnableableSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'Enableable', description: 'Something that can be enabled and thus also disabled.' },
)

export type Enableable = Static<typeof EnableableSchema>

export const EntityCreateCompleteEventSchema = Type.Object(
  { entity: Type.Optional(EntitySchema) },
  {
    ref: 'EntityCreateCompleteEvent',
    description:
      'Models the Entity Create Complete Event.  <p>  This is different than the entity.create event in that it will be sent after the entity has been created. This event cannot be made  transactional.',
  },
)

export type EntityCreateCompleteEvent = Static<typeof EntityCreateCompleteEventSchema>

export const EntityCreateEventSchema = Type.Object(
  { entity: Type.Optional(EntitySchema) },
  { ref: 'EntityCreateEvent', description: 'Models the Entity Create Event.' },
)

export type EntityCreateEvent = Static<typeof EntityCreateEventSchema>

export const EntityDeleteCompleteEventSchema = Type.Object(
  { entity: Type.Optional(EntitySchema) },
  {
    ref: 'EntityDeleteCompleteEvent',
    description:
      'Models the Entity Delete Complete Event.  <p>  This is different than the entity.delete event in that it will be sent after the entity has been deleted. This event cannot be made  transactional.',
  },
)

export type EntityDeleteCompleteEvent = Static<typeof EntityDeleteCompleteEventSchema>

export const EntityDeleteEventSchema = Type.Object(
  { entity: Type.Optional(EntitySchema) },
  { ref: 'EntityDeleteEvent', description: 'Models the Entity Delete Event.' },
)

export type EntityDeleteEvent = Static<typeof EntityDeleteEventSchema>

export const EntityGrantSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    entity: Type.Optional(EntitySchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    permissions: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    recipientEntityId: Type.Optional(Type.String({ format: 'uuid' })),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'EntityGrant', description: 'A grant for an entity to a user or another entity.' },
)

export type EntityGrant = Static<typeof EntityGrantSchema>

export const EntityGrantRequestSchema = Type.Object(
  { grant: Type.Optional(EntityGrantSchema) },
  { ref: 'EntityGrantRequest', description: 'Entity grant API request object.' },
)

export type EntityGrantRequest = Static<typeof EntityGrantRequestSchema>

export const EntityGrantResponseSchema = Type.Object(
  { grants: Type.Optional(Type.Array(EntityGrantSchema)), grant: Type.Optional(EntityGrantSchema) },
  { ref: 'EntityGrantResponse', description: 'Entity grant API response object.' },
)

export type EntityGrantResponse = Static<typeof EntityGrantResponseSchema>

export const EntityGrantSearchCriteriaSchema = Type.Object(
  {
    entityId: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'EntityGrantSearchCriteria', description: 'Search criteria for entity grants.' },
)

export type EntityGrantSearchCriteria = Static<typeof EntityGrantSearchCriteriaSchema>

export const EntityGrantSearchRequestSchema = Type.Object(
  { search: Type.Optional(EntityGrantSearchCriteriaSchema) },
  { ref: 'EntityGrantSearchRequest', description: 'Search request for entity grants.' },
)

export type EntityGrantSearchRequest = Static<typeof EntityGrantSearchRequestSchema>

export const EntityGrantSearchResponseSchema = Type.Object(
  { grants: Type.Optional(Type.Array(EntityGrantSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'EntityGrantSearchResponse', description: 'Search request for entity grants.' },
)

export type EntityGrantSearchResponse = Static<typeof EntityGrantSearchResponseSchema>

export const EntityRequestSchema = Type.Object(
  { entity: Type.Optional(EntitySchema) },
  { ref: 'EntityRequest', description: 'Entity API request object.' },
)

export type EntityRequest = Static<typeof EntityRequestSchema>

export const EntityResponseSchema = Type.Object(
  { entity: Type.Optional(EntitySchema) },
  { ref: 'EntityResponse', description: 'Entity API response object.' },
)

export type EntityResponse = Static<typeof EntityResponseSchema>

export const EntitySearchCriteriaSchema = Type.Object(
  {
    accurateTotal: Type.Optional(Type.Boolean()),
    ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    nextResults: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    queryString: Type.Optional(Type.String()),
    sortFields: Type.Optional(Type.Array(SortFieldSchema)),
  },
  {
    ref: 'EntitySearchCriteria',
    description:
      'This class is the entity query. It provides a build pattern as well as public fields for use on forms and in actions.',
  },
)

export type EntitySearchCriteria = Static<typeof EntitySearchCriteriaSchema>

export const EntitySearchRequestSchema = Type.Object(
  { search: Type.Optional(EntitySearchCriteriaSchema) },
  { ref: 'EntitySearchRequest', description: 'Search request for entities' },
)

export type EntitySearchRequest = Static<typeof EntitySearchRequestSchema>

export const EntitySearchResponseSchema = Type.Object(
  {
    entities: Type.Optional(Type.Array(EntitySchema)),
    nextResults: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'EntitySearchResponse', description: 'Search request for entities' },
)

export type EntitySearchResponse = Static<typeof EntitySearchResponseSchema>

export const EntityTypeRequestSchema = Type.Object(
  {
    entityType: Type.Optional(EntityTypeSchema),
    permission: Type.Optional(EntityTypePermissionSchema),
  },
  { ref: 'EntityTypeRequest', description: 'Entity Type API request object.' },
)

export type EntityTypeRequest = Static<typeof EntityTypeRequestSchema>

export const EntityTypeResponseSchema = Type.Object(
  {
    entityType: Type.Optional(EntityTypeSchema),
    entityTypes: Type.Optional(Type.Array(EntityTypeSchema)),
    permission: Type.Optional(EntityTypePermissionSchema),
  },
  { ref: 'EntityTypeResponse', description: 'Entity Type API response object.' },
)

export type EntityTypeResponse = Static<typeof EntityTypeResponseSchema>

export const EntityTypeSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'EntityTypeSearchCriteria', description: 'Search criteria for entity types.' },
)

export type EntityTypeSearchCriteria = Static<typeof EntityTypeSearchCriteriaSchema>

export const EntityTypeSearchRequestSchema = Type.Object(
  { search: Type.Optional(EntityTypeSearchCriteriaSchema) },
  { ref: 'EntityTypeSearchRequest', description: 'Search request for entity types.' },
)

export type EntityTypeSearchRequest = Static<typeof EntityTypeSearchRequestSchema>

export const EntityTypeSearchResponseSchema = Type.Object(
  {
    entityTypes: Type.Optional(Type.Array(EntityTypeSchema)),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'EntityTypeSearchResponse', description: 'Search response for entity types.' },
)

export type EntityTypeSearchResponse = Static<typeof EntityTypeSearchResponseSchema>

export const EntityUpdateCompleteEventSchema = Type.Object(
  { original: Type.Optional(EntitySchema), entity: Type.Optional(EntitySchema) },
  {
    ref: 'EntityUpdateCompleteEvent',
    description:
      'Models the Entity Update Complete Event.  <p>  This is different than the entity.update event in that it will be sent after the entity has been updated. This event cannot be made  transactional.',
  },
)

export type EntityUpdateCompleteEvent = Static<typeof EntityUpdateCompleteEventSchema>

export const EntityUpdateEventSchema = Type.Object(
  { original: Type.Optional(EntitySchema), entity: Type.Optional(EntitySchema) },
  { ref: 'EntityUpdateEvent', description: 'Models the Entity Update Event.' },
)

export type EntityUpdateEvent = Static<typeof EntityUpdateEventSchema>

export const EpicGamesApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'EpicGamesApplicationConfiguration', description: '' },
)

export type EpicGamesApplicationConfiguration = Static<
  typeof EpicGamesApplicationConfigurationSchema
>

export const EpicGamesIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), EpicGamesApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'EpicGamesIdentityProvider', description: 'Epic gaming login provider.' },
)

export type EpicGamesIdentityProvider = Static<typeof EpicGamesIdentityProviderSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    message: Type.Optional(Type.String()),
  },
  { ref: 'Error', description: 'Defines an error.' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorsSchema = Type.Object(
  {
    fieldErrors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorSchema))),
    generalErrors: Type.Optional(Type.Array(ErrorSchema)),
  },
  {
    ref: 'Errors',
    description:
      'Standard error domain object that can also be used as the response from an API call.',
  },
)

export type Errors = Static<typeof ErrorsSchema>

export const TransactionTypeSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('Any'),
    Type.Literal('SimpleMajority'),
    Type.Literal('SuperMajority'),
    Type.Literal('AbsoluteMajority'),
  ],
  {
    ref: 'TransactionType',
    description: 'The transaction types for Webhooks and other event systems within FusionAuth.',
  },
)

export type TransactionType = Static<typeof TransactionTypeSchema>

export const EventConfigurationDataSchema = Type.Object(
  { transactionType: Type.Optional(TransactionTypeSchema), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'EventConfigurationData' },
)

export type EventConfigurationData = Static<typeof EventConfigurationDataSchema>

export const EventConfigurationSchema = Type.Object(
  { events: Type.Optional(Type.Record(Type.String(), EventConfigurationDataSchema)) },
  { ref: 'EventConfiguration', description: '' },
)

export type EventConfiguration = Static<typeof EventConfigurationSchema>

export const EventLogTypeSchema = Type.Union(
  [Type.Literal('Information'), Type.Literal('Debug'), Type.Literal('Error')],
  { ref: 'EventLogType', description: 'Event Log Type' },
)

export type EventLogType = Static<typeof EventLogTypeSchema>

export const EventLogSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    message: Type.Optional(Type.String()),
    type: Type.Optional(EventLogTypeSchema),
  },
  {
    ref: 'EventLog',
    description:
      'Event log used internally by FusionAuth to help developers debug hooks, Webhooks, email templates, etc.',
  },
)

export type EventLog = Static<typeof EventLogSchema>

export const EventLogConfigurationSchema = Type.Object(
  { numberToRetain: Type.Optional(Type.Integer()) },
  { ref: 'EventLogConfiguration' },
)

export type EventLogConfiguration = Static<typeof EventLogConfigurationSchema>

export const EventLogCreateEventSchema = Type.Object(
  {
    eventLog: Type.Optional(EventLogSchema),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'EventLogCreateEvent',
    description: 'An Event "event" to indicate an event log was created.',
  },
)

export type EventLogCreateEvent = Static<typeof EventLogCreateEventSchema>

export const EventLogResponseSchema = Type.Object(
  { eventLog: Type.Optional(EventLogSchema) },
  { ref: 'EventLogResponse', description: 'Event log response.' },
)

export type EventLogResponse = Static<typeof EventLogResponseSchema>

export const EventLogSearchCriteriaSchema = Type.Object(
  {
    end: Type.Optional(ZonedDateTimeSchema),
    message: Type.Optional(Type.String()),
    start: Type.Optional(ZonedDateTimeSchema),
    type: Type.Optional(EventLogTypeSchema),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'EventLogSearchCriteria', description: 'Search criteria for the event log.' },
)

export type EventLogSearchCriteria = Static<typeof EventLogSearchCriteriaSchema>

export const EventLogSearchRequestSchema = Type.Object(
  { search: Type.Optional(EventLogSearchCriteriaSchema) },
  { ref: 'EventLogSearchRequest', description: '' },
)

export type EventLogSearchRequest = Static<typeof EventLogSearchRequestSchema>

export const EventLogSearchResponseSchema = Type.Object(
  { eventLogs: Type.Optional(Type.Array(EventLogSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'EventLogSearchResponse', description: 'Event log response.' },
)

export type EventLogSearchResponse = Static<typeof EventLogSearchResponseSchema>

export const EventRequestSchema = Type.Object(
  { event: Type.Optional(BaseEventSchema) },
  {
    ref: 'EventRequest',
    description:
      'Container for the event information. This is the JSON that is sent from FusionAuth to webhooks.',
  },
)

export type EventRequest = Static<typeof EventRequestSchema>

export const ExistingUserStrategySchema = Type.Union(
  [Type.Literal('mustExist'), Type.Literal('mustNotExist')],
  {
    ref: 'ExistingUserStrategy',
    description:
      'Represent the various statesexpectations of a user in the context of starting verification',
  },
)

export type ExistingUserStrategy = Static<typeof ExistingUserStrategySchema>

export const ExpandableRequestSchema = Type.Object(
  { expand: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ExpandableRequest', description: 'An expandable API request.' },
)

export type ExpandableRequest = Static<typeof ExpandableRequestSchema>

export const ExpandableResponseSchema = Type.Object(
  { expandable: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ExpandableResponse', description: 'An expandable API response.' },
)

export type ExpandableResponse = Static<typeof ExpandableResponseSchema>

export const ExpiryUnitSchema = Type.Union(
  [
    Type.Literal('MINUTES'),
    Type.Literal('HOURS'),
    Type.Literal('DAYS'),
    Type.Literal('WEEKS'),
    Type.Literal('MONTHS'),
    Type.Literal('YEARS'),
  ],
  { ref: 'ExpiryUnit', description: '' },
)

export type ExpiryUnit = Static<typeof ExpiryUnitSchema>

export const SecureGeneratorTypeSchema = Type.Union(
  [
    Type.Literal('randomDigits'),
    Type.Literal('randomBytes'),
    Type.Literal('randomAlpha'),
    Type.Literal('randomAlphaNumeric'),
  ],
  { ref: 'SecureGeneratorType', description: '' },
)

export type SecureGeneratorType = Static<typeof SecureGeneratorTypeSchema>

export const SecureGeneratorConfigurationSchema = Type.Object(
  { length: Type.Optional(Type.Integer()), type: Type.Optional(SecureGeneratorTypeSchema) },
  { ref: 'SecureGeneratorConfiguration', description: '' },
)

export type SecureGeneratorConfiguration = Static<typeof SecureGeneratorConfigurationSchema>

export const ExternalIdentifierConfigurationSchema = Type.Object(
  {
    authorizationGrantIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    changePasswordIdGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    changePasswordIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    deviceCodeTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    deviceUserCodeIdGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    emailVerificationIdGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    emailVerificationIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    emailVerificationOneTimeCodeGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    externalAuthenticationIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    identityProviderConnectionTestTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    loginIntentTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    oneTimePasswordTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    passwordlessLoginGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    passwordlessLoginOneTimeCodeGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    passwordlessLoginTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    pendingAccountLinkTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    phoneVerificationIdGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    phoneVerificationIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    phoneVerificationOneTimeCodeGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    registrationVerificationIdGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    registrationVerificationIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    registrationVerificationOneTimeCodeGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    rememberOAuthScopeConsentChoiceTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    samlv2AuthNRequestIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    setupPasswordIdGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    setupPasswordIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    trustTokenTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    twoFactorIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    twoFactorOneTimeCodeIdGenerator: Type.Optional(SecureGeneratorConfigurationSchema),
    twoFactorOneTimeCodeIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    twoFactorTrustIdTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    webAuthnAuthenticationChallengeTimeToLiveInSeconds: Type.Optional(Type.Integer()),
    webAuthnRegistrationChallengeTimeToLiveInSeconds: Type.Optional(Type.Integer()),
  },
  { ref: 'ExternalIdentifierConfiguration', description: '' },
)

export type ExternalIdentifierConfiguration = Static<typeof ExternalIdentifierConfigurationSchema>

export const ExternalJWTApplicationConfigurationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'ExternalJWTApplicationConfiguration', description: '' },
)

export type ExternalJWTApplicationConfiguration = Static<
  typeof ExternalJWTApplicationConfigurationSchema
>

export const IdentityProviderOauth2ConfigurationSchema = Type.Object(
  {
    authorization_endpoint: Type.Optional(Type.String()),
    clientAuthenticationMethod: Type.Optional(ClientAuthenticationMethodSchema),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    emailClaim: Type.Optional(Type.String()),
    emailVerifiedClaim: Type.Optional(Type.String()),
    issuer: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    token_endpoint: Type.Optional(Type.String()),
    uniqueIdClaim: Type.Optional(Type.String()),
    userinfo_endpoint: Type.Optional(Type.String()),
    usernameClaim: Type.Optional(Type.String()),
  },
  { ref: 'IdentityProviderOauth2Configuration', description: '' },
)

export type IdentityProviderOauth2Configuration = Static<
  typeof IdentityProviderOauth2ConfigurationSchema
>

export const ExternalJWTIdentityProviderSchema = Type.Object(
  {
    claimMap: Type.Optional(Type.Record(Type.String(), Type.String())),
    domains: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    defaultKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    headerKeyParameter: Type.Optional(Type.String()),
    oauth2: Type.Optional(IdentityProviderOauth2ConfigurationSchema),
    uniqueIdentityClaim: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), ExternalJWTApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'ExternalJWTIdentityProvider', description: 'External JWT-only identity provider.' },
)

export type ExternalJWTIdentityProvider = Static<typeof ExternalJWTIdentityProviderSchema>

export const FIPSSchema = Type.Object(
  {},
  {
    ref: 'FIPS',
    description:
      'Determines if FusionAuth is in FIPS mode based on the system property <code>fusionauth.fips.enabled<code>. This can only be enabled once and  should be enabled when the VM starts or as close to that point as possible.  <p>  Once this has been enabled, it cannot be disabled.  <p>  This also provides some helpers for FIPS things such as password length requirements.',
  },
)

export type FIPS = Static<typeof FIPSSchema>

export const IdentityProviderLoginMethodSchema = Type.Union(
  [Type.Literal('UsePopup'), Type.Literal('UseRedirect'), Type.Literal('UseVendorJavaScript')],
  { ref: 'IdentityProviderLoginMethod', description: '' },
)

export type IdentityProviderLoginMethod = Static<typeof IdentityProviderLoginMethodSchema>

export const FacebookApplicationConfigurationSchema = Type.Object(
  {
    appId: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    fields: Type.Optional(Type.String()),
    loginMethod: Type.Optional(IdentityProviderLoginMethodSchema),
    permissions: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'FacebookApplicationConfiguration', description: '' },
)

export type FacebookApplicationConfiguration = Static<typeof FacebookApplicationConfigurationSchema>

export const FacebookIdentityProviderSchema = Type.Object(
  {
    appId: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    fields: Type.Optional(Type.String()),
    loginMethod: Type.Optional(IdentityProviderLoginMethodSchema),
    permissions: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), FacebookApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'FacebookIdentityProvider', description: 'Facebook social login provider.' },
)

export type FacebookIdentityProvider = Static<typeof FacebookIdentityProviderSchema>

export const FailedAuthenticationActionCancelPolicySchema = Type.Object(
  { onPasswordReset: Type.Optional(Type.Boolean()) },
  {
    ref: 'FailedAuthenticationActionCancelPolicy',
    description:
      'A policy to configure if and when the user-action is canceled prior to the expiration of the action.',
  },
)

export type FailedAuthenticationActionCancelPolicy = Static<
  typeof FailedAuthenticationActionCancelPolicySchema
>

export const FailedAuthenticationConfigurationSchema = Type.Object(
  {
    actionCancelPolicy: Type.Optional(FailedAuthenticationActionCancelPolicySchema),
    actionDuration: Type.Optional(Type.Integer()),
    actionDurationUnit: Type.Optional(ExpiryUnitSchema),
    emailUser: Type.Optional(Type.Boolean()),
    resetCountInSeconds: Type.Optional(Type.Integer()),
    tooManyAttempts: Type.Optional(Type.Integer()),
    userActionId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'FailedAuthenticationConfiguration',
    description:
      'Configuration for the behavior of failed login attempts. This helps us protect against brute force password attacks.',
  },
)

export type FailedAuthenticationConfiguration = Static<
  typeof FailedAuthenticationConfigurationSchema
>

export const FamilyRoleSchema = Type.Union(
  [Type.Literal('Child'), Type.Literal('Teen'), Type.Literal('Adult')],
  { ref: 'FamilyRole' },
)

export type FamilyRole = Static<typeof FamilyRoleSchema>

export const FamilyMemberSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    owner: Type.Optional(Type.Boolean()),
    role: Type.Optional(FamilyRoleSchema),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'FamilyMember', description: 'Models a single family member.' },
)

export type FamilyMember = Static<typeof FamilyMemberSchema>

export const FamilySchema = Type.Object(
  {
    members: Type.Optional(Type.Array(FamilyMemberSchema)),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
  },
  { ref: 'Family', description: 'Models a family grouping of users.' },
)

export type Family = Static<typeof FamilySchema>

export const FamilyConfigurationSchema = Type.Object(
  {
    allowChildRegistrations: Type.Optional(Type.Boolean()),
    confirmChildEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    deleteOrphanedAccounts: Type.Optional(Type.Boolean()),
    deleteOrphanedAccountsDays: Type.Optional(Type.Integer()),
    familyRequestEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    maximumChildAge: Type.Optional(Type.Integer()),
    minimumOwnerAge: Type.Optional(Type.Integer()),
    parentEmailRequired: Type.Optional(Type.Boolean()),
    parentRegistrationEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'FamilyConfiguration', description: '' },
)

export type FamilyConfiguration = Static<typeof FamilyConfigurationSchema>

export const FamilyEmailRequestSchema = Type.Object(
  { parentEmail: Type.Optional(Type.String()) },
  {
    ref: 'FamilyEmailRequest',
    description: "API request for sending out family requests to parent's.",
  },
)

export type FamilyEmailRequest = Static<typeof FamilyEmailRequestSchema>

export const FamilyRequestSchema = Type.Object(
  { familyMember: Type.Optional(FamilyMemberSchema) },
  { ref: 'FamilyRequest', description: 'API request for managing families and members.' },
)

export type FamilyRequest = Static<typeof FamilyRequestSchema>

export const FamilyResponseSchema = Type.Object(
  { families: Type.Optional(Type.Array(FamilySchema)), family: Type.Optional(FamilySchema) },
  { ref: 'FamilyResponse', description: 'API response for managing families and members.' },
)

export type FamilyResponse = Static<typeof FamilyResponseSchema>

export const FaviconSchema = Type.Object(
  {
    href: Type.Optional(Type.String()),
    rel: Type.Optional(Type.String()),
    sizes: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Favicon', description: 'Components of a Favicon in an HTML {@code <head>} element.' },
)

export type Favicon = Static<typeof FaviconSchema>

export const ForgotPasswordRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    changePasswordId: Type.Optional(Type.String()),
    loginId: Type.Optional(Type.String()),
    loginIdTypes: Type.Optional(Type.Array(Type.String())),
    sendForgotPasswordEmail: Type.Optional(Type.Boolean()),
    sendForgotPasswordMessage: Type.Optional(Type.Boolean()),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    email: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'ForgotPasswordRequest', description: 'Forgot password request object.' },
)

export type ForgotPasswordRequest = Static<typeof ForgotPasswordRequestSchema>

export const ForgotPasswordResponseSchema = Type.Object(
  { changePasswordId: Type.Optional(Type.String()) },
  { ref: 'ForgotPasswordResponse', description: 'Forgot password response object.' },
)

export type ForgotPasswordResponse = Static<typeof ForgotPasswordResponseSchema>

export const FormStepTypeSchema = Type.Union(
  [Type.Literal('collectData'), Type.Literal('verifyEmail'), Type.Literal('verifyPhoneNumber')],
  {
    ref: 'FormStepType',
    description:
      'Denotes the type of form step. This is used to configure different behavior on form steps in the registration flow.',
  },
)

export type FormStepType = Static<typeof FormStepTypeSchema>

export const FormStepSchema = Type.Object(
  {
    fields: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    type: Type.Optional(FormStepTypeSchema),
  },
  { ref: 'FormStep', description: '' },
)

export type FormStep = Static<typeof FormStepSchema>

export const FormTypeSchema = Type.Union(
  [
    Type.Literal('registration'),
    Type.Literal('adminRegistration'),
    Type.Literal('adminUser'),
    Type.Literal('selfServiceUser'),
  ],
  { ref: 'FormType', description: '' },
)

export type FormType = Static<typeof FormTypeSchema>

export const FormSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    steps: Type.Optional(Type.Array(FormStepSchema)),
    type: Type.Optional(FormTypeSchema),
  },
  { ref: 'Form', description: '' },
)

export type Form = Static<typeof FormSchema>

export const FormControlSchema = Type.Union(
  [
    Type.Literal('checkbox'),
    Type.Literal('number'),
    Type.Literal('password'),
    Type.Literal('radio'),
    Type.Literal('select'),
    Type.Literal('textarea'),
    Type.Literal('text'),
  ],
  { ref: 'FormControl', description: '' },
)

export type FormControl = Static<typeof FormControlSchema>

export const FormDataTypeSchema = Type.Union(
  [
    Type.Literal('bool'),
    Type.Literal('consent'),
    Type.Literal('date'),
    Type.Literal('email'),
    Type.Literal('number'),
    Type.Literal('phoneNumber'),
    Type.Literal('string'),
  ],
  { ref: 'FormDataType', description: '' },
)

export type FormDataType = Static<typeof FormDataTypeSchema>

export const FormFieldValidatorSchema = Type.Object(
  { expression: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'FormFieldValidator', description: '' },
)

export type FormFieldValidator = Static<typeof FormFieldValidatorSchema>

export const FormFieldSchema = Type.Object(
  {
    confirm: Type.Optional(Type.Boolean()),
    consentId: Type.Optional(Type.String({ format: 'uuid' })),
    control: Type.Optional(FormControlSchema),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    key: Type.Optional(Type.String()),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(Type.String())),
    required: Type.Optional(Type.Boolean()),
    type: Type.Optional(FormDataTypeSchema),
    validator: Type.Optional(FormFieldValidatorSchema),
  },
  { ref: 'FormField', description: '' },
)

export type FormField = Static<typeof FormFieldSchema>

export const FormFieldAdminPolicySchema = Type.Union([Type.Literal('Edit'), Type.Literal('View')], {
  ref: 'FormFieldAdminPolicy',
  description: '',
})

export type FormFieldAdminPolicy = Static<typeof FormFieldAdminPolicySchema>

export const FormFieldRequestSchema = Type.Object(
  { field: Type.Optional(FormFieldSchema), fields: Type.Optional(Type.Array(FormFieldSchema)) },
  { ref: 'FormFieldRequest', description: 'The FormField API request object.' },
)

export type FormFieldRequest = Static<typeof FormFieldRequestSchema>

export const FormFieldResponseSchema = Type.Object(
  { field: Type.Optional(FormFieldSchema), fields: Type.Optional(Type.Array(FormFieldSchema)) },
  { ref: 'FormFieldResponse', description: 'Form field response.' },
)

export type FormFieldResponse = Static<typeof FormFieldResponseSchema>

export const FormRequestSchema = Type.Object(
  { form: Type.Optional(FormSchema) },
  { ref: 'FormRequest', description: 'Form response.' },
)

export type FormRequest = Static<typeof FormRequestSchema>

export const FormResponseSchema = Type.Object(
  { form: Type.Optional(FormSchema), forms: Type.Optional(Type.Array(FormSchema)) },
  { ref: 'FormResponse', description: 'Form response.' },
)

export type FormResponse = Static<typeof FormResponseSchema>

export const FusionAuthConnectorConfigurationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(ConnectorTypeSchema),
  },
  { ref: 'FusionAuthConnectorConfiguration', description: 'Models the FusionAuth connector.' },
)

export type FusionAuthConnectorConfiguration = Static<typeof FusionAuthConnectorConfigurationSchema>

export const HTTPHeadersSchema = Type.Object(
  {},
  { ref: 'HTTPHeaders', description: 'Type for webhook headers.' },
)

export type HTTPHeaders = Static<typeof HTTPHeadersSchema>

export const GenericConnectorConfigurationSchema = Type.Object(
  {
    authenticationURL: Type.Optional(Type.String()),
    connectTimeout: Type.Optional(Type.Integer()),
    headers: Type.Optional(HTTPHeadersSchema),
    httpAuthenticationPassword: Type.Optional(Type.String()),
    httpAuthenticationUsername: Type.Optional(Type.String()),
    readTimeout: Type.Optional(Type.Integer()),
    sslCertificateKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(ConnectorTypeSchema),
  },
  { ref: 'GenericConnectorConfiguration', description: 'Models a generic connector.' },
)

export type GenericConnectorConfiguration = Static<typeof GenericConnectorConfigurationSchema>

export const GenericMessengerConfigurationSchema = Type.Object(
  {
    connectTimeout: Type.Optional(Type.Integer()),
    headers: Type.Optional(HTTPHeadersSchema),
    httpAuthenticationPassword: Type.Optional(Type.String()),
    httpAuthenticationUsername: Type.Optional(Type.String()),
    readTimeout: Type.Optional(Type.Integer()),
    sslCertificate: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    messageTypes: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    name: Type.Optional(Type.String()),
    transport: Type.Optional(Type.String()),
    type: Type.Optional(MessengerTypeSchema),
  },
  { ref: 'GenericMessengerConfiguration', description: '' },
)

export type GenericMessengerConfiguration = Static<typeof GenericMessengerConfigurationSchema>

export const GoogleIdentityProviderPropertiesSchema = Type.Object(
  { api: Type.Optional(Type.String()), button: Type.Optional(Type.String()) },
  {
    ref: 'GoogleIdentityProviderProperties',
    description: 'Google social login provider parameters.',
  },
)

export type GoogleIdentityProviderProperties = Static<typeof GoogleIdentityProviderPropertiesSchema>

export const GoogleApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    loginMethod: Type.Optional(IdentityProviderLoginMethodSchema),
    properties: Type.Optional(GoogleIdentityProviderPropertiesSchema),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'GoogleApplicationConfiguration', description: '' },
)

export type GoogleApplicationConfiguration = Static<typeof GoogleApplicationConfigurationSchema>

export const GoogleIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    loginMethod: Type.Optional(IdentityProviderLoginMethodSchema),
    properties: Type.Optional(GoogleIdentityProviderPropertiesSchema),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), GoogleApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'GoogleIdentityProvider', description: 'Google social login provider.' },
)

export type GoogleIdentityProvider = Static<typeof GoogleIdentityProviderSchema>

export const GrantTypeSchema = Type.Union(
  [
    Type.Literal('authorization_code'),
    Type.Literal('implicit'),
    Type.Literal('password'),
    Type.Literal('client_credentials'),
    Type.Literal('token_exchange'),
    Type.Literal('refresh_token'),
    Type.Literal('unknown'),
    Type.Literal('device_code'),
  ],
  {
    ref: 'GrantType',
    description:
      'Authorization Grant types as defined by the <a href="https:tools.ietf.orghtmlrfc6749">OAuth 2.0 Authorization  Framework - RFC 6749<a>.  <p>  Specific names as defined by <a href="https:tools.ietf.orghtmlrfc7591#section-4.1">  OAuth 2.0 Dynamic Client Registration Protocol - RFC 7591 Section 4.1<a>',
  },
)

export type GrantType = Static<typeof GrantTypeSchema>

export const GrantedSchema = Type.Object(
  {
    aud: Type.Optional(Type.Array(Type.String())),
    expires_in: Type.Optional(Type.Integer()),
    scope: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Granted' },
)

export type Granted = Static<typeof GrantedSchema>

export const GroupCreateCompleteEventSchema = Type.Object(
  { group: Type.Optional(GroupSchema) },
  { ref: 'GroupCreateCompleteEvent', description: 'Models the Group Created Event.' },
)

export type GroupCreateCompleteEvent = Static<typeof GroupCreateCompleteEventSchema>

export const GroupCreateEventSchema = Type.Object(
  { group: Type.Optional(GroupSchema) },
  { ref: 'GroupCreateEvent', description: 'Models the Group Create Event.' },
)

export type GroupCreateEvent = Static<typeof GroupCreateEventSchema>

export const GroupDeleteCompleteEventSchema = Type.Object(
  { group: Type.Optional(GroupSchema) },
  { ref: 'GroupDeleteCompleteEvent', description: 'Models the Group Create Complete Event.' },
)

export type GroupDeleteCompleteEvent = Static<typeof GroupDeleteCompleteEventSchema>

export const GroupDeleteEventSchema = Type.Object(
  { group: Type.Optional(GroupSchema) },
  { ref: 'GroupDeleteEvent', description: 'Models the Group Delete Event.' },
)

export type GroupDeleteEvent = Static<typeof GroupDeleteEventSchema>

export const GroupMemberAddCompleteEventSchema = Type.Object(
  { members: Type.Optional(Type.Array(GroupMemberSchema)), group: Type.Optional(GroupSchema) },
  {
    ref: 'GroupMemberAddCompleteEvent',
    description: 'Models the Group Member Add Complete Event.',
  },
)

export type GroupMemberAddCompleteEvent = Static<typeof GroupMemberAddCompleteEventSchema>

export const GroupMemberAddEventSchema = Type.Object(
  { members: Type.Optional(Type.Array(GroupMemberSchema)), group: Type.Optional(GroupSchema) },
  { ref: 'GroupMemberAddEvent', description: 'Models the Group Member Add Event.' },
)

export type GroupMemberAddEvent = Static<typeof GroupMemberAddEventSchema>

export const GroupMemberRemoveCompleteEventSchema = Type.Object(
  { members: Type.Optional(Type.Array(GroupMemberSchema)), group: Type.Optional(GroupSchema) },
  {
    ref: 'GroupMemberRemoveCompleteEvent',
    description: 'Models the Group Member Remove Complete Event.',
  },
)

export type GroupMemberRemoveCompleteEvent = Static<typeof GroupMemberRemoveCompleteEventSchema>

export const GroupMemberRemoveEventSchema = Type.Object(
  { members: Type.Optional(Type.Array(GroupMemberSchema)), group: Type.Optional(GroupSchema) },
  { ref: 'GroupMemberRemoveEvent', description: 'Models the Group Member Remove Event.' },
)

export type GroupMemberRemoveEvent = Static<typeof GroupMemberRemoveEventSchema>

export const GroupMemberSearchCriteriaSchema = Type.Object(
  {
    groupId: Type.Optional(Type.String({ format: 'uuid' })),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'GroupMemberSearchCriteria', description: 'Search criteria for Group Members' },
)

export type GroupMemberSearchCriteria = Static<typeof GroupMemberSearchCriteriaSchema>

export const GroupMemberSearchRequestSchema = Type.Object(
  { search: Type.Optional(GroupMemberSearchCriteriaSchema) },
  { ref: 'GroupMemberSearchRequest', description: 'Search request for Group Members.' },
)

export type GroupMemberSearchRequest = Static<typeof GroupMemberSearchRequestSchema>

export const GroupMemberSearchResponseSchema = Type.Object(
  { members: Type.Optional(Type.Array(GroupMemberSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'GroupMemberSearchResponse', description: 'Search response for Group Members' },
)

export type GroupMemberSearchResponse = Static<typeof GroupMemberSearchResponseSchema>

export const GroupMemberUpdateCompleteEventSchema = Type.Object(
  { members: Type.Optional(Type.Array(GroupMemberSchema)), group: Type.Optional(GroupSchema) },
  {
    ref: 'GroupMemberUpdateCompleteEvent',
    description: 'Models the Group Member Update Complete Event.',
  },
)

export type GroupMemberUpdateCompleteEvent = Static<typeof GroupMemberUpdateCompleteEventSchema>

export const GroupMemberUpdateEventSchema = Type.Object(
  { members: Type.Optional(Type.Array(GroupMemberSchema)), group: Type.Optional(GroupSchema) },
  { ref: 'GroupMemberUpdateEvent', description: 'Models the Group Member Update Event.' },
)

export type GroupMemberUpdateEvent = Static<typeof GroupMemberUpdateEventSchema>

export const GroupRequestSchema = Type.Object(
  {
    group: Type.Optional(GroupSchema),
    roleIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'GroupRequest', description: 'Group API request object.' },
)

export type GroupRequest = Static<typeof GroupRequestSchema>

export const GroupResponseSchema = Type.Object(
  { group: Type.Optional(GroupSchema), groups: Type.Optional(Type.Array(GroupSchema)) },
  { ref: 'GroupResponse', description: 'Group API response object.' },
)

export type GroupResponse = Static<typeof GroupResponseSchema>

export const GroupSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'GroupSearchCriteria', description: 'Search criteria for Groups' },
)

export type GroupSearchCriteria = Static<typeof GroupSearchCriteriaSchema>

export const GroupSearchRequestSchema = Type.Object(
  { search: Type.Optional(GroupSearchCriteriaSchema) },
  { ref: 'GroupSearchRequest', description: 'Search request for Groups.' },
)

export type GroupSearchRequest = Static<typeof GroupSearchRequestSchema>

export const GroupSearchResponseSchema = Type.Object(
  { groups: Type.Optional(Type.Array(GroupSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'GroupSearchResponse', description: 'Search response for Groups' },
)

export type GroupSearchResponse = Static<typeof GroupSearchResponseSchema>

export const GroupUpdateCompleteEventSchema = Type.Object(
  { original: Type.Optional(GroupSchema), group: Type.Optional(GroupSchema) },
  { ref: 'GroupUpdateCompleteEvent', description: 'Models the Group Update Complete Event.' },
)

export type GroupUpdateCompleteEvent = Static<typeof GroupUpdateCompleteEventSchema>

export const GroupUpdateEventSchema = Type.Object(
  { original: Type.Optional(GroupSchema), group: Type.Optional(GroupSchema) },
  { ref: 'GroupUpdateEvent', description: 'Models the Group Update Event.' },
)

export type GroupUpdateEvent = Static<typeof GroupUpdateEventSchema>

export const HYPRApplicationConfigurationSchema = Type.Object(
  {
    relyingPartyApplicationId: Type.Optional(Type.String()),
    relyingPartyURL: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'HYPRApplicationConfiguration', description: '' },
)

export type HYPRApplicationConfiguration = Static<typeof HYPRApplicationConfigurationSchema>

export const HYPRIdentityProviderSchema = Type.Object(
  {
    relyingPartyApplicationId: Type.Optional(Type.String()),
    relyingPartyURL: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), HYPRApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'HYPRIdentityProvider', description: '' },
)

export type HYPRIdentityProvider = Static<typeof HYPRIdentityProviderSchema>

export const IPAccessControlEntryActionSchema = Type.Union(
  [Type.Literal('Allow'), Type.Literal('Block')],
  { ref: 'IPAccessControlEntryAction', description: '' },
)

export type IPAccessControlEntryAction = Static<typeof IPAccessControlEntryActionSchema>

export const IPAccessControlEntrySchema = Type.Object(
  {
    action: Type.Optional(IPAccessControlEntryActionSchema),
    endIPAddress: Type.Optional(Type.String()),
    startIPAddress: Type.Optional(Type.String()),
  },
  { ref: 'IPAccessControlEntry', description: '' },
)

export type IPAccessControlEntry = Static<typeof IPAccessControlEntrySchema>

export const IPAccessControlListSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    entries: Type.Optional(Type.Array(IPAccessControlEntrySchema)),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'IPAccessControlList', description: '' },
)

export type IPAccessControlList = Static<typeof IPAccessControlListSchema>

export const IPAccessControlListRequestSchema = Type.Object(
  { ipAccessControlList: Type.Optional(IPAccessControlListSchema) },
  { ref: 'IPAccessControlListRequest', description: '' },
)

export type IPAccessControlListRequest = Static<typeof IPAccessControlListRequestSchema>

export const IPAccessControlListResponseSchema = Type.Object(
  {
    ipAccessControlList: Type.Optional(IPAccessControlListSchema),
    ipAccessControlLists: Type.Optional(Type.Array(IPAccessControlListSchema)),
  },
  { ref: 'IPAccessControlListResponse', description: '' },
)

export type IPAccessControlListResponse = Static<typeof IPAccessControlListResponseSchema>

export const IPAccessControlListSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'IPAccessControlListSearchCriteria', description: '' },
)

export type IPAccessControlListSearchCriteria = Static<
  typeof IPAccessControlListSearchCriteriaSchema
>

export const IPAccessControlListSearchRequestSchema = Type.Object(
  { search: Type.Optional(IPAccessControlListSearchCriteriaSchema) },
  { ref: 'IPAccessControlListSearchRequest', description: 'Search request for IP ACLs .' },
)

export type IPAccessControlListSearchRequest = Static<typeof IPAccessControlListSearchRequestSchema>

export const IPAccessControlListSearchResponseSchema = Type.Object(
  {
    ipAccessControlLists: Type.Optional(Type.Array(IPAccessControlListSchema)),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'IPAccessControlListSearchResponse', description: '' },
)

export type IPAccessControlListSearchResponse = Static<
  typeof IPAccessControlListSearchResponseSchema
>

export const IdentityInfoSchema = Type.Object(
  { type: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'IdentityInfo' },
)

export type IdentityInfo = Static<typeof IdentityInfoSchema>

export const IdentityProviderConnectionTestRequestSchema = Type.Object(
  {
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'IdentityProviderConnectionTestRequest',
    description: 'A request for interacting with the identity provider connection test API',
  },
)

export type IdentityProviderConnectionTestRequest = Static<
  typeof IdentityProviderConnectionTestRequestSchema
>

export const IdentityProviderLoginStepSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    success: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'IdentityProviderLoginStep' },
)

export type IdentityProviderLoginStep = Static<typeof IdentityProviderLoginStepSchema>

export const IdentityProviderConnectionTestResultSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderUserId: Type.Optional(Type.String()),
    startInstant: Type.Optional(ZonedDateTimeSchema),
    steps: Type.Optional(Type.Array(IdentityProviderLoginStepSchema)),
    success: Type.Optional(Type.Boolean()),
    username: Type.Optional(Type.String()),
  },
  {
    ref: 'IdentityProviderConnectionTestResult',
    description: 'The results of an identity provider connection test.',
  },
)

export type IdentityProviderConnectionTestResult = Static<
  typeof IdentityProviderConnectionTestResultSchema
>

export const IdentityProviderConnectionTestResponseSchema = Type.Object(
  {
    connectionTestId: Type.Optional(Type.String()),
    result: Type.Optional(IdentityProviderConnectionTestResultSchema),
  },
  {
    ref: 'IdentityProviderConnectionTestResponse',
    description: 'A response for the identity provider connection test API',
  },
)

export type IdentityProviderConnectionTestResponse = Static<
  typeof IdentityProviderConnectionTestResponseSchema
>

export const IdentityProviderDetailsSchema = Type.Object(
  {
    applicationIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    idpEndpoint: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    oauth2: Type.Optional(IdentityProviderOauth2ConfigurationSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'IdentityProviderDetails' },
)

export type IdentityProviderDetails = Static<typeof IdentityProviderDetailsSchema>

export const LinkedInApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'LinkedInApplicationConfiguration', description: '' },
)

export type LinkedInApplicationConfiguration = Static<typeof LinkedInApplicationConfigurationSchema>

export const LinkedInIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), LinkedInApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'LinkedInIdentityProvider', description: '' },
)

export type LinkedInIdentityProvider = Static<typeof LinkedInIdentityProviderSchema>

export const NintendoApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    emailClaim: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    uniqueIdClaim: Type.Optional(Type.String()),
    usernameClaim: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'NintendoApplicationConfiguration', description: '' },
)

export type NintendoApplicationConfiguration = Static<typeof NintendoApplicationConfigurationSchema>

export const NintendoIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    emailClaim: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    uniqueIdClaim: Type.Optional(Type.String()),
    usernameClaim: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), NintendoApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'NintendoIdentityProvider', description: 'Nintendo gaming login provider.' },
)

export type NintendoIdentityProvider = Static<typeof NintendoIdentityProviderSchema>

export const OpenIdConnectApplicationConfigurationSchema = Type.Object(
  {
    buttonImageURL: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    oauth2: Type.Optional(IdentityProviderOauth2ConfigurationSchema),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'OpenIdConnectApplicationConfiguration', description: '' },
)

export type OpenIdConnectApplicationConfiguration = Static<
  typeof OpenIdConnectApplicationConfigurationSchema
>

export const OpenIdConnectIdentityProviderSchema = Type.Object(
  {
    domains: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    buttonImageURL: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    oauth2: Type.Optional(IdentityProviderOauth2ConfigurationSchema),
    postRequest: Type.Optional(Type.Boolean()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), OpenIdConnectApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'OpenIdConnectIdentityProvider', description: '' },
)

export type OpenIdConnectIdentityProvider = Static<typeof OpenIdConnectIdentityProviderSchema>

export const SAMLv2AssertionDecryptionConfigurationSchema = Type.Object(
  {
    keyTransportDecryptionKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'SAMLv2AssertionDecryptionConfiguration',
    description: 'Configuration for encrypted assertions when acting as SAML Service Provider',
  },
)

export type SAMLv2AssertionDecryptionConfiguration = Static<
  typeof SAMLv2AssertionDecryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedIdentityProviderSchema = Type.Object(
  {
    issuer: Type.Optional(Type.String()),
    assertionDecryptionConfiguration: Type.Optional(SAMLv2AssertionDecryptionConfigurationSchema),
    emailClaim: Type.Optional(Type.String()),
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    uniqueIdClaim: Type.Optional(Type.String()),
    useNameIdForEmail: Type.Optional(Type.Boolean()),
    usernameClaim: Type.Optional(Type.String()),
  },
  {
    ref: 'SAMLv2IdPInitiatedIdentityProvider',
    description: 'SAML v2 IdP Initiated identity provider configuration.',
  },
)

export type SAMLv2IdPInitiatedIdentityProvider = Static<
  typeof SAMLv2IdPInitiatedIdentityProviderSchema
>

export const SAMLv2DestinationAssertionPolicySchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled'), Type.Literal('AllowAlternates')],
  { ref: 'SAMLv2DestinationAssertionPolicy', description: '' },
)

export type SAMLv2DestinationAssertionPolicy = Static<typeof SAMLv2DestinationAssertionPolicySchema>

export const SAMLv2DestinationAssertionConfigurationSchema = Type.Object(
  {
    alternates: Type.Optional(Type.Array(Type.String())),
    policy: Type.Optional(SAMLv2DestinationAssertionPolicySchema),
  },
  { ref: 'SAMLv2DestinationAssertionConfiguration', description: '' },
)

export type SAMLv2DestinationAssertionConfiguration = Static<
  typeof SAMLv2DestinationAssertionConfigurationSchema
>

export const SAMLv2AssertionConfigurationSchema = Type.Object(
  { destination: Type.Optional(SAMLv2DestinationAssertionConfigurationSchema) },
  { ref: 'SAMLv2AssertionConfiguration', description: '' },
)

export type SAMLv2AssertionConfiguration = Static<typeof SAMLv2AssertionConfigurationSchema>

export const SAMLv2IdpInitiatedConfigurationSchema = Type.Object(
  { issuer: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  {
    ref: 'SAMLv2IdpInitiatedConfiguration',
    description: 'Config for regular SAML IDP configurations that support IdP initiated requests',
  },
)

export type SAMLv2IdpInitiatedConfiguration = Static<typeof SAMLv2IdpInitiatedConfigurationSchema>

export const SAMLv2IdentityProviderSchema = Type.Object(
  {
    domains: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    assertionConfiguration: Type.Optional(SAMLv2AssertionConfigurationSchema),
    buttonImageURL: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    idpEndpoint: Type.Optional(Type.String()),
    idpInitiatedConfiguration: Type.Optional(SAMLv2IdpInitiatedConfigurationSchema),
    issuer: Type.Optional(Type.String()),
    loginHintConfiguration: Type.Optional(LoginHintConfigurationSchema),
    nameIdFormat: Type.Optional(Type.String()),
    postRequest: Type.Optional(Type.Boolean()),
    requestSigningKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    signRequest: Type.Optional(Type.Boolean()),
    xmlSignatureC14nMethod: Type.Optional(CanonicalizationMethodSchema),
    assertionDecryptionConfiguration: Type.Optional(SAMLv2AssertionDecryptionConfigurationSchema),
    emailClaim: Type.Optional(Type.String()),
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationKeyIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    uniqueIdClaim: Type.Optional(Type.String()),
    useNameIdForEmail: Type.Optional(Type.Boolean()),
    usernameClaim: Type.Optional(Type.String()),
  },
  { ref: 'SAMLv2IdentityProvider', description: 'SAML v2 identity provider configuration.' },
)

export type SAMLv2IdentityProvider = Static<typeof SAMLv2IdentityProviderSchema>

export const SonyPSNApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'SonyPSNApplicationConfiguration', description: '' },
)

export type SonyPSNApplicationConfiguration = Static<typeof SonyPSNApplicationConfigurationSchema>

export const SonyPSNIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), SonyPSNApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'SonyPSNIdentityProvider', description: 'SonyPSN gaming login provider.' },
)

export type SonyPSNIdentityProvider = Static<typeof SonyPSNIdentityProviderSchema>

export const SteamAPIModeSchema = Type.Union([Type.Literal('Public'), Type.Literal('Partner')], {
  ref: 'SteamAPIMode',
  description: 'Steam API modes.',
})

export type SteamAPIMode = Static<typeof SteamAPIModeSchema>

export const SteamApplicationConfigurationSchema = Type.Object(
  {
    apiMode: Type.Optional(SteamAPIModeSchema),
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    webAPIKey: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'SteamApplicationConfiguration', description: '' },
)

export type SteamApplicationConfiguration = Static<typeof SteamApplicationConfigurationSchema>

export const SteamIdentityProviderSchema = Type.Object(
  {
    apiMode: Type.Optional(SteamAPIModeSchema),
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    webAPIKey: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), SteamApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'SteamIdentityProvider', description: 'Steam gaming login provider.' },
)

export type SteamIdentityProvider = Static<typeof SteamIdentityProviderSchema>

export const TwitchApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'TwitchApplicationConfiguration', description: '' },
)

export type TwitchApplicationConfiguration = Static<typeof TwitchApplicationConfigurationSchema>

export const TwitchIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), TwitchApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'TwitchIdentityProvider', description: 'Twitch gaming login provider.' },
)

export type TwitchIdentityProvider = Static<typeof TwitchIdentityProviderSchema>

export const TwitterApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    consumerKey: Type.Optional(Type.String()),
    consumerSecret: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'TwitterApplicationConfiguration', description: '' },
)

export type TwitterApplicationConfiguration = Static<typeof TwitterApplicationConfigurationSchema>

export const TwitterIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    consumerKey: Type.Optional(Type.String()),
    consumerSecret: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), TwitterApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'TwitterIdentityProvider', description: 'Twitter social login provider.' },
)

export type TwitterIdentityProvider = Static<typeof TwitterIdentityProviderSchema>

export const XboxApplicationConfigurationSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'XboxApplicationConfiguration', description: '' },
)

export type XboxApplicationConfiguration = Static<typeof XboxApplicationConfigurationSchema>

export const XboxIdentityProviderSchema = Type.Object(
  {
    buttonText: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationConfiguration: Type.Optional(
      Type.Record(Type.String(), XboxApplicationConfigurationSchema),
    ),
    attributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: Type.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantConfiguration: Type.Optional(
      Type.Record(Type.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
  },
  { ref: 'XboxIdentityProvider', description: 'Xbox gaming login provider.' },
)

export type XboxIdentityProvider = Static<typeof XboxIdentityProviderSchema>

export const IdentityProviderFieldSchema = Type.Union(
  [
    Type.Intersect([AppleIdentityProviderSchema, Type.Object({ type: Type.Literal('Apple') })]),
    Type.Intersect([
      EpicGamesIdentityProviderSchema,
      Type.Object({ type: Type.Literal('EpicGames') }),
    ]),
    Type.Intersect([
      ExternalJWTIdentityProviderSchema,
      Type.Object({ type: Type.Literal('ExternalJWT') }),
    ]),
    Type.Intersect([
      FacebookIdentityProviderSchema,
      Type.Object({ type: Type.Literal('Facebook') }),
    ]),
    Type.Intersect([GoogleIdentityProviderSchema, Type.Object({ type: Type.Literal('Google') })]),
    Type.Intersect([HYPRIdentityProviderSchema, Type.Object({ type: Type.Literal('HYPR') })]),
    Type.Intersect([
      LinkedInIdentityProviderSchema,
      Type.Object({ type: Type.Literal('LinkedIn') }),
    ]),
    Type.Intersect([
      NintendoIdentityProviderSchema,
      Type.Object({ type: Type.Literal('Nintendo') }),
    ]),
    Type.Intersect([
      OpenIdConnectIdentityProviderSchema,
      Type.Object({ type: Type.Literal('OpenIdConnect') }),
    ]),
    Type.Intersect([
      SAMLv2IdPInitiatedIdentityProviderSchema,
      Type.Object({ type: Type.Literal('SAMLv2IdPInitiated') }),
    ]),
    Type.Intersect([SAMLv2IdentityProviderSchema, Type.Object({ type: Type.Literal('SAMLv2') })]),
    Type.Intersect([SonyPSNIdentityProviderSchema, Type.Object({ type: Type.Literal('SonyPSN') })]),
    Type.Intersect([SteamIdentityProviderSchema, Type.Object({ type: Type.Literal('Steam') })]),
    Type.Intersect([TwitchIdentityProviderSchema, Type.Object({ type: Type.Literal('Twitch') })]),
    Type.Intersect([TwitterIdentityProviderSchema, Type.Object({ type: Type.Literal('Twitter') })]),
    Type.Intersect([XboxIdentityProviderSchema, Type.Object({ type: Type.Literal('Xbox') })]),
  ],
  { ref: 'IdentityProviderField' },
)

export type IdentityProviderField = Static<typeof IdentityProviderFieldSchema>

export const IdentityProviderLinkRequestSchema = Type.Object(
  {
    identityProviderLink: Type.Optional(IdentityProviderLinkSchema),
    pendingIdPLinkId: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'IdentityProviderLinkRequest', description: '' },
)

export type IdentityProviderLinkRequest = Static<typeof IdentityProviderLinkRequestSchema>

export const IdentityProviderLinkResponseSchema = Type.Object(
  {
    identityProviderLink: Type.Optional(IdentityProviderLinkSchema),
    identityProviderLinks: Type.Optional(Type.Array(IdentityProviderLinkSchema)),
  },
  { ref: 'IdentityProviderLinkResponse', description: '' },
)

export type IdentityProviderLinkResponse = Static<typeof IdentityProviderLinkResponseSchema>

export const IdentityProviderLoginRequestSchema = Type.Object(
  {
    connectionTestId: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.String())),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    noLink: Type.Optional(Type.Boolean()),
    encodedJWT: Type.Optional(Type.String()),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'IdentityProviderLoginRequest',
    description:
      'Login API request object used for login to third-party systems (i.e. Login with Facebook).',
  },
)

export type IdentityProviderLoginRequest = Static<typeof IdentityProviderLoginRequestSchema>

export const IdentityProviderPendingLinkResponseSchema = Type.Object(
  {
    identityProviderTenantConfiguration: Type.Optional(IdentityProviderTenantConfigurationSchema),
    linkCount: Type.Optional(Type.Integer()),
    pendingIdPLink: Type.Optional(PendingIdPLinkSchema),
  },
  { ref: 'IdentityProviderPendingLinkResponse', description: '' },
)

export type IdentityProviderPendingLinkResponse = Static<
  typeof IdentityProviderPendingLinkResponseSchema
>

export const IdentityProviderRequestSchema = Type.Object(
  { identityProvider: Type.Optional(IdentityProviderFieldSchema) },
  { ref: 'IdentityProviderRequest', description: '' },
)

export type IdentityProviderRequest = Static<typeof IdentityProviderRequestSchema>

export const IdentityProviderResponseSchema = Type.Object(
  {
    identityProvider: Type.Optional(IdentityProviderFieldSchema),
    identityProviders: Type.Optional(Type.Array(IdentityProviderFieldSchema)),
  },
  { ref: 'IdentityProviderResponse', description: '' },
)

export type IdentityProviderResponse = Static<typeof IdentityProviderResponseSchema>

export const IdentityProviderSearchCriteriaSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(IdentityProviderTypeSchema),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'IdentityProviderSearchCriteria', description: 'Search criteria for Identity Providers.' },
)

export type IdentityProviderSearchCriteria = Static<typeof IdentityProviderSearchCriteriaSchema>

export const IdentityProviderSearchRequestSchema = Type.Object(
  { search: Type.Optional(IdentityProviderSearchCriteriaSchema) },
  { ref: 'IdentityProviderSearchRequest', description: 'Search request for Identity Providers' },
)

export type IdentityProviderSearchRequest = Static<typeof IdentityProviderSearchRequestSchema>

export const IdentityProviderSearchResponseSchema = Type.Object(
  {
    identityProviders: Type.Optional(Type.Array(IdentityProviderFieldSchema)),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'IdentityProviderSearchResponse', description: 'Identity Provider response.' },
)

export type IdentityProviderSearchResponse = Static<typeof IdentityProviderSearchResponseSchema>

export const IdentityProviderStartLoginRequestSchema = Type.Object(
  {
    connectionTestId: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.String())),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    loginId: Type.Optional(Type.String()),
    loginIdTypes: Type.Optional(Type.Array(Type.String())),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
  },
  { ref: 'IdentityProviderStartLoginRequest', description: '' },
)

export type IdentityProviderStartLoginRequest = Static<
  typeof IdentityProviderStartLoginRequestSchema
>

export const IdentityProviderStartLoginResponseSchema = Type.Object(
  { code: Type.Optional(Type.String()) },
  { ref: 'IdentityProviderStartLoginResponse', description: '' },
)

export type IdentityProviderStartLoginResponse = Static<
  typeof IdentityProviderStartLoginResponseSchema
>

export const ImportRequestSchema = Type.Object(
  {
    encryptionScheme: Type.Optional(Type.String()),
    factor: Type.Optional(Type.Integer()),
    users: Type.Optional(Type.Array(UserSchema)),
    validateDbConstraints: Type.Optional(Type.Boolean()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'ImportRequest', description: 'Import request.' },
)

export type ImportRequest = Static<typeof ImportRequestSchema>

export const InstanceEventSchema = Type.Object(
  {},
  {
    ref: 'InstanceEvent',
    description:
      'A marker interface indicating this event is not scoped to a tenant and will be sent to all webhooks.',
  },
)

export type InstanceEvent = Static<typeof InstanceEventSchema>

export const KafkaConfigurationSchema = Type.Object(
  {
    defaultTopic: Type.Optional(Type.String()),
    producer: Type.Optional(Type.Record(Type.String(), Type.String())),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'KafkaConfiguration', description: '' },
)

export type KafkaConfiguration = Static<typeof KafkaConfigurationSchema>

export const IntegrationsSchema = Type.Object(
  {
    cleanspeak: Type.Optional(CleanSpeakConfigurationSchema),
    kafka: Type.Optional(KafkaConfigurationSchema),
  },
  { ref: 'Integrations', description: 'Available Integrations' },
)

export type Integrations = Static<typeof IntegrationsSchema>

export const IntegrationRequestSchema = Type.Object(
  { integrations: Type.Optional(IntegrationsSchema) },
  { ref: 'IntegrationRequest', description: 'The Integration Request' },
)

export type IntegrationRequest = Static<typeof IntegrationRequestSchema>

export const IntegrationResponseSchema = Type.Object(
  { integrations: Type.Optional(IntegrationsSchema) },
  { ref: 'IntegrationResponse', description: 'The Integration Response' },
)

export type IntegrationResponse = Static<typeof IntegrationResponseSchema>

export const IntrospectResponseSchema = Type.Object(
  {},
  { ref: 'IntrospectResponse', description: '' },
)

export type IntrospectResponse = Static<typeof IntrospectResponseSchema>

export const IssueResponseSchema = Type.Object(
  { refreshToken: Type.Optional(Type.String()), token: Type.Optional(Type.String()) },
  { ref: 'IssueResponse', description: '' },
)

export type IssueResponse = Static<typeof IssueResponseSchema>

export const TokenExchangeDelegationSemanticsSchema = Type.Union(
  [Type.Literal('DELEGATION'), Type.Literal('IMPERSONATION')],
  {
    ref: 'TokenExchangeDelegationSemantics',
    description:
      'The delegation semantics applied to the issued token. These are RFC 8693 terms.  FusionAuth does not support token exchange impersonation.',
  },
)

export type TokenExchangeDelegationSemantics = Static<typeof TokenExchangeDelegationSemanticsSchema>

export const IssuedTokenInfoSchema = Type.Object(
  {
    delegationSemantics: Type.Optional(TokenExchangeDelegationSemanticsSchema),
    grantedAudience: Type.Optional(Type.Array(Type.String())),
    grantedScope: Type.Optional(Type.String()),
    jti: Type.Optional(Type.String()),
  },
  {
    ref: 'IssuedTokenInfo',
    description: 'Nested structure for issued token information in the webhook payload.',
  },
)

export type IssuedTokenInfo = Static<typeof IssuedTokenInfoSchema>

export const KeyTypeSchema = Type.Union(
  [
    Type.Literal('EC'),
    Type.Literal('RSA'),
    Type.Literal('HMAC'),
    Type.Literal('OKP'),
    Type.Literal('Secret'),
  ],
  { ref: 'KeyType' },
)

export type KeyType = Static<typeof KeyTypeSchema>

export const JSONWebKeySchema = Type.Object(
  {
    alg: Type.Optional(AlgorithmSchema),
    crv: Type.Optional(Type.String()),
    d: Type.Optional(Type.String()),
    dp: Type.Optional(Type.String()),
    dq: Type.Optional(Type.String()),
    e: Type.Optional(Type.String()),
    kid: Type.Optional(Type.String()),
    kty: Type.Optional(KeyTypeSchema),
    n: Type.Optional(Type.String()),
    other: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    p: Type.Optional(Type.String()),
    q: Type.Optional(Type.String()),
    qi: Type.Optional(Type.String()),
    use: Type.Optional(Type.String()),
    x: Type.Optional(Type.String()),
    x5c: Type.Optional(Type.Array(Type.String())),
    x5t: Type.Optional(Type.String()),
    'x5t#S256': Type.Optional(Type.String()),
    y: Type.Optional(Type.String()),
  },
  {
    ref: 'JSONWebKey',
    description:
      'A JSON Web Key as defined by <a href="https:tools.ietf.orghtmlrfc7517#section-4">RFC 7517 JSON Web Key (JWK)  Section 4<a> and <a href="https:tools.ietf.orghtmlrfc7518">RFC 7518 JSON Web Algorithms (JWA)<a>.',
  },
)

export type JSONWebKey = Static<typeof JSONWebKeySchema>

export const JSONWebKeyInfoProviderSchema = Type.Object(
  {},
  {
    ref: 'JSONWebKeyInfoProvider',
    description: 'Interface for any object that can provide JSON Web key Information.',
  },
)

export type JSONWebKeyInfoProvider = Static<typeof JSONWebKeyInfoProviderSchema>

export const JWKSResponseSchema = Type.Object(
  { keys: Type.Optional(Type.Array(JSONWebKeySchema)) },
  { ref: 'JWKSResponse', description: '' },
)

export type JWKSResponse = Static<typeof JWKSResponseSchema>

export const JWTSchema = Type.Object(
  {
    aud: Type.Optional(Type.Object({})),
    exp: Type.Optional(ZonedDateTimeSchema),
    iat: Type.Optional(ZonedDateTimeSchema),
    iss: Type.Optional(Type.String()),
    nbf: Type.Optional(ZonedDateTimeSchema),
    otherClaims: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    sub: Type.Optional(Type.String()),
    jti: Type.Optional(Type.String()),
  },
  {
    ref: 'JWT',
    description:
      'JSON Web Token (JWT) as defined by RFC 7519.  <pre>  From RFC 7519 Section 1. Introduction:     The suggested pronunciation of JWT is the same as the English word "jot".  <pre>  The JWT is not Thread-Safe and should not be re-used.',
  },
)

export type JWT = Static<typeof JWTSchema>

export const JWTPublicKeyUpdateEventSchema = Type.Object(
  {
    applicationIds: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'JWTPublicKeyUpdateEvent',
    description:
      'Models the JWT public key Refresh Token Revoke Event. This event might be for a single  token, a user or an entire application.',
  },
)

export type JWTPublicKeyUpdateEvent = Static<typeof JWTPublicKeyUpdateEventSchema>

export const JWTRefreshEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    original: Type.Optional(Type.String()),
    refreshToken: Type.Optional(Type.String()),
    resources: Type.Optional(Type.Array(Type.String())),
    token: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'JWTRefreshEvent',
    description:
      'Models the JWT Refresh Event. This event will be fired when a JWT is "refreshed" (generated) using a Refresh Token.',
  },
)

export type JWTRefreshEvent = Static<typeof JWTRefreshEventSchema>

export const JWTRefreshResponseSchema = Type.Object(
  {
    refreshToken: Type.Optional(Type.String()),
    refreshTokenId: Type.Optional(Type.String({ format: 'uuid' })),
    token: Type.Optional(Type.String()),
  },
  {
    ref: 'JWTRefreshResponse',
    description:
      'API response for refreshing a JWT with a Refresh Token.  <p>  Using a different response object from RefreshTokenResponse because the retrieve response will return an object for refreshToken, and this is a  string.',
  },
)

export type JWTRefreshResponse = Static<typeof JWTRefreshResponseSchema>

export const RefreshTokenSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    cimdClientRegistrationId: Type.Optional(Type.String({ format: 'uuid' })),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    metaData: Type.Optional(MetaDataSchema),
    startInstant: Type.Optional(ZonedDateTimeSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    token: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'RefreshToken', description: 'Models a JWT Refresh Token.' },
)

export type RefreshToken = Static<typeof RefreshTokenSchema>

export const JWTRefreshTokenRevokeEventSchema = Type.Object(
  {
    user: Type.Optional(UserSchema),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    applicationTimeToLiveInSeconds: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    refreshToken: Type.Optional(RefreshTokenSchema),
    resources: Type.Optional(Type.Array(Type.String())),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'JWTRefreshTokenRevokeEvent',
    description:
      'Models the Refresh Token Revoke Event. This event might be for a single token, a user  or an entire application.',
  },
)

export type JWTRefreshTokenRevokeEvent = Static<typeof JWTRefreshTokenRevokeEventSchema>

export const JWTVendRequestSchema = Type.Object(
  {
    claims: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    keyId: Type.Optional(Type.String({ format: 'uuid' })),
    timeToLiveInSeconds: Type.Optional(Type.Integer()),
  },
  { ref: 'JWTVendRequest', description: '' },
)

export type JWTVendRequest = Static<typeof JWTVendRequestSchema>

export const JWTVendResponseSchema = Type.Object(
  { token: Type.Optional(Type.String()) },
  { ref: 'JWTVendResponse', description: '' },
)

export type JWTVendResponse = Static<typeof JWTVendResponseSchema>

export const KafkaMessengerConfigurationSchema = Type.Object(
  {
    defaultTopic: Type.Optional(Type.String()),
    producer: Type.Optional(Type.Record(Type.String(), Type.String())),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    messageTypes: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    name: Type.Optional(Type.String()),
    transport: Type.Optional(Type.String()),
    type: Type.Optional(MessengerTypeSchema),
  },
  { ref: 'KafkaMessengerConfiguration', description: '' },
)

export type KafkaMessengerConfiguration = Static<typeof KafkaMessengerConfigurationSchema>

export const KeyAlgorithmSchema = Type.Union(
  [
    Type.Literal('ES256'),
    Type.Literal('ES384'),
    Type.Literal('ES512'),
    Type.Literal('HS256'),
    Type.Literal('HS384'),
    Type.Literal('HS512'),
    Type.Literal('RS256'),
    Type.Literal('RS384'),
    Type.Literal('RS512'),
    Type.Literal('Ed25519'),
    Type.Literal('None'),
  ],
  { ref: 'KeyAlgorithm' },
)

export type KeyAlgorithm = Static<typeof KeyAlgorithmSchema>

export const KeySchema = Type.Object(
  {
    algorithm: Type.Optional(KeyAlgorithmSchema),
    certificate: Type.Optional(Type.String()),
    certificateInformation: Type.Optional(CertificateInformationSchema),
    expirationInstant: Type.Optional(ZonedDateTimeSchema),
    hasPrivateKey: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    issuer: Type.Optional(Type.String()),
    kid: Type.Optional(Type.String()),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    length: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    privateKey: Type.Optional(Type.String()),
    publicKey: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    type: Type.Optional(KeyTypeSchema),
  },
  {
    ref: 'Key',
    description:
      'Domain for a public key, key pair or an HMAC secret. This is used by KeyMaster to manage keys for JWTs, SAML, etc.',
  },
)

export type Key = Static<typeof KeySchema>

export const KeyRequestSchema = Type.Object(
  { key: Type.Optional(KeySchema) },
  { ref: 'KeyRequest', description: 'Key API request object.' },
)

export type KeyRequest = Static<typeof KeyRequestSchema>

export const KeyResponseSchema = Type.Object(
  { key: Type.Optional(KeySchema), keys: Type.Optional(Type.Array(KeySchema)) },
  { ref: 'KeyResponse', description: 'Key API response object.' },
)

export type KeyResponse = Static<typeof KeyResponseSchema>

export const KeySearchCriteriaSchema = Type.Object(
  {
    algorithm: Type.Optional(KeyAlgorithmSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(KeyTypeSchema),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'KeySearchCriteria', description: 'Search criteria for Keys' },
)

export type KeySearchCriteria = Static<typeof KeySearchCriteriaSchema>

export const KeySearchRequestSchema = Type.Object(
  { search: Type.Optional(KeySearchCriteriaSchema) },
  { ref: 'KeySearchRequest', description: 'Search request for Keys' },
)

export type KeySearchRequest = Static<typeof KeySearchRequestSchema>

export const KeySearchResponseSchema = Type.Object(
  { keys: Type.Optional(Type.Array(KeySchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'KeySearchResponse', description: 'Key search response' },
)

export type KeySearchResponse = Static<typeof KeySearchResponseSchema>

export const KeyUseSchema = Type.Union(
  [
    Type.Literal('SignOnly'),
    Type.Literal('SignAndVerify'),
    Type.Literal('VerifyOnly'),
    Type.Literal('None'),
  ],
  { ref: 'KeyUse', description: 'The use type of a key.' },
)

export type KeyUse = Static<typeof KeyUseSchema>

export const KickstartSuccessEventSchema = Type.Object(
  {
    instanceId: Type.Optional(Type.String({ format: 'uuid' })),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'KickstartSuccessEvent',
    description: 'Event to indicate kickstart has been successfully completed.',
  },
)

export type KickstartSuccessEvent = Static<typeof KickstartSuccessEventSchema>

export const LDAPSecurityMethodSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('LDAPS'), Type.Literal('StartTLS')],
  { ref: 'LDAPSecurityMethod' },
)

export type LDAPSecurityMethod = Static<typeof LDAPSecurityMethodSchema>

export const LDAPConnectorConfigurationSchema = Type.Object(
  {
    authenticationURL: Type.Optional(Type.String()),
    baseStructure: Type.Optional(Type.String()),
    connectTimeout: Type.Optional(Type.Integer()),
    identifyingAttribute: Type.Optional(Type.String()),
    lambdaConfiguration: Type.Optional(ConnectorLambdaConfigurationSchema),
    loginIdAttribute: Type.Optional(Type.String()),
    readTimeout: Type.Optional(Type.Integer()),
    requestedAttributes: Type.Optional(Type.Array(Type.String())),
    securityMethod: Type.Optional(LDAPSecurityMethodSchema),
    systemAccountDN: Type.Optional(Type.String()),
    systemAccountPassword: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(ConnectorTypeSchema),
  },
  { ref: 'LDAPConnectorConfiguration', description: 'Models an LDAP connector.' },
)

export type LDAPConnectorConfiguration = Static<typeof LDAPConnectorConfigurationSchema>

export const LambdaEngineTypeSchema = Type.Union(
  [Type.Literal('GraalJS'), Type.Literal('Nashorn')],
  { ref: 'LambdaEngineType', description: '' },
)

export type LambdaEngineType = Static<typeof LambdaEngineTypeSchema>

export const LambdaTypeSchema = Type.Union(
  [
    Type.Literal('JWTPopulate'),
    Type.Literal('OpenIDReconcile'),
    Type.Literal('SAMLv2Reconcile'),
    Type.Literal('SAMLv2Populate'),
    Type.Literal('AppleReconcile'),
    Type.Literal('ExternalJWTReconcile'),
    Type.Literal('FacebookReconcile'),
    Type.Literal('GoogleReconcile'),
    Type.Literal('HYPRReconcile'),
    Type.Literal('TwitterReconcile'),
    Type.Literal('LDAPConnectorReconcile'),
    Type.Literal('LinkedInReconcile'),
    Type.Literal('EpicGamesReconcile'),
    Type.Literal('NintendoReconcile'),
    Type.Literal('SonyPSNReconcile'),
    Type.Literal('SteamReconcile'),
    Type.Literal('TwitchReconcile'),
    Type.Literal('XboxReconcile'),
    Type.Literal('ClientCredentialsJWTPopulate'),
    Type.Literal('SCIMServerGroupRequestConverter'),
    Type.Literal('SCIMServerGroupResponseConverter'),
    Type.Literal('SCIMServerUserRequestConverter'),
    Type.Literal('SCIMServerUserResponseConverter'),
    Type.Literal('SelfServiceRegistrationValidation'),
    Type.Literal('UserInfoPopulate'),
    Type.Literal('LoginValidation'),
    Type.Literal('MFARequirement'),
    Type.Literal('TokenExchangePolicy'),
    Type.Literal('TokenExchangePopulate'),
    Type.Literal('CimdClientRegistration'),
  ],
  {
    ref: 'LambdaType',
    description: 'The types of lambdas that indicate how they are invoked by FusionAuth.',
  },
)

export type LambdaType = Static<typeof LambdaTypeSchema>

export const LambdaSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    debug: Type.Optional(Type.Boolean()),
    engineType: Type.Optional(LambdaEngineTypeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(LambdaTypeSchema),
  },
  {
    ref: 'Lambda',
    description:
      'A JavaScript lambda function that is executed during certain events inside FusionAuth.',
  },
)

export type Lambda = Static<typeof LambdaSchema>

export const LambdaRequestSchema = Type.Object(
  { lambda: Type.Optional(LambdaSchema) },
  { ref: 'LambdaRequest', description: 'Lambda API request object.' },
)

export type LambdaRequest = Static<typeof LambdaRequestSchema>

export const LambdaResponseSchema = Type.Object(
  { lambda: Type.Optional(LambdaSchema), lambdas: Type.Optional(Type.Array(LambdaSchema)) },
  { ref: 'LambdaResponse', description: 'Lambda API response object.' },
)

export type LambdaResponse = Static<typeof LambdaResponseSchema>

export const LambdaSearchCriteriaSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(LambdaTypeSchema),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'LambdaSearchCriteria', description: 'Search criteria for Lambdas' },
)

export type LambdaSearchCriteria = Static<typeof LambdaSearchCriteriaSchema>

export const LambdaSearchRequestSchema = Type.Object(
  { search: Type.Optional(LambdaSearchCriteriaSchema) },
  { ref: 'LambdaSearchRequest', description: 'Search request for Lambdas' },
)

export type LambdaSearchRequest = Static<typeof LambdaSearchRequestSchema>

export const LambdaSearchResponseSchema = Type.Object(
  { lambdas: Type.Optional(Type.Array(LambdaSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'LambdaSearchResponse', description: 'Lambda search response' },
)

export type LambdaSearchResponse = Static<typeof LambdaSearchResponseSchema>

export const LoginPingRequestSchema = Type.Object(
  {
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
  },
  { ref: 'LoginPingRequest', description: 'Login Ping API request object.' },
)

export type LoginPingRequest = Static<typeof LoginPingRequestSchema>

export const LoginPreventedResponseSchema = Type.Object(
  {
    actionId: Type.Optional(Type.String({ format: 'uuid' })),
    actionerUserId: Type.Optional(Type.String({ format: 'uuid' })),
    expiry: Type.Optional(ZonedDateTimeSchema),
    localizedName: Type.Optional(Type.String()),
    localizedOption: Type.Optional(Type.String()),
    localizedReason: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    option: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    reasonCode: Type.Optional(Type.String()),
  },
  {
    ref: 'LoginPreventedResponse',
    description:
      'The summary of the action that is preventing login to be returned on the login response.',
  },
)

export type LoginPreventedResponse = Static<typeof LoginPreventedResponseSchema>

export const LoginRecordConfigurationSchema = Type.Object(
  { delete: Type.Optional(DeleteConfigurationSchema) },
  { ref: 'LoginRecordConfiguration' },
)

export type LoginRecordConfiguration = Static<typeof LoginRecordConfigurationSchema>

export const LoginRecordSearchCriteriaSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    end: Type.Optional(ZonedDateTimeSchema),
    start: Type.Optional(ZonedDateTimeSchema),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'LoginRecordSearchCriteria', description: '' },
)

export type LoginRecordSearchCriteria = Static<typeof LoginRecordSearchCriteriaSchema>

export const LoginRecordExportRequestSchema = Type.Object(
  {
    criteria: Type.Optional(LoginRecordSearchCriteriaSchema),
    dateTimeSecondsFormat: Type.Optional(Type.String()),
    zoneId: Type.Optional(ZoneIdSchema),
  },
  { ref: 'LoginRecordExportRequest', description: '' },
)

export type LoginRecordExportRequest = Static<typeof LoginRecordExportRequestSchema>

export const LoginRecordSearchRequestSchema = Type.Object(
  {
    retrieveTotal: Type.Optional(Type.Boolean()),
    search: Type.Optional(LoginRecordSearchCriteriaSchema),
  },
  { ref: 'LoginRecordSearchRequest', description: '' },
)

export type LoginRecordSearchRequest = Static<typeof LoginRecordSearchRequestSchema>

export const LoginRecordSearchResponseSchema = Type.Object(
  {
    logins: Type.Optional(Type.Array(DisplayableRawLoginSchema)),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'LoginRecordSearchResponse', description: 'A raw login record response' },
)

export type LoginRecordSearchResponse = Static<typeof LoginRecordSearchResponseSchema>

export const LoginReportResponseSchema = Type.Object(
  { hourlyCounts: Type.Optional(Type.Array(CountSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'LoginReportResponse', description: 'Response for the login report.' },
)

export type LoginReportResponse = Static<typeof LoginReportResponseSchema>

export const LoginRequestSchema = Type.Object(
  {
    loginId: Type.Optional(Type.String()),
    loginIdTypes: Type.Optional(Type.Array(Type.String())),
    oneTimePassword: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    twoFactorTrustId: Type.Optional(Type.String()),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
  },
  { ref: 'LoginRequest', description: 'Login API request object.' },
)

export type LoginRequest = Static<typeof LoginRequestSchema>

export const LoginResponseSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(LoginPreventedResponseSchema)),
    changePasswordId: Type.Optional(Type.String()),
    changePasswordReason: Type.Optional(ChangePasswordReasonSchema),
    configurableMethods: Type.Optional(Type.Array(Type.String())),
    emailVerificationId: Type.Optional(Type.String()),
    identityVerificationId: Type.Optional(Type.String()),
    methods: Type.Optional(Type.Array(TwoFactorMethodSchema)),
    pendingIdPLinkId: Type.Optional(Type.String()),
    refreshToken: Type.Optional(Type.String()),
    refreshTokenId: Type.Optional(Type.String({ format: 'uuid' })),
    registrationVerificationId: Type.Optional(Type.String()),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    threatsDetected: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    token: Type.Optional(Type.String()),
    tokenExpirationInstant: Type.Optional(ZonedDateTimeSchema),
    trustToken: Type.Optional(Type.String()),
    twoFactorId: Type.Optional(Type.String()),
    twoFactorTrustId: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  { ref: 'LoginResponse', description: '' },
)

export type LoginResponse = Static<typeof LoginResponseSchema>

export const LogoutRequestSchema = Type.Object(
  {
    global: Type.Optional(Type.Boolean()),
    refreshToken: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  {
    ref: 'LogoutRequest',
    description: 'Request for the Logout API that can be used as an alternative to URL parameters.',
  },
)

export type LogoutRequest = Static<typeof LogoutRequestSchema>

export const LookupResponseSchema = Type.Object(
  { identityProvider: Type.Optional(IdentityProviderDetailsSchema) },
  { ref: 'LookupResponse', description: '' },
)

export type LookupResponse = Static<typeof LookupResponseSchema>

export const MFATenantMetricSchema = Type.Object(
  {
    challengeCount: Type.Optional(Type.Integer()),
    failedAttemptCount: Type.Optional(Type.Integer()),
    successCount: Type.Optional(Type.Integer()),
  },
  {
    ref: 'MFATenantMetric',
    description:
      'Reactor metric with counts of MFA challenges, successes, and failures for a tenant.',
  },
)

export type MFATenantMetric = Static<typeof MFATenantMetricSchema>

export const ManagedFieldsSchema = Type.Object(
  {},
  {
    ref: 'ManagedFields',
    description:
      'Contains the "managed"{@link FormField} keys. For these keys, FusionAuth controls the  field\'s control and data type.  <p>  The data type is always enforced, on both create and update.  The control is only defaulted  when omitted on create, and is otherwise left as submitted - it is not validated against  the managed definition. Once created, a mismatched control can only be fixed by deleting  and recreating the field, since updates always keep the field\'s existing control.  <p>  Internal Note: These fields are also declared in SQL in order to bootstrap the system. These need to stay in sync.  Any changes to these fields needs to also be reflected in mysql.sql and postgresql.sql',
  },
)

export type ManagedFields = Static<typeof ManagedFieldsSchema>

export const MaximumPasswordAgeSchema = Type.Object(
  { days: Type.Optional(Type.Integer()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'MaximumPasswordAge', description: '' },
)

export type MaximumPasswordAge = Static<typeof MaximumPasswordAgeSchema>

export const MemberDeleteRequestSchema = Type.Object(
  {
    memberIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    members: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String({ format: 'uuid' })))),
  },
  { ref: 'MemberDeleteRequest', description: 'Group Member Delete Request' },
)

export type MemberDeleteRequest = Static<typeof MemberDeleteRequestSchema>

export const MemberRequestSchema = Type.Object(
  { members: Type.Optional(Type.Record(Type.String(), Type.Array(GroupMemberSchema))) },
  { ref: 'MemberRequest', description: 'Group Member Request' },
)

export type MemberRequest = Static<typeof MemberRequestSchema>

export const MemberResponseSchema = Type.Object(
  { members: Type.Optional(Type.Record(Type.String(), Type.Array(GroupMemberSchema))) },
  { ref: 'MemberResponse', description: 'Group Member Response' },
)

export type MemberResponse = Static<typeof MemberResponseSchema>

export const MessageSchema = Type.Object({}, { ref: 'Message', description: '' })

export type Message = Static<typeof MessageSchema>

export const MessageTypeSchema = Type.Union([Type.Literal('SMS'), Type.Literal('Voice')], {
  ref: 'MessageType',
  description: '',
})

export type MessageType = Static<typeof MessageTypeSchema>

export const MessageTemplateSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(MessageTypeSchema),
  },
  {
    ref: 'MessageTemplate',
    description: 'Stores an message template used to distribute messages;',
  },
)

export type MessageTemplate = Static<typeof MessageTemplateSchema>

export const MessageTemplateRequestSchema = Type.Object(
  { messageTemplate: Type.Optional(MessageTemplateSchema) },
  { ref: 'MessageTemplateRequest', description: 'A Message Template Request to the API' },
)

export type MessageTemplateRequest = Static<typeof MessageTemplateRequestSchema>

export const MessageTemplateResponseSchema = Type.Object(
  {
    messageTemplate: Type.Optional(MessageTemplateSchema),
    messageTemplates: Type.Optional(Type.Array(MessageTemplateSchema)),
  },
  { ref: 'MessageTemplateResponse', description: '' },
)

export type MessageTemplateResponse = Static<typeof MessageTemplateResponseSchema>

export const MessengerRequestSchema = Type.Object(
  { messenger: Type.Optional(BaseMessengerConfigurationSchema) },
  { ref: 'MessengerRequest', description: '' },
)

export type MessengerRequest = Static<typeof MessengerRequestSchema>

export const MessengerResponseSchema = Type.Object(
  {
    messenger: Type.Optional(BaseMessengerConfigurationSchema),
    messengers: Type.Optional(Type.Array(BaseMessengerConfigurationSchema)),
  },
  { ref: 'MessengerResponse', description: '' },
)

export type MessengerResponse = Static<typeof MessengerResponseSchema>

export const MessengerTransportSchema = Type.Object(
  {},
  {
    ref: 'MessengerTransport',
    description: '@deprecated since 1.65.0,  use {@code MessageType} instead',
  },
)

export type MessengerTransport = Static<typeof MessengerTransportSchema>

export const MinimumPasswordAgeSchema = Type.Object(
  { seconds: Type.Optional(Type.Integer()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'MinimumPasswordAge', description: '' },
)

export type MinimumPasswordAge = Static<typeof MinimumPasswordAgeSchema>

export const MonthlyActiveUserReportResponseSchema = Type.Object(
  {
    monthlyActiveUsers: Type.Optional(Type.Array(CountSchema)),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'MonthlyActiveUserReportResponse',
    description: 'Response for the daily active user report.',
  },
)

export type MonthlyActiveUserReportResponse = Static<typeof MonthlyActiveUserReportResponseSchema>

export const MultiFactorAuthenticatorMethodSchema = Type.Object(
  {
    algorithm: Type.Optional(TOTPAlgorithmSchema),
    codeLength: Type.Optional(Type.Integer()),
    timeStep: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'MultiFactorAuthenticatorMethod' },
)

export type MultiFactorAuthenticatorMethod = Static<typeof MultiFactorAuthenticatorMethodSchema>

export const MultiFactorEmailMethodSchema = Type.Object(
  {
    templateId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'MultiFactorEmailMethod' },
)

export type MultiFactorEmailMethod = Static<typeof MultiFactorEmailMethodSchema>

export const MultiFactorSMSMethodSchema = Type.Object(
  {
    messengerId: Type.Optional(Type.String({ format: 'uuid' })),
    templateId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'MultiFactorSMSMethod' },
)

export type MultiFactorSMSMethod = Static<typeof MultiFactorSMSMethodSchema>

export const MultiFactorVoiceMethodSchema = Type.Object(
  {
    messengerId: Type.Optional(Type.String({ format: 'uuid' })),
    templateId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'MultiFactorVoiceMethod' },
)

export type MultiFactorVoiceMethod = Static<typeof MultiFactorVoiceMethodSchema>

export const NonTransactionalEventSchema = Type.Object(
  {},
  {
    ref: 'NonTransactionalEvent',
    description: 'A marker interface indicating this event cannot be made transactional.',
  },
)

export type NonTransactionalEvent = Static<typeof NonTransactionalEventSchema>

export const OAuthCodeAccessTokenRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    grant_type: Type.Optional(Type.String()),
    redirect_uri: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String()),
  },
  {
    ref: 'OAuthCodeAccessTokenRequest',
    description:
      'The request object for exchanging an OAuth authorization code for an access token.',
  },
)

export type OAuthCodeAccessTokenRequest = Static<typeof OAuthCodeAccessTokenRequestSchema>

export const OAuthCodePKCEAccessTokenRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    code_verifier: Type.Optional(Type.String()),
    grant_type: Type.Optional(Type.String()),
    redirect_uri: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'OAuthCodePKCEAccessTokenRequest',
    description:
      'The request object to make a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a  code_verifier for an access token.',
  },
)

export type OAuthCodePKCEAccessTokenRequest = Static<typeof OAuthCodePKCEAccessTokenRequestSchema>

export const OAuthConfigurationResponseSchema = Type.Object(
  {
    httpSessionMaxInactiveInterval: Type.Optional(Type.Integer()),
    logoutURL: Type.Optional(Type.String()),
    oauthConfiguration: Type.Optional(OAuth2ConfigurationSchema),
  },
  { ref: 'OAuthConfigurationResponse', description: '' },
)

export type OAuthConfigurationResponse = Static<typeof OAuthConfigurationResponseSchema>

export const OAuthErrorTypeSchema = Type.Union(
  [
    Type.Literal('invalid_request'),
    Type.Literal('invalid_client'),
    Type.Literal('invalid_grant'),
    Type.Literal('invalid_token'),
    Type.Literal('consent_required'),
    Type.Literal('interaction_required'),
    Type.Literal('login_required'),
    Type.Literal('unauthorized_client'),
    Type.Literal('invalid_scope'),
    Type.Literal('server_error'),
    Type.Literal('unsupported_grant_type'),
    Type.Literal('unsupported_response_type'),
    Type.Literal('access_denied'),
    Type.Literal('change_password_required'),
    Type.Literal('not_licensed'),
    Type.Literal('two_factor_required'),
    Type.Literal('authorization_pending'),
    Type.Literal('expired_token'),
    Type.Literal('unsupported_token_type'),
    Type.Literal('invalid_dpop_proof'),
    Type.Literal('invalid_target'),
  ],
  { ref: 'OAuthErrorType' },
)

export type OAuthErrorType = Static<typeof OAuthErrorTypeSchema>

export const OAuthErrorReasonSchema = Type.Union(
  [
    Type.Literal('auth_code_not_found'),
    Type.Literal('access_token_malformed'),
    Type.Literal('access_token_expired'),
    Type.Literal('access_token_unavailable_for_processing'),
    Type.Literal('access_token_failed_processing'),
    Type.Literal('access_token_invalid'),
    Type.Literal('access_token_required'),
    Type.Literal('refresh_token_not_found'),
    Type.Literal('refresh_token_type_not_supported'),
    Type.Literal('id_token_invalid'),
    Type.Literal('unsupported_token_type'),
    Type.Literal('token_type_hint_mismatch'),
    Type.Literal('invalid_client_id'),
    Type.Literal('invalid_expires_in'),
    Type.Literal('invalid_user_credentials'),
    Type.Literal('invalid_grant_type'),
    Type.Literal('invalid_origin'),
    Type.Literal('invalid_origin_opaque'),
    Type.Literal('invalid_pkce_code_verifier'),
    Type.Literal('invalid_pkce_code_challenge'),
    Type.Literal('invalid_pkce_code_challenge_method'),
    Type.Literal('invalid_prompt'),
    Type.Literal('invalid_redirect_uri'),
    Type.Literal('invalid_resource_cardinality'),
    Type.Literal('invalid_response_mode'),
    Type.Literal('invalid_response_type'),
    Type.Literal('invalid_id_token_hint'),
    Type.Literal('invalid_post_logout_redirect_uri'),
    Type.Literal('invalid_device_code'),
    Type.Literal('invalid_user_code'),
    Type.Literal('invalid_additional_client_id'),
    Type.Literal('invalid_target_entity_scope'),
    Type.Literal('invalid_entity_permission_scope'),
    Type.Literal('invalid_user_id'),
    Type.Literal('invalid_tenant_id'),
    Type.Literal('resource_parameter_not_supported'),
    Type.Literal('grant_type_disabled'),
    Type.Literal('missing_client_id'),
    Type.Literal('missing_client_secret'),
    Type.Literal('missing_code'),
    Type.Literal('missing_code_challenge'),
    Type.Literal('missing_code_verifier'),
    Type.Literal('missing_device_code'),
    Type.Literal('missing_grant_type'),
    Type.Literal('missing_redirect_uri'),
    Type.Literal('missing_refresh_token'),
    Type.Literal('missing_response_type'),
    Type.Literal('missing_token'),
    Type.Literal('missing_user_code'),
    Type.Literal('missing_user_id'),
    Type.Literal('missing_verification_uri'),
    Type.Literal('missing_tenant_id'),
    Type.Literal('login_prevented'),
    Type.Literal('not_licensed'),
    Type.Literal('user_code_expired'),
    Type.Literal('user_expired'),
    Type.Literal('user_locked'),
    Type.Literal('user_not_found'),
    Type.Literal('client_authentication_missing'),
    Type.Literal('invalid_client_authentication_scheme'),
    Type.Literal('invalid_client_authentication'),
    Type.Literal('client_id_mismatch'),
    Type.Literal('change_password_administrative'),
    Type.Literal('change_password_breached'),
    Type.Literal('change_password_expired'),
    Type.Literal('change_password_validation'),
    Type.Literal('unknown'),
    Type.Literal('missing_required_scope'),
    Type.Literal('unknown_scope'),
    Type.Literal('consent_canceled'),
    Type.Literal('authentication_required'),
    Type.Literal('email_verification_required'),
    Type.Literal('multi_factor_challenge_required'),
    Type.Literal('phone_verification_required'),
    Type.Literal('registration_missing_requirement'),
    Type.Literal('registration_required'),
    Type.Literal('registration_verification_required'),
    Type.Literal('consent_required'),
    Type.Literal('audience_required'),
    Type.Literal('invalid_audience'),
    Type.Literal('invalid_intent'),
    Type.Literal('invalid_jwt'),
    Type.Literal('invalid_scope'),
    Type.Literal('invalid_state'),
    Type.Literal('invalid_resource'),
    Type.Literal('lambda_denied'),
  ],
  { ref: 'OAuthErrorReason' },
)

export type OAuthErrorReason = Static<typeof OAuthErrorReasonSchema>

export const OAuthErrorSchema = Type.Object(
  {
    change_password_id: Type.Optional(Type.String()),
    error_description: Type.Optional(Type.String()),
    error: Type.Optional(OAuthErrorTypeSchema),
    error_uri: Type.Optional(Type.String()),
    two_factor_methods: Type.Optional(Type.Array(TwoFactorMethodSchema)),
    error_reason: Type.Optional(OAuthErrorReasonSchema),
    two_factor_id: Type.Optional(Type.String()),
  },
  { ref: 'OAuthError', description: '' },
)

export type OAuthError = Static<typeof OAuthErrorSchema>

export const OAuthResponseSchema = Type.Object({}, { ref: 'OAuthResponse', description: '' })

export type OAuthResponse = Static<typeof OAuthResponseSchema>

export const ObjectIdentifiableSchema = Type.Object(
  {},
  {
    ref: 'ObjectIdentifiable',
    description:
      'A marker interface indicating this event is an event that can supply a linked object Id.',
  },
)

export type ObjectIdentifiable = Static<typeof ObjectIdentifiableSchema>

export const OpenIdConfigurationSchema = Type.Object(
  {
    authorization_endpoint: Type.Optional(Type.String()),
    authorization_response_iss_parameter_supported: Type.Optional(Type.Boolean()),
    backchannel_logout_supported: Type.Optional(Type.Boolean()),
    claims_supported: Type.Optional(Type.Array(Type.String())),
    client_id_metadata_document_supported: Type.Optional(Type.Boolean()),
    code_challenge_methods_supported: Type.Optional(Type.Array(Type.String())),
    device_authorization_endpoint: Type.Optional(Type.String()),
    dpop_signing_alg_values_supported: Type.Optional(Type.Array(Type.String())),
    end_session_endpoint: Type.Optional(Type.String()),
    frontchannel_logout_supported: Type.Optional(Type.Boolean()),
    grant_types_supported: Type.Optional(Type.Array(Type.String())),
    id_token_signing_alg_values_supported: Type.Optional(Type.Array(Type.String())),
    issuer: Type.Optional(Type.String()),
    jwks_uri: Type.Optional(Type.String()),
    response_modes_supported: Type.Optional(Type.Array(Type.String())),
    response_types_supported: Type.Optional(Type.Array(Type.String())),
    scopes_supported: Type.Optional(Type.Array(Type.String())),
    subject_types_supported: Type.Optional(Type.Array(Type.String())),
    token_endpoint: Type.Optional(Type.String()),
    token_endpoint_auth_methods_supported: Type.Optional(Type.Array(Type.String())),
    userinfo_endpoint: Type.Optional(Type.String()),
    userinfo_signing_alg_values_supported: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'OpenIdConfiguration',
    description:
      'OpenID Connect Configuration as described by the <a href="https:openid.netspecsopenid-connect-discovery-1_0.html#ProviderMetadata">OpenID  Provider Metadata<a>.',
  },
)

export type OpenIdConfiguration = Static<typeof OpenIdConfigurationSchema>

export const PasswordBreachDetectionSchema = Type.Object(
  {
    matchMode: Type.Optional(BreachMatchModeSchema),
    notifyUserEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    onLogin: Type.Optional(BreachActionSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PasswordBreachDetection', description: '' },
)

export type PasswordBreachDetection = Static<typeof PasswordBreachDetectionSchema>

export const PasswordEncryptionConfigurationSchema = Type.Object(
  {
    encryptionScheme: Type.Optional(Type.String()),
    encryptionSchemeFactor: Type.Optional(Type.Integer()),
    modifyEncryptionSchemeOnLogin: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'PasswordEncryptionConfiguration',
    description: 'Password Encryption Scheme Configuration',
  },
)

export type PasswordEncryptionConfiguration = Static<typeof PasswordEncryptionConfigurationSchema>

export const PasswordTypeSchema = Type.Union([Type.Literal('PLAINTEXT'), Type.Literal('HASHED')], {
  ref: 'PasswordType',
  description: 'Indicates whether a password is plaintext or hashed',
})

export type PasswordType = Static<typeof PasswordTypeSchema>

export const RememberPreviousPasswordsSchema = Type.Object(
  { count: Type.Optional(Type.Integer()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'RememberPreviousPasswords', description: '' },
)

export type RememberPreviousPasswords = Static<typeof RememberPreviousPasswordsSchema>

export const PasswordValidationRulesSchema = Type.Object(
  {
    breachDetection: Type.Optional(PasswordBreachDetectionSchema),
    disallowUserLoginId: Type.Optional(Type.Boolean()),
    maxLength: Type.Optional(Type.Integer()),
    minLength: Type.Optional(Type.Integer()),
    rememberPreviousPasswords: Type.Optional(RememberPreviousPasswordsSchema),
    requireMixedCase: Type.Optional(Type.Boolean()),
    requireNonAlpha: Type.Optional(Type.Boolean()),
    requireNumber: Type.Optional(Type.Boolean()),
    validateOnLogin: Type.Optional(Type.Boolean()),
  },
  { ref: 'PasswordValidationRules', description: '' },
)

export type PasswordValidationRules = Static<typeof PasswordValidationRulesSchema>

export const PasswordValidationRulesResponseSchema = Type.Object(
  { passwordValidationRules: Type.Optional(PasswordValidationRulesSchema) },
  { ref: 'PasswordValidationRulesResponse', description: '' },
)

export type PasswordValidationRulesResponse = Static<typeof PasswordValidationRulesResponseSchema>

export const PasswordlessIdentityProviderSchema = Type.Object(
  {},
  {
    ref: 'PasswordlessIdentityProvider',
    description:
      'Interface for all identity providers that are passwordless and do not accept a password.',
  },
)

export type PasswordlessIdentityProvider = Static<typeof PasswordlessIdentityProviderSchema>

export const PasswordlessLoginRequestSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    oneTimeCode: Type.Optional(Type.String()),
    twoFactorTrustId: Type.Optional(Type.String()),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
  },
  { ref: 'PasswordlessLoginRequest', description: '' },
)

export type PasswordlessLoginRequest = Static<typeof PasswordlessLoginRequestSchema>

export const PasswordlessSendRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    code: Type.Optional(Type.String()),
    loginId: Type.Optional(Type.String()),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
  },
  { ref: 'PasswordlessSendRequest', description: '' },
)

export type PasswordlessSendRequest = Static<typeof PasswordlessSendRequestSchema>

export const PasswordlessStartRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    loginId: Type.Optional(Type.String()),
    loginIdTypes: Type.Optional(Type.Array(Type.String())),
    loginStrategy: Type.Optional(PasswordlessStrategySchema),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
  },
  { ref: 'PasswordlessStartRequest', description: '' },
)

export type PasswordlessStartRequest = Static<typeof PasswordlessStartRequestSchema>

export const PasswordlessStartResponseSchema = Type.Object(
  { code: Type.Optional(Type.String()), oneTimeCode: Type.Optional(Type.String()) },
  { ref: 'PasswordlessStartResponse', description: '' },
)

export type PasswordlessStartResponse = Static<typeof PasswordlessStartResponseSchema>

export const PendingResponseSchema = Type.Object(
  { users: Type.Optional(Type.Array(UserSchema)) },
  { ref: 'PendingResponse', description: '' },
)

export type PendingResponse = Static<typeof PendingResponseSchema>

export const PhoneUnverifiedOptionsSchema = Type.Object(
  {
    allowPhoneNumberChangeWhenGated: Type.Optional(Type.Boolean()),
    behavior: Type.Optional(UnverifiedBehaviorSchema),
  },
  {
    ref: 'PhoneUnverifiedOptions',
    description: 'Configuration for unverified phone number identities.',
  },
)

export type PhoneUnverifiedOptions = Static<typeof PhoneUnverifiedOptionsSchema>

export const TokenExchangePolicyDecisionSchema = Type.Union(
  [Type.Literal('ALLOW'), Type.Literal('DENY'), Type.Literal('ERROR')],
  {
    ref: 'TokenExchangePolicyDecision',
    description: 'The decision returned by the policy engine.',
  },
)

export type TokenExchangePolicyDecision = Static<typeof TokenExchangePolicyDecisionSchema>

export const TokenExchangePolicyEngineSchema = Type.Union(
  [Type.Literal('ENTITY'), Type.Literal('LAMBDA')],
  {
    ref: 'TokenExchangePolicyEngine',
    description: 'The policy engine used to authorize an RFC 8693 token exchange request.',
  },
)

export type TokenExchangePolicyEngine = Static<typeof TokenExchangePolicyEngineSchema>

export const PolicyInfoSchema = Type.Object(
  {
    decision: Type.Optional(TokenExchangePolicyDecisionSchema),
    decisionDurationMs: Type.Optional(Type.Integer()),
    engine: Type.Optional(TokenExchangePolicyEngineSchema),
  },
  {
    ref: 'PolicyInfo',
    description: 'Nested structure for policy evaluation information in the webhook payload.',
  },
)

export type PolicyInfo = Static<typeof PolicyInfoSchema>

export const PolicyLambdaContextSchema = Type.Object(
  { tenantId: Type.Optional(Type.String({ format: 'uuid' })) },
  {
    ref: 'PolicyLambdaContext',
    description: 'Immutable context provided to a Token Exchange Policy Lambda.',
  },
)

export type PolicyLambdaContext = Static<typeof PolicyLambdaContextSchema>

export const SubjectTokenValidationStatusSchema = Type.Union(
  [Type.Literal('AUTHORITATIVE'), Type.Literal('BEST_EFFORT'), Type.Literal('FAILED')],
  {
    ref: 'SubjectTokenValidationStatus',
    description:
      'How much confidence we have in the validation of the subject token that was presented. These values are specified by the ARC and are  stored by name, so they may not be renamed without a migration.',
  },
)

export type SubjectTokenValidationStatus = Static<typeof SubjectTokenValidationStatusSchema>

export const PolicyLambdaExchangeSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    requestedAudiencesAndResources: Type.Optional(Type.Array(Type.String())),
    requestedScopes: Type.Optional(Type.Array(Type.String())),
    subjectTokenClaims: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    subjectTokenValidationStatus: Type.Optional(SubjectTokenValidationStatusSchema),
  },
  {
    ref: 'PolicyLambdaExchange',
    description: 'Immutable request data provided to a Token Exchange Policy Lambda.',
  },
)

export type PolicyLambdaExchange = Static<typeof PolicyLambdaExchangeSchema>

export const PolicyLambdaResultSchema = Type.Object(
  {
    decision: Type.Optional(TokenExchangePolicyDecisionSchema),
    denial: Type.Optional(DenialSchema),
    granted: Type.Optional(GrantedSchema),
  },
  {
    ref: 'PolicyLambdaResult',
    description: 'Mutable decision written by a Token Exchange Policy Lambda.',
  },
)

export type PolicyLambdaResult = Static<typeof PolicyLambdaResultSchema>

export const PreviewMessageTemplateRequestSchema = Type.Object(
  { locale: Type.Optional(LocaleSchema), messageTemplate: Type.Optional(MessageTemplateSchema) },
  { ref: 'PreviewMessageTemplateRequest', description: '' },
)

export type PreviewMessageTemplateRequest = Static<typeof PreviewMessageTemplateRequestSchema>

export const SMSMessageSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    phoneNumber: Type.Optional(Type.String()),
    textMessage: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'SMSMessage', description: '' },
)

export type SMSMessage = Static<typeof SMSMessageSchema>

export const PreviewMessageTemplateResponseSchema = Type.Object(
  {
    errors: Type.Optional(ErrorsSchema),
    message: Type.Optional(SMSMessageSchema),
    previewMessage: Type.Optional(Type.String()),
  },
  { ref: 'PreviewMessageTemplateResponse', description: '' },
)

export type PreviewMessageTemplateResponse = Static<typeof PreviewMessageTemplateResponseSchema>

export const PreviewRequestSchema = Type.Object(
  { emailTemplate: Type.Optional(EmailTemplateSchema), locale: Type.Optional(LocaleSchema) },
  { ref: 'PreviewRequest', description: '' },
)

export type PreviewRequest = Static<typeof PreviewRequestSchema>

export const PreviewResponseSchema = Type.Object(
  { email: Type.Optional(EmailSchema), errors: Type.Optional(ErrorsSchema) },
  { ref: 'PreviewResponse', description: '' },
)

export type PreviewResponse = Static<typeof PreviewResponseSchema>

export const PublicKeyCredentialTypeSchema = Type.Literal('publicKey', {
  ref: 'PublicKeyCredentialType',
  description:
    'Defines valid credential types. This is an extension point in the WebAuthn spec. The only defined value at this time is "public-key"',
})

export type PublicKeyCredentialType = Static<typeof PublicKeyCredentialTypeSchema>

export const PublicKeyCredentialDescriptorSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    transports: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(PublicKeyCredentialTypeSchema),
  },
  {
    ref: 'PublicKeyCredentialDescriptor',
    description:
      'Contains attributes for the Relying Party to refer to an existing public key credential as an input parameter.',
  },
)

export type PublicKeyCredentialDescriptor = Static<typeof PublicKeyCredentialDescriptorSchema>

export const WebAuthnRegistrationExtensionOptionsSchema = Type.Object(
  { credProps: Type.Optional(Type.Boolean()) },
  {
    ref: 'WebAuthnRegistrationExtensionOptions',
    description: 'Options to request extensions during credential registration',
  },
)

export type WebAuthnRegistrationExtensionOptions = Static<
  typeof WebAuthnRegistrationExtensionOptionsSchema
>

export const PublicKeyCredentialParametersSchema = Type.Object(
  {
    alg: Type.Optional(CoseAlgorithmIdentifierSchema),
    type: Type.Optional(PublicKeyCredentialTypeSchema),
  },
  {
    ref: 'PublicKeyCredentialParameters',
    description: 'Supply information on credential type and algorithm to the <i>authenticator<i>.',
  },
)

export type PublicKeyCredentialParameters = Static<typeof PublicKeyCredentialParametersSchema>

export const PublicKeyCredentialRelyingPartyEntitySchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  {
    ref: 'PublicKeyCredentialRelyingPartyEntity',
    description:
      'Supply additional information about the Relying Party when creating a new credential',
  },
)

export type PublicKeyCredentialRelyingPartyEntity = Static<
  typeof PublicKeyCredentialRelyingPartyEntitySchema
>

export const PublicKeyCredentialUserEntitySchema = Type.Object(
  {
    displayName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'PublicKeyCredentialUserEntity',
    description:
      'Supply additional information about the user account when creating a new credential',
  },
)

export type PublicKeyCredentialUserEntity = Static<typeof PublicKeyCredentialUserEntitySchema>

export const PublicKeyCredentialCreationOptionsSchema = Type.Object(
  {
    attestation: Type.Optional(AttestationConveyancePreferenceSchema),
    authenticatorSelection: Type.Optional(AuthenticatorSelectionCriteriaSchema),
    challenge: Type.Optional(Type.String()),
    excludeCredentials: Type.Optional(Type.Array(PublicKeyCredentialDescriptorSchema)),
    extensions: Type.Optional(WebAuthnRegistrationExtensionOptionsSchema),
    pubKeyCredParams: Type.Optional(Type.Array(PublicKeyCredentialParametersSchema)),
    rp: Type.Optional(PublicKeyCredentialRelyingPartyEntitySchema),
    timeout: Type.Optional(Type.Integer()),
    user: Type.Optional(PublicKeyCredentialUserEntitySchema),
  },
  {
    ref: 'PublicKeyCredentialCreationOptions',
    description: 'Allows the Relying Party to specify desired attributes of a new credential.',
  },
)

export type PublicKeyCredentialCreationOptions = Static<
  typeof PublicKeyCredentialCreationOptionsSchema
>

export const PublicKeyCredentialEntitySchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  {
    ref: 'PublicKeyCredentialEntity',
    description:
      'Describes a user account or WebAuthn Relying Party associated with a public key credential',
  },
)

export type PublicKeyCredentialEntity = Static<typeof PublicKeyCredentialEntitySchema>

export const PublicKeyCredentialRequestOptionsSchema = Type.Object(
  {
    allowCredentials: Type.Optional(Type.Array(PublicKeyCredentialDescriptorSchema)),
    challenge: Type.Optional(Type.String()),
    rpId: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Integer()),
    userVerification: Type.Optional(UserVerificationRequirementSchema),
  },
  {
    ref: 'PublicKeyCredentialRequestOptions',
    description:
      'Provides the <i>authenticator<i> with the data it needs to generate an assertion.',
  },
)

export type PublicKeyCredentialRequestOptions = Static<
  typeof PublicKeyCredentialRequestOptionsSchema
>

export const PublicKeyResponseSchema = Type.Object(
  {
    publicKey: Type.Optional(Type.String()),
    publicKeys: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'PublicKeyResponse', description: 'JWT Public Key Response Object' },
)

export type PublicKeyResponse = Static<typeof PublicKeyResponseSchema>

export const RateLimitedRequestConfigurationSchema = Type.Object(
  {
    limit: Type.Optional(Type.Integer()),
    timePeriodInSeconds: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'RateLimitedRequestConfiguration', description: '' },
)

export type RateLimitedRequestConfiguration = Static<typeof RateLimitedRequestConfigurationSchema>

export const RawLoginSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    instant: Type.Optional(ZonedDateTimeSchema),
    ipAddress: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'RawLogin',
    description: 'Raw login information for each time a user logs into an application.',
  },
)

export type RawLogin = Static<typeof RawLoginSchema>

export const ReactorFeatureStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('DISCONNECTED'),
    Type.Literal('PENDING'),
    Type.Literal('DISABLED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'ReactorFeatureStatus', description: '' },
)

export type ReactorFeatureStatus = Static<typeof ReactorFeatureStatusSchema>

export const ReactorMetricsSchema = Type.Object(
  {
    breachedPasswordMetrics: Type.Optional(
      Type.Record(Type.String(), BreachedPasswordTenantMetricSchema),
    ),
    mfaMetrics: Type.Optional(Type.Record(Type.String(), MFATenantMetricSchema)),
  },
  { ref: 'ReactorMetrics', description: '' },
)

export type ReactorMetrics = Static<typeof ReactorMetricsSchema>

export const ReactorMetricsResponseSchema = Type.Object(
  { metrics: Type.Optional(ReactorMetricsSchema) },
  { ref: 'ReactorMetricsResponse', description: '' },
)

export type ReactorMetricsResponse = Static<typeof ReactorMetricsResponseSchema>

export const ReactorRequestSchema = Type.Object(
  { license: Type.Optional(Type.String()), licenseId: Type.Optional(Type.String()) },
  { ref: 'ReactorRequest', description: 'Request for managing FusionAuth Reactor and licenses.' },
)

export type ReactorRequest = Static<typeof ReactorRequestSchema>

export const ReactorStatusSchema = Type.Object(
  {
    advancedIdentityProviders: Type.Optional(ReactorFeatureStatusSchema),
    advancedLambdas: Type.Optional(ReactorFeatureStatusSchema),
    advancedMultiFactorAuthentication: Type.Optional(ReactorFeatureStatusSchema),
    advancedOAuthScopes: Type.Optional(ReactorFeatureStatusSchema),
    advancedOAuthScopesCustomScopes: Type.Optional(ReactorFeatureStatusSchema),
    advancedOAuthScopesThirdPartyApplications: Type.Optional(ReactorFeatureStatusSchema),
    advancedRegistration: Type.Optional(ReactorFeatureStatusSchema),
    applicationMultiFactorAuthentication: Type.Optional(ReactorFeatureStatusSchema),
    applicationThemes: Type.Optional(ReactorFeatureStatusSchema),
    breachedPasswordDetection: Type.Optional(ReactorFeatureStatusSchema),
    cimd: Type.Optional(ReactorFeatureStatusSchema),
    clientRiskConfiguration: Type.Optional(ReactorFeatureStatusSchema),
    connectors: Type.Optional(ReactorFeatureStatusSchema),
    dPoP: Type.Optional(ReactorFeatureStatusSchema),
    entityManagement: Type.Optional(ReactorFeatureStatusSchema),
    expiration: Type.Optional(LocalDateSchema),
    imfaWebhooks: Type.Optional(ReactorFeatureStatusSchema),
    intelligentMFA: Type.Optional(ReactorFeatureStatusSchema),
    ipGeoLocation: Type.Optional(ReactorFeatureStatusSchema),
    ipReputation: Type.Optional(ReactorFeatureStatusSchema),
    legacyAdapter: Type.Optional(ReactorFeatureStatusSchema),
    licenseAttributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    licensed: Type.Optional(Type.Boolean()),
    multiFactorLambdas: Type.Optional(ReactorFeatureStatusSchema),
    scimServer: Type.Optional(ReactorFeatureStatusSchema),
    tenantManagerApplication: Type.Optional(ReactorFeatureStatusSchema),
    threatDetection: Type.Optional(ReactorFeatureStatusSchema),
    tokenExchange: Type.Optional(ReactorFeatureStatusSchema),
    universalApplication: Type.Optional(ReactorFeatureStatusSchema),
    userAgentReputation: Type.Optional(ReactorFeatureStatusSchema),
    webAuthn: Type.Optional(ReactorFeatureStatusSchema),
    webAuthnPlatformAuthenticators: Type.Optional(ReactorFeatureStatusSchema),
    webAuthnRoamingAuthenticators: Type.Optional(ReactorFeatureStatusSchema),
  },
  { ref: 'ReactorStatus', description: '' },
)

export type ReactorStatus = Static<typeof ReactorStatusSchema>

export const ReactorResponseSchema = Type.Object(
  { status: Type.Optional(ReactorStatusSchema) },
  { ref: 'ReactorResponse', description: '' },
)

export type ReactorResponse = Static<typeof ReactorResponseSchema>

export const RecentLoginResponseSchema = Type.Object(
  { logins: Type.Optional(Type.Array(DisplayableRawLoginSchema)) },
  { ref: 'RecentLoginResponse', description: 'Response for the user login report.' },
)

export type RecentLoginResponse = Static<typeof RecentLoginResponseSchema>

export const RefreshRequestSchema = Type.Object(
  {
    refreshToken: Type.Optional(Type.String()),
    timeToLiveInSeconds: Type.Optional(Type.Integer()),
    token: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'RefreshRequest', description: '' },
)

export type RefreshRequest = Static<typeof RefreshRequestSchema>

export const RefreshResponseSchema = Type.Object({}, { ref: 'RefreshResponse', description: '' })

export type RefreshResponse = Static<typeof RefreshResponseSchema>

export const RefreshTokenAccessTokenRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    grant_type: Type.Optional(Type.String()),
    refresh_token: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    user_code: Type.Optional(Type.String()),
  },
  {
    ref: 'RefreshTokenAccessTokenRequest',
    description: 'The request object to exchange a Refresh Token for an Access Token.',
  },
)

export type RefreshTokenAccessTokenRequest = Static<typeof RefreshTokenAccessTokenRequestSchema>

export const RefreshTokenImportRequestSchema = Type.Object(
  {
    refreshTokens: Type.Optional(Type.Array(RefreshTokenSchema)),
    validateDbConstraints: Type.Optional(Type.Boolean()),
  },
  { ref: 'RefreshTokenImportRequest', description: 'Refresh Token Import request.' },
)

export type RefreshTokenImportRequest = Static<typeof RefreshTokenImportRequestSchema>

export const RefreshTokenResponseSchema = Type.Object(
  {
    refreshToken: Type.Optional(RefreshTokenSchema),
    refreshTokens: Type.Optional(Type.Array(RefreshTokenSchema)),
  },
  { ref: 'RefreshTokenResponse', description: 'API response for retrieving Refresh Tokens' },
)

export type RefreshTokenResponse = Static<typeof RefreshTokenResponseSchema>

export const RefreshTokenRevokeRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    token: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  {
    ref: 'RefreshTokenRevokeRequest',
    description:
      'Request for the Refresh Token API to revoke a refresh token rather than using the URL parameters.',
  },
)

export type RefreshTokenRevokeRequest = Static<typeof RefreshTokenRevokeRequestSchema>

export const RegistrationDeleteRequestSchema = Type.Object(
  { eventInfo: Type.Optional(EventInfoSchema) },
  { ref: 'RegistrationDeleteRequest', description: 'Registration delete API request object.' },
)

export type RegistrationDeleteRequest = Static<typeof RegistrationDeleteRequestSchema>

export const RegistrationReportResponseSchema = Type.Object(
  { hourlyCounts: Type.Optional(Type.Array(CountSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'RegistrationReportResponse', description: 'Response for the registration report.' },
)

export type RegistrationReportResponse = Static<typeof RegistrationReportResponseSchema>

export const SendSetPasswordIdentityTypeSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('phone'), Type.Literal('doNotSend')],
  {
    ref: 'SendSetPasswordIdentityType',
    description:
      'Used to indicate which identity type a password "request" might go to. It could be  used for send set passwords or send password resets.',
  },
)

export type SendSetPasswordIdentityType = Static<typeof SendSetPasswordIdentityTypeSchema>

export const RegistrationRequestSchema = Type.Object(
  {
    disableDomainBlock: Type.Optional(Type.Boolean()),
    generateAuthenticationToken: Type.Optional(Type.Boolean()),
    registration: Type.Optional(UserRegistrationSchema),
    sendSetPasswordEmail: Type.Optional(Type.Boolean()),
    sendSetPasswordIdentityType: Type.Optional(SendSetPasswordIdentityTypeSchema),
    skipRegistrationVerification: Type.Optional(Type.Boolean()),
    skipVerification: Type.Optional(Type.Boolean()),
    user: Type.Optional(UserSchema),
    verificationIds: Type.Optional(Type.Array(Type.String())),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'RegistrationRequest', description: 'Registration API request object.' },
)

export type RegistrationRequest = Static<typeof RegistrationRequestSchema>

export const VerificationIdSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    oneTimeCode: Type.Optional(Type.String()),
    type: Type.Optional(IdentityTypeSchema),
    value: Type.Optional(Type.String()),
  },
  { ref: 'VerificationId' },
)

export type VerificationId = Static<typeof VerificationIdSchema>

export const RegistrationResponseSchema = Type.Object(
  {
    refreshToken: Type.Optional(Type.String()),
    refreshTokenId: Type.Optional(Type.String({ format: 'uuid' })),
    registration: Type.Optional(UserRegistrationSchema),
    registrationVerificationId: Type.Optional(Type.String()),
    registrationVerificationOneTimeCode: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    tokenExpirationInstant: Type.Optional(ZonedDateTimeSchema),
    user: Type.Optional(UserSchema),
    verificationIds: Type.Optional(Type.Array(VerificationIdSchema)),
  },
  { ref: 'RegistrationResponse', description: 'Registration API request object.' },
)

export type RegistrationResponse = Static<typeof RegistrationResponseSchema>

export const ReindexRequestSchema = Type.Object(
  { index: Type.Optional(Type.String()) },
  { ref: 'ReindexRequest', description: 'Reindex API request' },
)

export type ReindexRequest = Static<typeof ReindexRequestSchema>

export const ReloadRequestSchema = Type.Object(
  { names: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ReloadRequest', description: '' },
)

export type ReloadRequest = Static<typeof ReloadRequestSchema>

export const RequiredLambdaResultSchema = Type.Object(
  {
    required: Type.Optional(Type.Boolean()),
    sendSuspiciousLoginEvent: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'RequiredLambdaResult',
    description: "Represents the inbound lambda parameter 'result' for MFA Required lambdas.",
  },
)

export type RequiredLambdaResult = Static<typeof RequiredLambdaResultSchema>

export const RequiresCORSConfigurationSchema = Type.Object(
  {},
  {
    ref: 'RequiresCORSConfiguration',
    description: 'Interface describing the need for CORS configuration.',
  },
)

export type RequiresCORSConfiguration = Static<typeof RequiresCORSConfigurationSchema>

export const RetrieveUserCodeRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    user_code: Type.Optional(Type.String()),
  },
  {
    ref: 'RetrieveUserCodeRequest',
    description:
      'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant.',
  },
)

export type RetrieveUserCodeRequest = Static<typeof RetrieveUserCodeRequestSchema>

export const RetrieveUserCodeUsingAPIKeyRequestSchema = Type.Object(
  {
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    user_code: Type.Optional(Type.String()),
  },
  {
    ref: 'RetrieveUserCodeUsingAPIKeyRequest',
    description:
      'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant using an API key',
  },
)

export type RetrieveUserCodeUsingAPIKeyRequest = Static<
  typeof RetrieveUserCodeUsingAPIKeyRequestSchema
>

export const SAMLv2ApplicationConfigurationSchema = Type.Object(
  {
    buttonImageURL: Type.Optional(Type.String()),
    buttonText: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'SAMLv2ApplicationConfiguration', description: '' },
)

export type SAMLv2ApplicationConfiguration = Static<typeof SAMLv2ApplicationConfigurationSchema>

export const SAMLv2IdPInitiatedApplicationConfigurationSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    createRegistration: Type.Optional(Type.Boolean()),
  },
  { ref: 'SAMLv2IdPInitiatedApplicationConfiguration', description: '' },
)

export type SAMLv2IdPInitiatedApplicationConfiguration = Static<
  typeof SAMLv2IdPInitiatedApplicationConfigurationSchema
>

export const SMSMessageTemplateSchema = Type.Object(
  {
    defaultTemplate: Type.Optional(Type.String()),
    localizedTemplates: Type.Optional(LocalizedStringsSchema),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(MessageTypeSchema),
  },
  { ref: 'SMSMessageTemplate', description: '' },
)

export type SMSMessageTemplate = Static<typeof SMSMessageTemplateSchema>

export const UserSearchCriteriaSchema = Type.Object(
  {
    accurateTotal: Type.Optional(Type.Boolean()),
    ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    nextResults: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    queryString: Type.Optional(Type.String()),
    sortFields: Type.Optional(Type.Array(SortFieldSchema)),
  },
  {
    ref: 'UserSearchCriteria',
    description:
      'This class is the user query. It provides a build pattern as well as public fields for use on forms and in actions.',
  },
)

export type UserSearchCriteria = Static<typeof UserSearchCriteriaSchema>

export const SearchRequestSchema = Type.Object(
  {
    search: Type.Optional(UserSearchCriteriaSchema),
    expand: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SearchRequest', description: 'Search API request.' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SearchResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer()),
    nextResults: Type.Optional(Type.String()),
    users: Type.Optional(Type.Array(UserSchema)),
    expandable: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SearchResponse', description: 'Search API response.' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const SearchResultsSchema = Type.Object(
  {
    nextResults: Type.Optional(Type.String()),
    results: Type.Optional(Type.Array(Type.Object({}))),
    total: Type.Optional(Type.Integer()),
    totalEqualToActual: Type.Optional(Type.Boolean()),
  },
  { ref: 'SearchResults', description: 'Search results.' },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const SecretResponseSchema = Type.Object(
  { secret: Type.Optional(Type.String()), secretBase32Encoded: Type.Optional(Type.String()) },
  { ref: 'SecretResponse', description: '' },
)

export type SecretResponse = Static<typeof SecretResponseSchema>

export const SecureIdentitySchema = Type.Object(
  {
    identities: Type.Optional(Type.Array(UserIdentitySchema)),
    breachedPasswordLastCheckedInstant: Type.Optional(ZonedDateTimeSchema),
    breachedPasswordStatus: Type.Optional(BreachedPasswordStatusSchema),
    connectorId: Type.Optional(Type.String({ format: 'uuid' })),
    encryptionScheme: Type.Optional(Type.String()),
    factor: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    lastLoginInstant: Type.Optional(ZonedDateTimeSchema),
    password: Type.Optional(Type.String()),
    passwordChangeReason: Type.Optional(ChangePasswordReasonSchema),
    passwordChangeRequired: Type.Optional(Type.Boolean()),
    passwordLastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    salt: Type.Optional(Type.String()),
    uniqueUsername: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    usernameStatus: Type.Optional(ContentStatusSchema),
    verified: Type.Optional(Type.Boolean()),
    verifiedInstant: Type.Optional(ZonedDateTimeSchema),
  },
  { ref: 'SecureIdentity', description: '' },
)

export type SecureIdentity = Static<typeof SecureIdentitySchema>

export const SendRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    bccAddresses: Type.Optional(Type.Array(Type.String())),
    ccAddresses: Type.Optional(Type.Array(Type.String())),
    preferredLanguages: Type.Optional(Type.Array(LocaleSchema)),
    requestData: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    toAddresses: Type.Optional(Type.Array(EmailAddressSchema)),
    userIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'SendRequest', description: '' },
)

export type SendRequest = Static<typeof SendRequestSchema>

export const SendResponseSchema = Type.Object(
  {
    anonymousResults: Type.Optional(Type.Record(Type.String(), EmailTemplateErrorsSchema)),
    results: Type.Optional(Type.Record(Type.String(), EmailTemplateErrorsSchema)),
  },
  { ref: 'SendResponse', description: '' },
)

export type SendResponse = Static<typeof SendResponseSchema>

export const SimpleThemeVariablesSchema = Type.Object(
  {
    alertBackgroundColor: Type.Optional(Type.String()),
    alertFontColor: Type.Optional(Type.String()),
    backgroundImageURL: Type.Optional(Type.String()),
    backgroundSize: Type.Optional(Type.String()),
    borderRadius: Type.Optional(Type.String()),
    deleteButtonColor: Type.Optional(Type.String()),
    deleteButtonFocusColor: Type.Optional(Type.String()),
    deleteButtonTextColor: Type.Optional(Type.String()),
    deleteButtonTextFocusColor: Type.Optional(Type.String()),
    errorFontColor: Type.Optional(Type.String()),
    errorIconColor: Type.Optional(Type.String()),
    favicons: Type.Optional(Type.Array(FaviconSchema)),
    fontColor: Type.Optional(Type.String()),
    fontFamily: Type.Optional(Type.String()),
    footerDisplay: Type.Optional(Type.Boolean()),
    iconBackgroundColor: Type.Optional(Type.String()),
    iconColor: Type.Optional(Type.String()),
    infoIconColor: Type.Optional(Type.String()),
    inputBackgroundColor: Type.Optional(Type.String()),
    inputIconColor: Type.Optional(Type.String()),
    inputTextColor: Type.Optional(Type.String()),
    linkTextColor: Type.Optional(Type.String()),
    linkTextFocusColor: Type.Optional(Type.String()),
    logoImageSize: Type.Optional(Type.String()),
    logoImageURL: Type.Optional(Type.String()),
    monoFontColor: Type.Optional(Type.String()),
    monoFontFamily: Type.Optional(Type.String()),
    pageBackgroundColor: Type.Optional(Type.String()),
    panelBackgroundColor: Type.Optional(Type.String()),
    primaryButtonColor: Type.Optional(Type.String()),
    primaryButtonFocusColor: Type.Optional(Type.String()),
    primaryButtonTextColor: Type.Optional(Type.String()),
    primaryButtonTextFocusColor: Type.Optional(Type.String()),
  },
  {
    ref: 'SimpleThemeVariables',
    description: 'Theme object for values used in the css variables for simple themes.',
  },
)

export type SimpleThemeVariables = Static<typeof SimpleThemeVariablesSchema>

export const StatusResponseSchema = Type.Object(
  {},
  { ref: 'StatusResponse', description: 'The public Status API response' },
)

export type StatusResponse = Static<typeof StatusResponseSchema>

export const SubjectTokenInfoSchema = Type.Object(
  {
    iss: Type.Optional(Type.String()),
    jti: Type.Optional(Type.String()),
    sub: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    validationStatus: Type.Optional(SubjectTokenValidationStatusSchema),
  },
  {
    ref: 'SubjectTokenInfo',
    description: 'Nested structure for subject token information in the webhook payload.',
  },
)

export type SubjectTokenInfo = Static<typeof SubjectTokenInfoSchema>

export const SupportsPostBindingsSchema = Type.Object(
  {},
  {
    ref: 'SupportsPostBindings',
    description:
      'Helper interface that indicates an identity provider can be federated to using the HTTP POST method.',
  },
)

export type SupportsPostBindings = Static<typeof SupportsPostBindingsSchema>

export const TokenExchangeAuditLogConfigurationSchema = Type.Object(
  { numberOfDaysToRetain: Type.Optional(Type.Integer()) },
  {
    ref: 'TokenExchangeAuditLogConfiguration',
    description:
      'The system configuration for token exchange audit log data.  <p>  Deleting these entries is mandatory, so this configuration intentionally has no enabled flag. Token exchange volume can be high enough  that retaining entries indefinitely would grow the database without bound. Longer retention is served by ingesting the token exchange  webhooks into external storage.',
  },
)

export type TokenExchangeAuditLogConfiguration = Static<
  typeof TokenExchangeAuditLogConfigurationSchema
>

export const SystemTrustedProxyConfigurationPolicySchema = Type.Union(
  [Type.Literal('All'), Type.Literal('OnlyConfigured')],
  { ref: 'SystemTrustedProxyConfigurationPolicy', description: '' },
)

export type SystemTrustedProxyConfigurationPolicy = Static<
  typeof SystemTrustedProxyConfigurationPolicySchema
>

export const SystemTrustedProxyConfigurationSchema = Type.Object(
  {
    trustPolicy: Type.Optional(SystemTrustedProxyConfigurationPolicySchema),
    trusted: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SystemTrustedProxyConfiguration', description: '' },
)

export type SystemTrustedProxyConfiguration = Static<typeof SystemTrustedProxyConfigurationSchema>

export const UIConfigurationSchema = Type.Object(
  {
    headerColor: Type.Optional(Type.String()),
    logoURL: Type.Optional(Type.String()),
    menuFontColor: Type.Optional(Type.String()),
  },
  { ref: 'UIConfiguration' },
)

export type UIConfiguration = Static<typeof UIConfigurationSchema>

export const UsageDataConfigurationSchema = Type.Object(
  { numberOfDaysToRetain: Type.Optional(Type.Integer()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'UsageDataConfiguration', description: 'Config for Usage Data  Stats' },
)

export type UsageDataConfiguration = Static<typeof UsageDataConfigurationSchema>

export const WebhookEventLogConfigurationSchema = Type.Object(
  { delete: Type.Optional(DeleteConfigurationSchema), enabled: Type.Optional(Type.Boolean()) },
  {
    ref: 'WebhookEventLogConfiguration',
    description: 'The system configuration for Webhook Event Log data.',
  },
)

export type WebhookEventLogConfiguration = Static<typeof WebhookEventLogConfigurationSchema>

export const SystemConfigurationSchema = Type.Object(
  {
    auditLogConfiguration: Type.Optional(AuditLogConfigurationSchema),
    corsConfiguration: Type.Optional(CORSConfigurationSchema),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    eventLogConfiguration: Type.Optional(EventLogConfigurationSchema),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    loginRecordConfiguration: Type.Optional(LoginRecordConfigurationSchema),
    reportTimezone: Type.Optional(ZoneIdSchema),
    tokenExchangeAuditLogConfiguration: Type.Optional(TokenExchangeAuditLogConfigurationSchema),
    trustedProxyConfiguration: Type.Optional(SystemTrustedProxyConfigurationSchema),
    uiConfiguration: Type.Optional(UIConfigurationSchema),
    usageDataConfiguration: Type.Optional(UsageDataConfigurationSchema),
    webhookEventLogConfiguration: Type.Optional(WebhookEventLogConfigurationSchema),
  },
  { ref: 'SystemConfiguration', description: '' },
)

export type SystemConfiguration = Static<typeof SystemConfigurationSchema>

export const SystemConfigurationRequestSchema = Type.Object(
  { systemConfiguration: Type.Optional(SystemConfigurationSchema) },
  { ref: 'SystemConfigurationRequest', description: 'Request for the system configuration API.' },
)

export type SystemConfigurationRequest = Static<typeof SystemConfigurationRequestSchema>

export const SystemConfigurationResponseSchema = Type.Object(
  { systemConfiguration: Type.Optional(SystemConfigurationSchema) },
  { ref: 'SystemConfigurationResponse', description: 'Response for the system configuration API.' },
)

export type SystemConfigurationResponse = Static<typeof SystemConfigurationResponseSchema>

export const SystemLogsExportRequestSchema = Type.Object(
  {
    includeArchived: Type.Optional(Type.Boolean()),
    lastNBytes: Type.Optional(Type.Integer()),
    dateTimeSecondsFormat: Type.Optional(Type.String()),
    zoneId: Type.Optional(ZoneIdSchema),
  },
  { ref: 'SystemLogsExportRequest', description: '' },
)

export type SystemLogsExportRequest = Static<typeof SystemLogsExportRequestSchema>

export const TemplatesSchema = Type.Object(
  {
    accountEdit: Type.Optional(Type.String()),
    accountIndex: Type.Optional(Type.String()),
    accountTwoFactorDisable: Type.Optional(Type.String()),
    accountTwoFactorEdit: Type.Optional(Type.String()),
    accountTwoFactorEnable: Type.Optional(Type.String()),
    accountTwoFactorIndex: Type.Optional(Type.String()),
    accountWebAuthnAdd: Type.Optional(Type.String()),
    accountWebAuthnDelete: Type.Optional(Type.String()),
    accountWebAuthnIndex: Type.Optional(Type.String()),
    confirmationRequired: Type.Optional(Type.String()),
    emailComplete: Type.Optional(Type.String()),
    emailSent: Type.Optional(Type.String()),
    emailVerificationRequired: Type.Optional(Type.String()),
    emailVerify: Type.Optional(Type.String()),
    helpers: Type.Optional(Type.String()),
    index: Type.Optional(Type.String()),
    oauth2Authorize: Type.Optional(Type.String()),
    oauth2AuthorizedNotRegistered: Type.Optional(Type.String()),
    oauth2ChildRegistrationNotAllowed: Type.Optional(Type.String()),
    oauth2ChildRegistrationNotAllowedComplete: Type.Optional(Type.String()),
    oauth2CompleteRegistration: Type.Optional(Type.String()),
    oauth2Consent: Type.Optional(Type.String()),
    oauth2Device: Type.Optional(Type.String()),
    oauth2DeviceComplete: Type.Optional(Type.String()),
    oauth2Error: Type.Optional(Type.String()),
    oauth2Logout: Type.Optional(Type.String()),
    oauth2Passwordless: Type.Optional(Type.String()),
    oauth2Register: Type.Optional(Type.String()),
    oauth2StartIdPLink: Type.Optional(Type.String()),
    oauth2TwoFactor: Type.Optional(Type.String()),
    oauth2TwoFactorEnable: Type.Optional(Type.String()),
    oauth2TwoFactorEnableComplete: Type.Optional(Type.String()),
    oauth2TwoFactorMethods: Type.Optional(Type.String()),
    oauth2Wait: Type.Optional(Type.String()),
    oauth2WebAuthn: Type.Optional(Type.String()),
    oauth2WebAuthnReauth: Type.Optional(Type.String()),
    oauth2WebAuthnReauthEnable: Type.Optional(Type.String()),
    passwordChange: Type.Optional(Type.String()),
    passwordComplete: Type.Optional(Type.String()),
    passwordForgot: Type.Optional(Type.String()),
    passwordSent: Type.Optional(Type.String()),
    phoneComplete: Type.Optional(Type.String()),
    phoneSent: Type.Optional(Type.String()),
    phoneVerificationRequired: Type.Optional(Type.String()),
    phoneVerify: Type.Optional(Type.String()),
    registrationComplete: Type.Optional(Type.String()),
    registrationSent: Type.Optional(Type.String()),
    registrationVerificationRequired: Type.Optional(Type.String()),
    registrationVerify: Type.Optional(Type.String()),
    samlv2Logout: Type.Optional(Type.String()),
    unauthorized: Type.Optional(Type.String()),
    emailSend: Type.Optional(Type.String()),
    registrationSend: Type.Optional(Type.String()),
  },
  { ref: 'Templates' },
)

export type Templates = Static<typeof TemplatesSchema>

export const TenantAccessControlConfigurationSchema = Type.Object(
  { uiIPAccessControlListId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'TenantAccessControlConfiguration', description: '' },
)

export type TenantAccessControlConfiguration = Static<typeof TenantAccessControlConfigurationSchema>

export const TenantCaptchaConfigurationSchema = Type.Object(
  {
    captchaMethod: Type.Optional(CaptchaMethodSchema),
    secretKey: Type.Optional(Type.String()),
    siteKey: Type.Optional(Type.String()),
    threshold: Type.Optional(Type.Number()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'TenantCaptchaConfiguration', description: '' },
)

export type TenantCaptchaConfiguration = Static<typeof TenantCaptchaConfigurationSchema>

export const TenantFormConfigurationSchema = Type.Object(
  { adminUserFormId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'TenantFormConfiguration', description: '' },
)

export type TenantFormConfiguration = Static<typeof TenantFormConfigurationSchema>

export const TenantLambdaConfigurationSchema = Type.Object(
  {
    loginValidationId: Type.Optional(Type.String({ format: 'uuid' })),
    multiFactorRequirementId: Type.Optional(Type.String({ format: 'uuid' })),
    scimEnterpriseUserRequestConverterId: Type.Optional(Type.String({ format: 'uuid' })),
    scimEnterpriseUserResponseConverterId: Type.Optional(Type.String({ format: 'uuid' })),
    scimGroupRequestConverterId: Type.Optional(Type.String({ format: 'uuid' })),
    scimGroupResponseConverterId: Type.Optional(Type.String({ format: 'uuid' })),
    scimUserRequestConverterId: Type.Optional(Type.String({ format: 'uuid' })),
    scimUserResponseConverterId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'TenantLambdaConfiguration', description: '' },
)

export type TenantLambdaConfiguration = Static<typeof TenantLambdaConfigurationSchema>

export const TenantLoginConfigurationSchema = Type.Object(
  { requireAuthentication: Type.Optional(Type.Boolean()) },
  { ref: 'TenantLoginConfiguration', description: '' },
)

export type TenantLoginConfiguration = Static<typeof TenantLoginConfigurationSchema>

export const TenantMultiFactorConfigurationSchema = Type.Object(
  {
    authenticator: Type.Optional(MultiFactorAuthenticatorMethodSchema),
    debug: Type.Optional(Type.Boolean()),
    email: Type.Optional(MultiFactorEmailMethodSchema),
    loginPolicy: Type.Optional(MultiFactorLoginPolicySchema),
    sms: Type.Optional(MultiFactorSMSMethodSchema),
    voice: Type.Optional(MultiFactorVoiceMethodSchema),
  },
  { ref: 'TenantMultiFactorConfiguration', description: '' },
)

export type TenantMultiFactorConfiguration = Static<typeof TenantMultiFactorConfigurationSchema>

export const TenantOAuth2ConfigurationSchema = Type.Object(
  { clientCredentialsAccessTokenPopulateLambdaId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'TenantOAuth2Configuration' },
)

export type TenantOAuth2Configuration = Static<typeof TenantOAuth2ConfigurationSchema>

export const TenantPhoneConfigurationSchema = Type.Object(
  {
    adminTwoFactorMethodRemoveTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    forgotPasswordTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    identityUpdateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    implicitPhoneVerificationAllowed: Type.Optional(Type.Boolean()),
    loginIdInUseOnCreateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginIdInUseOnUpdateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginNewDeviceTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    loginSuspiciousTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    messengerId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordResetSuccessTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordUpdateTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    passwordlessTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    setPasswordTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodAddTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorMethodRemoveTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    unverified: Type.Optional(PhoneUnverifiedOptionsSchema),
    verificationCompleteTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationStrategy: Type.Optional(VerificationStrategySchema),
    verificationTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    verifyPhoneNumber: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'TenantPhoneConfiguration',
    description: 'Hold tenant phone configuration for passwordless and verification cases.',
  },
)

export type TenantPhoneConfiguration = Static<typeof TenantPhoneConfigurationSchema>

export const TenantRateLimitConfigurationSchema = Type.Object(
  {
    cimdClientRegistration: Type.Optional(RateLimitedRequestConfigurationSchema),
    failedLogin: Type.Optional(RateLimitedRequestConfigurationSchema),
    forgotPassword: Type.Optional(RateLimitedRequestConfigurationSchema),
    sendEmailVerification: Type.Optional(RateLimitedRequestConfigurationSchema),
    sendPasswordless: Type.Optional(RateLimitedRequestConfigurationSchema),
    sendPasswordlessPhone: Type.Optional(RateLimitedRequestConfigurationSchema),
    sendPhoneVerification: Type.Optional(RateLimitedRequestConfigurationSchema),
    sendRegistrationVerification: Type.Optional(RateLimitedRequestConfigurationSchema),
    sendTwoFactor: Type.Optional(RateLimitedRequestConfigurationSchema),
  },
  { ref: 'TenantRateLimitConfiguration', description: '' },
)

export type TenantRateLimitConfiguration = Static<typeof TenantRateLimitConfigurationSchema>

export const TenantRegistrationConfigurationSchema = Type.Object(
  { blockedDomains: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })) },
  { ref: 'TenantRegistrationConfiguration', description: '' },
)

export type TenantRegistrationConfiguration = Static<typeof TenantRegistrationConfigurationSchema>

export const TenantSCIMServerConfigurationSchema = Type.Object(
  {
    clientEntityTypeId: Type.Optional(Type.String({ format: 'uuid' })),
    schemas: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    serverEntityTypeId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'TenantSCIMServerConfiguration', description: '' },
)

export type TenantSCIMServerConfiguration = Static<typeof TenantSCIMServerConfigurationSchema>

export const TenantSSOConfigurationSchema = Type.Object(
  {
    allowAccessTokenBootstrap: Type.Optional(Type.Boolean()),
    deviceTrustTimeToLiveInSeconds: Type.Optional(Type.Integer()),
  },
  { ref: 'TenantSSOConfiguration', description: '' },
)

export type TenantSSOConfiguration = Static<typeof TenantSSOConfigurationSchema>

export const TenantTokenExchangeConfigurationSchema = Type.Object(
  {
    allowedIssuers: Type.Optional(Type.Array(Type.String())),
    debug: Type.Optional(Type.Boolean()),
    maxClaimDepth: Type.Optional(Type.Integer()),
    policyEngine: Type.Optional(TokenExchangePolicyEngineSchema),
    policyEngineLambdaId: Type.Optional(Type.String({ format: 'uuid' })),
    populateLambdaId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'TenantTokenExchangeConfiguration',
    description: 'Tenant level configuration for RFC 8693 token exchange.',
  },
)

export type TenantTokenExchangeConfiguration = Static<typeof TenantTokenExchangeConfigurationSchema>

export const TenantUserDeletePolicySchema = Type.Object(
  { unverified: Type.Optional(TimeBasedDeletePolicySchema) },
  { ref: 'TenantUserDeletePolicy', description: 'A Tenant-level policy for deleting Users.' },
)

export type TenantUserDeletePolicy = Static<typeof TenantUserDeletePolicySchema>

export const UniqueUsernameStrategySchema = Type.Union(
  [Type.Literal('Always'), Type.Literal('OnCollision')],
  { ref: 'UniqueUsernameStrategy' },
)

export type UniqueUsernameStrategy = Static<typeof UniqueUsernameStrategySchema>

export const UniqueUsernameConfigurationSchema = Type.Object(
  {
    numberOfDigits: Type.Optional(Type.Integer()),
    separator: Type.Optional(Type.String()),
    strategy: Type.Optional(UniqueUsernameStrategySchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'UniqueUsernameConfiguration' },
)

export type UniqueUsernameConfiguration = Static<typeof UniqueUsernameConfigurationSchema>

export const TenantUsernameConfigurationSchema = Type.Object(
  { unique: Type.Optional(UniqueUsernameConfigurationSchema) },
  { ref: 'TenantUsernameConfiguration', description: '' },
)

export type TenantUsernameConfiguration = Static<typeof TenantUsernameConfigurationSchema>

export const TenantWebAuthnWorkflowConfigurationSchema = Type.Object(
  {
    authenticatorAttachmentPreference: Type.Optional(AuthenticatorAttachmentPreferenceSchema),
    userVerificationRequirement: Type.Optional(UserVerificationRequirementSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'TenantWebAuthnWorkflowConfiguration', description: '' },
)

export type TenantWebAuthnWorkflowConfiguration = Static<
  typeof TenantWebAuthnWorkflowConfigurationSchema
>

export const TenantWebAuthnConfigurationSchema = Type.Object(
  {
    bootstrapWorkflow: Type.Optional(TenantWebAuthnWorkflowConfigurationSchema),
    debug: Type.Optional(Type.Boolean()),
    reauthenticationWorkflow: Type.Optional(TenantWebAuthnWorkflowConfigurationSchema),
    relyingPartyId: Type.Optional(Type.String()),
    relyingPartyName: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'TenantWebAuthnConfiguration', description: 'Tenant-level configuration for WebAuthn' },
)

export type TenantWebAuthnConfiguration = Static<typeof TenantWebAuthnConfigurationSchema>

export const TenantSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    accessControlConfiguration: Type.Optional(TenantAccessControlConfigurationSchema),
    baseURL: Type.Optional(Type.String()),
    captchaConfiguration: Type.Optional(TenantCaptchaConfigurationSchema),
    clientRiskConfiguration: Type.Optional(ClientRiskConfigurationSchema),
    configured: Type.Optional(Type.Boolean()),
    connectorPolicies: Type.Optional(Type.Array(ConnectorPolicySchema)),
    emailConfiguration: Type.Optional(EmailConfigurationSchema),
    eventConfiguration: Type.Optional(EventConfigurationSchema),
    externalIdentifierConfiguration: Type.Optional(ExternalIdentifierConfigurationSchema),
    failedAuthenticationConfiguration: Type.Optional(FailedAuthenticationConfigurationSchema),
    familyConfiguration: Type.Optional(FamilyConfigurationSchema),
    formConfiguration: Type.Optional(TenantFormConfigurationSchema),
    httpSessionMaxInactiveInterval: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    issuer: Type.Optional(Type.String()),
    jwtConfiguration: Type.Optional(JWTConfigurationSchema),
    lambdaConfiguration: Type.Optional(TenantLambdaConfigurationSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    loginConfiguration: Type.Optional(TenantLoginConfigurationSchema),
    logoutURL: Type.Optional(Type.String()),
    maximumPasswordAge: Type.Optional(MaximumPasswordAgeSchema),
    minimumPasswordAge: Type.Optional(MinimumPasswordAgeSchema),
    multiFactorConfiguration: Type.Optional(TenantMultiFactorConfigurationSchema),
    name: Type.Optional(Type.String()),
    oauthConfiguration: Type.Optional(TenantOAuth2ConfigurationSchema),
    passwordEncryptionConfiguration: Type.Optional(PasswordEncryptionConfigurationSchema),
    passwordValidationRules: Type.Optional(PasswordValidationRulesSchema),
    phoneConfiguration: Type.Optional(TenantPhoneConfigurationSchema),
    rateLimitConfiguration: Type.Optional(TenantRateLimitConfigurationSchema),
    registrationConfiguration: Type.Optional(TenantRegistrationConfigurationSchema),
    scimServerConfiguration: Type.Optional(TenantSCIMServerConfigurationSchema),
    ssoConfiguration: Type.Optional(TenantSSOConfigurationSchema),
    state: Type.Optional(ObjectStateSchema),
    themeId: Type.Optional(Type.String({ format: 'uuid' })),
    tokenExchangeConfiguration: Type.Optional(TenantTokenExchangeConfigurationSchema),
    userDeletePolicy: Type.Optional(TenantUserDeletePolicySchema),
    usernameConfiguration: Type.Optional(TenantUsernameConfigurationSchema),
    webAuthnConfiguration: Type.Optional(TenantWebAuthnConfigurationSchema),
  },
  { ref: 'Tenant', description: '' },
)

export type Tenant = Static<typeof TenantSchema>

export const TenantDeleteRequestSchema = Type.Object(
  { async: Type.Optional(Type.Boolean()), eventInfo: Type.Optional(EventInfoSchema) },
  {
    ref: 'TenantDeleteRequest',
    description:
      'Request for the Tenant API to delete a tenant rather than using the URL parameters.',
  },
)

export type TenantDeleteRequest = Static<typeof TenantDeleteRequestSchema>

export const TenantManagerApplicationConfigurationSchema = Type.Object(
  { applicationId: Type.Optional(Type.String({ format: 'uuid' })) },
  {
    ref: 'TenantManagerApplicationConfiguration',
    description: 'Tenant Manager application configuration.',
  },
)

export type TenantManagerApplicationConfiguration = Static<
  typeof TenantManagerApplicationConfigurationSchema
>

export const TenantManagerIdentityProviderTypeConfigurationSchema = Type.Object(
  {
    defaultAttributeMappings: Type.Optional(Type.Record(Type.String(), Type.String())),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkingStrategy: Type.Optional(IdentityProviderLinkingStrategySchema),
    type: Type.Optional(IdentityProviderTypeSchema),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'TenantManagerIdentityProviderTypeConfiguration',
    description: 'Configuration object for identity provider types allowed in Tenant Manager',
  },
)

export type TenantManagerIdentityProviderTypeConfiguration = Static<
  typeof TenantManagerIdentityProviderTypeConfigurationSchema
>

export const TenantManagerConfigurationSchema = Type.Object(
  {
    applicationConfigurations: Type.Optional(
      Type.Array(TenantManagerApplicationConfigurationSchema),
    ),
    attributeFormId: Type.Optional(Type.String({ format: 'uuid' })),
    brandName: Type.Optional(Type.String()),
    identityProviderTypeConfigurations: Type.Optional(
      Type.Record(Type.String(), TenantManagerIdentityProviderTypeConfigurationSchema),
    ),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
  },
  {
    ref: 'TenantManagerConfiguration',
    description: 'Configuration object for the Tenant Manager.',
  },
)

export type TenantManagerConfiguration = Static<typeof TenantManagerConfigurationSchema>

export const TenantManagerConfigurationRequestSchema = Type.Object(
  { tenantManagerConfiguration: Type.Optional(TenantManagerConfigurationSchema) },
  {
    ref: 'TenantManagerConfigurationRequest',
    description: 'The Tenant Manager configuration request object',
  },
)

export type TenantManagerConfigurationRequest = Static<
  typeof TenantManagerConfigurationRequestSchema
>

export const TenantManagerConfigurationResponseSchema = Type.Object(
  { tenantManagerConfiguration: Type.Optional(TenantManagerConfigurationSchema) },
  {
    ref: 'TenantManagerConfigurationResponse',
    description: 'The Tenant Manager configuration response object',
  },
)

export type TenantManagerConfigurationResponse = Static<
  typeof TenantManagerConfigurationResponseSchema
>

export const TenantManagerIdentityProviderTypeConfigurationRequestSchema = Type.Object(
  { typeConfiguration: Type.Optional(TenantManagerIdentityProviderTypeConfigurationSchema) },
  {
    ref: 'TenantManagerIdentityProviderTypeConfigurationRequest',
    description: 'The Tenant Manager IdP type configuration request object',
  },
)

export type TenantManagerIdentityProviderTypeConfigurationRequest = Static<
  typeof TenantManagerIdentityProviderTypeConfigurationRequestSchema
>

export const TenantManagerIdentityProviderTypeConfigurationResponseSchema = Type.Object(
  { typeConfiguration: Type.Optional(TenantManagerIdentityProviderTypeConfigurationSchema) },
  {
    ref: 'TenantManagerIdentityProviderTypeConfigurationResponse',
    description: 'The Tenant Manager IdP type configuration response object',
  },
)

export type TenantManagerIdentityProviderTypeConfigurationResponse = Static<
  typeof TenantManagerIdentityProviderTypeConfigurationResponseSchema
>

export const TenantRequestSchema = Type.Object(
  {
    sourceTenantId: Type.Optional(Type.String({ format: 'uuid' })),
    tenant: Type.Optional(TenantSchema),
    webhookIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'TenantRequest', description: '' },
)

export type TenantRequest = Static<typeof TenantRequestSchema>

export const TenantResponseSchema = Type.Object(
  { tenant: Type.Optional(TenantSchema), tenants: Type.Optional(Type.Array(TenantSchema)) },
  { ref: 'TenantResponse', description: '' },
)

export type TenantResponse = Static<typeof TenantResponseSchema>

export const TenantSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'TenantSearchCriteria', description: 'Search criteria for Tenants' },
)

export type TenantSearchCriteria = Static<typeof TenantSearchCriteriaSchema>

export const TenantSearchRequestSchema = Type.Object(
  { search: Type.Optional(TenantSearchCriteriaSchema) },
  { ref: 'TenantSearchRequest', description: 'Search request for Tenants' },
)

export type TenantSearchRequest = Static<typeof TenantSearchRequestSchema>

export const TenantSearchResponseSchema = Type.Object(
  { tenants: Type.Optional(Type.Array(TenantSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'TenantSearchResponse', description: 'Tenant search response' },
)

export type TenantSearchResponse = Static<typeof TenantSearchResponseSchema>

export const TenantUnverifiedConfigurationSchema = Type.Object(
  {
    email: Type.Optional(UnverifiedBehaviorSchema),
    whenGated: Type.Optional(RegistrationUnverifiedOptionsSchema),
  },
  { ref: 'TenantUnverifiedConfiguration', description: '' },
)

export type TenantUnverifiedConfiguration = Static<typeof TenantUnverifiedConfigurationSchema>

export const TenantableSchema = Type.Object({}, { ref: 'Tenantable', description: '' })

export type Tenantable = Static<typeof TenantableSchema>

export const TestEventSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'TestEvent', description: '' },
)

export type TestEvent = Static<typeof TestEventSchema>

export const ThemeTypeSchema = Type.Union([Type.Literal('advanced'), Type.Literal('simple')], {
  ref: 'ThemeType',
})

export type ThemeType = Static<typeof ThemeTypeSchema>

export const ThemeSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    defaultMessages: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    localizedMessages: Type.Optional(LocalizedStringsSchema),
    name: Type.Optional(Type.String()),
    stylesheet: Type.Optional(Type.String()),
    templates: Type.Optional(TemplatesSchema),
    type: Type.Optional(ThemeTypeSchema),
    variables: Type.Optional(SimpleThemeVariablesSchema),
  },
  { ref: 'Theme', description: '' },
)

export type Theme = Static<typeof ThemeSchema>

export const ThemeRequestSchema = Type.Object(
  {
    sourceThemeId: Type.Optional(Type.String({ format: 'uuid' })),
    theme: Type.Optional(ThemeSchema),
  },
  { ref: 'ThemeRequest', description: 'Theme API request object.' },
)

export type ThemeRequest = Static<typeof ThemeRequestSchema>

export const ThemeResponseSchema = Type.Object(
  { theme: Type.Optional(ThemeSchema), themes: Type.Optional(Type.Array(ThemeSchema)) },
  { ref: 'ThemeResponse', description: 'Theme API response object.' },
)

export type ThemeResponse = Static<typeof ThemeResponseSchema>

export const ThemeSearchCriteriaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    type: Type.Optional(ThemeTypeSchema),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'ThemeSearchCriteria', description: 'Search criteria for themes' },
)

export type ThemeSearchCriteria = Static<typeof ThemeSearchCriteriaSchema>

export const ThemeSearchRequestSchema = Type.Object(
  { search: Type.Optional(ThemeSearchCriteriaSchema) },
  { ref: 'ThemeSearchRequest', description: 'Search request for Themes.' },
)

export type ThemeSearchRequest = Static<typeof ThemeSearchRequestSchema>

export const ThemeSearchResponseSchema = Type.Object(
  { themes: Type.Optional(Type.Array(ThemeSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'ThemeSearchResponse', description: 'Search response for Themes' },
)

export type ThemeSearchResponse = Static<typeof ThemeSearchResponseSchema>

export const TokenExchangeOutcomeSchema = Type.Union(
  [
    Type.Literal('CLIENT_AUTHENTICATION_FAILED'),
    Type.Literal('CLIENT_DISALLOWED'),
    Type.Literal('CLIENT_REQUEST_FAILURE'),
    Type.Literal('DEPTH_EXCEEDED'),
    Type.Literal('POLICY_DENIED'),
    Type.Literal('POLICY_LAMBDA_ERROR'),
    Type.Literal('POPULATE_LAMBDA_ERROR'),
    Type.Literal('SUBJECT_TOKEN_INVALID'),
    Type.Literal('SUCCESS'),
    Type.Literal('TENANT_DISALLOWED'),
    Type.Literal('WEBHOOK_FAILURE'),
  ],
  {
    ref: 'TokenExchangeOutcome',
    description:
      'The terminal outcome of a token exchange attempt. Every failure stage gets a distinct value so a denial can be attributed to the stage  that rejected it.',
  },
)

export type TokenExchangeOutcome = Static<typeof TokenExchangeOutcomeSchema>

export const TokenExchangeAuditLogSchema = Type.Object(
  {
    actChain: Type.Optional(Type.String()),
    delegationSemantics: Type.Optional(TokenExchangeDelegationSemanticsSchema),
    eventId: Type.Optional(Type.String({ format: 'uuid' })),
    exchangerClientId: Type.Optional(Type.String({ format: 'uuid' })),
    grantedAudience: Type.Optional(Type.String()),
    grantedScope: Type.Optional(Type.String()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    intent: Type.Optional(Type.String()),
    issuedTokenJti: Type.Optional(Type.String()),
    outcome: Type.Optional(TokenExchangeOutcomeSchema),
    policyDecision: Type.Optional(TokenExchangePolicyDecisionSchema),
    policyDecisionDurationMs: Type.Optional(Type.Integer()),
    policyEngine: Type.Optional(TokenExchangePolicyEngineSchema),
    requestedAudience: Type.Optional(Type.String()),
    subjectTokenIss: Type.Optional(Type.String()),
    subjectTokenJti: Type.Optional(Type.String()),
    subjectTokenSub: Type.Optional(Type.String()),
    subjectTokenType: Type.Optional(Type.String()),
    subjectTokenValidationStatus: Type.Optional(SubjectTokenValidationStatusSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'TokenExchangeAuditLog',
    description:
      'An audit record for a single token exchange attempt. Exactly one of these is written for every attempt, whether it succeeded or failed,  so this is the authoritative record of who exchanged what for what.',
  },
)

export type TokenExchangeAuditLog = Static<typeof TokenExchangeAuditLogSchema>

export const TokenExchangeAuditLogChainResponseSchema = Type.Object(
  { tokenExchangeAuditLogs: Type.Optional(Type.Array(TokenExchangeAuditLogSchema)) },
  {
    ref: 'TokenExchangeAuditLogChainResponse',
    description: 'Token exchange audit log chain response.',
  },
)

export type TokenExchangeAuditLogChainResponse = Static<
  typeof TokenExchangeAuditLogChainResponseSchema
>

export const TokenExchangeAuditLogSearchCriteriaSchema = Type.Object(
  {
    end: Type.Optional(ZonedDateTimeSchema),
    exchangerClientId: Type.Optional(Type.String({ format: 'uuid' })),
    outcome: Type.Optional(TokenExchangeOutcomeSchema),
    start: Type.Optional(ZonedDateTimeSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  {
    ref: 'TokenExchangeAuditLogSearchCriteria',
    description:
      'Search criteria for the token exchange audit log. Filterable on exactly {@code tenantId}, {@code exchangerClientId}, {@code outcome},  and an exchange instant range — no other fields, per the ARC decision to limit the index count on this table.',
  },
)

export type TokenExchangeAuditLogSearchCriteria = Static<
  typeof TokenExchangeAuditLogSearchCriteriaSchema
>

export const TokenExchangeAuditLogSearchRequestSchema = Type.Object(
  { search: Type.Optional(TokenExchangeAuditLogSearchCriteriaSchema) },
  {
    ref: 'TokenExchangeAuditLogSearchRequest',
    description: 'Token exchange audit log search request.',
  },
)

export type TokenExchangeAuditLogSearchRequest = Static<
  typeof TokenExchangeAuditLogSearchRequestSchema
>

export const TokenExchangeAuditLogSearchResponseSchema = Type.Object(
  {
    tokenExchangeAuditLogs: Type.Optional(Type.Array(TokenExchangeAuditLogSchema)),
    total: Type.Optional(Type.Integer()),
  },
  {
    ref: 'TokenExchangeAuditLogSearchResponse',
    description: 'Token exchange audit log search response.',
  },
)

export type TokenExchangeAuditLogSearchResponse = Static<
  typeof TokenExchangeAuditLogSearchResponseSchema
>

export const TokenExchangeCompleteEventSchema = Type.Object(
  {
    actChain: Type.Optional(Type.Object({})),
    exchangerClientId: Type.Optional(Type.String({ format: 'uuid' })),
    intent: Type.Optional(Type.String()),
    issuedToken: Type.Optional(IssuedTokenInfoSchema),
    outcome: Type.Optional(TokenExchangeOutcomeSchema),
    policy: Type.Optional(PolicyInfoSchema),
    requestedAudience: Type.Optional(Type.Array(Type.String())),
    subjectToken: Type.Optional(SubjectTokenInfoSchema),
  },
  {
    ref: 'TokenExchangeCompleteEvent',
    description:
      'Models the Token Exchange Complete event. This is a non-transactional variant of the token.exchange event.  Delivery failure does not block or fail the token exchange request.',
  },
)

export type TokenExchangeCompleteEvent = Static<typeof TokenExchangeCompleteEventSchema>

export const TokenExchangeEventSchema = Type.Object(
  {
    actChain: Type.Optional(Type.Object({})),
    exchangerClientId: Type.Optional(Type.String({ format: 'uuid' })),
    intent: Type.Optional(Type.String()),
    issuedToken: Type.Optional(IssuedTokenInfoSchema),
    outcome: Type.Optional(TokenExchangeOutcomeSchema),
    policy: Type.Optional(PolicyInfoSchema),
    requestedAudience: Type.Optional(Type.Array(Type.String())),
    subjectToken: Type.Optional(SubjectTokenInfoSchema),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  {
    ref: 'TokenExchangeEvent',
    description:
      'Models the Token Exchange event. This event fires for every token exchange attempt (success and failure).',
  },
)

export type TokenExchangeEvent = Static<typeof TokenExchangeEventSchema>

export const TotalsSchema = Type.Object(
  {
    logins: Type.Optional(Type.Integer()),
    registrations: Type.Optional(Type.Integer()),
    totalRegistrations: Type.Optional(Type.Integer()),
  },
  { ref: 'Totals' },
)

export type Totals = Static<typeof TotalsSchema>

export const TotalsReportResponseSchema = Type.Object(
  {
    applicationTotals: Type.Optional(Type.Record(Type.String(), TotalsSchema)),
    globalRegistrations: Type.Optional(Type.Integer()),
    totalGlobalRegistrations: Type.Optional(Type.Integer()),
  },
  {
    ref: 'TotalsReportResponse',
    description:
      'The response from the total report. This report stores the total numbers for each application.',
  },
)

export type TotalsReportResponse = Static<typeof TotalsReportResponseSchema>

export const TwilioMessengerConfigurationSchema = Type.Object(
  {
    accountSID: Type.Optional(Type.String()),
    authToken: Type.Optional(Type.String()),
    fromPhoneNumber: Type.Optional(Type.String()),
    messagingServiceSid: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    debug: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    messageTypes: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    name: Type.Optional(Type.String()),
    transport: Type.Optional(Type.String()),
    type: Type.Optional(MessengerTypeSchema),
  },
  { ref: 'TwilioMessengerConfiguration', description: '' },
)

export type TwilioMessengerConfiguration = Static<typeof TwilioMessengerConfigurationSchema>

export const TwoFactorDisableRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    code: Type.Optional(Type.String()),
    methodId: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'TwoFactorDisableRequest', description: '' },
)

export type TwoFactorDisableRequest = Static<typeof TwoFactorDisableRequestSchema>

export const TwoFactorEnableDisableSendRequestSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    methodId: Type.Optional(Type.String()),
    mobilePhone: Type.Optional(Type.String()),
  },
  { ref: 'TwoFactorEnableDisableSendRequest', description: '' },
)

export type TwoFactorEnableDisableSendRequest = Static<
  typeof TwoFactorEnableDisableSendRequestSchema
>

export const TwoFactorLoginRequestSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    trustComputer: Type.Optional(Type.Boolean()),
    twoFactorId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
  },
  { ref: 'TwoFactorLoginRequest', description: '' },
)

export type TwoFactorLoginRequest = Static<typeof TwoFactorLoginRequestSchema>

export const TwoFactorRecoveryCodeResponseSchema = Type.Object(
  { recoveryCodes: Type.Optional(Type.Array(Type.String())) },
  { ref: 'TwoFactorRecoveryCodeResponse', description: '' },
)

export type TwoFactorRecoveryCodeResponse = Static<typeof TwoFactorRecoveryCodeResponseSchema>

export const TwoFactorRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    authenticatorId: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    mobilePhone: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    secretBase32Encoded: Type.Optional(Type.String()),
    twoFactorId: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'TwoFactorRequest', description: '' },
)

export type TwoFactorRequest = Static<typeof TwoFactorRequestSchema>

export const TwoFactorResponseSchema = Type.Object(
  { code: Type.Optional(Type.String()), recoveryCodes: Type.Optional(Type.Array(Type.String())) },
  { ref: 'TwoFactorResponse', description: '' },
)

export type TwoFactorResponse = Static<typeof TwoFactorResponseSchema>

export const TwoFactorSendRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    email: Type.Optional(Type.String()),
    messageType: Type.Optional(MessageTypeSchema),
    method: Type.Optional(Type.String()),
    methodId: Type.Optional(Type.String()),
    mobilePhone: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'TwoFactorSendRequest', description: '' },
)

export type TwoFactorSendRequest = Static<typeof TwoFactorSendRequestSchema>

export const TwoFactorStartRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    code: Type.Optional(Type.String()),
    loginId: Type.Optional(Type.String()),
    loginIdTypes: Type.Optional(Type.Array(Type.String())),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    trustChallenge: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'TwoFactorStartRequest', description: '' },
)

export type TwoFactorStartRequest = Static<typeof TwoFactorStartRequestSchema>

export const TwoFactorStartResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    methods: Type.Optional(Type.Array(TwoFactorMethodSchema)),
    twoFactorId: Type.Optional(Type.String()),
  },
  { ref: 'TwoFactorStartResponse', description: '' },
)

export type TwoFactorStartResponse = Static<typeof TwoFactorStartResponseSchema>

export const TwoFactorStatusRequestSchema = Type.Object(
  {
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    accessToken: Type.Optional(Type.String()),
    action: Type.Optional(MultiFactorActionSchema),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    twoFactorTrustId: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  {
    ref: 'TwoFactorStatusRequest',
    description:
      'Check the status of two-factor authentication for a user, with more options than on a GET request.',
  },
)

export type TwoFactorStatusRequest = Static<typeof TwoFactorStatusRequestSchema>

export const TwoFactorTrustSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    expiration: Type.Optional(ZonedDateTimeSchema),
    startInstant: Type.Optional(ZonedDateTimeSchema),
  },
  { ref: 'TwoFactorTrust' },
)

export type TwoFactorTrust = Static<typeof TwoFactorTrustSchema>

export const TwoFactorStatusResponseSchema = Type.Object(
  {
    trusts: Type.Optional(Type.Array(TwoFactorTrustSchema)),
    twoFactorTrustId: Type.Optional(Type.String()),
  },
  { ref: 'TwoFactorStatusResponse', description: '' },
)

export type TwoFactorStatusResponse = Static<typeof TwoFactorStatusResponseSchema>

export const TwoFactorUpdateRequestSchema = Type.Object(
  {
    methodId: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  {
    ref: 'TwoFactorUpdateRequest',
    description: 'Request to update an existing two-factor method for a user.',
  },
)

export type TwoFactorUpdateRequest = Static<typeof TwoFactorUpdateRequestSchema>

export const UserActionOptionSchema = Type.Object(
  { localizedNames: Type.Optional(LocalizedStringsSchema), name: Type.Optional(Type.String()) },
  { ref: 'UserActionOption', description: 'Models content user action options.' },
)

export type UserActionOption = Static<typeof UserActionOptionSchema>

export const UserActionSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    cancelEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    endEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    includeEmailInEventJSON: Type.Optional(Type.Boolean()),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    localizedNames: Type.Optional(LocalizedStringsSchema),
    modifyEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(UserActionOptionSchema)),
    preventLogin: Type.Optional(Type.Boolean()),
    sendEndEvent: Type.Optional(Type.Boolean()),
    startEmailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
    temporal: Type.Optional(Type.Boolean()),
    transactionType: Type.Optional(TransactionTypeSchema),
    userEmailingEnabled: Type.Optional(Type.Boolean()),
    userNotificationsEnabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'UserAction',
    description: 'An action that can be executed on a user (discipline or reward potentially).',
  },
)

export type UserAction = Static<typeof UserActionSchema>

export const UserActionPhaseSchema = Type.Union(
  [Type.Literal('start'), Type.Literal('modify'), Type.Literal('cancel'), Type.Literal('end')],
  { ref: 'UserActionPhase', description: 'The phases of a time-based user action.' },
)

export type UserActionPhase = Static<typeof UserActionPhaseSchema>

export const UserActionEventSchema = Type.Object(
  {
    applicationIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    action: Type.Optional(Type.String()),
    actionId: Type.Optional(Type.String({ format: 'uuid' })),
    actioneeUserId: Type.Optional(Type.String({ format: 'uuid' })),
    actionerUserId: Type.Optional(Type.String({ format: 'uuid' })),
    comment: Type.Optional(Type.String()),
    email: Type.Optional(EmailSchema),
    emailedUser: Type.Optional(Type.Boolean()),
    expiry: Type.Optional(ZonedDateTimeSchema),
    localizedAction: Type.Optional(Type.String()),
    localizedDuration: Type.Optional(Type.String()),
    localizedOption: Type.Optional(Type.String()),
    localizedReason: Type.Optional(Type.String()),
    notifyUser: Type.Optional(Type.Boolean()),
    option: Type.Optional(Type.String()),
    phase: Type.Optional(UserActionPhaseSchema),
    reason: Type.Optional(Type.String()),
    reasonCode: Type.Optional(Type.String()),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'UserActionEvent', description: 'Models the user action Event.' },
)

export type UserActionEvent = Static<typeof UserActionEventSchema>

export const UserActionReasonSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    localizedTexts: Type.Optional(LocalizedStringsSchema),
    text: Type.Optional(Type.String()),
  },
  { ref: 'UserActionReason', description: 'Models action reasons.' },
)

export type UserActionReason = Static<typeof UserActionReasonSchema>

export const UserActionReasonRequestSchema = Type.Object(
  { userActionReason: Type.Optional(UserActionReasonSchema) },
  { ref: 'UserActionReasonRequest', description: 'User Action Reason API request object.' },
)

export type UserActionReasonRequest = Static<typeof UserActionReasonRequestSchema>

export const UserActionReasonResponseSchema = Type.Object(
  {
    userActionReason: Type.Optional(UserActionReasonSchema),
    userActionReasons: Type.Optional(Type.Array(UserActionReasonSchema)),
  },
  { ref: 'UserActionReasonResponse', description: 'User Action Reason API response object.' },
)

export type UserActionReasonResponse = Static<typeof UserActionReasonResponseSchema>

export const UserActionRequestSchema = Type.Object(
  { userAction: Type.Optional(UserActionSchema) },
  { ref: 'UserActionRequest', description: 'User Action API request object.' },
)

export type UserActionRequest = Static<typeof UserActionRequestSchema>

export const UserActionResponseSchema = Type.Object(
  {
    userAction: Type.Optional(UserActionSchema),
    userActions: Type.Optional(Type.Array(UserActionSchema)),
  },
  { ref: 'UserActionResponse', description: 'User Action API response object.' },
)

export type UserActionResponse = Static<typeof UserActionResponseSchema>

export const UserBulkCreateEventSchema = Type.Object(
  {
    users: Type.Optional(Type.Array(UserSchema)),
    createInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    info: Type.Optional(EventInfoSchema),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'UserBulkCreateEvent', description: 'Models the User Bulk Create Event.' },
)

export type UserBulkCreateEvent = Static<typeof UserBulkCreateEventSchema>

export const UserCommentSchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    commenterId: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'UserComment', description: 'A log for an event that happened to a User.' },
)

export type UserComment = Static<typeof UserCommentSchema>

export const UserCommentRequestSchema = Type.Object(
  { userComment: Type.Optional(UserCommentSchema) },
  { ref: 'UserCommentRequest', description: '' },
)

export type UserCommentRequest = Static<typeof UserCommentRequestSchema>

export const UserCommentResponseSchema = Type.Object(
  {
    userComment: Type.Optional(UserCommentSchema),
    userComments: Type.Optional(Type.Array(UserCommentSchema)),
  },
  { ref: 'UserCommentResponse', description: 'User Comment Response' },
)

export type UserCommentResponse = Static<typeof UserCommentResponseSchema>

export const UserCommentSearchCriteriaSchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    commenterId: Type.Optional(Type.String({ format: 'uuid' })),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'UserCommentSearchCriteria', description: 'Search criteria for user comments.' },
)

export type UserCommentSearchCriteria = Static<typeof UserCommentSearchCriteriaSchema>

export const UserCommentSearchRequestSchema = Type.Object(
  { search: Type.Optional(UserCommentSearchCriteriaSchema) },
  { ref: 'UserCommentSearchRequest', description: 'Search request for user comments' },
)

export type UserCommentSearchRequest = Static<typeof UserCommentSearchRequestSchema>

export const UserCommentSearchResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer()),
    userComments: Type.Optional(Type.Array(UserCommentSchema)),
  },
  { ref: 'UserCommentSearchResponse', description: 'User comment search response' },
)

export type UserCommentSearchResponse = Static<typeof UserCommentSearchResponseSchema>

export const UserConsentSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    consent: Type.Optional(ConsentSchema),
    consentId: Type.Optional(Type.String({ format: 'uuid' })),
    giverUserId: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    status: Type.Optional(ConsentStatusSchema),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    values: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'UserConsent', description: 'Models a User consent.' },
)

export type UserConsent = Static<typeof UserConsentSchema>

export const UserConsentRequestSchema = Type.Object(
  { userConsent: Type.Optional(UserConsentSchema) },
  { ref: 'UserConsentRequest', description: 'API response for User consent.' },
)

export type UserConsentRequest = Static<typeof UserConsentRequestSchema>

export const UserConsentResponseSchema = Type.Object(
  {
    userConsent: Type.Optional(UserConsentSchema),
    userConsents: Type.Optional(Type.Array(UserConsentSchema)),
  },
  { ref: 'UserConsentResponse', description: 'API response for User consent.' },
)

export type UserConsentResponse = Static<typeof UserConsentResponseSchema>

export const UserCreateCompleteEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  {
    ref: 'UserCreateCompleteEvent',
    description:
      'Models the User Created Event.  <p>  This is different than the user.create event in that it will be sent after the user has been created. This event cannot be made transactional.',
  },
)

export type UserCreateCompleteEvent = Static<typeof UserCreateCompleteEventSchema>

export const UserCreateEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserCreateEvent', description: 'Models the User Create Event.' },
)

export type UserCreateEvent = Static<typeof UserCreateEventSchema>

export const UserCredentialsAccessTokenRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_secret: Type.Optional(Type.String()),
    grant_type: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String()),
    user_code: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  {
    ref: 'UserCredentialsAccessTokenRequest',
    description:
      'The request object for exchanging user credentials (username and password) for an access token.',
  },
)

export type UserCredentialsAccessTokenRequest = Static<
  typeof UserCredentialsAccessTokenRequestSchema
>

export const UserDeactivateEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserDeactivateEvent', description: 'Models the User Deactivate Event.' },
)

export type UserDeactivateEvent = Static<typeof UserDeactivateEventSchema>

export const UserDeleteCompleteEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  {
    ref: 'UserDeleteCompleteEvent',
    description:
      'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).  <p>  This is different than user.delete because it is sent after the tx is committed, this cannot be transactional.',
  },
)

export type UserDeleteCompleteEvent = Static<typeof UserDeleteCompleteEventSchema>

export const UserDeleteEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  {
    ref: 'UserDeleteEvent',
    description:
      'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).',
  },
)

export type UserDeleteEvent = Static<typeof UserDeleteEventSchema>

export const UserDeleteRequestSchema = Type.Object(
  {
    dryRun: Type.Optional(Type.Boolean()),
    hardDelete: Type.Optional(Type.Boolean()),
    limit: Type.Optional(Type.Integer()),
    query: Type.Optional(Type.String()),
    queryString: Type.Optional(Type.String()),
    userIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'UserDeleteRequest', description: 'User API delete request object.' },
)

export type UserDeleteRequest = Static<typeof UserDeleteRequestSchema>

export const UserDeleteResponseSchema = Type.Object(
  {
    dryRun: Type.Optional(Type.Boolean()),
    hardDelete: Type.Optional(Type.Boolean()),
    total: Type.Optional(Type.Integer()),
    userIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'UserDeleteResponse', description: 'User API bulk response object.' },
)

export type UserDeleteResponse = Static<typeof UserDeleteResponseSchema>

export const UserDeleteSingleRequestSchema = Type.Object(
  { hardDelete: Type.Optional(Type.Boolean()), eventInfo: Type.Optional(EventInfoSchema) },
  {
    ref: 'UserDeleteSingleRequest',
    description: 'User API delete request object for a single user.',
  },
)

export type UserDeleteSingleRequest = Static<typeof UserDeleteSingleRequestSchema>

export const UserEmailUpdateEventSchema = Type.Object(
  { previousEmail: Type.Optional(Type.String()), user: Type.Optional(UserSchema) },
  {
    ref: 'UserEmailUpdateEvent',
    description:
      "Models an event where a user's email is updated outside of a forgot  change password workflow.",
  },
)

export type UserEmailUpdateEvent = Static<typeof UserEmailUpdateEventSchema>

export const UserEmailVerifiedEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserEmailVerifiedEvent', description: 'Models the User Email Verify Event.' },
)

export type UserEmailVerifiedEvent = Static<typeof UserEmailVerifiedEventSchema>

export const UserIdentityProviderLinkEventSchema = Type.Object(
  {
    identityProviderLink: Type.Optional(IdentityProviderLinkSchema),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserIdentityProviderLinkEvent',
    description: 'Models the User Identity Provider Link Event.',
  },
)

export type UserIdentityProviderLinkEvent = Static<typeof UserIdentityProviderLinkEventSchema>

export const UserIdentityProviderUnlinkEventSchema = Type.Object(
  {
    identityProviderLink: Type.Optional(IdentityProviderLinkSchema),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserIdentityProviderUnlinkEvent',
    description: 'Models the User Identity Provider Unlink Event.',
  },
)

export type UserIdentityProviderUnlinkEvent = Static<typeof UserIdentityProviderUnlinkEventSchema>

export const UserIdentityUpdateEventSchema = Type.Object(
  {
    loginIdType: Type.Optional(Type.String()),
    newLoginId: Type.Optional(Type.String()),
    previousLoginId: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserIdentityUpdateEvent', description: 'Models the user identity update event' },
)

export type UserIdentityUpdateEvent = Static<typeof UserIdentityUpdateEventSchema>

export const UserIdentityVerifiedEventSchema = Type.Object(
  {
    loginId: Type.Optional(Type.String()),
    loginIdType: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserIdentityVerifiedEvent', description: 'Models the user identity verified event' },
)

export type UserIdentityVerifiedEvent = Static<typeof UserIdentityVerifiedEventSchema>

export const UserLoginFailedReasonSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    lambdaId: Type.Optional(Type.String({ format: 'uuid' })),
    lambdaResult: Type.Optional(ErrorsSchema),
  },
  { ref: 'UserLoginFailedReason', description: 'The reason for the login failure.' },
)

export type UserLoginFailedReason = Static<typeof UserLoginFailedReasonSchema>

export const UserLoginFailedEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    authenticationType: Type.Optional(Type.String()),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    ipAddress: Type.Optional(Type.String()),
    reason: Type.Optional(UserLoginFailedReasonSchema),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserLoginFailedEvent', description: 'Models the User Login Failed Event.' },
)

export type UserLoginFailedEvent = Static<typeof UserLoginFailedEventSchema>

export const UserLoginFailedReasonCodeSchema = Type.Object(
  {},
  { ref: 'UserLoginFailedReasonCode', description: 'User login failed reason codes.' },
)

export type UserLoginFailedReasonCode = Static<typeof UserLoginFailedReasonCodeSchema>

export const UserLoginIdDuplicateOnCreateEventSchema = Type.Object(
  {
    existing: Type.Optional(UserSchema),
    duplicateEmail: Type.Optional(Type.String()),
    duplicateIdentities: Type.Optional(Type.Array(IdentityInfoSchema)),
    duplicatePhoneNumber: Type.Optional(Type.String()),
    duplicateUsername: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserLoginIdDuplicateOnCreateEvent',
    description:
      'Models an event where a user is being created with an "in-use" login Id (email, username, or other identities).',
  },
)

export type UserLoginIdDuplicateOnCreateEvent = Static<
  typeof UserLoginIdDuplicateOnCreateEventSchema
>

export const UserLoginIdDuplicateOnUpdateEventSchema = Type.Object(
  {
    existing: Type.Optional(UserSchema),
    duplicateEmail: Type.Optional(Type.String()),
    duplicateIdentities: Type.Optional(Type.Array(IdentityInfoSchema)),
    duplicatePhoneNumber: Type.Optional(Type.String()),
    duplicateUsername: Type.Optional(Type.String()),
  },
  {
    ref: 'UserLoginIdDuplicateOnUpdateEvent',
    description:
      'Models an event where a user is being updated and tries to use an "in-use" login Id (email or username).',
  },
)

export type UserLoginIdDuplicateOnUpdateEvent = Static<
  typeof UserLoginIdDuplicateOnUpdateEventSchema
>

export const UserLoginNewDeviceEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    authenticationType: Type.Optional(Type.String()),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    connectorId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderName: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
  },
  {
    ref: 'UserLoginNewDeviceEvent',
    description: 'Models the User Login event for a new device (un-recognized)',
  },
)

export type UserLoginNewDeviceEvent = Static<typeof UserLoginNewDeviceEventSchema>

export const UserLoginSuccessEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    authenticationType: Type.Optional(Type.String()),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    connectorId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderName: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserLoginSuccessEvent', description: 'Models the User Login Success Event.' },
)

export type UserLoginSuccessEvent = Static<typeof UserLoginSuccessEventSchema>

export const UserLoginSuspiciousEventSchema = Type.Object(
  {
    threatsDetected: Type.Optional(Type.Array(Type.Any(), { uniqueItems: true })),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    authenticationType: Type.Optional(Type.String()),
    cimdDomainId: Type.Optional(Type.String({ format: 'uuid' })),
    connectorId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderId: Type.Optional(Type.String({ format: 'uuid' })),
    identityProviderName: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
  },
  {
    ref: 'UserLoginSuspiciousEvent',
    description: 'Models the User Login event that is suspicious.',
  },
)

export type UserLoginSuspiciousEvent = Static<typeof UserLoginSuspiciousEventSchema>

export const UserPasswordBreachEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserPasswordBreachEvent', description: 'Models the User Password Breach Event.' },
)

export type UserPasswordBreachEvent = Static<typeof UserPasswordBreachEventSchema>

export const UserPasswordResetSendEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserPasswordResetSendEvent', description: 'Models the User Password Reset Send Event.' },
)

export type UserPasswordResetSendEvent = Static<typeof UserPasswordResetSendEventSchema>

export const UserPasswordResetStartEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  {
    ref: 'UserPasswordResetStartEvent',
    description: 'Models the User Password Reset Start Event.',
  },
)

export type UserPasswordResetStartEvent = Static<typeof UserPasswordResetStartEventSchema>

export const UserPasswordResetSuccessEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  {
    ref: 'UserPasswordResetSuccessEvent',
    description: 'Models the User Password Reset Success Event.',
  },
)

export type UserPasswordResetSuccessEvent = Static<typeof UserPasswordResetSuccessEventSchema>

export const UserPasswordUpdateEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserPasswordUpdateEvent', description: 'Models the User Password Update Event.' },
)

export type UserPasswordUpdateEvent = Static<typeof UserPasswordUpdateEventSchema>

export const UserReactivateEventSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserReactivateEvent', description: 'Models the User Reactivate Event.' },
)

export type UserReactivateEvent = Static<typeof UserReactivateEventSchema>

export const UserRegistrationCreateCompleteEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    registration: Type.Optional(UserRegistrationSchema),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserRegistrationCreateCompleteEvent',
    description:
      'Models the User Created Registration Event.  <p>  This is different than the user.registration.create event in that it will be sent after the user has been created. This event cannot be made  transactional.',
  },
)

export type UserRegistrationCreateCompleteEvent = Static<
  typeof UserRegistrationCreateCompleteEventSchema
>

export const UserRegistrationCreateEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    registration: Type.Optional(UserRegistrationSchema),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserRegistrationCreateEvent', description: 'Models the User Create Registration Event.' },
)

export type UserRegistrationCreateEvent = Static<typeof UserRegistrationCreateEventSchema>

export const UserRegistrationDeleteCompleteEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    registration: Type.Optional(UserRegistrationSchema),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserRegistrationDeleteCompleteEvent',
    description:
      'Models the User Deleted Registration Event.  <p>  This is different than user.registration.delete in that it is sent after the TX has been committed. This event cannot be transactional.',
  },
)

export type UserRegistrationDeleteCompleteEvent = Static<
  typeof UserRegistrationDeleteCompleteEventSchema
>

export const UserRegistrationDeleteEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    registration: Type.Optional(UserRegistrationSchema),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserRegistrationDeleteEvent', description: 'Models the User Delete Registration Event.' },
)

export type UserRegistrationDeleteEvent = Static<typeof UserRegistrationDeleteEventSchema>

export const UserRegistrationUpdateCompleteEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    original: Type.Optional(UserRegistrationSchema),
    registration: Type.Optional(UserRegistrationSchema),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserRegistrationUpdateCompleteEvent',
    description:
      'Models the User Update Registration Event.  <p>  This is different than user.registration.update in that it is sent after this event completes, this cannot be transactional.',
  },
)

export type UserRegistrationUpdateCompleteEvent = Static<
  typeof UserRegistrationUpdateCompleteEventSchema
>

export const UserRegistrationUpdateEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    original: Type.Optional(UserRegistrationSchema),
    registration: Type.Optional(UserRegistrationSchema),
    user: Type.Optional(UserSchema),
  },
  { ref: 'UserRegistrationUpdateEvent', description: 'Models the User Update Registration Event.' },
)

export type UserRegistrationUpdateEvent = Static<typeof UserRegistrationUpdateEventSchema>

export const UserRegistrationVerifiedEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    registration: Type.Optional(UserRegistrationSchema),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserRegistrationVerifiedEvent',
    description: 'Models the User Registration Verified Event.',
  },
)

export type UserRegistrationVerifiedEvent = Static<typeof UserRegistrationVerifiedEventSchema>

export const UserRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    currentPassword: Type.Optional(Type.String()),
    disableDomainBlock: Type.Optional(Type.Boolean()),
    passwordFieldType: Type.Optional(PasswordTypeSchema),
    sendSetPasswordEmail: Type.Optional(Type.Boolean()),
    sendSetPasswordIdentityType: Type.Optional(SendSetPasswordIdentityTypeSchema),
    skipVerification: Type.Optional(Type.Boolean()),
    user: Type.Optional(UserSchema),
    verificationIds: Type.Optional(Type.Array(Type.String())),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'UserRequest', description: 'User API request object.' },
)

export type UserRequest = Static<typeof UserRequestSchema>

export const UserResponseSchema = Type.Object(
  {
    emailVerificationId: Type.Optional(Type.String()),
    emailVerificationOneTimeCode: Type.Optional(Type.String()),
    registrationVerificationIds: Type.Optional(Type.Record(Type.String(), Type.String())),
    registrationVerificationOneTimeCodes: Type.Optional(Type.Record(Type.String(), Type.String())),
    token: Type.Optional(Type.String()),
    tokenExpirationInstant: Type.Optional(ZonedDateTimeSchema),
    user: Type.Optional(UserSchema),
    verificationIds: Type.Optional(Type.Array(VerificationIdSchema)),
  },
  { ref: 'UserResponse', description: 'User API response object.' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const UserStateSchema = Type.Union(
  [
    Type.Literal('Authenticated'),
    Type.Literal('AuthenticatedNotRegistered'),
    Type.Literal('AuthenticatedNotVerified'),
    Type.Literal('AuthenticatedRegistrationNotVerified'),
  ],
  { ref: 'UserState', description: '' },
)

export type UserState = Static<typeof UserStateSchema>

export const UserTwoFactorChallengeEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    clientRisk: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserTwoFactorChallengeEvent',
    description:
      'Models the User Two Factor Challenge Event. Fired when a two-factor challenge is started (before the user submits a code).',
  },
)

export type UserTwoFactorChallengeEvent = Static<typeof UserTwoFactorChallengeEventSchema>

export const UserTwoFactorFailedAttemptEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    clientRisk: Type.Optional(Type.String()),
    messageType: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserTwoFactorFailedAttemptEvent',
    description:
      'Models the User Two Factor Failed Attempt Event. Fired when a user fails a two-factor challenge.',
  },
)

export type UserTwoFactorFailedAttemptEvent = Static<typeof UserTwoFactorFailedAttemptEventSchema>

export const UserTwoFactorMethodAddEventSchema = Type.Object(
  { method: Type.Optional(TwoFactorMethodSchema), user: Type.Optional(UserSchema) },
  {
    ref: 'UserTwoFactorMethodAddEvent',
    description: 'Model a user event when a two-factor method has been removed.',
  },
)

export type UserTwoFactorMethodAddEvent = Static<typeof UserTwoFactorMethodAddEventSchema>

export const UserTwoFactorMethodRemoveEventSchema = Type.Object(
  { method: Type.Optional(TwoFactorMethodSchema), user: Type.Optional(UserSchema) },
  {
    ref: 'UserTwoFactorMethodRemoveEvent',
    description: 'Model a user event when a two-factor method has been added.',
  },
)

export type UserTwoFactorMethodRemoveEvent = Static<typeof UserTwoFactorMethodRemoveEventSchema>

export const UserTwoFactorSuccessEventSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    clientRisk: Type.Optional(Type.String()),
    messageType: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'UserTwoFactorSuccessEvent',
    description:
      'Models the User Two Factor Success Event. Fired when a user successfully completes a two-factor challenge.',
  },
)

export type UserTwoFactorSuccessEvent = Static<typeof UserTwoFactorSuccessEventSchema>

export const UserUpdateCompleteEventSchema = Type.Object(
  { original: Type.Optional(UserSchema), user: Type.Optional(UserSchema) },
  {
    ref: 'UserUpdateCompleteEvent',
    description: 'Models the User Update Event once it is completed. This cannot be transactional.',
  },
)

export type UserUpdateCompleteEvent = Static<typeof UserUpdateCompleteEventSchema>

export const UserUpdateEventSchema = Type.Object(
  { original: Type.Optional(UserSchema), user: Type.Optional(UserSchema) },
  { ref: 'UserUpdateEvent', description: 'Models the User Update Event.' },
)

export type UserUpdateEvent = Static<typeof UserUpdateEventSchema>

export const UserinfoResponseSchema = Type.Object({}, { ref: 'UserinfoResponse', description: '' })

export type UserinfoResponse = Static<typeof UserinfoResponseSchema>

export const ValidateDeviceRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    user_code: Type.Optional(Type.String()),
  },
  {
    ref: 'ValidateDeviceRequest',
    description:
      'The request object for validating an end-user provided user_code from the user-interaction of the Device Authorization Grant',
  },
)

export type ValidateDeviceRequest = Static<typeof ValidateDeviceRequestSchema>

export const ValidateResponseSchema = Type.Object(
  { jwt: Type.Optional(JWTSchema) },
  { ref: 'ValidateResponse', description: '' },
)

export type ValidateResponse = Static<typeof ValidateResponseSchema>

export const VerifyCompleteRequestSchema = Type.Object(
  {
    oneTimeCode: Type.Optional(Type.String()),
    verificationId: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'VerifyCompleteRequest', description: 'Verify Complete API request object.' },
)

export type VerifyCompleteRequest = Static<typeof VerifyCompleteRequestSchema>

export const VerifyCompleteResponseSchema = Type.Object(
  { state: Type.Optional(Type.Record(Type.String(), Type.Object({}))) },
  { ref: 'VerifyCompleteResponse', description: 'Verify Complete API response object.' },
)

export type VerifyCompleteResponse = Static<typeof VerifyCompleteResponseSchema>

export const VerifyEmailRequestSchema = Type.Object(
  {
    oneTimeCode: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    verificationId: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'VerifyEmailRequest', description: '' },
)

export type VerifyEmailRequest = Static<typeof VerifyEmailRequestSchema>

export const VerifyEmailResponseSchema = Type.Object(
  { oneTimeCode: Type.Optional(Type.String()), verificationId: Type.Optional(Type.String()) },
  { ref: 'VerifyEmailResponse', description: '' },
)

export type VerifyEmailResponse = Static<typeof VerifyEmailResponseSchema>

export const VerifyRegistrationRequestSchema = Type.Object(
  {
    oneTimeCode: Type.Optional(Type.String()),
    verificationId: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  { ref: 'VerifyRegistrationRequest', description: '' },
)

export type VerifyRegistrationRequest = Static<typeof VerifyRegistrationRequestSchema>

export const VerifyRegistrationResponseSchema = Type.Object(
  { oneTimeCode: Type.Optional(Type.String()), verificationId: Type.Optional(Type.String()) },
  { ref: 'VerifyRegistrationResponse', description: '' },
)

export type VerifyRegistrationResponse = Static<typeof VerifyRegistrationResponseSchema>

export const VerifyRequestSchema = Type.Object(
  {
    loginId: Type.Optional(Type.String()),
    loginIdType: Type.Optional(Type.String()),
    eventInfo: Type.Optional(EventInfoSchema),
  },
  {
    ref: 'VerifyRequest',
    description: 'Identity verify request. Used to administratively verify an identity.',
  },
)

export type VerifyRequest = Static<typeof VerifyRequestSchema>

export const VerifySendRequestSchema = Type.Object(
  { verificationId: Type.Optional(Type.String()) },
  { ref: 'VerifySendRequest', description: 'Verify Send API request object.' },
)

export type VerifySendRequest = Static<typeof VerifySendRequestSchema>

export const VerifyStartRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    existingUserStrategy: Type.Optional(ExistingUserStrategySchema),
    loginId: Type.Optional(Type.String()),
    loginIdType: Type.Optional(Type.String()),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    verificationStrategy: Type.Optional(VerificationStrategySchema),
  },
  { ref: 'VerifyStartRequest', description: '' },
)

export type VerifyStartRequest = Static<typeof VerifyStartRequestSchema>

export const VerifyStartResponseSchema = Type.Object(
  { oneTimeCode: Type.Optional(Type.String()), verificationId: Type.Optional(Type.String()) },
  { ref: 'VerifyStartResponse', description: '' },
)

export type VerifyStartResponse = Static<typeof VerifyStartResponseSchema>

export const VersionResponseSchema = Type.Object(
  { version: Type.Optional(Type.String()) },
  { ref: 'VersionResponse', description: '' },
)

export type VersionResponse = Static<typeof VersionResponseSchema>

export const VoiceMessageSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    locale: Type.Optional(LocaleSchema),
    message: Type.Optional(Type.String()),
    phoneNumber: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'VoiceMessage', description: '' },
)

export type VoiceMessage = Static<typeof VoiceMessageSchema>

export const VoiceMessageTemplateSchema = Type.Object(
  {
    defaultTemplate: Type.Optional(Type.String()),
    localizedTemplates: Type.Optional(LocalizedStringsSchema),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(MessageTypeSchema),
  },
  { ref: 'VoiceMessageTemplate', description: '' },
)

export type VoiceMessageTemplate = Static<typeof VoiceMessageTemplateSchema>

export const WebAuthnCredentialSchema = Type.Object(
  {
    algorithm: Type.Optional(CoseAlgorithmIdentifierSchema),
    attestationType: Type.Optional(AttestationTypeSchema),
    authenticatorSupportsUserVerification: Type.Optional(Type.Boolean()),
    credentialId: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    discoverable: Type.Optional(Type.Boolean()),
    displayName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUseInstant: Type.Optional(ZonedDateTimeSchema),
    name: Type.Optional(Type.String()),
    publicKey: Type.Optional(Type.String()),
    relyingPartyId: Type.Optional(Type.String()),
    signCount: Type.Optional(Type.Integer()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    transports: Type.Optional(Type.Array(Type.String())),
    userAgent: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'WebAuthnCredential',
    description:
      "A User's WebAuthnCredential. Contains all data required to complete WebAuthn authentication ceremonies.",
  },
)

export type WebAuthnCredential = Static<typeof WebAuthnCredentialSchema>

export const WebAuthnAssertResponseSchema = Type.Object(
  { credential: Type.Optional(WebAuthnCredentialSchema) },
  { ref: 'WebAuthnAssertResponse', description: 'API response for completing WebAuthn assertion' },
)

export type WebAuthnAssertResponse = Static<typeof WebAuthnAssertResponseSchema>

export const WebAuthnAuthenticatorAuthenticationResponseSchema = Type.Object(
  {
    authenticatorData: Type.Optional(Type.String()),
    clientDataJSON: Type.Optional(Type.String()),
    signature: Type.Optional(Type.String()),
    userHandle: Type.Optional(Type.String()),
  },
  {
    ref: 'WebAuthnAuthenticatorAuthenticationResponse',
    description:
      "The <i>authenticator's<i> response for the authentication ceremony in its encoded format",
  },
)

export type WebAuthnAuthenticatorAuthenticationResponse = Static<
  typeof WebAuthnAuthenticatorAuthenticationResponseSchema
>

export const WebAuthnAuthenticatorRegistrationResponseSchema = Type.Object(
  { attestationObject: Type.Optional(Type.String()), clientDataJSON: Type.Optional(Type.String()) },
  {
    ref: 'WebAuthnAuthenticatorRegistrationResponse',
    description:
      "The <i>authenticator's<i> response for the registration ceremony in its encoded format",
  },
)

export type WebAuthnAuthenticatorRegistrationResponse = Static<
  typeof WebAuthnAuthenticatorRegistrationResponseSchema
>

export const WebAuthnCredentialImportRequestSchema = Type.Object(
  {
    credentials: Type.Optional(Type.Array(WebAuthnCredentialSchema)),
    validateDbConstraints: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'WebAuthnCredentialImportRequest',
    description: 'API request to import an existing WebAuthn credential(s)',
  },
)

export type WebAuthnCredentialImportRequest = Static<typeof WebAuthnCredentialImportRequestSchema>

export const WebAuthnCredentialResponseSchema = Type.Object(
  {
    credential: Type.Optional(WebAuthnCredentialSchema),
    credentials: Type.Optional(Type.Array(WebAuthnCredentialSchema)),
  },
  { ref: 'WebAuthnCredentialResponse', description: 'WebAuthn Credential API response' },
)

export type WebAuthnCredentialResponse = Static<typeof WebAuthnCredentialResponseSchema>

export const WebAuthnExtensionsClientOutputsSchema = Type.Object(
  { credProps: Type.Optional(CredentialPropertiesOutputSchema) },
  {
    ref: 'WebAuthnExtensionsClientOutputs',
    description: 'Contains extension output for requested extensions during a WebAuthn ceremony',
  },
)

export type WebAuthnExtensionsClientOutputs = Static<typeof WebAuthnExtensionsClientOutputsSchema>

export const WebAuthnPublicKeyAuthenticationRequestSchema = Type.Object(
  {
    clientExtensionResults: Type.Optional(WebAuthnExtensionsClientOutputsSchema),
    id: Type.Optional(Type.String()),
    rpId: Type.Optional(Type.String()),
    response: Type.Optional(WebAuthnAuthenticatorAuthenticationResponseSchema),
    type: Type.Optional(Type.String()),
  },
  {
    ref: 'WebAuthnPublicKeyAuthenticationRequest',
    description: 'Request to authenticate with WebAuthn',
  },
)

export type WebAuthnPublicKeyAuthenticationRequest = Static<
  typeof WebAuthnPublicKeyAuthenticationRequestSchema
>

export const WebAuthnLoginRequestSchema = Type.Object(
  {
    credential: Type.Optional(WebAuthnPublicKeyAuthenticationRequestSchema),
    origin: Type.Optional(Type.String()),
    rpId: Type.Optional(Type.String()),
    twoFactorTrustId: Type.Optional(Type.String()),
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    botDetectionScore: Type.Optional(Type.Number()),
    ipAddress: Type.Optional(Type.String()),
    metaData: Type.Optional(MetaDataSchema),
    newDevice: Type.Optional(Type.Boolean()),
    noJWT: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'WebAuthnLoginRequest',
    description: 'Request to complete the WebAuthn registration ceremony',
  },
)

export type WebAuthnLoginRequest = Static<typeof WebAuthnLoginRequestSchema>

export const WebAuthnPublicKeyRegistrationRequestSchema = Type.Object(
  {
    clientExtensionResults: Type.Optional(WebAuthnExtensionsClientOutputsSchema),
    id: Type.Optional(Type.String()),
    rpId: Type.Optional(Type.String()),
    response: Type.Optional(WebAuthnAuthenticatorRegistrationResponseSchema),
    transports: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(Type.String()),
  },
  {
    ref: 'WebAuthnPublicKeyRegistrationRequest',
    description: 'Request to register a new public key with WebAuthn',
  },
)

export type WebAuthnPublicKeyRegistrationRequest = Static<
  typeof WebAuthnPublicKeyRegistrationRequestSchema
>

export const WebAuthnRegisterCompleteRequestSchema = Type.Object(
  {
    credential: Type.Optional(WebAuthnPublicKeyRegistrationRequestSchema),
    origin: Type.Optional(Type.String()),
    rpId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'WebAuthnRegisterCompleteRequest',
    description: 'Request to complete the WebAuthn registration ceremony for a new credential,.',
  },
)

export type WebAuthnRegisterCompleteRequest = Static<typeof WebAuthnRegisterCompleteRequestSchema>

export const WebAuthnRegisterCompleteResponseSchema = Type.Object(
  { credential: Type.Optional(WebAuthnCredentialSchema) },
  {
    ref: 'WebAuthnRegisterCompleteResponse',
    description: 'API response for completing WebAuthn credential registration or assertion',
  },
)

export type WebAuthnRegisterCompleteResponse = Static<typeof WebAuthnRegisterCompleteResponseSchema>

export const WebAuthnWorkflowSchema = Type.Union(
  [Type.Literal('bootstrap'), Type.Literal('general'), Type.Literal('reauthentication')],
  {
    ref: 'WebAuthnWorkflow',
    description:
      'Identifies the WebAuthn workflow. This will affect the parameters used for credential creation  and request based on the Tenant configuration.',
  },
)

export type WebAuthnWorkflow = Static<typeof WebAuthnWorkflowSchema>

export const WebAuthnRegisterStartRequestSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    userAgent: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    workflow: Type.Optional(WebAuthnWorkflowSchema),
  },
  {
    ref: 'WebAuthnRegisterStartRequest',
    description: 'API request to start a WebAuthn registration ceremony',
  },
)

export type WebAuthnRegisterStartRequest = Static<typeof WebAuthnRegisterStartRequestSchema>

export const WebAuthnRegisterStartResponseSchema = Type.Object(
  { options: Type.Optional(PublicKeyCredentialCreationOptionsSchema) },
  {
    ref: 'WebAuthnRegisterStartResponse',
    description: 'API response for starting a WebAuthn registration ceremony',
  },
)

export type WebAuthnRegisterStartResponse = Static<typeof WebAuthnRegisterStartResponseSchema>

export const WebAuthnStartRequestSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String({ format: 'uuid' })),
    credentialId: Type.Optional(Type.String({ format: 'uuid' })),
    loginId: Type.Optional(Type.String()),
    loginIdTypes: Type.Optional(Type.Array(Type.String())),
    state: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    userId: Type.Optional(Type.String({ format: 'uuid' })),
    workflow: Type.Optional(WebAuthnWorkflowSchema),
  },
  {
    ref: 'WebAuthnStartRequest',
    description: 'API request to start a WebAuthn authentication ceremony',
  },
)

export type WebAuthnStartRequest = Static<typeof WebAuthnStartRequestSchema>

export const WebAuthnStartResponseSchema = Type.Object(
  { options: Type.Optional(PublicKeyCredentialRequestOptionsSchema) },
  {
    ref: 'WebAuthnStartResponse',
    description: 'API response for starting a WebAuthn authentication ceremony',
  },
)

export type WebAuthnStartResponse = Static<typeof WebAuthnStartResponseSchema>

export const WebhookSignatureConfigurationSchema = Type.Object(
  {
    signingKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'WebhookSignatureConfiguration', description: 'Configuration for signing webhooks.' },
)

export type WebhookSignatureConfiguration = Static<typeof WebhookSignatureConfigurationSchema>

export const WebhookSchema = Type.Object(
  {
    connectTimeout: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    description: Type.Optional(Type.String()),
    eventsEnabled: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    global: Type.Optional(Type.Boolean()),
    headers: Type.Optional(HTTPHeadersSchema),
    httpAuthenticationPassword: Type.Optional(Type.String()),
    httpAuthenticationUsername: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    readTimeout: Type.Optional(Type.Integer()),
    signatureConfiguration: Type.Optional(WebhookSignatureConfigurationSchema),
    sslCertificate: Type.Optional(Type.String()),
    sslCertificateKeyId: Type.Optional(Type.String({ format: 'uuid' })),
    tenantIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    url: Type.Optional(Type.String()),
  },
  {
    ref: 'Webhook',
    description:
      'A server where events are sent. This includes user action events and any other events sent by FusionAuth.',
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookCallResponseSchema = Type.Object(
  {
    exception: Type.Optional(Type.String()),
    statusCode: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'WebhookCallResponse', description: 'A webhook call response.' },
)

export type WebhookCallResponse = Static<typeof WebhookCallResponseSchema>

export const WebhookAttemptResultSchema = Type.Union(
  [Type.Literal('Success'), Type.Literal('Failure'), Type.Literal('Unknown')],
  {
    ref: 'WebhookAttemptResult',
    description: 'The possible states of an individual webhook attempt to a single endpoint.',
  },
)

export type WebhookAttemptResult = Static<typeof WebhookAttemptResultSchema>

export const WebhookAttemptLogSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    endInstant: Type.Optional(ZonedDateTimeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    startInstant: Type.Optional(ZonedDateTimeSchema),
    webhookCallResponse: Type.Optional(WebhookCallResponseSchema),
    webhookEventLogId: Type.Optional(Type.String({ format: 'uuid' })),
    webhookId: Type.Optional(Type.String({ format: 'uuid' })),
    attemptResult: Type.Optional(WebhookAttemptResultSchema),
  },
  { ref: 'WebhookAttemptLog', description: 'A webhook call attempt log.' },
)

export type WebhookAttemptLog = Static<typeof WebhookAttemptLogSchema>

export const WebhookAttemptLogResponseSchema = Type.Object(
  { webhookAttemptLog: Type.Optional(WebhookAttemptLogSchema) },
  { ref: 'WebhookAttemptLogResponse', description: 'Webhook attempt log response.' },
)

export type WebhookAttemptLogResponse = Static<typeof WebhookAttemptLogResponseSchema>

export const WebhookEventResultSchema = Type.Union(
  [Type.Literal('Failed'), Type.Literal('Running'), Type.Literal('Succeeded')],
  {
    ref: 'WebhookEventResult',
    description:
      'The possible result states of a webhook event. This tracks the success of the overall webhook transaction according to the {@link TransactionType}  and configured webhooks.',
  },
)

export type WebhookEventResult = Static<typeof WebhookEventResultSchema>

export const WebhookEventLogSchema = Type.Object(
  {
    attempts: Type.Optional(Type.Array(WebhookAttemptLogSchema)),
    data: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    event: Type.Optional(EventRequestSchema),
    eventResult: Type.Optional(WebhookEventResultSchema),
    eventType: Type.Optional(EventTypeSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    insertInstant: Type.Optional(ZonedDateTimeSchema),
    lastAttemptInstant: Type.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: Type.Optional(ZonedDateTimeSchema),
    linkedObjectId: Type.Optional(Type.String({ format: 'uuid' })),
    sequence: Type.Optional(Type.Integer()),
    failedAttempts: Type.Optional(Type.Integer()),
    successfulAttempts: Type.Optional(Type.Integer()),
  },
  { ref: 'WebhookEventLog' },
)

export type WebhookEventLog = Static<typeof WebhookEventLogSchema>

export const WebhookEventLogResponseSchema = Type.Object(
  { webhookEventLog: Type.Optional(WebhookEventLogSchema) },
  { ref: 'WebhookEventLogResponse', description: 'Webhook event log response.' },
)

export type WebhookEventLogResponse = Static<typeof WebhookEventLogResponseSchema>

export const WebhookEventLogSearchCriteriaSchema = Type.Object(
  {
    end: Type.Optional(ZonedDateTimeSchema),
    event: Type.Optional(Type.String()),
    eventResult: Type.Optional(WebhookEventResultSchema),
    eventType: Type.Optional(EventTypeSchema),
    start: Type.Optional(ZonedDateTimeSchema),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  {
    ref: 'WebhookEventLogSearchCriteria',
    description: 'Search criteria for the webhook event log.',
  },
)

export type WebhookEventLogSearchCriteria = Static<typeof WebhookEventLogSearchCriteriaSchema>

export const WebhookEventLogSearchRequestSchema = Type.Object(
  { search: Type.Optional(WebhookEventLogSearchCriteriaSchema) },
  { ref: 'WebhookEventLogSearchRequest', description: 'Webhook event log search request.' },
)

export type WebhookEventLogSearchRequest = Static<typeof WebhookEventLogSearchRequestSchema>

export const WebhookEventLogSearchResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer()),
    webhookEventLogs: Type.Optional(Type.Array(WebhookEventLogSchema)),
  },
  { ref: 'WebhookEventLogSearchResponse', description: 'Webhook event log search response.' },
)

export type WebhookEventLogSearchResponse = Static<typeof WebhookEventLogSearchResponseSchema>

export const WebhookRequestSchema = Type.Object(
  { webhook: Type.Optional(WebhookSchema) },
  { ref: 'WebhookRequest', description: 'Webhook API request object.' },
)

export type WebhookRequest = Static<typeof WebhookRequestSchema>

export const WebhookResponseSchema = Type.Object(
  { webhook: Type.Optional(WebhookSchema), webhooks: Type.Optional(Type.Array(WebhookSchema)) },
  { ref: 'WebhookResponse', description: 'Webhook API response object.' },
)

export type WebhookResponse = Static<typeof WebhookResponseSchema>

export const WebhookSearchCriteriaSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
    url: Type.Optional(Type.String()),
    numberOfResults: Type.Optional(Type.Integer()),
    orderBy: Type.Optional(Type.String()),
    startRow: Type.Optional(Type.Integer()),
  },
  { ref: 'WebhookSearchCriteria', description: 'Search criteria for webhooks.' },
)

export type WebhookSearchCriteria = Static<typeof WebhookSearchCriteriaSchema>

export const WebhookSearchRequestSchema = Type.Object(
  { search: Type.Optional(WebhookSearchCriteriaSchema) },
  { ref: 'WebhookSearchRequest', description: 'Search request for webhooks' },
)

export type WebhookSearchRequest = Static<typeof WebhookSearchRequestSchema>

export const WebhookSearchResponseSchema = Type.Object(
  { total: Type.Optional(Type.Integer()), webhooks: Type.Optional(Type.Array(WebhookSchema)) },
  { ref: 'WebhookSearchResponse', description: 'Webhook search response' },
)

export type WebhookSearchResponse = Static<typeof WebhookSearchResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
