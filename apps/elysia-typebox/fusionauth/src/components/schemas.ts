import { t } from 'elysia'

export const ZonedDateTimeSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: '1659380719000',
  description:
    'The number of milliseconds since the unix epoch: January 1, 1970 00:00:00 UTC. This value is always in UTC.',
})

export const APIKeyMetaDataSchema = t.Object({
  attributes: t.Optional(t.Record(t.String(), t.String())),
})

export const APIKeyPermissionsSchema = t.Object({
  endpoints: t.Optional(t.Record(t.String(), t.Array(t.Unknown(), { uniqueItems: true }))),
})

export const APIKeySchema = t.Object(
  {
    expirationInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    ipAccessControlListId: t.Optional(t.String({ format: 'uuid' })),
    key: t.Optional(t.String()),
    keyManager: t.Optional(t.Boolean()),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    metaData: t.Optional(APIKeyMetaDataSchema),
    name: t.Optional(t.String()),
    permissions: t.Optional(APIKeyPermissionsSchema),
    retrievable: t.Optional(t.Boolean()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'domain POJO to represent AuthenticationKey' },
)

export const APIKeyRequestSchema = t.Object(
  { apiKey: t.Optional(APIKeySchema), sourceKeyId: t.Optional(t.String({ format: 'uuid' })) },
  { description: 'Authentication key request object.' },
)

export const APIKeyResponseSchema = t.Object(
  { apiKey: t.Optional(APIKeySchema) },
  { description: 'Authentication key response object.' },
)

export const TokenTypeSchema = t.UnionEnum(['Bearer', 'MAC', 'DPoP'], {
  description:
    '<ul>  <li>Bearer Token type as defined by <a href="https:tools.ietf.orghtmlrfc6750">RFC 6750<a>.<li>  <li>MAC Token type as referenced by <a href="https:tools.ietf.orghtmlrfc6749">RFC 6749<a> and  <a href="https:tools.ietf.orghtmldraft-ietf-oauth-v2-http-mac-05">  Draft RFC on OAuth 2.0 Message Authentication Code (MAC) Tokens<a>  <li>  <li>DPoP Token type as defined by <a href="https:datatracker.ietf.orgdochtmlrfc9449">RFC 9449<a><li>  <ul>',
  default: undefined,
})

export const AccessTokenSchema = t.Object(
  {
    expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_token: t.Optional(t.String()),
    issued_token_type: t.Optional(t.String()),
    refresh_token: t.Optional(t.String()),
    refresh_token_id: t.Optional(t.String({ format: 'uuid' })),
    scope: t.Optional(t.String()),
    access_token: t.Optional(t.String()),
    token_type: t.Optional(TokenTypeSchema),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const AccessTokenIntrospectRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    tenantId: t.Optional(t.String()),
    token: t.Optional(t.String()),
    token_type_hint: t.Optional(t.String()),
  },
  { description: 'The request object for introspecting an access token.' },
)

export const ActionDataSchema = t.Object({
  actioneeUserId: t.Optional(t.String({ format: 'uuid' })),
  actionerUserId: t.Optional(t.String({ format: 'uuid' })),
  applicationIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  comment: t.Optional(t.String()),
  emailUser: t.Optional(t.Boolean()),
  expiry: t.Optional(ZonedDateTimeSchema),
  notifyUser: t.Optional(t.Boolean()),
  option: t.Optional(t.String()),
  reasonId: t.Optional(t.String({ format: 'uuid' })),
  userActionId: t.Optional(t.String({ format: 'uuid' })),
})

export const LocationSchema = t.Object(
  {
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    latitude: t.Optional(t.Number({ format: 'double' })),
    longitude: t.Optional(t.Number({ format: 'double' })),
    region: t.Optional(t.String()),
    zipcode: t.Optional(t.String()),
    displayString: t.Optional(t.String()),
  },
  {
    description:
      'Location information. Useful for IP addresses and other displayable data objects.',
  },
)

export const EventInfoSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    deviceDescription: t.Optional(t.String()),
    deviceName: t.Optional(t.String()),
    deviceType: t.Optional(t.String()),
    ipAddress: t.Optional(t.String()),
    location: t.Optional(LocationSchema),
    os: t.Optional(t.String()),
    userAgent: t.Optional(t.String()),
  },
  {
    description:
      'Information about a user event (login, register, etc) that helps identify the source of the event (location, device type, OS, etc).',
  },
)

export const ActionRequestSchema = t.Object(
  {
    action: t.Optional(ActionDataSchema),
    broadcast: t.Optional(t.Boolean()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'The user action request object.' },
)

export const HistoryItemSchema = t.Object({
  actionerUserId: t.Optional(t.String({ format: 'uuid' })),
  comment: t.Optional(t.String()),
  createInstant: t.Optional(ZonedDateTimeSchema),
  expiry: t.Optional(ZonedDateTimeSchema),
})

export const LogHistorySchema = t.Object(
  { historyItems: t.Optional(t.Array(HistoryItemSchema)) },
  {
    description:
      'A historical state of a user log event. Since events can be modified, this stores the historical state.',
  },
)

export const UserActionLogSchema = t.Object(
  {
    actioneeUserId: t.Optional(t.String({ format: 'uuid' })),
    actionerUserId: t.Optional(t.String({ format: 'uuid' })),
    applicationIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    comment: t.Optional(t.String()),
    emailUserOnEnd: t.Optional(t.Boolean()),
    endEventSent: t.Optional(t.Boolean()),
    expiry: t.Optional(ZonedDateTimeSchema),
    history: t.Optional(LogHistorySchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    localizedName: t.Optional(t.String()),
    localizedOption: t.Optional(t.String()),
    localizedReason: t.Optional(t.String()),
    name: t.Optional(t.String()),
    notifyUserOnEnd: t.Optional(t.Boolean()),
    option: t.Optional(t.String()),
    reason: t.Optional(t.String()),
    reasonCode: t.Optional(t.String()),
    userActionId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'A log for an action that was taken on a User.' },
)

export const ActionResponseSchema = t.Object(
  { action: t.Optional(UserActionLogSchema), actions: t.Optional(t.Array(UserActionLogSchema)) },
  { description: 'The user action response object.' },
)

export const AlgorithmSchema = t.UnionEnum(
  [
    'ES256',
    'ES384',
    'ES512',
    'HS256',
    'HS384',
    'HS512',
    'PS256',
    'PS384',
    'PS512',
    'RS256',
    'RS384',
    'RS512',
    'none',
  ],
  {
    description:
      'Available JSON Web Algorithms (JWA) as described in RFC 7518 available for this JWT implementation.',
    default: undefined,
  },
)

export const AppleApplicationConfigurationSchema = t.Object(
  {
    bundleId: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    keyId: t.Optional(t.String({ format: 'uuid' })),
    scope: t.Optional(t.String()),
    servicesId: t.Optional(t.String()),
    teamId: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const ProviderLambdaConfigurationSchema = t.Object({
  reconcileId: t.Optional(t.String({ format: 'uuid' })),
})

export const IdentityProviderLinkingStrategySchema = t.UnionEnum(
  [
    'CreatePendingLink',
    'Disabled',
    'LinkAnonymously',
    'LinkByEmail',
    'LinkByEmailForExistingUser',
    'LinkByUsername',
    'LinkByUsernameForExistingUser',
    'Unsupported',
  ],
  { description: 'The IdP behavior when no user link has been made yet.', default: undefined },
)

export const IdentityProviderLimitUserLinkingPolicySchema = t.Object(
  {
    maximumLinks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const IdentityProviderTenantConfigurationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    limitUserLinkCount: t.Optional(IdentityProviderLimitUserLinkingPolicySchema),
  },
  { description: '' },
)

export const IdentityProviderTypeSchema = t.UnionEnum(
  [
    'Apple',
    'EpicGames',
    'ExternalJWT',
    'Facebook',
    'Google',
    'HYPR',
    'LinkedIn',
    'Nintendo',
    'OpenIDConnect',
    'SAMLv2',
    'SAMLv2IdPInitiated',
    'SonyPSN',
    'Steam',
    'Twitch',
    'Twitter',
    'Xbox',
  ],
  { description: '', default: undefined },
)

export const AppleIdentityProviderSchema = t.Object(
  {
    bundleId: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    keyId: t.Optional(t.String({ format: 'uuid' })),
    scope: t.Optional(t.String()),
    servicesId: t.Optional(t.String()),
    teamId: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(t.Record(t.String(), AppleApplicationConfigurationSchema)),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: '' },
)

export const ApplicationAccessControlConfigurationSchema = t.Object(
  { uiIPAccessControlListId: t.Optional(t.String({ format: 'uuid' })) },
  { description: '' },
)

export const AuthenticationTokenConfigurationSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const UsernameModerationSchema = t.Object({
  applicationId: t.Optional(t.String({ format: 'uuid' })),
  enabled: t.Optional(t.Boolean()),
})

export const CleanSpeakConfigurationSchema = t.Object(
  {
    apiKey: t.Optional(t.String()),
    applicationIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    url: t.Optional(t.String()),
    usernameModeration: t.Optional(UsernameModerationSchema),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'CleanSpeak configuration at the system and application level.' },
)

export const ApplicationEmailConfigurationSchema = t.Object({
  emailUpdateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  emailVerificationEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  emailVerifiedEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  forgotPasswordEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  loginIdInUseOnCreateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  loginIdInUseOnUpdateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  loginNewDeviceEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  loginSuspiciousEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  passwordResetSuccessEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  passwordUpdateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  passwordlessEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  setPasswordEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  twoFactorMethodAddEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  twoFactorMethodRemoveEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
})

export const ApplicationExternalIdentifierConfigurationSchema = t.Object(
  { twoFactorTrustIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: '' },
)

export const SelfServiceFormConfigurationSchema = t.Object(
  { requireCurrentPasswordOnPasswordChange: t.Optional(t.Boolean()) },
  { description: '' },
)

export const ApplicationFormConfigurationSchema = t.Object(
  {
    adminRegistrationFormId: t.Optional(t.String({ format: 'uuid' })),
    selfServiceFormConfiguration: t.Optional(SelfServiceFormConfigurationSchema),
    selfServiceFormId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const RefreshTokenExpirationPolicySchema = t.UnionEnum(
  ['Fixed', 'SlidingWindow', 'SlidingWindowWithMaximumLifetime'],
  { description: '', default: undefined },
)

export const RefreshTokenOneTimeUseConfigurationSchema = t.Object(
  { gracePeriodInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  {
    description:
      'Refresh token one-time use configuration. This configuration is utilized when the usage policy is  configured for one-time use.',
  },
)

export const RefreshTokenRevocationPolicySchema = t.Object(
  {
    onLoginPrevented: t.Optional(t.Boolean()),
    onMultiFactorEnable: t.Optional(t.Boolean()),
    onOneTimeTokenReuse: t.Optional(t.Boolean()),
    onPasswordChanged: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const RefreshTokenSlidingWindowConfigurationSchema = t.Object(
  { maximumTimeToLiveInMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: '' },
)

export const RefreshTokenUsagePolicySchema = t.UnionEnum(['Reusable', 'OneTimeUse'], {
  description: '',
  default: undefined,
})

export const JWTConfigurationSchema = t.Object(
  {
    accessTokenKeyId: t.Optional(t.String({ format: 'uuid' })),
    accessTokenVerificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    idTokenKeyId: t.Optional(t.String({ format: 'uuid' })),
    idTokenVerificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    refreshTokenExpirationPolicy: t.Optional(RefreshTokenExpirationPolicySchema),
    refreshTokenOneTimeUseConfiguration: t.Optional(RefreshTokenOneTimeUseConfigurationSchema),
    refreshTokenRevocationPolicy: t.Optional(RefreshTokenRevocationPolicySchema),
    refreshTokenSlidingWindowConfiguration: t.Optional(
      RefreshTokenSlidingWindowConfigurationSchema,
    ),
    refreshTokenTimeToLiveInMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    refreshTokenUsagePolicy: t.Optional(RefreshTokenUsagePolicySchema),
    timeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  {
    description:
      'JWT Configuration. A JWT Configuration for an Application may not be active if it is using the global configuration, the configuration  may be <code>enabled = false<code>.',
  },
)

export const LambdaConfigurationSchema = t.Object({
  accessTokenPopulateId: t.Optional(t.String({ format: 'uuid' })),
  idTokenPopulateId: t.Optional(t.String({ format: 'uuid' })),
  multiFactorRequirementId: t.Optional(t.String({ format: 'uuid' })),
  samlv2PopulateId: t.Optional(t.String({ format: 'uuid' })),
  selfServiceRegistrationValidationId: t.Optional(t.String({ format: 'uuid' })),
  userinfoPopulateId: t.Optional(t.String({ format: 'uuid' })),
})

export const LoginConfigurationSchema = t.Object({
  allowTokenRefresh: t.Optional(t.Boolean()),
  generateRefreshTokens: t.Optional(t.Boolean()),
  requireAuthentication: t.Optional(t.Boolean()),
})

export const MultiFactorEmailTemplateSchema = t.Object({
  templateId: t.Optional(t.String({ format: 'uuid' })),
})

export const MultiFactorLoginPolicySchema = t.UnionEnum(
  ['ChallengeOnHighRisk', 'ChallengeOnMediumRisk', 'Disabled', 'Enabled', 'Required'],
  { description: '', default: undefined },
)

export const MultiFactorSMSTemplateSchema = t.Object({
  templateId: t.Optional(t.String({ format: 'uuid' })),
})

export const ApplicationMultiFactorTrustPolicySchema = t.UnionEnum(['Any', 'This', 'None'], {
  description: '',
  default: undefined,
})

export const MultiFactorVoiceTemplateSchema = t.Object({
  templateId: t.Optional(t.String({ format: 'uuid' })),
})

export const ApplicationMultiFactorConfigurationSchema = t.Object(
  {
    email: t.Optional(MultiFactorEmailTemplateSchema),
    loginPolicy: t.Optional(MultiFactorLoginPolicySchema),
    sms: t.Optional(MultiFactorSMSTemplateSchema),
    trustPolicy: t.Optional(ApplicationMultiFactorTrustPolicySchema),
    voice: t.Optional(MultiFactorVoiceTemplateSchema),
  },
  { description: '' },
)

export const Oauth2AuthorizedURLValidationPolicySchema = t.UnionEnum(
  ['AllowWildcards', 'ExactMatch'],
  { description: '', default: undefined },
)

export const ClientAuthenticationPolicySchema = t.UnionEnum(
  ['Required', 'NotRequired', 'NotRequiredWhenUsingPKCE'],
  { description: '', default: undefined },
)

export const OAuthScopeConsentModeSchema = t.UnionEnum(
  ['AlwaysPrompt', 'RememberDecision', 'NeverPrompt'],
  {
    description:
      'Controls the policy for requesting user permission to grant access to requested scopes during an OAuth workflow  for a third-party application.',
    default: undefined,
  },
)

export const LogoutBehaviorSchema = t.UnionEnum(['RedirectOnly', 'AllApplications'], {
  description: '',
  default: undefined,
})

export const ProofKeyForCodeExchangePolicySchema = t.UnionEnum(
  ['Required', 'NotRequired', 'NotRequiredWhenUsingClientAuthentication'],
  { description: '', default: undefined },
)

export const RequirableSchema = t.Object(
  { required: t.Optional(t.Boolean()), enabled: t.Optional(t.Boolean()) },
  {
    description:
      'Something that can be required and thus also optional. This currently extends Enableable because anything that is  requiredoptional is almost always enableable as well.',
  },
)

export const ProvidedScopePolicySchema = t.Object(
  {
    address: t.Optional(RequirableSchema),
    email: t.Optional(RequirableSchema),
    phone: t.Optional(RequirableSchema),
    profile: t.Optional(RequirableSchema),
  },
  { description: 'The handling policy for scopes provided by FusionAuth' },
)

export const OAuthApplicationRelationshipSchema = t.UnionEnum(['FirstParty', 'ThirdParty'], {
  description:
    "The application's relationship to the authorization server. First-party applications will be granted implicit permission for requested scopes.  Third-party applications will use the {@link OAuthScopeConsentMode} policy.",
  default: undefined,
})

export const OAuthScopeHandlingPolicySchema = t.UnionEnum(['Compatibility', 'Strict'], {
  description:
    'Controls the policy for whether OAuth workflows will more strictly adhere to the OAuth and OIDC specification  or run in backwards compatibility mode.',
  default: undefined,
})

export const UnknownScopePolicySchema = t.UnionEnum(['Allow', 'Remove', 'Reject'], {
  description: 'Policy for handling unknown OAuth scopes in the request',
  default: undefined,
})

export const OAuth2ConfigurationSchema = t.Object(
  {
    authorizedOriginURLs: t.Optional(t.Array(t.String())),
    authorizedRedirectURLs: t.Optional(t.Array(t.String())),
    authorizedResourceUris: t.Optional(t.Array(t.String())),
    authorizedURLValidationPolicy: t.Optional(Oauth2AuthorizedURLValidationPolicySchema),
    clientAuthenticationPolicy: t.Optional(ClientAuthenticationPolicySchema),
    clientId: t.Optional(t.String()),
    clientSecret: t.Optional(t.String()),
    consentMode: t.Optional(OAuthScopeConsentModeSchema),
    debug: t.Optional(t.Boolean()),
    deviceVerificationURL: t.Optional(t.String()),
    enabledGrants: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    generateRefreshTokens: t.Optional(t.Boolean()),
    logoutBehavior: t.Optional(LogoutBehaviorSchema),
    logoutURL: t.Optional(t.String()),
    proofKeyForCodeExchangePolicy: t.Optional(ProofKeyForCodeExchangePolicySchema),
    providedScopePolicy: t.Optional(ProvidedScopePolicySchema),
    relationship: t.Optional(OAuthApplicationRelationshipSchema),
    requireClientAuthentication: t.Optional(t.Boolean()),
    requireRegistration: t.Optional(t.Boolean()),
    scopeHandlingPolicy: t.Optional(OAuthScopeHandlingPolicySchema),
    unknownScopePolicy: t.Optional(UnknownScopePolicySchema),
  },
  { description: '' },
)

export const PasswordlessStrategySchema = t.UnionEnum(['ClickableLink', 'FormField'], {
  description: '',
  default: undefined,
})

export const PasswordlessConfigurationSchema = t.Object({
  emailLoginStrategy: t.Optional(PasswordlessStrategySchema),
  phoneLoginStrategy: t.Optional(PasswordlessStrategySchema),
  enabled: t.Optional(t.Boolean()),
})

export const ApplicationPhoneConfigurationSchema = t.Object(
  {
    forgotPasswordTemplateId: t.Optional(t.String({ format: 'uuid' })),
    identityUpdateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginIdInUseOnCreateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginIdInUseOnUpdateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginNewDeviceTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginSuspiciousTemplateId: t.Optional(t.String({ format: 'uuid' })),
    passwordResetSuccessTemplateId: t.Optional(t.String({ format: 'uuid' })),
    passwordUpdateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    passwordlessTemplateId: t.Optional(t.String({ format: 'uuid' })),
    setPasswordTemplateId: t.Optional(t.String({ format: 'uuid' })),
    twoFactorMethodAddTemplateId: t.Optional(t.String({ format: 'uuid' })),
    twoFactorMethodRemoveTemplateId: t.Optional(t.String({ format: 'uuid' })),
    verificationCompleteTemplateId: t.Optional(t.String({ format: 'uuid' })),
    verificationTemplateId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'Hold application phone configuration for template overrides.' },
)

export const LoginIdTypeSchema = t.UnionEnum(['email', 'phoneNumber', 'username'], {
  description: 'This is separate from IdentityType.',
  default: undefined,
})

export const RegistrationTypeSchema = t.UnionEnum(['basic', 'advanced'], { default: undefined })

export const RegistrationConfigurationSchema = t.Object({
  birthDate: t.Optional(RequirableSchema),
  completeRegistration: t.Optional(t.Boolean()),
  confirmPassword: t.Optional(t.Boolean()),
  firstName: t.Optional(RequirableSchema),
  formId: t.Optional(t.String({ format: 'uuid' })),
  fullName: t.Optional(RequirableSchema),
  lastName: t.Optional(RequirableSchema),
  loginIdType: t.Optional(LoginIdTypeSchema),
  middleName: t.Optional(RequirableSchema),
  mobilePhone: t.Optional(RequirableSchema),
  preferredLanguages: t.Optional(RequirableSchema),
  type: t.Optional(RegistrationTypeSchema),
  enabled: t.Optional(t.Boolean()),
})

export const TimeBasedDeletePolicySchema = t.Object(
  {
    enabledInstant: t.Optional(ZonedDateTimeSchema),
    numberOfDaysToRetain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'A policy for deleting Users based upon some external criteria.' },
)

export const ApplicationRegistrationDeletePolicySchema = t.Object(
  { unverified: t.Optional(TimeBasedDeletePolicySchema) },
  { description: 'A Application-level policy for deleting Users.' },
)

export const ApplicationRoleSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    isDefault: t.Optional(t.Boolean()),
    isSuperRole: t.Optional(t.Boolean()),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
  },
  { description: 'A role given to a user for a specific application.' },
)

export const SAMLv2AssertionEncryptionConfigurationSchema = t.Object({
  digestAlgorithm: t.Optional(t.String()),
  encryptionAlgorithm: t.Optional(t.String()),
  keyLocation: t.Optional(t.String()),
  keyTransportAlgorithm: t.Optional(t.String()),
  keyTransportEncryptionKeyId: t.Optional(t.String({ format: 'uuid' })),
  maskGenerationFunction: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const SAMLv2IdPInitiatedLoginConfigurationSchema = t.Object(
  { nameIdFormat: t.Optional(t.String()), enabled: t.Optional(t.Boolean()) },
  { description: 'IdP Initiated login configuration' },
)

export const LoginHintConfigurationSchema = t.Object(
  { parameterName: t.Optional(t.String()), enabled: t.Optional(t.Boolean()) },
  { description: '' },
)

export const SAMLLogoutBehaviorSchema = t.UnionEnum(['AllParticipants', 'OnlyOriginator'], {
  default: undefined,
})

export const CanonicalizationMethodSchema = t.UnionEnum(
  ['exclusive', 'exclusive_with_comments', 'inclusive', 'inclusive_with_comments'],
  {
    description:
      'XML canonicalization method enumeration. This is used for the IdP and SP side of FusionAuth SAML.',
    default: undefined,
  },
)

export const SAMLv2SingleLogoutSchema = t.Object({
  keyId: t.Optional(t.String({ format: 'uuid' })),
  url: t.Optional(t.String()),
  xmlSignatureC14nMethod: t.Optional(CanonicalizationMethodSchema),
  enabled: t.Optional(t.Boolean()),
})

export const SAMLv2LogoutSchema = t.Object({
  behavior: t.Optional(SAMLLogoutBehaviorSchema),
  defaultVerificationKeyId: t.Optional(t.String({ format: 'uuid' })),
  keyId: t.Optional(t.String({ format: 'uuid' })),
  requireSignedRequests: t.Optional(t.Boolean()),
  singleLogout: t.Optional(SAMLv2SingleLogoutSchema),
  verificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  xmlSignatureC14nMethod: t.Optional(CanonicalizationMethodSchema),
})

export const XMLSignatureLocationSchema = t.UnionEnum(['Assertion', 'Response'], {
  default: undefined,
})

export const SAMLv2ConfigurationSchema = t.Object({
  assertionEncryptionConfiguration: t.Optional(SAMLv2AssertionEncryptionConfigurationSchema),
  audience: t.Optional(t.String()),
  authorizedRedirectURLs: t.Optional(t.Array(t.String())),
  debug: t.Optional(t.Boolean()),
  defaultVerificationKeyId: t.Optional(t.String({ format: 'uuid' })),
  initiatedLogin: t.Optional(SAMLv2IdPInitiatedLoginConfigurationSchema),
  issuer: t.Optional(t.String()),
  keyId: t.Optional(t.String({ format: 'uuid' })),
  loginHintConfiguration: t.Optional(LoginHintConfigurationSchema),
  logout: t.Optional(SAMLv2LogoutSchema),
  logoutURL: t.Optional(t.String()),
  requireSignedRequests: t.Optional(t.Boolean()),
  verificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  xmlSignatureC14nMethod: t.Optional(CanonicalizationMethodSchema),
  xmlSignatureLocation: t.Optional(XMLSignatureLocationSchema),
  callbackURL: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const ApplicationOAuthScopeSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    defaultConsentDetail: t.Optional(t.String()),
    defaultConsentMessage: t.Optional(t.String()),
    description: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    required: t.Optional(t.Boolean()),
  },
  { description: 'A custom OAuth scope for a specific application.' },
)

export const ObjectStateSchema = t.UnionEnum(['Active', 'Inactive', 'PendingDelete'], {
  description: '',
  default: undefined,
})

export const UniversalApplicationConfigurationSchema = t.Object(
  { universal: t.Optional(t.Boolean()) },
  { description: '' },
)

export const UnverifiedBehaviorSchema = t.UnionEnum(['Allow', 'Gated'], {
  description: '',
  default: undefined,
})

export const RegistrationUnverifiedOptionsSchema = t.Object(
  { behavior: t.Optional(UnverifiedBehaviorSchema) },
  { description: '' },
)

export const VerificationStrategySchema = t.UnionEnum(['ClickableLink', 'FormField'], {
  description: '',
  default: undefined,
})

export const ApplicationWebAuthnWorkflowConfigurationSchema = t.Object(
  { enabled: t.Optional(t.Boolean()) },
  { description: '' },
)

export const ApplicationWebAuthnConfigurationSchema = t.Object(
  {
    bootstrapWorkflow: t.Optional(ApplicationWebAuthnWorkflowConfigurationSchema),
    reauthenticationWorkflow: t.Optional(ApplicationWebAuthnWorkflowConfigurationSchema),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'Application-level configuration for WebAuthn' },
)

export const ApplicationSchema = t.Object(
  {
    accessControlConfiguration: t.Optional(ApplicationAccessControlConfigurationSchema),
    active: t.Optional(t.Boolean()),
    authenticationTokenConfiguration: t.Optional(AuthenticationTokenConfigurationSchema),
    baseURL: t.Optional(t.String()),
    cleanSpeakConfiguration: t.Optional(CleanSpeakConfigurationSchema),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    emailConfiguration: t.Optional(ApplicationEmailConfigurationSchema),
    externalIdentifierConfiguration: t.Optional(ApplicationExternalIdentifierConfigurationSchema),
    formConfiguration: t.Optional(ApplicationFormConfigurationSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    jwtConfiguration: t.Optional(JWTConfigurationSchema),
    lambdaConfiguration: t.Optional(LambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    loginConfiguration: t.Optional(LoginConfigurationSchema),
    multiFactorConfiguration: t.Optional(ApplicationMultiFactorConfigurationSchema),
    name: t.Optional(t.String()),
    oauthConfiguration: t.Optional(OAuth2ConfigurationSchema),
    passwordlessConfiguration: t.Optional(PasswordlessConfigurationSchema),
    phoneConfiguration: t.Optional(ApplicationPhoneConfigurationSchema),
    registrationConfiguration: t.Optional(RegistrationConfigurationSchema),
    registrationDeletePolicy: t.Optional(ApplicationRegistrationDeletePolicySchema),
    roles: t.Optional(t.Array(ApplicationRoleSchema)),
    samlv2Configuration: t.Optional(SAMLv2ConfigurationSchema),
    scopes: t.Optional(t.Array(ApplicationOAuthScopeSchema)),
    state: t.Optional(ObjectStateSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    themeId: t.Optional(t.String({ format: 'uuid' })),
    universalConfiguration: t.Optional(UniversalApplicationConfigurationSchema),
    unverified: t.Optional(RegistrationUnverifiedOptionsSchema),
    verificationEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    verificationStrategy: t.Optional(VerificationStrategySchema),
    verifyRegistration: t.Optional(t.Boolean()),
    webAuthnConfiguration: t.Optional(ApplicationWebAuthnConfigurationSchema),
  },
  { description: '' },
)

export const ApplicationEventSchema = t.Object(
  {},
  { description: 'Events that are bound to applications.' },
)

export const ApplicationOAuthScopeRequestSchema = t.Object(
  { scope: t.Optional(ApplicationOAuthScopeSchema) },
  { description: 'The Application Scope API request object.' },
)

export const ApplicationOAuthScopeResponseSchema = t.Object(
  { scope: t.Optional(ApplicationOAuthScopeSchema) },
  { description: 'The Application Scope API response.' },
)

export const ApplicationRequestSchema = t.Object(
  {
    application: t.Optional(ApplicationSchema),
    role: t.Optional(ApplicationRoleSchema),
    sourceApplicationId: t.Optional(t.String({ format: 'uuid' })),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'The Application API request object.' },
)

export const ApplicationResponseSchema = t.Object(
  {
    application: t.Optional(ApplicationSchema),
    applications: t.Optional(t.Array(ApplicationSchema)),
    role: t.Optional(ApplicationRoleSchema),
  },
  { description: 'The Application API response.' },
)

export const ApplicationSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    state: t.Optional(ObjectStateSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    universal: t.Optional(t.Boolean()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Applications' },
)

export const ApplicationSearchRequestSchema = t.Object(
  { search: t.Optional(ApplicationSearchCriteriaSchema), expand: t.Optional(t.Array(t.String())) },
  { description: 'Search request for Applications' },
)

export const ApplicationSearchResponseSchema = t.Object(
  {
    applications: t.Optional(t.Array(ApplicationSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    expandable: t.Optional(t.Array(t.String())),
  },
  { description: 'Application search response' },
)

export const AttachmentSchema = t.Object(
  { attachment: t.Optional(t.File()), mime: t.Optional(t.String()), name: t.Optional(t.String()) },
  { description: 'This class is a simple attachment with a byte array, name and MIME type.' },
)

export const AttestationConveyancePreferenceSchema = t.UnionEnum(
  ['none', 'indirect', 'direct', 'enterprise'],
  {
    description:
      'Used to communicate whether and how authenticator attestation should be delivered to the Relying Party',
    default: undefined,
  },
)

export const AttestationTypeSchema = t.UnionEnum(
  ['basic', 'self', 'attestationCa', 'anonymizationCa', 'none'],
  {
    description:
      'Used to indicate what type of attestation was included in the authenticator response for a given WebAuthn credential at the time it was created',
    default: undefined,
  },
)

export const AuditLogSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    insertUser: t.Optional(t.String()),
    message: t.Optional(t.String()),
    newValue: t.Optional(t.Object({})),
    oldValue: t.Optional(t.Object({})),
    reason: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'An audit log.' },
)

export const DeleteConfigurationSchema = t.Object({
  numberOfDaysToRetain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
})

export const AuditLogConfigurationSchema = t.Object({
  delete: t.Optional(DeleteConfigurationSchema),
})

export const EventTypeSchema = t.UnionEnum(
  [
    'JWTPublicKeyUpdate',
    'JWTRefreshTokenRevoke',
    'JWTRefresh',
    'AuditLogCreate',
    'EventLogCreate',
    'KickstartSuccess',
    'GroupCreate',
    'GroupCreateComplete',
    'GroupDelete',
    'GroupDeleteComplete',
    'GroupMemberAdd',
    'GroupMemberAddComplete',
    'GroupMemberRemove',
    'GroupMemberRemoveComplete',
    'GroupMemberUpdate',
    'GroupMemberUpdateComplete',
    'GroupUpdate',
    'GroupUpdateComplete',
    'UserAction',
    'UserBulkCreate',
    'UserCreate',
    'UserCreateComplete',
    'UserDeactivate',
    'UserDelete',
    'UserDeleteComplete',
    'UserEmailUpdate',
    'UserEmailVerified',
    'UserIdentityProviderLink',
    'UserIdentityProviderUnlink',
    'UserLoginIdDuplicateOnCreate',
    'UserLoginIdDuplicateOnUpdate',
    'UserLoginFailed',
    'UserLoginNewDevice',
    'UserLoginSuccess',
    'UserLoginSuspicious',
    'UserTwoFactorChallenge',
    'UserPasswordBreach',
    'UserPasswordResetSend',
    'UserPasswordResetStart',
    'UserPasswordResetSuccess',
    'UserPasswordUpdate',
    'UserReactivate',
    'UserRegistrationCreate',
    'UserRegistrationCreateComplete',
    'UserRegistrationDelete',
    'UserRegistrationDeleteComplete',
    'UserRegistrationUpdate',
    'UserRegistrationUpdateComplete',
    'UserRegistrationVerified',
    'UserTwoFactorMethodAdd',
    'UserTwoFactorMethodRemove',
    'UserUpdate',
    'UserUpdateComplete',
    'Test',
    'UserIdentityVerified',
    'UserIdentityUpdate',
    'UserTwoFactorFailedAttempt',
    'UserTwoFactorSuccess',
    'EntityCreate',
    'EntityCreateComplete',
    'EntityDelete',
    'EntityDeleteComplete',
    'EntityUpdate',
    'EntityUpdateComplete',
    'TokenExchange',
    'TokenExchangeComplete',
    'CimdRegistrationSuccess',
    'CimdRegistrationFailed',
  ],
  { description: 'Models the event types that FusionAuth produces.', default: undefined },
)

export const AuditLogCreateEventSchema = t.Object(
  {
    auditLog: t.Optional(AuditLogSchema),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Event to indicate an audit log was created.' },
)

export const AuditLogSearchCriteriaSchema = t.Object(
  {
    end: t.Optional(ZonedDateTimeSchema),
    message: t.Optional(t.String()),
    newValue: t.Optional(t.String()),
    oldValue: t.Optional(t.String()),
    reason: t.Optional(t.String()),
    start: t.Optional(ZonedDateTimeSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    user: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const ZoneIdSchema = t.String({
  pattern: '^w+/w+$',
  example: 'America/Denver',
  description: 'Timezone Identifier',
})

export const AuditLogExportRequestSchema = t.Object(
  {
    criteria: t.Optional(AuditLogSearchCriteriaSchema),
    dateTimeSecondsFormat: t.Optional(t.String()),
    zoneId: t.Optional(ZoneIdSchema),
  },
  { description: '' },
)

export const AuditLogRequestSchema = t.Object(
  { auditLog: t.Optional(AuditLogSchema), eventInfo: t.Optional(EventInfoSchema) },
  { description: '' },
)

export const AuditLogResponseSchema = t.Object(
  { auditLog: t.Optional(AuditLogSchema) },
  { description: 'Audit log response.' },
)

export const AuditLogSearchRequestSchema = t.Object(
  { search: t.Optional(AuditLogSearchCriteriaSchema) },
  { description: '' },
)

export const AuditLogSearchResponseSchema = t.Object(
  {
    auditLogs: t.Optional(t.Array(AuditLogSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Audit log response.' },
)

export const AuthenticationThreatsSchema = t.UnionEnum(
  [
    'BotDetected',
    'BlocklistedIp',
    'DormantAccount',
    'DormantPassword',
    'ImpossibleTravel',
    'RecentIdentityChange',
    'RecentPasswordChange',
    'SuspiciousUserAgent',
    'UnrecognizedDevice',
    'UntrustedDevice',
  ],
  { description: '', default: undefined },
)

export const AuthenticatorAttachmentSchema = t.UnionEnum(['platform', 'crossPlatform'], {
  description:
    'Describes the <a href="https:www.w3.orgTRwebauthn-2#authenticator-attachment-modality">authenticator attachment modality<a>.',
  default: undefined,
})

export const AuthenticatorAttachmentPreferenceSchema = t.UnionEnum(
  ['any', 'platform', 'crossPlatform'],
  {
    description:
      'Describes the authenticator attachment modality preference for a WebAuthn workflow. See {@link AuthenticatorAttachment}',
    default: undefined,
  },
)

export const TOTPAlgorithmSchema = t.UnionEnum(['HmacSHA1', 'HmacSHA256', 'HmacSHA512'], {
  default: undefined,
})

export const AuthenticatorConfigurationSchema = t.Object(
  {
    algorithm: t.Optional(TOTPAlgorithmSchema),
    codeLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeStep: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const ResidentKeyRequirementSchema = t.UnionEnum(['discouraged', 'preferred', 'required'], {
  description:
    'Describes the Relying Party\'s requirements for <a href="https:www.w3.orgTRwebauthn-2#client-side-discoverable-credential">client-side  discoverable credentials<a> (formerly known as "resident keys")',
  default: undefined,
})

export const UserVerificationRequirementSchema = t.UnionEnum(
  ['required', 'preferred', 'discouraged'],
  {
    description:
      'Used to express whether the Relying Party requires <a href="https:www.w3.orgTRwebauthn-2#user-verification">user verification<a> for the  current operation.',
    default: undefined,
  },
)

export const AuthenticatorSelectionCriteriaSchema = t.Object(
  {
    authenticatorAttachment: t.Optional(AuthenticatorAttachmentSchema),
    requireResidentKey: t.Optional(t.Boolean()),
    residentKey: t.Optional(ResidentKeyRequirementSchema),
    userVerification: t.Optional(UserVerificationRequirementSchema),
  },
  {
    description:
      'Used by the Relying Party to specify their requirements for authenticator attributes. Fields use the deprecated "resident key" terminology to refer  to client-side discoverable credentials to maintain backwards compatibility with WebAuthn Level 1.',
  },
)

export const ConnectorTypeSchema = t.UnionEnum(['FusionAuth', 'Generic', 'LDAP'], {
  description:
    'The types of connectors. This enum is stored as an ordinal on the <code>identities<code> table, order must be maintained.',
  default: undefined,
})

export const BaseConnectorConfigurationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(ConnectorTypeSchema),
  },
  {
    description:
      "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  },
)

export const SortSchema = t.UnionEnum(['asc', 'desc'], { description: '', default: undefined })

export const SortFieldSchema = t.Object(
  { missing: t.Optional(t.String()), name: t.Optional(t.String()), order: t.Optional(SortSchema) },
  { description: '' },
)

export const BaseElasticSearchCriteriaSchema = t.Object(
  {
    accurateTotal: t.Optional(t.Boolean()),
    ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    nextResults: t.Optional(t.String()),
    query: t.Optional(t.String()),
    queryString: t.Optional(t.String()),
    sortFields: t.Optional(t.Array(SortFieldSchema)),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const EntityJWTConfigurationSchema = t.Object(
  {
    accessTokenKeyId: t.Optional(t.String({ format: 'uuid' })),
    accessTokenVerificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    timeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'JWT Configuration for entities.' },
)

export const EntityTypePermissionSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    description: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    isDefault: t.Optional(t.Boolean()),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
  },
  {
    description:
      'Models a specific entity type permission. This permission can be granted to users or other entities.',
  },
)

export const EntityTypeSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    jwtConfiguration: t.Optional(EntityJWTConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    permissions: t.Optional(t.Array(EntityTypePermissionSchema)),
  },
  {
    description:
      'Models an entity type that has a specific set of permissions. These are global objects and can be used across tenants.',
  },
)

export const EntitySchema = t.Object(
  {
    actAsTokenExchangeClient: t.Optional(t.Boolean()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    clientId: t.Optional(t.String()),
    clientSecret: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    parentId: t.Optional(t.String({ format: 'uuid' })),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EntityTypeSchema),
  },
  {
    description:
      'Models an entity that a user can be granted permissions to. Or an entity that can be granted permissions to another entity.',
  },
)

export const BaseEntityEventSchema = t.Object(
  {
    entity: t.Optional(EntitySchema),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Base class for all {@link Entity}-related events.' },
)

export const BaseEventSchema = t.Object(
  {
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Base class for all FusionAuth events.' },
)

export const BaseEventRequestSchema = t.Object(
  { eventInfo: t.Optional(EventInfoSchema) },
  {
    description:
      'Base class for requests that can contain event information. This event information is used when sending Webhooks or emails  during the transaction. The caller is responsible for ensuring that the event information is correct.',
  },
)

export const BaseExportRequestSchema = t.Object(
  { dateTimeSecondsFormat: t.Optional(t.String()), zoneId: t.Optional(ZoneIdSchema) },
  { description: '' },
)

export const GroupSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    roles: t.Optional(t.Record(t.String(), t.Array(ApplicationRoleSchema))),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const BaseGroupEventSchema = t.Object(
  {
    group: t.Optional(GroupSchema),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Base class for all {@link Group} and {@link GroupMember} events.' },
)

export const BaseIdentityProviderApplicationConfigurationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const DeviceInfoSchema = t.Object(
  {
    description: t.Optional(t.String()),
    lastAccessedAddress: t.Optional(t.String()),
    lastAccessedInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { description: '' },
)

export const MetaDataSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Object({}))),
  device: t.Optional(DeviceInfoSchema),
  resources: t.Optional(t.Array(t.String())),
  scopes: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
})

export const BaseLoginRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const MessengerTypeSchema = t.UnionEnum(['Generic', 'Kafka', 'Twilio'], {
  description: '',
  default: undefined,
})

export const BaseMessengerConfigurationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    messageTypes: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    name: t.Optional(t.String()),
    transport: t.Optional(t.String()),
    type: t.Optional(MessengerTypeSchema),
  },
  {
    description:
      "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  },
)

export const BaseSearchCriteriaSchema = t.Object(
  {
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const LocaleSchema = t.String({
  example: 'en_US',
  description: 'A Locale object represents a specific geographical, political, or cultural region.',
})

export const LocalDateSchema = t.String({
  pattern: '^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$',
  example: '2007-12-03',
  description: 'A date without a time-zone in the ISO-8601 calendar system, such as 2007-12-03.',
})

export const TwoFactorMethodSchema = t.Object(
  {
    authenticator: t.Optional(AuthenticatorConfigurationSchema),
    email: t.Optional(t.String()),
    id: t.Optional(t.String()),
    lastUsed: t.Optional(t.Boolean()),
    method: t.Optional(t.String()),
    mobilePhone: t.Optional(t.String()),
    name: t.Optional(t.String()),
    secret: t.Optional(t.String()),
  },
  { description: '' },
)

export const UserTwoFactorConfigurationSchema = t.Object(
  {
    methods: t.Optional(t.Array(TwoFactorMethodSchema)),
    recoveryCodes: t.Optional(t.Array(t.String())),
  },
  { description: '' },
)

export const GroupMemberSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    groupId: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: "A User's membership into a Group" },
)

export const ContentStatusSchema = t.UnionEnum(['ACTIVE', 'PENDING', 'REJECTED'], {
  description: 'Status for content like usernames, profile attributes, etc.',
  default: undefined,
})

export const UserRegistrationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    preferredLanguages: t.Optional(t.Array(LocaleSchema)),
    tokens: t.Optional(t.Record(t.String(), t.String())),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    authenticationToken: t.Optional(t.String()),
    cleanSpeakId: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastLoginInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    roles: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    timezone: t.Optional(ZoneIdSchema),
    username: t.Optional(t.String()),
    usernameStatus: t.Optional(ContentStatusSchema),
    verified: t.Optional(t.Boolean()),
    verifiedInstant: t.Optional(ZonedDateTimeSchema),
  },
  { description: 'User registration information for a single application.' },
)

export const IdentityTypeSchema = t.Object(
  { name: t.Optional(t.String()) },
  { description: 'Model identity types provided by FusionAuth.' },
)

export const IdentityVerifiedReasonSchema = t.UnionEnum(
  [
    'Skipped',
    'Trusted',
    'Unverifiable',
    'Implicit',
    'Pending',
    'Completed',
    'Disabled',
    'Administrative',
    'Import',
  ],
  {
    description: 'Models the reason that {@link UserIdentity#verified} was set to true or false.',
    default: undefined,
  },
)

export const UserIdentitySchema = t.Object(
  {
    displayValue: t.Optional(t.String()),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastLoginInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    moderationStatus: t.Optional(ContentStatusSchema),
    primary: t.Optional(t.Boolean()),
    type: t.Optional(IdentityTypeSchema),
    value: t.Optional(t.String()),
    verified: t.Optional(t.Boolean()),
    verifiedInstant: t.Optional(ZonedDateTimeSchema),
    verifiedReason: t.Optional(IdentityVerifiedReasonSchema),
  },
  { description: '' },
)

export const BreachedPasswordStatusSchema = t.UnionEnum(
  ['None', 'ExactMatch', 'SubAddressMatch', 'PasswordOnly', 'CommonPassword'],
  { description: '', default: undefined },
)

export const ChangePasswordReasonSchema = t.UnionEnum(
  ['Administrative', 'Breached', 'Expired', 'Validation'],
  { description: '', default: undefined },
)

export const UserSchema = t.Object(
  {
    preferredLanguages: t.Optional(t.Array(LocaleSchema)),
    active: t.Optional(t.Boolean()),
    birthDate: t.Optional(LocalDateSchema),
    cleanSpeakId: t.Optional(t.String({ format: 'uuid' })),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    email: t.Optional(t.String()),
    expiry: t.Optional(ZonedDateTimeSchema),
    firstName: t.Optional(t.String()),
    fullName: t.Optional(t.String()),
    imageUrl: t.Optional(t.String()),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastName: t.Optional(t.String()),
    legacyIdentifier: t.Optional(t.String()),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    middleName: t.Optional(t.String()),
    mobilePhone: t.Optional(t.String()),
    parentEmail: t.Optional(t.String()),
    phoneNumber: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    timezone: t.Optional(ZoneIdSchema),
    twoFactor: t.Optional(UserTwoFactorConfigurationSchema),
    memberships: t.Optional(t.Array(GroupMemberSchema)),
    registrations: t.Optional(t.Array(UserRegistrationSchema)),
    identities: t.Optional(t.Array(UserIdentitySchema)),
    breachedPasswordLastCheckedInstant: t.Optional(ZonedDateTimeSchema),
    breachedPasswordStatus: t.Optional(BreachedPasswordStatusSchema),
    connectorId: t.Optional(t.String({ format: 'uuid' })),
    encryptionScheme: t.Optional(t.String()),
    factor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String({ format: 'uuid' })),
    lastLoginInstant: t.Optional(ZonedDateTimeSchema),
    password: t.Optional(t.String()),
    passwordChangeReason: t.Optional(ChangePasswordReasonSchema),
    passwordChangeRequired: t.Optional(t.Boolean()),
    passwordLastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    salt: t.Optional(t.String()),
    uniqueUsername: t.Optional(t.String()),
    username: t.Optional(t.String()),
    usernameStatus: t.Optional(ContentStatusSchema),
    verified: t.Optional(t.Boolean()),
    verifiedInstant: t.Optional(ZonedDateTimeSchema),
  },
  {
    description:
      'The public, global view of a User. This object contains all global information about the user including birthdate, registration information  preferred languages, global attributes, etc.',
  },
)

export const BaseUserEventSchema = t.Object(
  {
    user: t.Optional(UserSchema),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Base class for all {@link User}-related events.' },
)

export const BreachActionSchema = t.UnionEnum(
  ['Off', 'RecordOnly', 'NotifyUser', 'RequireChange'],
  { default: undefined },
)

export const BreachMatchModeSchema = t.UnionEnum(['Low', 'Medium', 'High'], { default: undefined })

export const BreachedPasswordTenantMetricSchema = t.Object(
  {
    actionRequired: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    matchedCommonPasswordCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    matchedExactCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    matchedPasswordCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    matchedSubAddressCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    passwordsCheckedCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const HTTPMethodSchema = t.UnionEnum(
  ['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'OPTIONS', 'PATCH'],
  { description: '', default: undefined },
)

export const CORSConfigurationSchema = t.Object(
  {
    allowCredentials: t.Optional(t.Boolean()),
    allowedHeaders: t.Optional(t.Array(t.String())),
    allowedMethods: t.Optional(t.Array(HTTPMethodSchema)),
    allowedOrigins: t.Optional(t.Array(t.String())),
    debug: t.Optional(t.Boolean()),
    exposedHeaders: t.Optional(t.Array(t.String())),
    preflightMaxAgeInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const CaptchaMethodSchema = t.UnionEnum(
  ['GoogleRecaptchaV2', 'GoogleRecaptchaV3', 'HCaptcha', 'HCaptchaEnterprise'],
  { description: '', default: undefined },
)

export const CertificateInformationSchema = t.Object({
  issuer: t.Optional(t.String()),
  md5Fingerprint: t.Optional(t.String()),
  serialNumber: t.Optional(t.String()),
  sha1Fingerprint: t.Optional(t.String()),
  sha1Thumbprint: t.Optional(t.String()),
  sha256Fingerprint: t.Optional(t.String()),
  sha256Thumbprint: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  validFrom: t.Optional(ZonedDateTimeSchema),
  validTo: t.Optional(ZonedDateTimeSchema),
})

export const ChangePasswordRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    changePasswordId: t.Optional(t.String()),
    currentPassword: t.Optional(t.String()),
    loginId: t.Optional(t.String()),
    loginIdTypes: t.Optional(t.Array(t.String())),
    password: t.Optional(t.String()),
    refreshToken: t.Optional(t.String()),
    trustChallenge: t.Optional(t.String()),
    trustToken: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'Change password request object.' },
)

export const ChangePasswordResponseSchema = t.Object(
  {
    oneTimePassword: t.Optional(t.String()),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
  },
  { description: 'Change password response object.' },
)

export const CimdClientRegistrationResourceOverrideSchema = t.Object(
  {
    providedScopePolicy: t.Optional(ProvidedScopePolicySchema),
    scopes: t.Optional(t.Array(ApplicationOAuthScopeSchema)),
  },
  {
    description:
      'Application configuration overrides for one OAuth resource requested by a CIMD client registration.',
  },
)

export const CimdClientRegistrationStateSchema = t.UnionEnum(['Active', 'Grace', 'Expired'], {
  description:
    'The computed lifecycle state of a {@link CimdClientRegistration}. Never persisted; derived at read time from  {@code cacheExpirationInstant} and {@code graceExpirationInstant}.',
  default: undefined,
})

export const CimdClientRegistrationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    cacheExpirationInstant: t.Optional(ZonedDateTimeSchema),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    clientIdUrl: t.Optional(t.String()),
    clientName: t.Optional(t.String()),
    clientUri: t.Optional(t.String()),
    graceExpirationInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    jwtPopulateLambdaId: t.Optional(t.String({ format: 'uuid' })),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    overridesByResource: t.Optional(
      t.Record(t.String(), CimdClientRegistrationResourceOverrideSchema),
    ),
    redirectUris: t.Optional(t.Array(t.String())),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    state: t.Optional(CimdClientRegistrationStateSchema),
  },
  {
    description:
      'A CIMD (Client ID Metadata Document) client registration. Represents one concrete, fetched {@code client_id} URL registered against  a {@link CimdDomain}.',
  },
)

export const CimdClientRegistrationDecisionSchema = t.UnionEnum(['ALLOW', 'DENY', 'REVOKE'], {
  description: 'The decision returned by a CIMD Client Registration lambda.',
  default: undefined,
})

export const CimdClientRegistrationResponseSchema = t.Object(
  { registration: t.Optional(CimdClientRegistrationSchema) },
  { description: 'CIMD client registration API response object.' },
)

export const CimdClientRegistrationSearchCriteriaSchema = t.Object(
  {
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    clientId: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for CIMD client registrations.' },
)

export const CimdClientRegistrationSearchRequestSchema = t.Object(
  { search: t.Optional(CimdClientRegistrationSearchCriteriaSchema) },
  { description: 'Search request for CIMD client registrations.' },
)

export const CimdClientRegistrationSearchResponseSchema = t.Object(
  {
    registrations: t.Optional(t.Array(CimdClientRegistrationSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'CIMD client registration search response.' },
)

export const CimdDomainOAuthScopeSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    defaultConsentDetail: t.Optional(t.String()),
    defaultConsentMessage: t.Optional(t.String()),
    description: t.Optional(t.String()),
    domainId: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    required: t.Optional(t.Boolean()),
  },
  { description: 'A custom OAuth scope for a CIMD domain.' },
)

export const CimdDomainSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    allowLocalhostRedirectUris: t.Optional(t.Boolean()),
    authorizedResourceUris: t.Optional(t.Array(t.String())),
    consentMode: t.Optional(OAuthScopeConsentModeSchema),
    debug: t.Optional(t.Boolean()),
    domain: t.Optional(t.String()),
    gracePeriodInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    jwtPopulateLambdaId: t.Optional(t.String({ format: 'uuid' })),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    maxCacheTtlInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    providedScopePolicy: t.Optional(ProvidedScopePolicySchema),
    registrationLambdaId: t.Optional(t.String({ format: 'uuid' })),
    scopes: t.Optional(t.Array(CimdDomainOAuthScopeSchema)),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    description:
      'A CIMD (Client ID Metadata Document) domain. Represents one trusted {@code client_id} domain (or the wildcard {@code } for open mode)  within a tenant.',
  },
)

export const CimdDomainOAuthScopeRequestSchema = t.Object(
  { scope: t.Optional(CimdDomainOAuthScopeSchema) },
  { description: 'The CIMD domain OAuth scope API request object.' },
)

export const CimdDomainOAuthScopeResponseSchema = t.Object(
  { scope: t.Optional(CimdDomainOAuthScopeSchema) },
  { description: 'The CIMD domain OAuth scope API response object.' },
)

export const CimdDomainRequestSchema = t.Object(
  { domain: t.Optional(CimdDomainSchema) },
  { description: 'CIMD domain API request object.' },
)

export const CimdDomainResponseSchema = t.Object(
  { domain: t.Optional(CimdDomainSchema), domains: t.Optional(t.Array(CimdDomainSchema)) },
  { description: 'CIMD domain API response object.' },
)

export const CimdDomainSearchCriteriaSchema = t.Object(
  {
    domain: t.Optional(t.String()),
    name: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for CIMD domains.' },
)

export const CimdDomainSearchRequestSchema = t.Object(
  { search: t.Optional(CimdDomainSearchCriteriaSchema) },
  { description: 'Search request for CIMD domains.' },
)

export const CimdDomainSearchResponseSchema = t.Object(
  {
    domains: t.Optional(t.Array(CimdDomainSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'CIMD domain search response.' },
)

export const CimdRegistrationFailedReasonSchema = t.Object(
  { code: t.Optional(t.String()) },
  { description: 'Information about why a CIMD client registration failed.' },
)

export const CimdRegistrationFailedEventSchema = t.Object(
  {
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    clientId: t.Optional(t.String()),
    reason: t.Optional(CimdRegistrationFailedReasonSchema),
    resource: t.Optional(t.String()),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  {
    description:
      'Models the CIMD Registration Failed Event.  <p>  This event is fired when a CIMD client registration fails. This event cannot be made transactional.',
  },
)

export const CimdRegistrationFailedReasonCodeSchema = t.Object(
  {},
  { description: 'Reasons why a CIMD client registration failed.' },
)

export const CimdRegistrationSuccessEventSchema = t.Object(
  {
    cimdClientRegistrationId: t.Optional(t.String({ format: 'uuid' })),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    clientId: t.Optional(t.String()),
    clientName: t.Optional(t.String()),
    resource: t.Optional(t.String()),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  {
    description:
      'Models the CIMD Registration Success Event.  <p>  This event is fired when a CIMD client registration succeeds. This event cannot be made transactional.',
  },
)

export const ClientAuthenticationMethodSchema = t.UnionEnum(
  ['none', 'client_secret_basic', 'client_secret_post'],
  { default: undefined },
)

export const ClientCredentialsAccessTokenIntrospectRequestSchema = t.Object(
  { tenantId: t.Optional(t.String()), token: t.Optional(t.String()) },
  {
    description:
      'Contains the parameters used to introspect an access token that was obtained via the client credentials grant.',
  },
)

export const ClientCredentialsGrantRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    grant_type: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    tenantId: t.Optional(t.String()),
  },
  {
    description:
      'The request object to make a Client Credentials grant request to obtain an access token.',
  },
)

export const ClientMetadataSchema = t.Object(
  {
    clientId: t.Optional(t.String()),
    clientIdHost: t.Optional(t.String()),
    clientIdPath: t.Optional(t.String()),
    clientName: t.Optional(t.String()),
    clientUri: t.Optional(t.String()),
    clientUriHost: t.Optional(t.String()),
    clientUriPath: t.Optional(t.String()),
    redirectUris: t.Optional(t.Array(t.String())),
  },
  {
    description:
      "Represents the inbound lambda parameter 'clientMetadata' for CIMD Client Registration lambdas.",
  },
)

export const ClientRegistrationContextSchema = t.Object(
  {
    authenticationThreats: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    eventInfo: t.Optional(EventInfoSchema),
    resource: t.Optional(t.String()),
  },
  {
    description:
      "Represents the inbound lambda parameter 'context' for CIMD Client Registration lambdas.",
  },
)

export const ClientRegistrationLambdaResultSchema = t.Object(
  {
    decision: t.Optional(CimdClientRegistrationDecisionSchema),
    jwtPopulateLambdaId: t.Optional(t.String({ format: 'uuid' })),
    providedScopePolicy: t.Optional(ProvidedScopePolicySchema),
    scopes: t.Optional(t.Array(CimdDomainOAuthScopeSchema)),
    ttlInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      "Represents the outbound parameter 'result' for CIMD Client Registration lambdas. The parameter is pre-populated with defaults from the CIMD Domain  configuration",
  },
)

export const ClientRiskSchema = t.Object(
  { status: t.Optional(t.String()) },
  {
    description:
      "Represents the inbound lambda parameter 'clientRisk' inside the 'context' parameter for MFA Required lambdas.",
  },
)

export const ClientRiskConfigurationSchema = t.Object(
  {
    blocklistedIp: t.Optional(t.Boolean()),
    botDetected: t.Optional(t.Boolean()),
    dormantAccount: t.Optional(t.Boolean()),
    dormantPassword: t.Optional(t.Boolean()),
    impossibleTravel: t.Optional(t.Boolean()),
    recentIdentityChange: t.Optional(t.Boolean()),
    recentPasswordChange: t.Optional(t.Boolean()),
    suspiciousUserAgent: t.Optional(t.Boolean()),
    unrecognizedDevice: t.Optional(t.Boolean()),
    untrustedDevice: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
  },
  {
    description:
      'Flags to enable or disable specific risk signals that contribute to the composite client risk calculation.',
  },
)

export const ConnectorLambdaConfigurationSchema = t.Object({
  reconcileId: t.Optional(t.String({ format: 'uuid' })),
})

export const ConnectorPolicySchema = t.Object(
  {
    connectorId: t.Optional(t.String({ format: 'uuid' })),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    domains: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    migrate: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const ConnectorRequestSchema = t.Object(
  { connector: t.Optional(BaseConnectorConfigurationSchema) },
  { description: '' },
)

export const ConnectorResponseSchema = t.Object(
  {
    connector: t.Optional(BaseConnectorConfigurationSchema),
    connectors: t.Optional(t.Array(BaseConnectorConfigurationSchema)),
  },
  { description: '' },
)

export const LocalizedIntegersSchema = t.Object(
  {},
  { description: 'Models a set of localized Integers that can be stored as JSON.' },
)

export const EmailPlusSchema = t.Object({
  emailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  maximumTimeToSendEmailInHours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  minimumTimeToSendEmailInHours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
})

export const ConsentSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    consentEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    countryMinimumAgeForSelfConsent: t.Optional(LocalizedIntegersSchema),
    defaultMinimumAgeForSelfConsent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    emailPlus: t.Optional(EmailPlusSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    multipleValuesAllowed: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    values: t.Optional(t.Array(t.String())),
  },
  { description: 'Models a consent.' },
)

export const ConsentRequestSchema = t.Object(
  { consent: t.Optional(ConsentSchema) },
  { description: 'API request for User consent types.' },
)

export const ConsentResponseSchema = t.Object(
  { consent: t.Optional(ConsentSchema), consents: t.Optional(t.Array(ConsentSchema)) },
  { description: 'API response for consent.' },
)

export const ConsentSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Consents' },
)

export const ConsentSearchRequestSchema = t.Object(
  { search: t.Optional(ConsentSearchCriteriaSchema) },
  { description: 'Search request for Consents' },
)

export const ConsentSearchResponseSchema = t.Object(
  {
    consents: t.Optional(t.Array(ConsentSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Consent search response' },
)

export const ConsentStatusSchema = t.UnionEnum(['Active', 'Revoked'], {
  description: 'Models a consent.',
  default: undefined,
})

export const MultiFactorActionSchema = t.UnionEnum(['changePassword', 'login', 'stepUp'], {
  description:
    'Communicate various actionscontexts in which multi-factor authentication can be used.',
  default: undefined,
})

export const StartInstantSchema = t.Object({
  applications: t.Optional(t.Record(t.String(), ZonedDateTimeSchema)),
  tenant: t.Optional(ZonedDateTimeSchema),
})

export const TrustSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    attributes: t.Optional(t.Record(t.String(), t.String())),
    expirationInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String()),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    startInstants: t.Optional(StartInstantSchema),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    description:
      "Represents the inbound lambda parameter 'mfaTrust' inside the 'context' parameter for MFA Required lambdas.",
  },
)

export const PoliciesSchema = t.Object(
  {
    applicationLoginPolicy: t.Optional(MultiFactorLoginPolicySchema),
    applicationMultiFactorTrustPolicy: t.Optional(ApplicationMultiFactorTrustPolicySchema),
    tenantLoginPolicy: t.Optional(MultiFactorLoginPolicySchema),
  },
  { description: "Represents the inbound lambda parameter 'policies' for MFA Required lambdas." },
)

export const ContextSchema = t.Object(
  {
    accessToken: t.Optional(t.String()),
    action: t.Optional(MultiFactorActionSchema),
    application: t.Optional(ApplicationSchema),
    authenticationThreats: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    authenticationType: t.Optional(t.String()),
    clientRisk: t.Optional(ClientRiskSchema),
    eventInfo: t.Optional(EventInfoSchema),
    mfaTrust: t.Optional(TrustSchema),
    policies: t.Optional(PoliciesSchema),
  },
  { description: "Represents the inbound lambda parameter 'context' for MFA Required lambdas." },
)

export const CoseAlgorithmIdentifierSchema = t.UnionEnum(
  ['ES256', 'ES384', 'ES512', 'RS256', 'RS384', 'RS512', 'PS256', 'PS384', 'PS512'],
  {
    description:
      'A number identifying a cryptographic algorithm. Values should be registered with the <a  href="https:www.iana.orgassignmentscosecose.xhtml#algorithms">IANA COSE Algorithms registry<a>',
    default: undefined,
  },
)

export const CoseEllipticCurveSchema = t.UnionEnum(
  ['Reserved', 'P256', 'P384', 'P521', 'X25519', 'X448', 'Ed25519', 'Ed448', 'Secp256k1'],
  {
    description:
      'COSE Elliptic Curve identifier to determine which elliptic curve to use with a given key',
    default: undefined,
  },
)

export const CoseKeyTypeSchema = t.UnionEnum(['Reserved', 'OKP', 'EC2', 'RSA', 'Symmetric'], {
  description: 'COSE key type',
  default: undefined,
})

export const CountSchema = t.Object(
  {
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    interval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const CredentialPropertiesOutputSchema = t.Object(
  { rk: t.Optional(t.Boolean()) },
  { description: 'Contains the output for the {@code credProps} extension' },
)

export const DailyActiveUserReportResponseSchema = t.Object(
  {
    dailyActiveUsers: t.Optional(t.Array(CountSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Response for the daily active user report.' },
)

export const DenialSchema = t.Object({
  error_code: t.Optional(t.String()),
  error_description: t.Optional(t.String()),
})

export const DeviceApprovalRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    token: t.Optional(t.String()),
    user_code: t.Optional(t.String()),
  },
  { description: 'The request object to approve a device grant.' },
)

export const IdentityProviderLinkSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    displayName: t.Optional(t.String()),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderName: t.Optional(t.String()),
    identityProviderType: t.Optional(IdentityProviderTypeSchema),
    identityProviderUserId: t.Optional(t.String()),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastLoginInstant: t.Optional(ZonedDateTimeSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    token: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const DeviceApprovalResponseSchema = t.Object(
  {
    deviceGrantStatus: t.Optional(t.String()),
    deviceInfo: t.Optional(DeviceInfoSchema),
    identityProviderLink: t.Optional(IdentityProviderLinkSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const DeviceAuthorizationRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const DeviceResponseSchema = t.Object(
  {
    device_code: t.Optional(t.String()),
    expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    interval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user_code: t.Optional(t.String()),
    verification_uri: t.Optional(t.String()),
    verification_uri_complete: t.Optional(t.String()),
  },
  { description: '' },
)

export const DeviceTypeSchema = t.UnionEnum(
  ['BROWSER', 'DESKTOP', 'LAPTOP', 'MOBILE', 'OTHER', 'SERVER', 'TABLET', 'TV', 'UNKNOWN'],
  { default: undefined },
)

export const PendingIdPLinkSchema = t.Object(
  {
    displayName: t.Optional(t.String()),
    email: t.Optional(t.String()),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderLinks: t.Optional(t.Array(IdentityProviderLinkSchema)),
    identityProviderName: t.Optional(t.String()),
    identityProviderTenantConfiguration: t.Optional(IdentityProviderTenantConfigurationSchema),
    identityProviderType: t.Optional(IdentityProviderTypeSchema),
    identityProviderUserId: t.Optional(t.String()),
    user: t.Optional(UserSchema),
    username: t.Optional(t.String()),
  },
  { description: '' },
)

export const DeviceUserCodeResponseSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    deviceInfo: t.Optional(DeviceInfoSchema),
    expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pendingIdPLink: t.Optional(PendingIdPLinkSchema),
    scope: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    user_code: t.Optional(t.String()),
  },
  { description: '' },
)

export const DisplayableRawLoginSchema = t.Object(
  {
    applicationName: t.Optional(t.String()),
    location: t.Optional(LocationSchema),
    loginId: t.Optional(t.String()),
    loginIdType: t.Optional(IdentityTypeSchema),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    instant: t.Optional(ZonedDateTimeSchema),
    ipAddress: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'A displayable raw login that includes application name and user loginId.' },
)

export const DomainBasedIdentityProviderSchema = t.Object(
  {},
  { description: 'Interface for all identity providers that can be domain based.' },
)

export const EmailAddressSchema = t.Object(
  { address: t.Optional(t.String()), display: t.Optional(t.String()) },
  { description: 'An email address.' },
)

export const EmailSchema = t.Object(
  {
    attachments: t.Optional(t.Array(AttachmentSchema)),
    bcc: t.Optional(t.Array(EmailAddressSchema)),
    cc: t.Optional(t.Array(EmailAddressSchema)),
    from: t.Optional(EmailAddressSchema),
    html: t.Optional(t.String()),
    replyTo: t.Optional(EmailAddressSchema),
    subject: t.Optional(t.String()),
    text: t.Optional(t.String()),
    to: t.Optional(t.Array(EmailAddressSchema)),
  },
  { description: 'This class is an abstraction of a simple email message.' },
)

export const EmailHeaderSchema = t.Object(
  { name: t.Optional(t.String()), value: t.Optional(t.String()) },
  { description: '' },
)

export const EmailSecurityTypeSchema = t.UnionEnum(['NONE', 'SSL', 'TLS'], { default: undefined })

export const EmailUnverifiedOptionsSchema = t.Object(
  {
    allowEmailChangeWhenGated: t.Optional(t.Boolean()),
    behavior: t.Optional(UnverifiedBehaviorSchema),
  },
  { description: '' },
)

export const EmailConfigurationSchema = t.Object(
  {
    additionalHeaders: t.Optional(t.Array(EmailHeaderSchema)),
    adminTwoFactorMethodRemoveEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    debug: t.Optional(t.Boolean()),
    defaultFromEmail: t.Optional(t.String()),
    defaultFromName: t.Optional(t.String()),
    emailUpdateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    emailVerifiedEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    forgotPasswordEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    host: t.Optional(t.String()),
    implicitEmailVerificationAllowed: t.Optional(t.Boolean()),
    loginIdInUseOnCreateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginIdInUseOnUpdateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginNewDeviceEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginSuspiciousEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    password: t.Optional(t.String()),
    passwordResetSuccessEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    passwordUpdateEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    passwordlessEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    properties: t.Optional(t.String()),
    security: t.Optional(EmailSecurityTypeSchema),
    setPasswordEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    twoFactorMethodAddEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    twoFactorMethodRemoveEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    unverified: t.Optional(EmailUnverifiedOptionsSchema),
    username: t.Optional(t.String()),
    verificationEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    verificationStrategy: t.Optional(VerificationStrategySchema),
    verifyEmail: t.Optional(t.Boolean()),
    verifyEmailWhenChanged: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const LocalizedStringsSchema = t.Object(
  {},
  { description: 'Models a set of localized Strings that can be stored as JSON.' },
)

export const EmailTemplateSchema = t.Object(
  {
    defaultFromName: t.Optional(t.String()),
    defaultHtmlTemplate: t.Optional(t.String()),
    defaultSubject: t.Optional(t.String()),
    defaultTextTemplate: t.Optional(t.String()),
    fromEmail: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    localizedFromNames: t.Optional(LocalizedStringsSchema),
    localizedHtmlTemplates: t.Optional(LocalizedStringsSchema),
    localizedSubjects: t.Optional(LocalizedStringsSchema),
    localizedTextTemplates: t.Optional(LocalizedStringsSchema),
    name: t.Optional(t.String()),
  },
  { description: 'Stores an email template used to send emails to users.' },
)

export const EmailTemplateErrorsSchema = t.Object({
  parseErrors: t.Optional(t.Record(t.String(), t.String())),
  renderErrors: t.Optional(t.Record(t.String(), t.String())),
})

export const EmailTemplateRequestSchema = t.Object(
  { emailTemplate: t.Optional(EmailTemplateSchema) },
  { description: 'Email template request.' },
)

export const EmailTemplateResponseSchema = t.Object(
  {
    emailTemplate: t.Optional(EmailTemplateSchema),
    emailTemplates: t.Optional(t.Array(EmailTemplateSchema)),
  },
  { description: 'Email template response.' },
)

export const EmailTemplateSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Email templates' },
)

export const EmailTemplateSearchRequestSchema = t.Object(
  { search: t.Optional(EmailTemplateSearchCriteriaSchema) },
  { description: 'Search request for email templates' },
)

export const EmailTemplateSearchResponseSchema = t.Object(
  {
    emailTemplates: t.Optional(t.Array(EmailTemplateSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Email template search response' },
)

export const EnableableSchema = t.Object(
  { enabled: t.Optional(t.Boolean()) },
  { description: 'Something that can be enabled and thus also disabled.' },
)

export const EntityCreateCompleteEventSchema = t.Object(
  { entity: t.Optional(EntitySchema) },
  {
    description:
      'Models the Entity Create Complete Event.  <p>  This is different than the entity.create event in that it will be sent after the entity has been created. This event cannot be made  transactional.',
  },
)

export const EntityCreateEventSchema = t.Object(
  { entity: t.Optional(EntitySchema) },
  { description: 'Models the Entity Create Event.' },
)

export const EntityDeleteCompleteEventSchema = t.Object(
  { entity: t.Optional(EntitySchema) },
  {
    description:
      'Models the Entity Delete Complete Event.  <p>  This is different than the entity.delete event in that it will be sent after the entity has been deleted. This event cannot be made  transactional.',
  },
)

export const EntityDeleteEventSchema = t.Object(
  { entity: t.Optional(EntitySchema) },
  { description: 'Models the Entity Delete Event.' },
)

export const EntityGrantSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    entity: t.Optional(EntitySchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    permissions: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    recipientEntityId: t.Optional(t.String({ format: 'uuid' })),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'A grant for an entity to a user or another entity.' },
)

export const EntityGrantRequestSchema = t.Object(
  { grant: t.Optional(EntityGrantSchema) },
  { description: 'Entity grant API request object.' },
)

export const EntityGrantResponseSchema = t.Object(
  { grants: t.Optional(t.Array(EntityGrantSchema)), grant: t.Optional(EntityGrantSchema) },
  { description: 'Entity grant API response object.' },
)

export const EntityGrantSearchCriteriaSchema = t.Object(
  {
    entityId: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for entity grants.' },
)

export const EntityGrantSearchRequestSchema = t.Object(
  { search: t.Optional(EntityGrantSearchCriteriaSchema) },
  { description: 'Search request for entity grants.' },
)

export const EntityGrantSearchResponseSchema = t.Object(
  {
    grants: t.Optional(t.Array(EntityGrantSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Search request for entity grants.' },
)

export const EntityRequestSchema = t.Object(
  { entity: t.Optional(EntitySchema) },
  { description: 'Entity API request object.' },
)

export const EntityResponseSchema = t.Object(
  { entity: t.Optional(EntitySchema) },
  { description: 'Entity API response object.' },
)

export const EntitySearchCriteriaSchema = t.Object(
  {
    accurateTotal: t.Optional(t.Boolean()),
    ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    nextResults: t.Optional(t.String()),
    query: t.Optional(t.String()),
    queryString: t.Optional(t.String()),
    sortFields: t.Optional(t.Array(SortFieldSchema)),
  },
  {
    description:
      'This class is the entity query. It provides a build pattern as well as public fields for use on forms and in actions.',
  },
)

export const EntitySearchRequestSchema = t.Object(
  { search: t.Optional(EntitySearchCriteriaSchema) },
  { description: 'Search request for entities' },
)

export const EntitySearchResponseSchema = t.Object(
  {
    entities: t.Optional(t.Array(EntitySchema)),
    nextResults: t.Optional(t.String()),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Search request for entities' },
)

export const EntityTypeRequestSchema = t.Object(
  { entityType: t.Optional(EntityTypeSchema), permission: t.Optional(EntityTypePermissionSchema) },
  { description: 'Entity Type API request object.' },
)

export const EntityTypeResponseSchema = t.Object(
  {
    entityType: t.Optional(EntityTypeSchema),
    entityTypes: t.Optional(t.Array(EntityTypeSchema)),
    permission: t.Optional(EntityTypePermissionSchema),
  },
  { description: 'Entity Type API response object.' },
)

export const EntityTypeSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for entity types.' },
)

export const EntityTypeSearchRequestSchema = t.Object(
  { search: t.Optional(EntityTypeSearchCriteriaSchema) },
  { description: 'Search request for entity types.' },
)

export const EntityTypeSearchResponseSchema = t.Object(
  {
    entityTypes: t.Optional(t.Array(EntityTypeSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Search response for entity types.' },
)

export const EntityUpdateCompleteEventSchema = t.Object(
  { original: t.Optional(EntitySchema), entity: t.Optional(EntitySchema) },
  {
    description:
      'Models the Entity Update Complete Event.  <p>  This is different than the entity.update event in that it will be sent after the entity has been updated. This event cannot be made  transactional.',
  },
)

export const EntityUpdateEventSchema = t.Object(
  { original: t.Optional(EntitySchema), entity: t.Optional(EntitySchema) },
  { description: 'Models the Entity Update Event.' },
)

export const EpicGamesApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const EpicGamesIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), EpicGamesApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Epic gaming login provider.' },
)

export const ErrorSchema = t.Object(
  {
    code: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    message: t.Optional(t.String()),
  },
  { description: 'Defines an error.' },
)

export const ErrorsSchema = t.Object(
  {
    fieldErrors: t.Optional(t.Record(t.String(), t.Array(ErrorSchema))),
    generalErrors: t.Optional(t.Array(ErrorSchema)),
  },
  {
    description:
      'Standard error domain object that can also be used as the response from an API call.',
  },
)

export const TransactionTypeSchema = t.UnionEnum(
  ['None', 'Any', 'SimpleMajority', 'SuperMajority', 'AbsoluteMajority'],
  {
    description: 'The transaction types for Webhooks and other event systems within FusionAuth.',
    default: undefined,
  },
)

export const EventConfigurationDataSchema = t.Object({
  transactionType: t.Optional(TransactionTypeSchema),
  enabled: t.Optional(t.Boolean()),
})

export const EventConfigurationSchema = t.Object(
  { events: t.Optional(t.Record(t.String(), EventConfigurationDataSchema)) },
  { description: '' },
)

export const EventLogTypeSchema = t.UnionEnum(['Information', 'Debug', 'Error'], {
  description: 'Event Log Type',
  default: undefined,
})

export const EventLogSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    message: t.Optional(t.String()),
    type: t.Optional(EventLogTypeSchema),
  },
  {
    description:
      'Event log used internally by FusionAuth to help developers debug hooks, Webhooks, email templates, etc.',
  },
)

export const EventLogConfigurationSchema = t.Object({
  numberToRetain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EventLogCreateEventSchema = t.Object(
  {
    eventLog: t.Optional(EventLogSchema),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'An Event "event" to indicate an event log was created.' },
)

export const EventLogResponseSchema = t.Object(
  { eventLog: t.Optional(EventLogSchema) },
  { description: 'Event log response.' },
)

export const EventLogSearchCriteriaSchema = t.Object(
  {
    end: t.Optional(ZonedDateTimeSchema),
    message: t.Optional(t.String()),
    start: t.Optional(ZonedDateTimeSchema),
    type: t.Optional(EventLogTypeSchema),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for the event log.' },
)

export const EventLogSearchRequestSchema = t.Object(
  { search: t.Optional(EventLogSearchCriteriaSchema) },
  { description: '' },
)

export const EventLogSearchResponseSchema = t.Object(
  {
    eventLogs: t.Optional(t.Array(EventLogSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Event log response.' },
)

export const EventRequestSchema = t.Object(
  { event: t.Optional(BaseEventSchema) },
  {
    description:
      'Container for the event information. This is the JSON that is sent from FusionAuth to webhooks.',
  },
)

export const ExistingUserStrategySchema = t.UnionEnum(['mustExist', 'mustNotExist'], {
  description:
    'Represent the various statesexpectations of a user in the context of starting verification',
  default: undefined,
})

export const ExpandableRequestSchema = t.Object(
  { expand: t.Optional(t.Array(t.String())) },
  { description: 'An expandable API request.' },
)

export const ExpandableResponseSchema = t.Object(
  { expandable: t.Optional(t.Array(t.String())) },
  { description: 'An expandable API response.' },
)

export const ExpiryUnitSchema = t.UnionEnum(
  ['MINUTES', 'HOURS', 'DAYS', 'WEEKS', 'MONTHS', 'YEARS'],
  { description: '', default: undefined },
)

export const SecureGeneratorTypeSchema = t.UnionEnum(
  ['randomDigits', 'randomBytes', 'randomAlpha', 'randomAlphaNumeric'],
  { description: '', default: undefined },
)

export const SecureGeneratorConfigurationSchema = t.Object(
  {
    length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(SecureGeneratorTypeSchema),
  },
  { description: '' },
)

export const ExternalIdentifierConfigurationSchema = t.Object(
  {
    authorizationGrantIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    changePasswordIdGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    changePasswordIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceCodeTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceUserCodeIdGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    emailVerificationIdGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    emailVerificationIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    emailVerificationOneTimeCodeGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    externalAuthenticationIdTimeToLiveInSeconds: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    identityProviderConnectionTestTimeToLiveInSeconds: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    loginIntentTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    oneTimePasswordTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    passwordlessLoginGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    passwordlessLoginOneTimeCodeGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    passwordlessLoginTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pendingAccountLinkTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    phoneVerificationIdGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    phoneVerificationIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    phoneVerificationOneTimeCodeGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    registrationVerificationIdGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    registrationVerificationIdTimeToLiveInSeconds: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    registrationVerificationOneTimeCodeGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    rememberOAuthScopeConsentChoiceTimeToLiveInSeconds: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    samlv2AuthNRequestIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    setupPasswordIdGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    setupPasswordIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    trustTokenTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    twoFactorIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    twoFactorOneTimeCodeIdGenerator: t.Optional(SecureGeneratorConfigurationSchema),
    twoFactorOneTimeCodeIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    twoFactorTrustIdTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    webAuthnAuthenticationChallengeTimeToLiveInSeconds: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
    webAuthnRegistrationChallengeTimeToLiveInSeconds: t.Optional(
      t.Integer({ maximum: 9007199254740991 }),
    ),
  },
  { description: '' },
)

export const ExternalJWTApplicationConfigurationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const IdentityProviderOauth2ConfigurationSchema = t.Object(
  {
    authorization_endpoint: t.Optional(t.String()),
    clientAuthenticationMethod: t.Optional(ClientAuthenticationMethodSchema),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    emailClaim: t.Optional(t.String()),
    emailVerifiedClaim: t.Optional(t.String()),
    issuer: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    token_endpoint: t.Optional(t.String()),
    uniqueIdClaim: t.Optional(t.String()),
    userinfo_endpoint: t.Optional(t.String()),
    usernameClaim: t.Optional(t.String()),
  },
  { description: '' },
)

export const ExternalJWTIdentityProviderSchema = t.Object(
  {
    claimMap: t.Optional(t.Record(t.String(), t.String())),
    domains: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    defaultKeyId: t.Optional(t.String({ format: 'uuid' })),
    verificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    headerKeyParameter: t.Optional(t.String()),
    oauth2: t.Optional(IdentityProviderOauth2ConfigurationSchema),
    uniqueIdentityClaim: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), ExternalJWTApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'External JWT-only identity provider.' },
)

export const FIPSSchema = t.Object(
  {},
  {
    description:
      'Determines if FusionAuth is in FIPS mode based on the system property <code>fusionauth.fips.enabled<code>. This can only be enabled once and  should be enabled when the VM starts or as close to that point as possible.  <p>  Once this has been enabled, it cannot be disabled.  <p>  This also provides some helpers for FIPS things such as password length requirements.',
  },
)

export const IdentityProviderLoginMethodSchema = t.UnionEnum(
  ['UsePopup', 'UseRedirect', 'UseVendorJavaScript'],
  { description: '', default: undefined },
)

export const FacebookApplicationConfigurationSchema = t.Object(
  {
    appId: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    loginMethod: t.Optional(IdentityProviderLoginMethodSchema),
    permissions: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const FacebookIdentityProviderSchema = t.Object(
  {
    appId: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    loginMethod: t.Optional(IdentityProviderLoginMethodSchema),
    permissions: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), FacebookApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Facebook social login provider.' },
)

export const FailedAuthenticationActionCancelPolicySchema = t.Object(
  { onPasswordReset: t.Optional(t.Boolean()) },
  {
    description:
      'A policy to configure if and when the user-action is canceled prior to the expiration of the action.',
  },
)

export const FailedAuthenticationConfigurationSchema = t.Object(
  {
    actionCancelPolicy: t.Optional(FailedAuthenticationActionCancelPolicySchema),
    actionDuration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    actionDurationUnit: t.Optional(ExpiryUnitSchema),
    emailUser: t.Optional(t.Boolean()),
    resetCountInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tooManyAttempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    userActionId: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    description:
      'Configuration for the behavior of failed login attempts. This helps us protect against brute force password attacks.',
  },
)

export const FamilyRoleSchema = t.UnionEnum(['Child', 'Teen', 'Adult'], { default: undefined })

export const FamilyMemberSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    owner: t.Optional(t.Boolean()),
    role: t.Optional(FamilyRoleSchema),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'Models a single family member.' },
)

export const FamilySchema = t.Object(
  {
    members: t.Optional(t.Array(FamilyMemberSchema)),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
  },
  { description: 'Models a family grouping of users.' },
)

export const FamilyConfigurationSchema = t.Object(
  {
    allowChildRegistrations: t.Optional(t.Boolean()),
    confirmChildEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    deleteOrphanedAccounts: t.Optional(t.Boolean()),
    deleteOrphanedAccountsDays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    familyRequestEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    maximumChildAge: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    minimumOwnerAge: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    parentEmailRequired: t.Optional(t.Boolean()),
    parentRegistrationEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const FamilyEmailRequestSchema = t.Object(
  { parentEmail: t.Optional(t.String()) },
  { description: "API request for sending out family requests to parent's." },
)

export const FamilyRequestSchema = t.Object(
  { familyMember: t.Optional(FamilyMemberSchema) },
  { description: 'API request for managing families and members.' },
)

export const FamilyResponseSchema = t.Object(
  { families: t.Optional(t.Array(FamilySchema)), family: t.Optional(FamilySchema) },
  { description: 'API response for managing families and members.' },
)

export const FaviconSchema = t.Object(
  {
    href: t.Optional(t.String()),
    rel: t.Optional(t.String()),
    sizes: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { description: 'Components of a Favicon in an HTML {@code <head>} element.' },
)

export const ForgotPasswordRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    changePasswordId: t.Optional(t.String()),
    loginId: t.Optional(t.String()),
    loginIdTypes: t.Optional(t.Array(t.String())),
    sendForgotPasswordEmail: t.Optional(t.Boolean()),
    sendForgotPasswordMessage: t.Optional(t.Boolean()),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
    email: t.Optional(t.String()),
    username: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'Forgot password request object.' },
)

export const ForgotPasswordResponseSchema = t.Object(
  { changePasswordId: t.Optional(t.String()) },
  { description: 'Forgot password response object.' },
)

export const FormStepTypeSchema = t.UnionEnum(['collectData', 'verifyEmail', 'verifyPhoneNumber'], {
  description:
    'Denotes the type of form step. This is used to configure different behavior on form steps in the registration flow.',
  default: undefined,
})

export const FormStepSchema = t.Object(
  {
    fields: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    type: t.Optional(FormStepTypeSchema),
  },
  { description: '' },
)

export const FormTypeSchema = t.UnionEnum(
  ['registration', 'adminRegistration', 'adminUser', 'selfServiceUser'],
  { description: '', default: undefined },
)

export const FormSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    steps: t.Optional(t.Array(FormStepSchema)),
    type: t.Optional(FormTypeSchema),
  },
  { description: '' },
)

export const FormControlSchema = t.UnionEnum(
  ['checkbox', 'number', 'password', 'radio', 'select', 'textarea', 'text'],
  { description: '', default: undefined },
)

export const FormDataTypeSchema = t.UnionEnum(
  ['bool', 'consent', 'date', 'email', 'number', 'phoneNumber', 'string'],
  { description: '', default: undefined },
)

export const FormFieldValidatorSchema = t.Object(
  { expression: t.Optional(t.String()), enabled: t.Optional(t.Boolean()) },
  { description: '' },
)

export const FormFieldSchema = t.Object(
  {
    confirm: t.Optional(t.Boolean()),
    consentId: t.Optional(t.String({ format: 'uuid' })),
    control: t.Optional(FormControlSchema),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    description: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    key: t.Optional(t.String()),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    options: t.Optional(t.Array(t.String())),
    required: t.Optional(t.Boolean()),
    type: t.Optional(FormDataTypeSchema),
    validator: t.Optional(FormFieldValidatorSchema),
  },
  { description: '' },
)

export const FormFieldAdminPolicySchema = t.UnionEnum(['Edit', 'View'], {
  description: '',
  default: undefined,
})

export const FormFieldRequestSchema = t.Object(
  { field: t.Optional(FormFieldSchema), fields: t.Optional(t.Array(FormFieldSchema)) },
  { description: 'The FormField API request object.' },
)

export const FormFieldResponseSchema = t.Object(
  { field: t.Optional(FormFieldSchema), fields: t.Optional(t.Array(FormFieldSchema)) },
  { description: 'Form field response.' },
)

export const FormRequestSchema = t.Object(
  { form: t.Optional(FormSchema) },
  { description: 'Form response.' },
)

export const FormResponseSchema = t.Object(
  { form: t.Optional(FormSchema), forms: t.Optional(t.Array(FormSchema)) },
  { description: 'Form response.' },
)

export const FusionAuthConnectorConfigurationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(ConnectorTypeSchema),
  },
  { description: 'Models the FusionAuth connector.' },
)

export const HTTPHeadersSchema = t.Object({}, { description: 'Type for webhook headers.' })

export const GenericConnectorConfigurationSchema = t.Object(
  {
    authenticationURL: t.Optional(t.String()),
    connectTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    headers: t.Optional(HTTPHeadersSchema),
    httpAuthenticationPassword: t.Optional(t.String()),
    httpAuthenticationUsername: t.Optional(t.String()),
    readTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sslCertificateKeyId: t.Optional(t.String({ format: 'uuid' })),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(ConnectorTypeSchema),
  },
  { description: 'Models a generic connector.' },
)

export const GenericMessengerConfigurationSchema = t.Object(
  {
    connectTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    headers: t.Optional(HTTPHeadersSchema),
    httpAuthenticationPassword: t.Optional(t.String()),
    httpAuthenticationUsername: t.Optional(t.String()),
    readTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sslCertificate: t.Optional(t.String()),
    url: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    messageTypes: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    name: t.Optional(t.String()),
    transport: t.Optional(t.String()),
    type: t.Optional(MessengerTypeSchema),
  },
  { description: '' },
)

export const GoogleIdentityProviderPropertiesSchema = t.Object(
  { api: t.Optional(t.String()), button: t.Optional(t.String()) },
  { description: 'Google social login provider parameters.' },
)

export const GoogleApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    loginMethod: t.Optional(IdentityProviderLoginMethodSchema),
    properties: t.Optional(GoogleIdentityProviderPropertiesSchema),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const GoogleIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    loginMethod: t.Optional(IdentityProviderLoginMethodSchema),
    properties: t.Optional(GoogleIdentityProviderPropertiesSchema),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), GoogleApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Google social login provider.' },
)

export const GrantTypeSchema = t.UnionEnum(
  [
    'authorization_code',
    'implicit',
    'password',
    'client_credentials',
    'token_exchange',
    'refresh_token',
    'unknown',
    'device_code',
  ],
  {
    description:
      'Authorization Grant types as defined by the <a href="https:tools.ietf.orghtmlrfc6749">OAuth 2.0 Authorization  Framework - RFC 6749<a>.  <p>  Specific names as defined by <a href="https:tools.ietf.orghtmlrfc7591#section-4.1">  OAuth 2.0 Dynamic Client Registration Protocol - RFC 7591 Section 4.1<a>',
    default: undefined,
  },
)

export const GrantedSchema = t.Object({
  aud: t.Optional(t.Array(t.String())),
  expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  scope: t.Optional(t.Array(t.String())),
})

export const GroupCreateCompleteEventSchema = t.Object(
  { group: t.Optional(GroupSchema) },
  { description: 'Models the Group Created Event.' },
)

export const GroupCreateEventSchema = t.Object(
  { group: t.Optional(GroupSchema) },
  { description: 'Models the Group Create Event.' },
)

export const GroupDeleteCompleteEventSchema = t.Object(
  { group: t.Optional(GroupSchema) },
  { description: 'Models the Group Create Complete Event.' },
)

export const GroupDeleteEventSchema = t.Object(
  { group: t.Optional(GroupSchema) },
  { description: 'Models the Group Delete Event.' },
)

export const GroupMemberAddCompleteEventSchema = t.Object(
  { members: t.Optional(t.Array(GroupMemberSchema)), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Member Add Complete Event.' },
)

export const GroupMemberAddEventSchema = t.Object(
  { members: t.Optional(t.Array(GroupMemberSchema)), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Member Add Event.' },
)

export const GroupMemberRemoveCompleteEventSchema = t.Object(
  { members: t.Optional(t.Array(GroupMemberSchema)), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Member Remove Complete Event.' },
)

export const GroupMemberRemoveEventSchema = t.Object(
  { members: t.Optional(t.Array(GroupMemberSchema)), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Member Remove Event.' },
)

export const GroupMemberSearchCriteriaSchema = t.Object(
  {
    groupId: t.Optional(t.String({ format: 'uuid' })),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    userId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Group Members' },
)

export const GroupMemberSearchRequestSchema = t.Object(
  { search: t.Optional(GroupMemberSearchCriteriaSchema) },
  { description: 'Search request for Group Members.' },
)

export const GroupMemberSearchResponseSchema = t.Object(
  {
    members: t.Optional(t.Array(GroupMemberSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Search response for Group Members' },
)

export const GroupMemberUpdateCompleteEventSchema = t.Object(
  { members: t.Optional(t.Array(GroupMemberSchema)), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Member Update Complete Event.' },
)

export const GroupMemberUpdateEventSchema = t.Object(
  { members: t.Optional(t.Array(GroupMemberSchema)), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Member Update Event.' },
)

export const GroupRequestSchema = t.Object(
  { group: t.Optional(GroupSchema), roleIds: t.Optional(t.Array(t.String({ format: 'uuid' }))) },
  { description: 'Group API request object.' },
)

export const GroupResponseSchema = t.Object(
  { group: t.Optional(GroupSchema), groups: t.Optional(t.Array(GroupSchema)) },
  { description: 'Group API response object.' },
)

export const GroupSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Groups' },
)

export const GroupSearchRequestSchema = t.Object(
  { search: t.Optional(GroupSearchCriteriaSchema) },
  { description: 'Search request for Groups.' },
)

export const GroupSearchResponseSchema = t.Object(
  {
    groups: t.Optional(t.Array(GroupSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Search response for Groups' },
)

export const GroupUpdateCompleteEventSchema = t.Object(
  { original: t.Optional(GroupSchema), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Update Complete Event.' },
)

export const GroupUpdateEventSchema = t.Object(
  { original: t.Optional(GroupSchema), group: t.Optional(GroupSchema) },
  { description: 'Models the Group Update Event.' },
)

export const HYPRApplicationConfigurationSchema = t.Object(
  {
    relyingPartyApplicationId: t.Optional(t.String()),
    relyingPartyURL: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const HYPRIdentityProviderSchema = t.Object(
  {
    relyingPartyApplicationId: t.Optional(t.String()),
    relyingPartyURL: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(t.Record(t.String(), HYPRApplicationConfigurationSchema)),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: '' },
)

export const IPAccessControlEntryActionSchema = t.UnionEnum(['Allow', 'Block'], {
  description: '',
  default: undefined,
})

export const IPAccessControlEntrySchema = t.Object(
  {
    action: t.Optional(IPAccessControlEntryActionSchema),
    endIPAddress: t.Optional(t.String()),
    startIPAddress: t.Optional(t.String()),
  },
  { description: '' },
)

export const IPAccessControlListSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    entries: t.Optional(t.Array(IPAccessControlEntrySchema)),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
  },
  { description: '' },
)

export const IPAccessControlListRequestSchema = t.Object(
  { ipAccessControlList: t.Optional(IPAccessControlListSchema) },
  { description: '' },
)

export const IPAccessControlListResponseSchema = t.Object(
  {
    ipAccessControlList: t.Optional(IPAccessControlListSchema),
    ipAccessControlLists: t.Optional(t.Array(IPAccessControlListSchema)),
  },
  { description: '' },
)

export const IPAccessControlListSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const IPAccessControlListSearchRequestSchema = t.Object(
  { search: t.Optional(IPAccessControlListSearchCriteriaSchema) },
  { description: 'Search request for IP ACLs .' },
)

export const IPAccessControlListSearchResponseSchema = t.Object(
  {
    ipAccessControlLists: t.Optional(t.Array(IPAccessControlListSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const IdentityInfoSchema = t.Object({
  type: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const IdentityProviderConnectionTestRequestSchema = t.Object(
  {
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'A request for interacting with the identity provider connection test API' },
)

export const IdentityProviderLoginStepSchema = t.Object({
  detail: t.Optional(t.String()),
  success: t.Optional(t.Boolean()),
  title: t.Optional(t.String()),
})

export const IdentityProviderConnectionTestResultSchema = t.Object(
  {
    email: t.Optional(t.String()),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderUserId: t.Optional(t.String()),
    startInstant: t.Optional(ZonedDateTimeSchema),
    steps: t.Optional(t.Array(IdentityProviderLoginStepSchema)),
    success: t.Optional(t.Boolean()),
    username: t.Optional(t.String()),
  },
  { description: 'The results of an identity provider connection test.' },
)

export const IdentityProviderConnectionTestResponseSchema = t.Object(
  {
    connectionTestId: t.Optional(t.String()),
    result: t.Optional(IdentityProviderConnectionTestResultSchema),
  },
  { description: 'A response for the identity provider connection test API' },
)

export const IdentityProviderDetailsSchema = t.Object({
  applicationIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  id: t.Optional(t.String({ format: 'uuid' })),
  idpEndpoint: t.Optional(t.String()),
  name: t.Optional(t.String()),
  oauth2: t.Optional(IdentityProviderOauth2ConfigurationSchema),
  tenantId: t.Optional(t.String({ format: 'uuid' })),
  type: t.Optional(IdentityProviderTypeSchema),
})

export const LinkedInApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const LinkedInIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), LinkedInApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: '' },
)

export const NintendoApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    emailClaim: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    uniqueIdClaim: t.Optional(t.String()),
    usernameClaim: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const NintendoIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    emailClaim: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    uniqueIdClaim: t.Optional(t.String()),
    usernameClaim: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), NintendoApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Nintendo gaming login provider.' },
)

export const OpenIdConnectApplicationConfigurationSchema = t.Object(
  {
    buttonImageURL: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    oauth2: t.Optional(IdentityProviderOauth2ConfigurationSchema),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const OpenIdConnectIdentityProviderSchema = t.Object(
  {
    domains: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    buttonImageURL: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    oauth2: t.Optional(IdentityProviderOauth2ConfigurationSchema),
    postRequest: t.Optional(t.Boolean()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), OpenIdConnectApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: '' },
)

export const SAMLv2AssertionDecryptionConfigurationSchema = t.Object(
  {
    keyTransportDecryptionKeyId: t.Optional(t.String({ format: 'uuid' })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'Configuration for encrypted assertions when acting as SAML Service Provider' },
)

export const SAMLv2IdPInitiatedIdentityProviderSchema = t.Object(
  {
    issuer: t.Optional(t.String()),
    assertionDecryptionConfiguration: t.Optional(SAMLv2AssertionDecryptionConfigurationSchema),
    emailClaim: t.Optional(t.String()),
    keyId: t.Optional(t.String({ format: 'uuid' })),
    verificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    uniqueIdClaim: t.Optional(t.String()),
    useNameIdForEmail: t.Optional(t.Boolean()),
    usernameClaim: t.Optional(t.String()),
  },
  { description: 'SAML v2 IdP Initiated identity provider configuration.' },
)

export const SAMLv2DestinationAssertionPolicySchema = t.UnionEnum(
  ['Enabled', 'Disabled', 'AllowAlternates'],
  { description: '', default: undefined },
)

export const SAMLv2DestinationAssertionConfigurationSchema = t.Object(
  {
    alternates: t.Optional(t.Array(t.String())),
    policy: t.Optional(SAMLv2DestinationAssertionPolicySchema),
  },
  { description: '' },
)

export const SAMLv2AssertionConfigurationSchema = t.Object(
  { destination: t.Optional(SAMLv2DestinationAssertionConfigurationSchema) },
  { description: '' },
)

export const SAMLv2IdpInitiatedConfigurationSchema = t.Object(
  { issuer: t.Optional(t.String()), enabled: t.Optional(t.Boolean()) },
  { description: 'Config for regular SAML IDP configurations that support IdP initiated requests' },
)

export const SAMLv2IdentityProviderSchema = t.Object(
  {
    domains: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    assertionConfiguration: t.Optional(SAMLv2AssertionConfigurationSchema),
    buttonImageURL: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    idpEndpoint: t.Optional(t.String()),
    idpInitiatedConfiguration: t.Optional(SAMLv2IdpInitiatedConfigurationSchema),
    issuer: t.Optional(t.String()),
    loginHintConfiguration: t.Optional(LoginHintConfigurationSchema),
    nameIdFormat: t.Optional(t.String()),
    postRequest: t.Optional(t.Boolean()),
    requestSigningKeyId: t.Optional(t.String({ format: 'uuid' })),
    signRequest: t.Optional(t.Boolean()),
    xmlSignatureC14nMethod: t.Optional(CanonicalizationMethodSchema),
    assertionDecryptionConfiguration: t.Optional(SAMLv2AssertionDecryptionConfigurationSchema),
    emailClaim: t.Optional(t.String()),
    keyId: t.Optional(t.String({ format: 'uuid' })),
    verificationKeyIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    uniqueIdClaim: t.Optional(t.String()),
    useNameIdForEmail: t.Optional(t.Boolean()),
    usernameClaim: t.Optional(t.String()),
  },
  { description: 'SAML v2 identity provider configuration.' },
)

export const SonyPSNApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const SonyPSNIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), SonyPSNApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'SonyPSN gaming login provider.' },
)

export const SteamAPIModeSchema = t.UnionEnum(['Public', 'Partner'], {
  description: 'Steam API modes.',
  default: undefined,
})

export const SteamApplicationConfigurationSchema = t.Object(
  {
    apiMode: t.Optional(SteamAPIModeSchema),
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    webAPIKey: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const SteamIdentityProviderSchema = t.Object(
  {
    apiMode: t.Optional(SteamAPIModeSchema),
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    webAPIKey: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(t.Record(t.String(), SteamApplicationConfigurationSchema)),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Steam gaming login provider.' },
)

export const TwitchApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const TwitchIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), TwitchApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Twitch gaming login provider.' },
)

export const TwitterApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    consumerKey: t.Optional(t.String()),
    consumerSecret: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const TwitterIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    consumerKey: t.Optional(t.String()),
    consumerSecret: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(
      t.Record(t.String(), TwitterApplicationConfigurationSchema),
    ),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Twitter social login provider.' },
)

export const XboxApplicationConfigurationSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const XboxIdentityProviderSchema = t.Object(
  {
    buttonText: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationConfiguration: t.Optional(t.Record(t.String(), XboxApplicationConfigurationSchema)),
    attributeMappings: t.Optional(t.Record(t.String(), t.String())),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lambdaConfiguration: t.Optional(ProviderLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantConfiguration: t.Optional(
      t.Record(t.String(), IdentityProviderTenantConfigurationSchema),
    ),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
  },
  { description: 'Xbox gaming login provider.' },
)

export const IdentityProviderFieldSchema = t.Union([
  AppleIdentityProviderSchema,
  EpicGamesIdentityProviderSchema,
  ExternalJWTIdentityProviderSchema,
  FacebookIdentityProviderSchema,
  GoogleIdentityProviderSchema,
  HYPRIdentityProviderSchema,
  LinkedInIdentityProviderSchema,
  NintendoIdentityProviderSchema,
  OpenIdConnectIdentityProviderSchema,
  SAMLv2IdPInitiatedIdentityProviderSchema,
  SAMLv2IdentityProviderSchema,
  SonyPSNIdentityProviderSchema,
  SteamIdentityProviderSchema,
  TwitchIdentityProviderSchema,
  TwitterIdentityProviderSchema,
  XboxIdentityProviderSchema,
])

export const IdentityProviderLinkRequestSchema = t.Object(
  {
    identityProviderLink: t.Optional(IdentityProviderLinkSchema),
    pendingIdPLinkId: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const IdentityProviderLinkResponseSchema = t.Object(
  {
    identityProviderLink: t.Optional(IdentityProviderLinkSchema),
    identityProviderLinks: t.Optional(t.Array(IdentityProviderLinkSchema)),
  },
  { description: '' },
)

export const IdentityProviderLoginRequestSchema = t.Object(
  {
    connectionTestId: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.String())),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    noLink: t.Optional(t.Boolean()),
    encodedJWT: t.Optional(t.String()),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
  },
  {
    description:
      'Login API request object used for login to third-party systems (i.e. Login with Facebook).',
  },
)

export const IdentityProviderPendingLinkResponseSchema = t.Object(
  {
    identityProviderTenantConfiguration: t.Optional(IdentityProviderTenantConfigurationSchema),
    linkCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pendingIdPLink: t.Optional(PendingIdPLinkSchema),
  },
  { description: '' },
)

export const IdentityProviderRequestSchema = t.Object(
  { identityProvider: t.Optional(IdentityProviderFieldSchema) },
  { description: '' },
)

export const IdentityProviderResponseSchema = t.Object(
  {
    identityProvider: t.Optional(IdentityProviderFieldSchema),
    identityProviders: t.Optional(t.Array(IdentityProviderFieldSchema)),
  },
  { description: '' },
)

export const IdentityProviderSearchCriteriaSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(IdentityProviderTypeSchema),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Identity Providers.' },
)

export const IdentityProviderSearchRequestSchema = t.Object(
  { search: t.Optional(IdentityProviderSearchCriteriaSchema) },
  { description: 'Search request for Identity Providers' },
)

export const IdentityProviderSearchResponseSchema = t.Object(
  {
    identityProviders: t.Optional(t.Array(IdentityProviderFieldSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Identity Provider response.' },
)

export const IdentityProviderStartLoginRequestSchema = t.Object(
  {
    connectionTestId: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.String())),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    loginId: t.Optional(t.String()),
    loginIdTypes: t.Optional(t.Array(t.String())),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const IdentityProviderStartLoginResponseSchema = t.Object(
  { code: t.Optional(t.String()) },
  { description: '' },
)

export const ImportRequestSchema = t.Object(
  {
    encryptionScheme: t.Optional(t.String()),
    factor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    users: t.Optional(t.Array(UserSchema)),
    validateDbConstraints: t.Optional(t.Boolean()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'Import request.' },
)

export const InstanceEventSchema = t.Object(
  {},
  {
    description:
      'A marker interface indicating this event is not scoped to a tenant and will be sent to all webhooks.',
  },
)

export const KafkaConfigurationSchema = t.Object(
  {
    defaultTopic: t.Optional(t.String()),
    producer: t.Optional(t.Record(t.String(), t.String())),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const IntegrationsSchema = t.Object(
  {
    cleanspeak: t.Optional(CleanSpeakConfigurationSchema),
    kafka: t.Optional(KafkaConfigurationSchema),
  },
  { description: 'Available Integrations' },
)

export const IntegrationRequestSchema = t.Object(
  { integrations: t.Optional(IntegrationsSchema) },
  { description: 'The Integration Request' },
)

export const IntegrationResponseSchema = t.Object(
  { integrations: t.Optional(IntegrationsSchema) },
  { description: 'The Integration Response' },
)

export const IntrospectResponseSchema = t.Object({}, { description: '' })

export const IssueResponseSchema = t.Object(
  { refreshToken: t.Optional(t.String()), token: t.Optional(t.String()) },
  { description: '' },
)

export const TokenExchangeDelegationSemanticsSchema = t.UnionEnum(['DELEGATION', 'IMPERSONATION'], {
  description:
    'The delegation semantics applied to the issued token. These are RFC 8693 terms.  FusionAuth does not support token exchange impersonation.',
  default: undefined,
})

export const IssuedTokenInfoSchema = t.Object(
  {
    delegationSemantics: t.Optional(TokenExchangeDelegationSemanticsSchema),
    grantedAudience: t.Optional(t.Array(t.String())),
    grantedScope: t.Optional(t.String()),
    jti: t.Optional(t.String()),
  },
  { description: 'Nested structure for issued token information in the webhook payload.' },
)

export const KeyTypeSchema = t.UnionEnum(['EC', 'RSA', 'HMAC', 'OKP', 'Secret'], {
  default: undefined,
})

export const JSONWebKeySchema = t.Object(
  {
    alg: t.Optional(AlgorithmSchema),
    crv: t.Optional(t.String()),
    d: t.Optional(t.String()),
    dp: t.Optional(t.String()),
    dq: t.Optional(t.String()),
    e: t.Optional(t.String()),
    kid: t.Optional(t.String()),
    kty: t.Optional(KeyTypeSchema),
    n: t.Optional(t.String()),
    other: t.Optional(t.Record(t.String(), t.Object({}))),
    p: t.Optional(t.String()),
    q: t.Optional(t.String()),
    qi: t.Optional(t.String()),
    use: t.Optional(t.String()),
    x: t.Optional(t.String()),
    x5c: t.Optional(t.Array(t.String())),
    x5t: t.Optional(t.String()),
    'x5t#S256': t.Optional(t.String()),
    y: t.Optional(t.String()),
  },
  {
    description:
      'A JSON Web Key as defined by <a href="https:tools.ietf.orghtmlrfc7517#section-4">RFC 7517 JSON Web Key (JWK)  Section 4<a> and <a href="https:tools.ietf.orghtmlrfc7518">RFC 7518 JSON Web Algorithms (JWA)<a>.',
  },
)

export const JSONWebKeyInfoProviderSchema = t.Object(
  {},
  { description: 'Interface for any object that can provide JSON Web key Information.' },
)

export const JWKSResponseSchema = t.Object(
  { keys: t.Optional(t.Array(JSONWebKeySchema)) },
  { description: '' },
)

export const JWTSchema = t.Object(
  {
    aud: t.Optional(t.Object({})),
    exp: t.Optional(ZonedDateTimeSchema),
    iat: t.Optional(ZonedDateTimeSchema),
    iss: t.Optional(t.String()),
    nbf: t.Optional(ZonedDateTimeSchema),
    otherClaims: t.Optional(t.Record(t.String(), t.Object({}))),
    sub: t.Optional(t.String()),
    jti: t.Optional(t.String()),
  },
  {
    description:
      'JSON Web Token (JWT) as defined by RFC 7519.  <pre>  From RFC 7519 Section 1. Introduction:     The suggested pronunciation of JWT is the same as the English word "jot".  <pre>  The JWT is not Thread-Safe and should not be re-used.',
  },
)

export const JWTPublicKeyUpdateEventSchema = t.Object(
  {
    applicationIds: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  {
    description:
      'Models the JWT public key Refresh Token Revoke Event. This event might be for a single  token, a user or an entire application.',
  },
)

export const JWTRefreshEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    original: t.Optional(t.String()),
    refreshToken: t.Optional(t.String()),
    resources: t.Optional(t.Array(t.String())),
    token: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  {
    description:
      'Models the JWT Refresh Event. This event will be fired when a JWT is "refreshed" (generated) using a Refresh Token.',
  },
)

export const JWTRefreshResponseSchema = t.Object(
  {
    refreshToken: t.Optional(t.String()),
    refreshTokenId: t.Optional(t.String({ format: 'uuid' })),
    token: t.Optional(t.String()),
  },
  {
    description:
      'API response for refreshing a JWT with a Refresh Token.  <p>  Using a different response object from RefreshTokenResponse because the retrieve response will return an object for refreshToken, and this is a  string.',
  },
)

export const RefreshTokenSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    cimdClientRegistrationId: t.Optional(t.String({ format: 'uuid' })),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    metaData: t.Optional(MetaDataSchema),
    startInstant: t.Optional(ZonedDateTimeSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    token: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'Models a JWT Refresh Token.' },
)

export const JWTRefreshTokenRevokeEventSchema = t.Object(
  {
    user: t.Optional(UserSchema),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    applicationTimeToLiveInSeconds: t.Optional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
    ),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    refreshToken: t.Optional(RefreshTokenSchema),
    resources: t.Optional(t.Array(t.String())),
    userId: t.Optional(t.String({ format: 'uuid' })),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  {
    description:
      'Models the Refresh Token Revoke Event. This event might be for a single token, a user  or an entire application.',
  },
)

export const JWTVendRequestSchema = t.Object(
  {
    claims: t.Optional(t.Record(t.String(), t.Object({}))),
    keyId: t.Optional(t.String({ format: 'uuid' })),
    timeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const JWTVendResponseSchema = t.Object(
  { token: t.Optional(t.String()) },
  { description: '' },
)

export const KafkaMessengerConfigurationSchema = t.Object(
  {
    defaultTopic: t.Optional(t.String()),
    producer: t.Optional(t.Record(t.String(), t.String())),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    messageTypes: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    name: t.Optional(t.String()),
    transport: t.Optional(t.String()),
    type: t.Optional(MessengerTypeSchema),
  },
  { description: '' },
)

export const KeyAlgorithmSchema = t.UnionEnum(
  [
    'ES256',
    'ES384',
    'ES512',
    'HS256',
    'HS384',
    'HS512',
    'RS256',
    'RS384',
    'RS512',
    'Ed25519',
    'None',
  ],
  { default: undefined },
)

export const KeySchema = t.Object(
  {
    algorithm: t.Optional(KeyAlgorithmSchema),
    certificate: t.Optional(t.String()),
    certificateInformation: t.Optional(CertificateInformationSchema),
    expirationInstant: t.Optional(ZonedDateTimeSchema),
    hasPrivateKey: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    issuer: t.Optional(t.String()),
    kid: t.Optional(t.String()),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    privateKey: t.Optional(t.String()),
    publicKey: t.Optional(t.String()),
    secret: t.Optional(t.String()),
    type: t.Optional(KeyTypeSchema),
  },
  {
    description:
      'Domain for a public key, key pair or an HMAC secret. This is used by KeyMaster to manage keys for JWTs, SAML, etc.',
  },
)

export const KeyRequestSchema = t.Object(
  { key: t.Optional(KeySchema) },
  { description: 'Key API request object.' },
)

export const KeyResponseSchema = t.Object(
  { key: t.Optional(KeySchema), keys: t.Optional(t.Array(KeySchema)) },
  { description: 'Key API response object.' },
)

export const KeySearchCriteriaSchema = t.Object(
  {
    algorithm: t.Optional(KeyAlgorithmSchema),
    name: t.Optional(t.String()),
    type: t.Optional(KeyTypeSchema),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Keys' },
)

export const KeySearchRequestSchema = t.Object(
  { search: t.Optional(KeySearchCriteriaSchema) },
  { description: 'Search request for Keys' },
)

export const KeySearchResponseSchema = t.Object(
  {
    keys: t.Optional(t.Array(KeySchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Key search response' },
)

export const KeyUseSchema = t.UnionEnum(['SignOnly', 'SignAndVerify', 'VerifyOnly', 'None'], {
  description: 'The use type of a key.',
  default: undefined,
})

export const KickstartSuccessEventSchema = t.Object(
  {
    instanceId: t.Optional(t.String({ format: 'uuid' })),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Event to indicate kickstart has been successfully completed.' },
)

export const LDAPSecurityMethodSchema = t.UnionEnum(['None', 'LDAPS', 'StartTLS'], {
  default: undefined,
})

export const LDAPConnectorConfigurationSchema = t.Object(
  {
    authenticationURL: t.Optional(t.String()),
    baseStructure: t.Optional(t.String()),
    connectTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    identifyingAttribute: t.Optional(t.String()),
    lambdaConfiguration: t.Optional(ConnectorLambdaConfigurationSchema),
    loginIdAttribute: t.Optional(t.String()),
    readTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    requestedAttributes: t.Optional(t.Array(t.String())),
    securityMethod: t.Optional(LDAPSecurityMethodSchema),
    systemAccountDN: t.Optional(t.String()),
    systemAccountPassword: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(ConnectorTypeSchema),
  },
  { description: 'Models an LDAP connector.' },
)

export const LambdaEngineTypeSchema = t.UnionEnum(['GraalJS', 'Nashorn'], {
  description: '',
  default: undefined,
})

export const LambdaTypeSchema = t.UnionEnum(
  [
    'JWTPopulate',
    'OpenIDReconcile',
    'SAMLv2Reconcile',
    'SAMLv2Populate',
    'AppleReconcile',
    'ExternalJWTReconcile',
    'FacebookReconcile',
    'GoogleReconcile',
    'HYPRReconcile',
    'TwitterReconcile',
    'LDAPConnectorReconcile',
    'LinkedInReconcile',
    'EpicGamesReconcile',
    'NintendoReconcile',
    'SonyPSNReconcile',
    'SteamReconcile',
    'TwitchReconcile',
    'XboxReconcile',
    'ClientCredentialsJWTPopulate',
    'SCIMServerGroupRequestConverter',
    'SCIMServerGroupResponseConverter',
    'SCIMServerUserRequestConverter',
    'SCIMServerUserResponseConverter',
    'SelfServiceRegistrationValidation',
    'UserInfoPopulate',
    'LoginValidation',
    'MFARequirement',
    'TokenExchangePolicy',
    'TokenExchangePopulate',
    'CimdClientRegistration',
  ],
  {
    description: 'The types of lambdas that indicate how they are invoked by FusionAuth.',
    default: undefined,
  },
)

export const LambdaSchema = t.Object(
  {
    body: t.Optional(t.String()),
    debug: t.Optional(t.Boolean()),
    engineType: t.Optional(LambdaEngineTypeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(LambdaTypeSchema),
  },
  {
    description:
      'A JavaScript lambda function that is executed during certain events inside FusionAuth.',
  },
)

export const LambdaRequestSchema = t.Object(
  { lambda: t.Optional(LambdaSchema) },
  { description: 'Lambda API request object.' },
)

export const LambdaResponseSchema = t.Object(
  { lambda: t.Optional(LambdaSchema), lambdas: t.Optional(t.Array(LambdaSchema)) },
  { description: 'Lambda API response object.' },
)

export const LambdaSearchCriteriaSchema = t.Object(
  {
    body: t.Optional(t.String()),
    name: t.Optional(t.String()),
    type: t.Optional(LambdaTypeSchema),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Lambdas' },
)

export const LambdaSearchRequestSchema = t.Object(
  { search: t.Optional(LambdaSearchCriteriaSchema) },
  { description: 'Search request for Lambdas' },
)

export const LambdaSearchResponseSchema = t.Object(
  {
    lambdas: t.Optional(t.Array(LambdaSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Lambda search response' },
)

export const LoginPingRequestSchema = t.Object(
  {
    userId: t.Optional(t.String({ format: 'uuid' })),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
  },
  { description: 'Login Ping API request object.' },
)

export const LoginPreventedResponseSchema = t.Object(
  {
    actionId: t.Optional(t.String({ format: 'uuid' })),
    actionerUserId: t.Optional(t.String({ format: 'uuid' })),
    expiry: t.Optional(ZonedDateTimeSchema),
    localizedName: t.Optional(t.String()),
    localizedOption: t.Optional(t.String()),
    localizedReason: t.Optional(t.String()),
    name: t.Optional(t.String()),
    option: t.Optional(t.String()),
    reason: t.Optional(t.String()),
    reasonCode: t.Optional(t.String()),
  },
  {
    description:
      'The summary of the action that is preventing login to be returned on the login response.',
  },
)

export const LoginRecordConfigurationSchema = t.Object({
  delete: t.Optional(DeleteConfigurationSchema),
})

export const LoginRecordSearchCriteriaSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    end: t.Optional(ZonedDateTimeSchema),
    start: t.Optional(ZonedDateTimeSchema),
    userId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const LoginRecordExportRequestSchema = t.Object(
  {
    criteria: t.Optional(LoginRecordSearchCriteriaSchema),
    dateTimeSecondsFormat: t.Optional(t.String()),
    zoneId: t.Optional(ZoneIdSchema),
  },
  { description: '' },
)

export const LoginRecordSearchRequestSchema = t.Object(
  { retrieveTotal: t.Optional(t.Boolean()), search: t.Optional(LoginRecordSearchCriteriaSchema) },
  { description: '' },
)

export const LoginRecordSearchResponseSchema = t.Object(
  {
    logins: t.Optional(t.Array(DisplayableRawLoginSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'A raw login record response' },
)

export const LoginReportResponseSchema = t.Object(
  {
    hourlyCounts: t.Optional(t.Array(CountSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Response for the login report.' },
)

export const LoginRequestSchema = t.Object(
  {
    loginId: t.Optional(t.String()),
    loginIdTypes: t.Optional(t.Array(t.String())),
    oneTimePassword: t.Optional(t.String()),
    password: t.Optional(t.String()),
    twoFactorTrustId: t.Optional(t.String()),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
  },
  { description: 'Login API request object.' },
)

export const LoginResponseSchema = t.Object(
  {
    actions: t.Optional(t.Array(LoginPreventedResponseSchema)),
    changePasswordId: t.Optional(t.String()),
    changePasswordReason: t.Optional(ChangePasswordReasonSchema),
    configurableMethods: t.Optional(t.Array(t.String())),
    emailVerificationId: t.Optional(t.String()),
    identityVerificationId: t.Optional(t.String()),
    methods: t.Optional(t.Array(TwoFactorMethodSchema)),
    pendingIdPLinkId: t.Optional(t.String()),
    refreshToken: t.Optional(t.String()),
    refreshTokenId: t.Optional(t.String({ format: 'uuid' })),
    registrationVerificationId: t.Optional(t.String()),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
    threatsDetected: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    token: t.Optional(t.String()),
    tokenExpirationInstant: t.Optional(ZonedDateTimeSchema),
    trustToken: t.Optional(t.String()),
    twoFactorId: t.Optional(t.String()),
    twoFactorTrustId: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  { description: '' },
)

export const LogoutRequestSchema = t.Object(
  {
    global: t.Optional(t.Boolean()),
    refreshToken: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  {
    description: 'Request for the Logout API that can be used as an alternative to URL parameters.',
  },
)

export const LookupResponseSchema = t.Object(
  { identityProvider: t.Optional(IdentityProviderDetailsSchema) },
  { description: '' },
)

export const MFATenantMetricSchema = t.Object(
  {
    challengeCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    failedAttemptCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    successCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    description:
      'Reactor metric with counts of MFA challenges, successes, and failures for a tenant.',
  },
)

export const ManagedFieldsSchema = t.Object(
  {},
  {
    description:
      'Contains the "managed"{@link FormField} keys. For these keys, FusionAuth controls the  field\'s control and data type.  <p>  The data type is always enforced, on both create and update.  The control is only defaulted  when omitted on create, and is otherwise left as submitted - it is not validated against  the managed definition. Once created, a mismatched control can only be fixed by deleting  and recreating the field, since updates always keep the field\'s existing control.  <p>  Internal Note: These fields are also declared in SQL in order to bootstrap the system. These need to stay in sync.  Any changes to these fields needs to also be reflected in mysql.sql and postgresql.sql',
  },
)

export const MaximumPasswordAgeSchema = t.Object(
  { days: t.Optional(t.Integer({ maximum: 9007199254740991 })), enabled: t.Optional(t.Boolean()) },
  { description: '' },
)

export const MemberDeleteRequestSchema = t.Object(
  {
    memberIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    members: t.Optional(t.Record(t.String(), t.Array(t.String({ format: 'uuid' })))),
  },
  { description: 'Group Member Delete Request' },
)

export const MemberRequestSchema = t.Object(
  { members: t.Optional(t.Record(t.String(), t.Array(GroupMemberSchema))) },
  { description: 'Group Member Request' },
)

export const MemberResponseSchema = t.Object(
  { members: t.Optional(t.Record(t.String(), t.Array(GroupMemberSchema))) },
  { description: 'Group Member Response' },
)

export const MessageSchema = t.Object({}, { description: '' })

export const MessageTypeSchema = t.UnionEnum(['SMS', 'Voice'], {
  description: '',
  default: undefined,
})

export const MessageTemplateSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(MessageTypeSchema),
  },
  { description: 'Stores an message template used to distribute messages;' },
)

export const MessageTemplateRequestSchema = t.Object(
  { messageTemplate: t.Optional(MessageTemplateSchema) },
  { description: 'A Message Template Request to the API' },
)

export const MessageTemplateResponseSchema = t.Object(
  {
    messageTemplate: t.Optional(MessageTemplateSchema),
    messageTemplates: t.Optional(t.Array(MessageTemplateSchema)),
  },
  { description: '' },
)

export const MessengerRequestSchema = t.Object(
  { messenger: t.Optional(BaseMessengerConfigurationSchema) },
  { description: '' },
)

export const MessengerResponseSchema = t.Object(
  {
    messenger: t.Optional(BaseMessengerConfigurationSchema),
    messengers: t.Optional(t.Array(BaseMessengerConfigurationSchema)),
  },
  { description: '' },
)

export const MessengerTransportSchema = t.Object(
  {},
  { description: '@deprecated since 1.65.0,  use {@code MessageType} instead' },
)

export const MinimumPasswordAgeSchema = t.Object(
  {
    seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const MonthlyActiveUserReportResponseSchema = t.Object(
  {
    monthlyActiveUsers: t.Optional(t.Array(CountSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Response for the daily active user report.' },
)

export const MultiFactorAuthenticatorMethodSchema = t.Object({
  algorithm: t.Optional(TOTPAlgorithmSchema),
  codeLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  timeStep: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
})

export const MultiFactorEmailMethodSchema = t.Object({
  templateId: t.Optional(t.String({ format: 'uuid' })),
  enabled: t.Optional(t.Boolean()),
})

export const MultiFactorSMSMethodSchema = t.Object({
  messengerId: t.Optional(t.String({ format: 'uuid' })),
  templateId: t.Optional(t.String({ format: 'uuid' })),
  enabled: t.Optional(t.Boolean()),
})

export const MultiFactorVoiceMethodSchema = t.Object({
  messengerId: t.Optional(t.String({ format: 'uuid' })),
  templateId: t.Optional(t.String({ format: 'uuid' })),
  enabled: t.Optional(t.Boolean()),
})

export const NonTransactionalEventSchema = t.Object(
  {},
  { description: 'A marker interface indicating this event cannot be made transactional.' },
)

export const OAuthCodeAccessTokenRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    code: t.Optional(t.String()),
    grant_type: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String()),
    tenantId: t.Optional(t.String()),
  },
  {
    description:
      'The request object for exchanging an OAuth authorization code for an access token.',
  },
)

export const OAuthCodePKCEAccessTokenRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    code: t.Optional(t.String()),
    code_verifier: t.Optional(t.String()),
    grant_type: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    description:
      'The request object to make a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a  code_verifier for an access token.',
  },
)

export const OAuthConfigurationResponseSchema = t.Object(
  {
    httpSessionMaxInactiveInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    logoutURL: t.Optional(t.String()),
    oauthConfiguration: t.Optional(OAuth2ConfigurationSchema),
  },
  { description: '' },
)

export const OAuthErrorTypeSchema = t.UnionEnum(
  [
    'invalid_request',
    'invalid_client',
    'invalid_grant',
    'invalid_token',
    'consent_required',
    'interaction_required',
    'login_required',
    'unauthorized_client',
    'invalid_scope',
    'server_error',
    'unsupported_grant_type',
    'unsupported_response_type',
    'access_denied',
    'change_password_required',
    'not_licensed',
    'two_factor_required',
    'authorization_pending',
    'expired_token',
    'unsupported_token_type',
    'invalid_dpop_proof',
    'invalid_target',
  ],
  { default: undefined },
)

export const OAuthErrorReasonSchema = t.UnionEnum(
  [
    'auth_code_not_found',
    'access_token_malformed',
    'access_token_expired',
    'access_token_unavailable_for_processing',
    'access_token_failed_processing',
    'access_token_invalid',
    'access_token_required',
    'refresh_token_not_found',
    'refresh_token_type_not_supported',
    'id_token_invalid',
    'unsupported_token_type',
    'token_type_hint_mismatch',
    'invalid_client_id',
    'invalid_expires_in',
    'invalid_user_credentials',
    'invalid_grant_type',
    'invalid_origin',
    'invalid_origin_opaque',
    'invalid_pkce_code_verifier',
    'invalid_pkce_code_challenge',
    'invalid_pkce_code_challenge_method',
    'invalid_prompt',
    'invalid_redirect_uri',
    'invalid_resource_cardinality',
    'invalid_response_mode',
    'invalid_response_type',
    'invalid_id_token_hint',
    'invalid_post_logout_redirect_uri',
    'invalid_device_code',
    'invalid_user_code',
    'invalid_additional_client_id',
    'invalid_target_entity_scope',
    'invalid_entity_permission_scope',
    'invalid_user_id',
    'invalid_tenant_id',
    'resource_parameter_not_supported',
    'grant_type_disabled',
    'missing_client_id',
    'missing_client_secret',
    'missing_code',
    'missing_code_challenge',
    'missing_code_verifier',
    'missing_device_code',
    'missing_grant_type',
    'missing_redirect_uri',
    'missing_refresh_token',
    'missing_response_type',
    'missing_token',
    'missing_user_code',
    'missing_user_id',
    'missing_verification_uri',
    'missing_tenant_id',
    'login_prevented',
    'not_licensed',
    'user_code_expired',
    'user_expired',
    'user_locked',
    'user_not_found',
    'client_authentication_missing',
    'invalid_client_authentication_scheme',
    'invalid_client_authentication',
    'client_id_mismatch',
    'change_password_administrative',
    'change_password_breached',
    'change_password_expired',
    'change_password_validation',
    'unknown',
    'missing_required_scope',
    'unknown_scope',
    'consent_canceled',
    'authentication_required',
    'email_verification_required',
    'multi_factor_challenge_required',
    'phone_verification_required',
    'registration_missing_requirement',
    'registration_required',
    'registration_verification_required',
    'consent_required',
    'audience_required',
    'invalid_audience',
    'invalid_intent',
    'invalid_jwt',
    'invalid_scope',
    'invalid_state',
    'invalid_resource',
    'lambda_denied',
  ],
  { default: undefined },
)

export const OAuthErrorSchema = t.Object(
  {
    change_password_id: t.Optional(t.String()),
    error_description: t.Optional(t.String()),
    error: t.Optional(OAuthErrorTypeSchema),
    error_uri: t.Optional(t.String()),
    two_factor_methods: t.Optional(t.Array(TwoFactorMethodSchema)),
    error_reason: t.Optional(OAuthErrorReasonSchema),
    two_factor_id: t.Optional(t.String()),
  },
  { description: '' },
)

export const OAuthResponseSchema = t.Object({}, { description: '' })

export const ObjectIdentifiableSchema = t.Object(
  {},
  {
    description:
      'A marker interface indicating this event is an event that can supply a linked object Id.',
  },
)

export const OpenIdConfigurationSchema = t.Object(
  {
    authorization_endpoint: t.Optional(t.String()),
    authorization_response_iss_parameter_supported: t.Optional(t.Boolean()),
    backchannel_logout_supported: t.Optional(t.Boolean()),
    claims_supported: t.Optional(t.Array(t.String())),
    client_id_metadata_document_supported: t.Optional(t.Boolean()),
    code_challenge_methods_supported: t.Optional(t.Array(t.String())),
    device_authorization_endpoint: t.Optional(t.String()),
    dpop_signing_alg_values_supported: t.Optional(t.Array(t.String())),
    end_session_endpoint: t.Optional(t.String()),
    frontchannel_logout_supported: t.Optional(t.Boolean()),
    grant_types_supported: t.Optional(t.Array(t.String())),
    id_token_signing_alg_values_supported: t.Optional(t.Array(t.String())),
    issuer: t.Optional(t.String()),
    jwks_uri: t.Optional(t.String()),
    response_modes_supported: t.Optional(t.Array(t.String())),
    response_types_supported: t.Optional(t.Array(t.String())),
    scopes_supported: t.Optional(t.Array(t.String())),
    subject_types_supported: t.Optional(t.Array(t.String())),
    token_endpoint: t.Optional(t.String()),
    token_endpoint_auth_methods_supported: t.Optional(t.Array(t.String())),
    userinfo_endpoint: t.Optional(t.String()),
    userinfo_signing_alg_values_supported: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'OpenID Connect Configuration as described by the <a href="https:openid.netspecsopenid-connect-discovery-1_0.html#ProviderMetadata">OpenID  Provider Metadata<a>.',
  },
)

export const PasswordBreachDetectionSchema = t.Object(
  {
    matchMode: t.Optional(BreachMatchModeSchema),
    notifyUserEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    onLogin: t.Optional(BreachActionSchema),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const PasswordEncryptionConfigurationSchema = t.Object(
  {
    encryptionScheme: t.Optional(t.String()),
    encryptionSchemeFactor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    modifyEncryptionSchemeOnLogin: t.Optional(t.Boolean()),
  },
  { description: 'Password Encryption Scheme Configuration' },
)

export const PasswordTypeSchema = t.UnionEnum(['PLAINTEXT', 'HASHED'], {
  description: 'Indicates whether a password is plaintext or hashed',
  default: undefined,
})

export const RememberPreviousPasswordsSchema = t.Object(
  { count: t.Optional(t.Integer({ maximum: 9007199254740991 })), enabled: t.Optional(t.Boolean()) },
  { description: '' },
)

export const PasswordValidationRulesSchema = t.Object(
  {
    breachDetection: t.Optional(PasswordBreachDetectionSchema),
    disallowUserLoginId: t.Optional(t.Boolean()),
    maxLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    minLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rememberPreviousPasswords: t.Optional(RememberPreviousPasswordsSchema),
    requireMixedCase: t.Optional(t.Boolean()),
    requireNonAlpha: t.Optional(t.Boolean()),
    requireNumber: t.Optional(t.Boolean()),
    validateOnLogin: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const PasswordValidationRulesResponseSchema = t.Object(
  { passwordValidationRules: t.Optional(PasswordValidationRulesSchema) },
  { description: '' },
)

export const PasswordlessIdentityProviderSchema = t.Object(
  {},
  {
    description:
      'Interface for all identity providers that are passwordless and do not accept a password.',
  },
)

export const PasswordlessLoginRequestSchema = t.Object(
  {
    code: t.Optional(t.String()),
    oneTimeCode: t.Optional(t.String()),
    twoFactorTrustId: t.Optional(t.String()),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const PasswordlessSendRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    code: t.Optional(t.String()),
    loginId: t.Optional(t.String()),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
  },
  { description: '' },
)

export const PasswordlessStartRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    loginId: t.Optional(t.String()),
    loginIdTypes: t.Optional(t.Array(t.String())),
    loginStrategy: t.Optional(PasswordlessStrategySchema),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
  },
  { description: '' },
)

export const PasswordlessStartResponseSchema = t.Object(
  { code: t.Optional(t.String()), oneTimeCode: t.Optional(t.String()) },
  { description: '' },
)

export const PendingResponseSchema = t.Object(
  { users: t.Optional(t.Array(UserSchema)) },
  { description: '' },
)

export const PhoneUnverifiedOptionsSchema = t.Object(
  {
    allowPhoneNumberChangeWhenGated: t.Optional(t.Boolean()),
    behavior: t.Optional(UnverifiedBehaviorSchema),
  },
  { description: 'Configuration for unverified phone number identities.' },
)

export const TokenExchangePolicyDecisionSchema = t.UnionEnum(['ALLOW', 'DENY', 'ERROR'], {
  description: 'The decision returned by the policy engine.',
  default: undefined,
})

export const TokenExchangePolicyEngineSchema = t.UnionEnum(['ENTITY', 'LAMBDA'], {
  description: 'The policy engine used to authorize an RFC 8693 token exchange request.',
  default: undefined,
})

export const PolicyInfoSchema = t.Object(
  {
    decision: t.Optional(TokenExchangePolicyDecisionSchema),
    decisionDurationMs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    engine: t.Optional(TokenExchangePolicyEngineSchema),
  },
  { description: 'Nested structure for policy evaluation information in the webhook payload.' },
)

export const PolicyLambdaContextSchema = t.Object(
  { tenantId: t.Optional(t.String({ format: 'uuid' })) },
  { description: 'Immutable context provided to a Token Exchange Policy Lambda.' },
)

export const SubjectTokenValidationStatusSchema = t.UnionEnum(
  ['AUTHORITATIVE', 'BEST_EFFORT', 'FAILED'],
  {
    description:
      'How much confidence we have in the validation of the subject token that was presented. These values are specified by the ARC and are  stored by name, so they may not be renamed without a migration.',
    default: undefined,
  },
)

export const PolicyLambdaExchangeSchema = t.Object(
  {
    clientId: t.Optional(t.String()),
    requestedAudiencesAndResources: t.Optional(t.Array(t.String())),
    requestedScopes: t.Optional(t.Array(t.String())),
    subjectTokenClaims: t.Optional(t.Record(t.String(), t.Object({}))),
    subjectTokenValidationStatus: t.Optional(SubjectTokenValidationStatusSchema),
  },
  { description: 'Immutable request data provided to a Token Exchange Policy Lambda.' },
)

export const PolicyLambdaResultSchema = t.Object(
  {
    decision: t.Optional(TokenExchangePolicyDecisionSchema),
    denial: t.Optional(DenialSchema),
    granted: t.Optional(GrantedSchema),
  },
  { description: 'Mutable decision written by a Token Exchange Policy Lambda.' },
)

export const PreviewMessageTemplateRequestSchema = t.Object(
  { locale: t.Optional(LocaleSchema), messageTemplate: t.Optional(MessageTemplateSchema) },
  { description: '' },
)

export const SMSMessageSchema = t.Object(
  {
    code: t.Optional(t.String()),
    phoneNumber: t.Optional(t.String()),
    textMessage: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const PreviewMessageTemplateResponseSchema = t.Object(
  {
    errors: t.Optional(ErrorsSchema),
    message: t.Optional(SMSMessageSchema),
    previewMessage: t.Optional(t.String()),
  },
  { description: '' },
)

export const PreviewRequestSchema = t.Object(
  { emailTemplate: t.Optional(EmailTemplateSchema), locale: t.Optional(LocaleSchema) },
  { description: '' },
)

export const PreviewResponseSchema = t.Object(
  { email: t.Optional(EmailSchema), errors: t.Optional(ErrorsSchema) },
  { description: '' },
)

export const PublicKeyCredentialTypeSchema = t.Literal('publicKey', {
  description:
    'Defines valid credential types. This is an extension point in the WebAuthn spec. The only defined value at this time is "public-key"',
})

export const PublicKeyCredentialDescriptorSchema = t.Object(
  {
    id: t.Optional(t.String()),
    transports: t.Optional(t.Array(t.String())),
    type: t.Optional(PublicKeyCredentialTypeSchema),
  },
  {
    description:
      'Contains attributes for the Relying Party to refer to an existing public key credential as an input parameter.',
  },
)

export const WebAuthnRegistrationExtensionOptionsSchema = t.Object(
  { credProps: t.Optional(t.Boolean()) },
  { description: 'Options to request extensions during credential registration' },
)

export const PublicKeyCredentialParametersSchema = t.Object(
  {
    alg: t.Optional(CoseAlgorithmIdentifierSchema),
    type: t.Optional(PublicKeyCredentialTypeSchema),
  },
  {
    description: 'Supply information on credential type and algorithm to the <i>authenticator<i>.',
  },
)

export const PublicKeyCredentialRelyingPartyEntitySchema = t.Object(
  { id: t.Optional(t.String()), name: t.Optional(t.String()) },
  {
    description:
      'Supply additional information about the Relying Party when creating a new credential',
  },
)

export const PublicKeyCredentialUserEntitySchema = t.Object(
  { displayName: t.Optional(t.String()), id: t.Optional(t.String()), name: t.Optional(t.String()) },
  {
    description:
      'Supply additional information about the user account when creating a new credential',
  },
)

export const PublicKeyCredentialCreationOptionsSchema = t.Object(
  {
    attestation: t.Optional(AttestationConveyancePreferenceSchema),
    authenticatorSelection: t.Optional(AuthenticatorSelectionCriteriaSchema),
    challenge: t.Optional(t.String()),
    excludeCredentials: t.Optional(t.Array(PublicKeyCredentialDescriptorSchema)),
    extensions: t.Optional(WebAuthnRegistrationExtensionOptionsSchema),
    pubKeyCredParams: t.Optional(t.Array(PublicKeyCredentialParametersSchema)),
    rp: t.Optional(PublicKeyCredentialRelyingPartyEntitySchema),
    timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    user: t.Optional(PublicKeyCredentialUserEntitySchema),
  },
  { description: 'Allows the Relying Party to specify desired attributes of a new credential.' },
)

export const PublicKeyCredentialEntitySchema = t.Object(
  { name: t.Optional(t.String()) },
  {
    description:
      'Describes a user account or WebAuthn Relying Party associated with a public key credential',
  },
)

export const PublicKeyCredentialRequestOptionsSchema = t.Object(
  {
    allowCredentials: t.Optional(t.Array(PublicKeyCredentialDescriptorSchema)),
    challenge: t.Optional(t.String()),
    rpId: t.Optional(t.String()),
    timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    userVerification: t.Optional(UserVerificationRequirementSchema),
  },
  {
    description:
      'Provides the <i>authenticator<i> with the data it needs to generate an assertion.',
  },
)

export const PublicKeyResponseSchema = t.Object(
  { publicKey: t.Optional(t.String()), publicKeys: t.Optional(t.Record(t.String(), t.String())) },
  { description: 'JWT Public Key Response Object' },
)

export const RateLimitedRequestConfigurationSchema = t.Object(
  {
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timePeriodInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const RawLoginSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    instant: t.Optional(ZonedDateTimeSchema),
    ipAddress: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'Raw login information for each time a user logs into an application.' },
)

export const ReactorFeatureStatusSchema = t.UnionEnum(
  ['ACTIVE', 'DISCONNECTED', 'PENDING', 'DISABLED', 'UNKNOWN'],
  { description: '', default: undefined },
)

export const ReactorMetricsSchema = t.Object(
  {
    breachedPasswordMetrics: t.Optional(t.Record(t.String(), BreachedPasswordTenantMetricSchema)),
    mfaMetrics: t.Optional(t.Record(t.String(), MFATenantMetricSchema)),
  },
  { description: '' },
)

export const ReactorMetricsResponseSchema = t.Object(
  { metrics: t.Optional(ReactorMetricsSchema) },
  { description: '' },
)

export const ReactorRequestSchema = t.Object(
  { license: t.Optional(t.String()), licenseId: t.Optional(t.String()) },
  { description: 'Request for managing FusionAuth Reactor and licenses.' },
)

export const ReactorStatusSchema = t.Object(
  {
    advancedIdentityProviders: t.Optional(ReactorFeatureStatusSchema),
    advancedLambdas: t.Optional(ReactorFeatureStatusSchema),
    advancedMultiFactorAuthentication: t.Optional(ReactorFeatureStatusSchema),
    advancedOAuthScopes: t.Optional(ReactorFeatureStatusSchema),
    advancedOAuthScopesCustomScopes: t.Optional(ReactorFeatureStatusSchema),
    advancedOAuthScopesThirdPartyApplications: t.Optional(ReactorFeatureStatusSchema),
    advancedRegistration: t.Optional(ReactorFeatureStatusSchema),
    applicationMultiFactorAuthentication: t.Optional(ReactorFeatureStatusSchema),
    applicationThemes: t.Optional(ReactorFeatureStatusSchema),
    breachedPasswordDetection: t.Optional(ReactorFeatureStatusSchema),
    cimd: t.Optional(ReactorFeatureStatusSchema),
    clientRiskConfiguration: t.Optional(ReactorFeatureStatusSchema),
    connectors: t.Optional(ReactorFeatureStatusSchema),
    dPoP: t.Optional(ReactorFeatureStatusSchema),
    entityManagement: t.Optional(ReactorFeatureStatusSchema),
    expiration: t.Optional(LocalDateSchema),
    imfaWebhooks: t.Optional(ReactorFeatureStatusSchema),
    intelligentMFA: t.Optional(ReactorFeatureStatusSchema),
    ipGeoLocation: t.Optional(ReactorFeatureStatusSchema),
    ipReputation: t.Optional(ReactorFeatureStatusSchema),
    legacyAdapter: t.Optional(ReactorFeatureStatusSchema),
    licenseAttributes: t.Optional(t.Record(t.String(), t.String())),
    licensed: t.Optional(t.Boolean()),
    multiFactorLambdas: t.Optional(ReactorFeatureStatusSchema),
    scimServer: t.Optional(ReactorFeatureStatusSchema),
    tenantManagerApplication: t.Optional(ReactorFeatureStatusSchema),
    threatDetection: t.Optional(ReactorFeatureStatusSchema),
    tokenExchange: t.Optional(ReactorFeatureStatusSchema),
    universalApplication: t.Optional(ReactorFeatureStatusSchema),
    userAgentReputation: t.Optional(ReactorFeatureStatusSchema),
    webAuthn: t.Optional(ReactorFeatureStatusSchema),
    webAuthnPlatformAuthenticators: t.Optional(ReactorFeatureStatusSchema),
    webAuthnRoamingAuthenticators: t.Optional(ReactorFeatureStatusSchema),
  },
  { description: '' },
)

export const ReactorResponseSchema = t.Object(
  { status: t.Optional(ReactorStatusSchema) },
  { description: '' },
)

export const RecentLoginResponseSchema = t.Object(
  { logins: t.Optional(t.Array(DisplayableRawLoginSchema)) },
  { description: 'Response for the user login report.' },
)

export const RefreshRequestSchema = t.Object(
  {
    refreshToken: t.Optional(t.String()),
    timeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    token: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const RefreshResponseSchema = t.Object({}, { description: '' })

export const RefreshTokenAccessTokenRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    grant_type: t.Optional(t.String()),
    refresh_token: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    user_code: t.Optional(t.String()),
  },
  { description: 'The request object to exchange a Refresh Token for an Access Token.' },
)

export const RefreshTokenImportRequestSchema = t.Object(
  {
    refreshTokens: t.Optional(t.Array(RefreshTokenSchema)),
    validateDbConstraints: t.Optional(t.Boolean()),
  },
  { description: 'Refresh Token Import request.' },
)

export const RefreshTokenResponseSchema = t.Object(
  {
    refreshToken: t.Optional(RefreshTokenSchema),
    refreshTokens: t.Optional(t.Array(RefreshTokenSchema)),
  },
  { description: 'API response for retrieving Refresh Tokens' },
)

export const RefreshTokenRevokeRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    token: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    eventInfo: t.Optional(EventInfoSchema),
  },
  {
    description:
      'Request for the Refresh Token API to revoke a refresh token rather than using the URL parameters.',
  },
)

export const RegistrationDeleteRequestSchema = t.Object(
  { eventInfo: t.Optional(EventInfoSchema) },
  { description: 'Registration delete API request object.' },
)

export const RegistrationReportResponseSchema = t.Object(
  {
    hourlyCounts: t.Optional(t.Array(CountSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Response for the registration report.' },
)

export const SendSetPasswordIdentityTypeSchema = t.UnionEnum(['email', 'phone', 'doNotSend'], {
  description:
    'Used to indicate which identity type a password "request" might go to. It could be  used for send set passwords or send password resets.',
  default: undefined,
})

export const RegistrationRequestSchema = t.Object(
  {
    disableDomainBlock: t.Optional(t.Boolean()),
    generateAuthenticationToken: t.Optional(t.Boolean()),
    registration: t.Optional(UserRegistrationSchema),
    sendSetPasswordEmail: t.Optional(t.Boolean()),
    sendSetPasswordIdentityType: t.Optional(SendSetPasswordIdentityTypeSchema),
    skipRegistrationVerification: t.Optional(t.Boolean()),
    skipVerification: t.Optional(t.Boolean()),
    user: t.Optional(UserSchema),
    verificationIds: t.Optional(t.Array(t.String())),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'Registration API request object.' },
)

export const VerificationIdSchema = t.Object({
  id: t.Optional(t.String()),
  oneTimeCode: t.Optional(t.String()),
  type: t.Optional(IdentityTypeSchema),
  value: t.Optional(t.String()),
})

export const RegistrationResponseSchema = t.Object(
  {
    refreshToken: t.Optional(t.String()),
    refreshTokenId: t.Optional(t.String({ format: 'uuid' })),
    registration: t.Optional(UserRegistrationSchema),
    registrationVerificationId: t.Optional(t.String()),
    registrationVerificationOneTimeCode: t.Optional(t.String()),
    token: t.Optional(t.String()),
    tokenExpirationInstant: t.Optional(ZonedDateTimeSchema),
    user: t.Optional(UserSchema),
    verificationIds: t.Optional(t.Array(VerificationIdSchema)),
  },
  { description: 'Registration API request object.' },
)

export const ReindexRequestSchema = t.Object(
  { index: t.Optional(t.String()) },
  { description: 'Reindex API request' },
)

export const ReloadRequestSchema = t.Object(
  { names: t.Optional(t.Array(t.String())) },
  { description: '' },
)

export const RequiredLambdaResultSchema = t.Object(
  { required: t.Optional(t.Boolean()), sendSuspiciousLoginEvent: t.Optional(t.Boolean()) },
  { description: "Represents the inbound lambda parameter 'result' for MFA Required lambdas." },
)

export const RequiresCORSConfigurationSchema = t.Object(
  {},
  { description: 'Interface describing the need for CORS configuration.' },
)

export const RetrieveUserCodeRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    user_code: t.Optional(t.String()),
  },
  {
    description:
      'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant.',
  },
)

export const RetrieveUserCodeUsingAPIKeyRequestSchema = t.Object(
  { tenantId: t.Optional(t.String({ format: 'uuid' })), user_code: t.Optional(t.String()) },
  {
    description:
      'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant using an API key',
  },
)

export const SAMLv2ApplicationConfigurationSchema = t.Object(
  {
    buttonImageURL: t.Optional(t.String()),
    buttonText: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const SAMLv2IdPInitiatedApplicationConfigurationSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    createRegistration: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const SMSMessageTemplateSchema = t.Object(
  {
    defaultTemplate: t.Optional(t.String()),
    localizedTemplates: t.Optional(LocalizedStringsSchema),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(MessageTypeSchema),
  },
  { description: '' },
)

export const UserSearchCriteriaSchema = t.Object(
  {
    accurateTotal: t.Optional(t.Boolean()),
    ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    nextResults: t.Optional(t.String()),
    query: t.Optional(t.String()),
    queryString: t.Optional(t.String()),
    sortFields: t.Optional(t.Array(SortFieldSchema)),
  },
  {
    description:
      'This class is the user query. It provides a build pattern as well as public fields for use on forms and in actions.',
  },
)

export const SearchRequestSchema = t.Object(
  { search: t.Optional(UserSearchCriteriaSchema), expand: t.Optional(t.Array(t.String())) },
  { description: 'Search API request.' },
)

export const SearchResponseSchema = t.Object(
  {
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    nextResults: t.Optional(t.String()),
    users: t.Optional(t.Array(UserSchema)),
    expandable: t.Optional(t.Array(t.String())),
  },
  { description: 'Search API response.' },
)

export const SearchResultsSchema = t.Object(
  {
    nextResults: t.Optional(t.String()),
    results: t.Optional(t.Array(t.Object({}))),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalEqualToActual: t.Optional(t.Boolean()),
  },
  { description: 'Search results.' },
)

export const SecretResponseSchema = t.Object(
  { secret: t.Optional(t.String()), secretBase32Encoded: t.Optional(t.String()) },
  { description: '' },
)

export const SecureIdentitySchema = t.Object(
  {
    identities: t.Optional(t.Array(UserIdentitySchema)),
    breachedPasswordLastCheckedInstant: t.Optional(ZonedDateTimeSchema),
    breachedPasswordStatus: t.Optional(BreachedPasswordStatusSchema),
    connectorId: t.Optional(t.String({ format: 'uuid' })),
    encryptionScheme: t.Optional(t.String()),
    factor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String({ format: 'uuid' })),
    lastLoginInstant: t.Optional(ZonedDateTimeSchema),
    password: t.Optional(t.String()),
    passwordChangeReason: t.Optional(ChangePasswordReasonSchema),
    passwordChangeRequired: t.Optional(t.Boolean()),
    passwordLastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    salt: t.Optional(t.String()),
    uniqueUsername: t.Optional(t.String()),
    username: t.Optional(t.String()),
    usernameStatus: t.Optional(ContentStatusSchema),
    verified: t.Optional(t.Boolean()),
    verifiedInstant: t.Optional(ZonedDateTimeSchema),
  },
  { description: '' },
)

export const SendRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    bccAddresses: t.Optional(t.Array(t.String())),
    ccAddresses: t.Optional(t.Array(t.String())),
    preferredLanguages: t.Optional(t.Array(LocaleSchema)),
    requestData: t.Optional(t.Record(t.String(), t.Object({}))),
    toAddresses: t.Optional(t.Array(EmailAddressSchema)),
    userIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: '' },
)

export const SendResponseSchema = t.Object(
  {
    anonymousResults: t.Optional(t.Record(t.String(), EmailTemplateErrorsSchema)),
    results: t.Optional(t.Record(t.String(), EmailTemplateErrorsSchema)),
  },
  { description: '' },
)

export const SimpleThemeVariablesSchema = t.Object(
  {
    alertBackgroundColor: t.Optional(t.String()),
    alertFontColor: t.Optional(t.String()),
    backgroundImageURL: t.Optional(t.String()),
    backgroundSize: t.Optional(t.String()),
    borderRadius: t.Optional(t.String()),
    deleteButtonColor: t.Optional(t.String()),
    deleteButtonFocusColor: t.Optional(t.String()),
    deleteButtonTextColor: t.Optional(t.String()),
    deleteButtonTextFocusColor: t.Optional(t.String()),
    errorFontColor: t.Optional(t.String()),
    errorIconColor: t.Optional(t.String()),
    favicons: t.Optional(t.Array(FaviconSchema)),
    fontColor: t.Optional(t.String()),
    fontFamily: t.Optional(t.String()),
    footerDisplay: t.Optional(t.Boolean()),
    iconBackgroundColor: t.Optional(t.String()),
    iconColor: t.Optional(t.String()),
    infoIconColor: t.Optional(t.String()),
    inputBackgroundColor: t.Optional(t.String()),
    inputIconColor: t.Optional(t.String()),
    inputTextColor: t.Optional(t.String()),
    linkTextColor: t.Optional(t.String()),
    linkTextFocusColor: t.Optional(t.String()),
    logoImageSize: t.Optional(t.String()),
    logoImageURL: t.Optional(t.String()),
    monoFontColor: t.Optional(t.String()),
    monoFontFamily: t.Optional(t.String()),
    pageBackgroundColor: t.Optional(t.String()),
    panelBackgroundColor: t.Optional(t.String()),
    primaryButtonColor: t.Optional(t.String()),
    primaryButtonFocusColor: t.Optional(t.String()),
    primaryButtonTextColor: t.Optional(t.String()),
    primaryButtonTextFocusColor: t.Optional(t.String()),
  },
  { description: 'Theme object for values used in the css variables for simple themes.' },
)

export const StatusResponseSchema = t.Object({}, { description: 'The public Status API response' })

export const SubjectTokenInfoSchema = t.Object(
  {
    iss: t.Optional(t.String()),
    jti: t.Optional(t.String()),
    sub: t.Optional(t.String()),
    type: t.Optional(t.String()),
    validationStatus: t.Optional(SubjectTokenValidationStatusSchema),
  },
  { description: 'Nested structure for subject token information in the webhook payload.' },
)

export const SupportsPostBindingsSchema = t.Object(
  {},
  {
    description:
      'Helper interface that indicates an identity provider can be federated to using the HTTP POST method.',
  },
)

export const TokenExchangeAuditLogConfigurationSchema = t.Object(
  { numberOfDaysToRetain: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  {
    description:
      'The system configuration for token exchange audit log data.  <p>  Deleting these entries is mandatory, so this configuration intentionally has no enabled flag. Token exchange volume can be high enough  that retaining entries indefinitely would grow the database without bound. Longer retention is served by ingesting the token exchange  webhooks into external storage.',
  },
)

export const SystemTrustedProxyConfigurationPolicySchema = t.UnionEnum(['All', 'OnlyConfigured'], {
  description: '',
  default: undefined,
})

export const SystemTrustedProxyConfigurationSchema = t.Object(
  {
    trustPolicy: t.Optional(SystemTrustedProxyConfigurationPolicySchema),
    trusted: t.Optional(t.Array(t.String())),
  },
  { description: '' },
)

export const UIConfigurationSchema = t.Object({
  headerColor: t.Optional(t.String()),
  logoURL: t.Optional(t.String()),
  menuFontColor: t.Optional(t.String()),
})

export const UsageDataConfigurationSchema = t.Object(
  {
    numberOfDaysToRetain: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'Config for Usage Data  Stats' },
)

export const WebhookEventLogConfigurationSchema = t.Object(
  { delete: t.Optional(DeleteConfigurationSchema), enabled: t.Optional(t.Boolean()) },
  { description: 'The system configuration for Webhook Event Log data.' },
)

export const SystemConfigurationSchema = t.Object(
  {
    auditLogConfiguration: t.Optional(AuditLogConfigurationSchema),
    corsConfiguration: t.Optional(CORSConfigurationSchema),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    eventLogConfiguration: t.Optional(EventLogConfigurationSchema),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    loginRecordConfiguration: t.Optional(LoginRecordConfigurationSchema),
    reportTimezone: t.Optional(ZoneIdSchema),
    tokenExchangeAuditLogConfiguration: t.Optional(TokenExchangeAuditLogConfigurationSchema),
    trustedProxyConfiguration: t.Optional(SystemTrustedProxyConfigurationSchema),
    uiConfiguration: t.Optional(UIConfigurationSchema),
    usageDataConfiguration: t.Optional(UsageDataConfigurationSchema),
    webhookEventLogConfiguration: t.Optional(WebhookEventLogConfigurationSchema),
  },
  { description: '' },
)

export const SystemConfigurationRequestSchema = t.Object(
  { systemConfiguration: t.Optional(SystemConfigurationSchema) },
  { description: 'Request for the system configuration API.' },
)

export const SystemConfigurationResponseSchema = t.Object(
  { systemConfiguration: t.Optional(SystemConfigurationSchema) },
  { description: 'Response for the system configuration API.' },
)

export const SystemLogsExportRequestSchema = t.Object(
  {
    includeArchived: t.Optional(t.Boolean()),
    lastNBytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dateTimeSecondsFormat: t.Optional(t.String()),
    zoneId: t.Optional(ZoneIdSchema),
  },
  { description: '' },
)

export const TemplatesSchema = t.Object({
  accountEdit: t.Optional(t.String()),
  accountIndex: t.Optional(t.String()),
  accountTwoFactorDisable: t.Optional(t.String()),
  accountTwoFactorEdit: t.Optional(t.String()),
  accountTwoFactorEnable: t.Optional(t.String()),
  accountTwoFactorIndex: t.Optional(t.String()),
  accountWebAuthnAdd: t.Optional(t.String()),
  accountWebAuthnDelete: t.Optional(t.String()),
  accountWebAuthnIndex: t.Optional(t.String()),
  confirmationRequired: t.Optional(t.String()),
  emailComplete: t.Optional(t.String()),
  emailSent: t.Optional(t.String()),
  emailVerificationRequired: t.Optional(t.String()),
  emailVerify: t.Optional(t.String()),
  helpers: t.Optional(t.String()),
  index: t.Optional(t.String()),
  oauth2Authorize: t.Optional(t.String()),
  oauth2AuthorizedNotRegistered: t.Optional(t.String()),
  oauth2ChildRegistrationNotAllowed: t.Optional(t.String()),
  oauth2ChildRegistrationNotAllowedComplete: t.Optional(t.String()),
  oauth2CompleteRegistration: t.Optional(t.String()),
  oauth2Consent: t.Optional(t.String()),
  oauth2Device: t.Optional(t.String()),
  oauth2DeviceComplete: t.Optional(t.String()),
  oauth2Error: t.Optional(t.String()),
  oauth2Logout: t.Optional(t.String()),
  oauth2Passwordless: t.Optional(t.String()),
  oauth2Register: t.Optional(t.String()),
  oauth2StartIdPLink: t.Optional(t.String()),
  oauth2TwoFactor: t.Optional(t.String()),
  oauth2TwoFactorEnable: t.Optional(t.String()),
  oauth2TwoFactorEnableComplete: t.Optional(t.String()),
  oauth2TwoFactorMethods: t.Optional(t.String()),
  oauth2Wait: t.Optional(t.String()),
  oauth2WebAuthn: t.Optional(t.String()),
  oauth2WebAuthnReauth: t.Optional(t.String()),
  oauth2WebAuthnReauthEnable: t.Optional(t.String()),
  passwordChange: t.Optional(t.String()),
  passwordComplete: t.Optional(t.String()),
  passwordForgot: t.Optional(t.String()),
  passwordSent: t.Optional(t.String()),
  phoneComplete: t.Optional(t.String()),
  phoneSent: t.Optional(t.String()),
  phoneVerificationRequired: t.Optional(t.String()),
  phoneVerify: t.Optional(t.String()),
  registrationComplete: t.Optional(t.String()),
  registrationSent: t.Optional(t.String()),
  registrationVerificationRequired: t.Optional(t.String()),
  registrationVerify: t.Optional(t.String()),
  samlv2Logout: t.Optional(t.String()),
  unauthorized: t.Optional(t.String()),
  emailSend: t.Optional(t.String()),
  registrationSend: t.Optional(t.String()),
})

export const TenantAccessControlConfigurationSchema = t.Object(
  { uiIPAccessControlListId: t.Optional(t.String({ format: 'uuid' })) },
  { description: '' },
)

export const TenantCaptchaConfigurationSchema = t.Object(
  {
    captchaMethod: t.Optional(CaptchaMethodSchema),
    secretKey: t.Optional(t.String()),
    siteKey: t.Optional(t.String()),
    threshold: t.Optional(t.Number({ format: 'double' })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const TenantFormConfigurationSchema = t.Object(
  { adminUserFormId: t.Optional(t.String({ format: 'uuid' })) },
  { description: '' },
)

export const TenantLambdaConfigurationSchema = t.Object(
  {
    loginValidationId: t.Optional(t.String({ format: 'uuid' })),
    multiFactorRequirementId: t.Optional(t.String({ format: 'uuid' })),
    scimEnterpriseUserRequestConverterId: t.Optional(t.String({ format: 'uuid' })),
    scimEnterpriseUserResponseConverterId: t.Optional(t.String({ format: 'uuid' })),
    scimGroupRequestConverterId: t.Optional(t.String({ format: 'uuid' })),
    scimGroupResponseConverterId: t.Optional(t.String({ format: 'uuid' })),
    scimUserRequestConverterId: t.Optional(t.String({ format: 'uuid' })),
    scimUserResponseConverterId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const TenantLoginConfigurationSchema = t.Object(
  { requireAuthentication: t.Optional(t.Boolean()) },
  { description: '' },
)

export const TenantMultiFactorConfigurationSchema = t.Object(
  {
    authenticator: t.Optional(MultiFactorAuthenticatorMethodSchema),
    debug: t.Optional(t.Boolean()),
    email: t.Optional(MultiFactorEmailMethodSchema),
    loginPolicy: t.Optional(MultiFactorLoginPolicySchema),
    sms: t.Optional(MultiFactorSMSMethodSchema),
    voice: t.Optional(MultiFactorVoiceMethodSchema),
  },
  { description: '' },
)

export const TenantOAuth2ConfigurationSchema = t.Object({
  clientCredentialsAccessTokenPopulateLambdaId: t.Optional(t.String({ format: 'uuid' })),
})

export const TenantPhoneConfigurationSchema = t.Object(
  {
    adminTwoFactorMethodRemoveTemplateId: t.Optional(t.String({ format: 'uuid' })),
    forgotPasswordTemplateId: t.Optional(t.String({ format: 'uuid' })),
    identityUpdateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    implicitPhoneVerificationAllowed: t.Optional(t.Boolean()),
    loginIdInUseOnCreateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginIdInUseOnUpdateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginNewDeviceTemplateId: t.Optional(t.String({ format: 'uuid' })),
    loginSuspiciousTemplateId: t.Optional(t.String({ format: 'uuid' })),
    messengerId: t.Optional(t.String({ format: 'uuid' })),
    passwordResetSuccessTemplateId: t.Optional(t.String({ format: 'uuid' })),
    passwordUpdateTemplateId: t.Optional(t.String({ format: 'uuid' })),
    passwordlessTemplateId: t.Optional(t.String({ format: 'uuid' })),
    setPasswordTemplateId: t.Optional(t.String({ format: 'uuid' })),
    twoFactorMethodAddTemplateId: t.Optional(t.String({ format: 'uuid' })),
    twoFactorMethodRemoveTemplateId: t.Optional(t.String({ format: 'uuid' })),
    unverified: t.Optional(PhoneUnverifiedOptionsSchema),
    verificationCompleteTemplateId: t.Optional(t.String({ format: 'uuid' })),
    verificationStrategy: t.Optional(VerificationStrategySchema),
    verificationTemplateId: t.Optional(t.String({ format: 'uuid' })),
    verifyPhoneNumber: t.Optional(t.Boolean()),
  },
  { description: 'Hold tenant phone configuration for passwordless and verification cases.' },
)

export const TenantRateLimitConfigurationSchema = t.Object(
  {
    cimdClientRegistration: t.Optional(RateLimitedRequestConfigurationSchema),
    failedLogin: t.Optional(RateLimitedRequestConfigurationSchema),
    forgotPassword: t.Optional(RateLimitedRequestConfigurationSchema),
    sendEmailVerification: t.Optional(RateLimitedRequestConfigurationSchema),
    sendPasswordless: t.Optional(RateLimitedRequestConfigurationSchema),
    sendPasswordlessPhone: t.Optional(RateLimitedRequestConfigurationSchema),
    sendPhoneVerification: t.Optional(RateLimitedRequestConfigurationSchema),
    sendRegistrationVerification: t.Optional(RateLimitedRequestConfigurationSchema),
    sendTwoFactor: t.Optional(RateLimitedRequestConfigurationSchema),
  },
  { description: '' },
)

export const TenantRegistrationConfigurationSchema = t.Object(
  { blockedDomains: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })) },
  { description: '' },
)

export const TenantSCIMServerConfigurationSchema = t.Object(
  {
    clientEntityTypeId: t.Optional(t.String({ format: 'uuid' })),
    schemas: t.Optional(t.Record(t.String(), t.Object({}))),
    serverEntityTypeId: t.Optional(t.String({ format: 'uuid' })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const TenantSSOConfigurationSchema = t.Object(
  {
    allowAccessTokenBootstrap: t.Optional(t.Boolean()),
    deviceTrustTimeToLiveInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const TenantTokenExchangeConfigurationSchema = t.Object(
  {
    allowedIssuers: t.Optional(t.Array(t.String())),
    debug: t.Optional(t.Boolean()),
    maxClaimDepth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    policyEngine: t.Optional(TokenExchangePolicyEngineSchema),
    policyEngineLambdaId: t.Optional(t.String({ format: 'uuid' })),
    populateLambdaId: t.Optional(t.String({ format: 'uuid' })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'Tenant level configuration for RFC 8693 token exchange.' },
)

export const TenantUserDeletePolicySchema = t.Object(
  { unverified: t.Optional(TimeBasedDeletePolicySchema) },
  { description: 'A Tenant-level policy for deleting Users.' },
)

export const UniqueUsernameStrategySchema = t.UnionEnum(['Always', 'OnCollision'], {
  default: undefined,
})

export const UniqueUsernameConfigurationSchema = t.Object({
  numberOfDigits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  separator: t.Optional(t.String()),
  strategy: t.Optional(UniqueUsernameStrategySchema),
  enabled: t.Optional(t.Boolean()),
})

export const TenantUsernameConfigurationSchema = t.Object(
  { unique: t.Optional(UniqueUsernameConfigurationSchema) },
  { description: '' },
)

export const TenantWebAuthnWorkflowConfigurationSchema = t.Object(
  {
    authenticatorAttachmentPreference: t.Optional(AuthenticatorAttachmentPreferenceSchema),
    userVerificationRequirement: t.Optional(UserVerificationRequirementSchema),
    enabled: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const TenantWebAuthnConfigurationSchema = t.Object(
  {
    bootstrapWorkflow: t.Optional(TenantWebAuthnWorkflowConfigurationSchema),
    debug: t.Optional(t.Boolean()),
    reauthenticationWorkflow: t.Optional(TenantWebAuthnWorkflowConfigurationSchema),
    relyingPartyId: t.Optional(t.String()),
    relyingPartyName: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'Tenant-level configuration for WebAuthn' },
)

export const TenantSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    accessControlConfiguration: t.Optional(TenantAccessControlConfigurationSchema),
    baseURL: t.Optional(t.String()),
    captchaConfiguration: t.Optional(TenantCaptchaConfigurationSchema),
    clientRiskConfiguration: t.Optional(ClientRiskConfigurationSchema),
    configured: t.Optional(t.Boolean()),
    connectorPolicies: t.Optional(t.Array(ConnectorPolicySchema)),
    emailConfiguration: t.Optional(EmailConfigurationSchema),
    eventConfiguration: t.Optional(EventConfigurationSchema),
    externalIdentifierConfiguration: t.Optional(ExternalIdentifierConfigurationSchema),
    failedAuthenticationConfiguration: t.Optional(FailedAuthenticationConfigurationSchema),
    familyConfiguration: t.Optional(FamilyConfigurationSchema),
    formConfiguration: t.Optional(TenantFormConfigurationSchema),
    httpSessionMaxInactiveInterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    issuer: t.Optional(t.String()),
    jwtConfiguration: t.Optional(JWTConfigurationSchema),
    lambdaConfiguration: t.Optional(TenantLambdaConfigurationSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    loginConfiguration: t.Optional(TenantLoginConfigurationSchema),
    logoutURL: t.Optional(t.String()),
    maximumPasswordAge: t.Optional(MaximumPasswordAgeSchema),
    minimumPasswordAge: t.Optional(MinimumPasswordAgeSchema),
    multiFactorConfiguration: t.Optional(TenantMultiFactorConfigurationSchema),
    name: t.Optional(t.String()),
    oauthConfiguration: t.Optional(TenantOAuth2ConfigurationSchema),
    passwordEncryptionConfiguration: t.Optional(PasswordEncryptionConfigurationSchema),
    passwordValidationRules: t.Optional(PasswordValidationRulesSchema),
    phoneConfiguration: t.Optional(TenantPhoneConfigurationSchema),
    rateLimitConfiguration: t.Optional(TenantRateLimitConfigurationSchema),
    registrationConfiguration: t.Optional(TenantRegistrationConfigurationSchema),
    scimServerConfiguration: t.Optional(TenantSCIMServerConfigurationSchema),
    ssoConfiguration: t.Optional(TenantSSOConfigurationSchema),
    state: t.Optional(ObjectStateSchema),
    themeId: t.Optional(t.String({ format: 'uuid' })),
    tokenExchangeConfiguration: t.Optional(TenantTokenExchangeConfigurationSchema),
    userDeletePolicy: t.Optional(TenantUserDeletePolicySchema),
    usernameConfiguration: t.Optional(TenantUsernameConfigurationSchema),
    webAuthnConfiguration: t.Optional(TenantWebAuthnConfigurationSchema),
  },
  { description: '' },
)

export const TenantDeleteRequestSchema = t.Object(
  { async: t.Optional(t.Boolean()), eventInfo: t.Optional(EventInfoSchema) },
  {
    description:
      'Request for the Tenant API to delete a tenant rather than using the URL parameters.',
  },
)

export const TenantManagerApplicationConfigurationSchema = t.Object(
  { applicationId: t.Optional(t.String({ format: 'uuid' })) },
  { description: 'Tenant Manager application configuration.' },
)

export const TenantManagerIdentityProviderTypeConfigurationSchema = t.Object(
  {
    defaultAttributeMappings: t.Optional(t.Record(t.String(), t.String())),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    linkingStrategy: t.Optional(IdentityProviderLinkingStrategySchema),
    type: t.Optional(IdentityProviderTypeSchema),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'Configuration object for identity provider types allowed in Tenant Manager' },
)

export const TenantManagerConfigurationSchema = t.Object(
  {
    applicationConfigurations: t.Optional(t.Array(TenantManagerApplicationConfigurationSchema)),
    attributeFormId: t.Optional(t.String({ format: 'uuid' })),
    brandName: t.Optional(t.String()),
    identityProviderTypeConfigurations: t.Optional(
      t.Record(t.String(), TenantManagerIdentityProviderTypeConfigurationSchema),
    ),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
  },
  { description: 'Configuration object for the Tenant Manager.' },
)

export const TenantManagerConfigurationRequestSchema = t.Object(
  { tenantManagerConfiguration: t.Optional(TenantManagerConfigurationSchema) },
  { description: 'The Tenant Manager configuration request object' },
)

export const TenantManagerConfigurationResponseSchema = t.Object(
  { tenantManagerConfiguration: t.Optional(TenantManagerConfigurationSchema) },
  { description: 'The Tenant Manager configuration response object' },
)

export const TenantManagerIdentityProviderTypeConfigurationRequestSchema = t.Object(
  { typeConfiguration: t.Optional(TenantManagerIdentityProviderTypeConfigurationSchema) },
  { description: 'The Tenant Manager IdP type configuration request object' },
)

export const TenantManagerIdentityProviderTypeConfigurationResponseSchema = t.Object(
  { typeConfiguration: t.Optional(TenantManagerIdentityProviderTypeConfigurationSchema) },
  { description: 'The Tenant Manager IdP type configuration response object' },
)

export const TenantRequestSchema = t.Object(
  {
    sourceTenantId: t.Optional(t.String({ format: 'uuid' })),
    tenant: t.Optional(TenantSchema),
    webhookIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const TenantResponseSchema = t.Object(
  { tenant: t.Optional(TenantSchema), tenants: t.Optional(t.Array(TenantSchema)) },
  { description: '' },
)

export const TenantSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for Tenants' },
)

export const TenantSearchRequestSchema = t.Object(
  { search: t.Optional(TenantSearchCriteriaSchema) },
  { description: 'Search request for Tenants' },
)

export const TenantSearchResponseSchema = t.Object(
  {
    tenants: t.Optional(t.Array(TenantSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Tenant search response' },
)

export const TenantUnverifiedConfigurationSchema = t.Object(
  {
    email: t.Optional(UnverifiedBehaviorSchema),
    whenGated: t.Optional(RegistrationUnverifiedOptionsSchema),
  },
  { description: '' },
)

export const TenantableSchema = t.Object({}, { description: '' })

export const TestEventSchema = t.Object(
  {
    message: t.Optional(t.String()),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: '' },
)

export const ThemeTypeSchema = t.UnionEnum(['advanced', 'simple'], { default: undefined })

export const ThemeSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    defaultMessages: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    localizedMessages: t.Optional(LocalizedStringsSchema),
    name: t.Optional(t.String()),
    stylesheet: t.Optional(t.String()),
    templates: t.Optional(TemplatesSchema),
    type: t.Optional(ThemeTypeSchema),
    variables: t.Optional(SimpleThemeVariablesSchema),
  },
  { description: '' },
)

export const ThemeRequestSchema = t.Object(
  { sourceThemeId: t.Optional(t.String({ format: 'uuid' })), theme: t.Optional(ThemeSchema) },
  { description: 'Theme API request object.' },
)

export const ThemeResponseSchema = t.Object(
  { theme: t.Optional(ThemeSchema), themes: t.Optional(t.Array(ThemeSchema)) },
  { description: 'Theme API response object.' },
)

export const ThemeSearchCriteriaSchema = t.Object(
  {
    name: t.Optional(t.String()),
    type: t.Optional(ThemeTypeSchema),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for themes' },
)

export const ThemeSearchRequestSchema = t.Object(
  { search: t.Optional(ThemeSearchCriteriaSchema) },
  { description: 'Search request for Themes.' },
)

export const ThemeSearchResponseSchema = t.Object(
  {
    themes: t.Optional(t.Array(ThemeSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Search response for Themes' },
)

export const TokenExchangeOutcomeSchema = t.UnionEnum(
  [
    'CLIENT_AUTHENTICATION_FAILED',
    'CLIENT_DISALLOWED',
    'CLIENT_REQUEST_FAILURE',
    'DEPTH_EXCEEDED',
    'POLICY_DENIED',
    'POLICY_LAMBDA_ERROR',
    'POPULATE_LAMBDA_ERROR',
    'SUBJECT_TOKEN_INVALID',
    'SUCCESS',
    'TENANT_DISALLOWED',
    'WEBHOOK_FAILURE',
  ],
  {
    description:
      'The terminal outcome of a token exchange attempt. Every failure stage gets a distinct value so a denial can be attributed to the stage  that rejected it.',
    default: undefined,
  },
)

export const TokenExchangeAuditLogSchema = t.Object(
  {
    actChain: t.Optional(t.String()),
    delegationSemantics: t.Optional(TokenExchangeDelegationSemanticsSchema),
    eventId: t.Optional(t.String({ format: 'uuid' })),
    exchangerClientId: t.Optional(t.String({ format: 'uuid' })),
    grantedAudience: t.Optional(t.String()),
    grantedScope: t.Optional(t.String()),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    intent: t.Optional(t.String()),
    issuedTokenJti: t.Optional(t.String()),
    outcome: t.Optional(TokenExchangeOutcomeSchema),
    policyDecision: t.Optional(TokenExchangePolicyDecisionSchema),
    policyDecisionDurationMs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    policyEngine: t.Optional(TokenExchangePolicyEngineSchema),
    requestedAudience: t.Optional(t.String()),
    subjectTokenIss: t.Optional(t.String()),
    subjectTokenJti: t.Optional(t.String()),
    subjectTokenSub: t.Optional(t.String()),
    subjectTokenType: t.Optional(t.String()),
    subjectTokenValidationStatus: t.Optional(SubjectTokenValidationStatusSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    description:
      'An audit record for a single token exchange attempt. Exactly one of these is written for every attempt, whether it succeeded or failed,  so this is the authoritative record of who exchanged what for what.',
  },
)

export const TokenExchangeAuditLogChainResponseSchema = t.Object(
  { tokenExchangeAuditLogs: t.Optional(t.Array(TokenExchangeAuditLogSchema)) },
  { description: 'Token exchange audit log chain response.' },
)

export const TokenExchangeAuditLogSearchCriteriaSchema = t.Object(
  {
    end: t.Optional(ZonedDateTimeSchema),
    exchangerClientId: t.Optional(t.String({ format: 'uuid' })),
    outcome: t.Optional(TokenExchangeOutcomeSchema),
    start: t.Optional(ZonedDateTimeSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'Search criteria for the token exchange audit log. Filterable on exactly {@code tenantId}, {@code exchangerClientId}, {@code outcome},  and an exchange instant range — no other fields, per the ARC decision to limit the index count on this table.',
  },
)

export const TokenExchangeAuditLogSearchRequestSchema = t.Object(
  { search: t.Optional(TokenExchangeAuditLogSearchCriteriaSchema) },
  { description: 'Token exchange audit log search request.' },
)

export const TokenExchangeAuditLogSearchResponseSchema = t.Object(
  {
    tokenExchangeAuditLogs: t.Optional(t.Array(TokenExchangeAuditLogSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Token exchange audit log search response.' },
)

export const TokenExchangeCompleteEventSchema = t.Object(
  {
    actChain: t.Optional(t.Object({})),
    exchangerClientId: t.Optional(t.String({ format: 'uuid' })),
    intent: t.Optional(t.String()),
    issuedToken: t.Optional(IssuedTokenInfoSchema),
    outcome: t.Optional(TokenExchangeOutcomeSchema),
    policy: t.Optional(PolicyInfoSchema),
    requestedAudience: t.Optional(t.Array(t.String())),
    subjectToken: t.Optional(SubjectTokenInfoSchema),
  },
  {
    description:
      'Models the Token Exchange Complete event. This is a non-transactional variant of the token.exchange event.  Delivery failure does not block or fail the token exchange request.',
  },
)

export const TokenExchangeEventSchema = t.Object(
  {
    actChain: t.Optional(t.Object({})),
    exchangerClientId: t.Optional(t.String({ format: 'uuid' })),
    intent: t.Optional(t.String()),
    issuedToken: t.Optional(IssuedTokenInfoSchema),
    outcome: t.Optional(TokenExchangeOutcomeSchema),
    policy: t.Optional(PolicyInfoSchema),
    requestedAudience: t.Optional(t.Array(t.String())),
    subjectToken: t.Optional(SubjectTokenInfoSchema),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  {
    description:
      'Models the Token Exchange event. This event fires for every token exchange attempt (success and failure).',
  },
)

export const TotalsSchema = t.Object({
  logins: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  registrations: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalRegistrations: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const TotalsReportResponseSchema = t.Object(
  {
    applicationTotals: t.Optional(t.Record(t.String(), TotalsSchema)),
    globalRegistrations: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalGlobalRegistrations: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    description:
      'The response from the total report. This report stores the total numbers for each application.',
  },
)

export const TwilioMessengerConfigurationSchema = t.Object(
  {
    accountSID: t.Optional(t.String()),
    authToken: t.Optional(t.String()),
    fromPhoneNumber: t.Optional(t.String()),
    messagingServiceSid: t.Optional(t.String()),
    url: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    debug: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    messageTypes: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    name: t.Optional(t.String()),
    transport: t.Optional(t.String()),
    type: t.Optional(MessengerTypeSchema),
  },
  { description: '' },
)

export const TwoFactorDisableRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    code: t.Optional(t.String()),
    methodId: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const TwoFactorEnableDisableSendRequestSchema = t.Object(
  {
    email: t.Optional(t.String()),
    method: t.Optional(t.String()),
    methodId: t.Optional(t.String()),
    mobilePhone: t.Optional(t.String()),
  },
  { description: '' },
)

export const TwoFactorLoginRequestSchema = t.Object(
  {
    code: t.Optional(t.String()),
    trustComputer: t.Optional(t.Boolean()),
    twoFactorId: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
  },
  { description: '' },
)

export const TwoFactorRecoveryCodeResponseSchema = t.Object(
  { recoveryCodes: t.Optional(t.Array(t.String())) },
  { description: '' },
)

export const TwoFactorRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    authenticatorId: t.Optional(t.String()),
    code: t.Optional(t.String()),
    email: t.Optional(t.String()),
    method: t.Optional(t.String()),
    mobilePhone: t.Optional(t.String()),
    name: t.Optional(t.String()),
    secret: t.Optional(t.String()),
    secretBase32Encoded: t.Optional(t.String()),
    twoFactorId: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const TwoFactorResponseSchema = t.Object(
  { code: t.Optional(t.String()), recoveryCodes: t.Optional(t.Array(t.String())) },
  { description: '' },
)

export const TwoFactorSendRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    email: t.Optional(t.String()),
    messageType: t.Optional(MessageTypeSchema),
    method: t.Optional(t.String()),
    methodId: t.Optional(t.String()),
    mobilePhone: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const TwoFactorStartRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    code: t.Optional(t.String()),
    loginId: t.Optional(t.String()),
    loginIdTypes: t.Optional(t.Array(t.String())),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
    trustChallenge: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const TwoFactorStartResponseSchema = t.Object(
  {
    code: t.Optional(t.String()),
    methods: t.Optional(t.Array(TwoFactorMethodSchema)),
    twoFactorId: t.Optional(t.String()),
  },
  { description: '' },
)

export const TwoFactorStatusRequestSchema = t.Object(
  {
    userId: t.Optional(t.String({ format: 'uuid' })),
    accessToken: t.Optional(t.String()),
    action: t.Optional(MultiFactorActionSchema),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    twoFactorTrustId: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  {
    description:
      'Check the status of two-factor authentication for a user, with more options than on a GET request.',
  },
)

export const TwoFactorTrustSchema = t.Object({
  applicationId: t.Optional(t.String({ format: 'uuid' })),
  expiration: t.Optional(ZonedDateTimeSchema),
  startInstant: t.Optional(ZonedDateTimeSchema),
})

export const TwoFactorStatusResponseSchema = t.Object(
  { trusts: t.Optional(t.Array(TwoFactorTrustSchema)), twoFactorTrustId: t.Optional(t.String()) },
  { description: '' },
)

export const TwoFactorUpdateRequestSchema = t.Object(
  {
    methodId: t.Optional(t.String()),
    name: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'Request to update an existing two-factor method for a user.' },
)

export const UserActionOptionSchema = t.Object(
  { localizedNames: t.Optional(LocalizedStringsSchema), name: t.Optional(t.String()) },
  { description: 'Models content user action options.' },
)

export const UserActionSchema = t.Object(
  {
    active: t.Optional(t.Boolean()),
    cancelEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    endEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    includeEmailInEventJSON: t.Optional(t.Boolean()),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    localizedNames: t.Optional(LocalizedStringsSchema),
    modifyEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String()),
    options: t.Optional(t.Array(UserActionOptionSchema)),
    preventLogin: t.Optional(t.Boolean()),
    sendEndEvent: t.Optional(t.Boolean()),
    startEmailTemplateId: t.Optional(t.String({ format: 'uuid' })),
    temporal: t.Optional(t.Boolean()),
    transactionType: t.Optional(TransactionTypeSchema),
    userEmailingEnabled: t.Optional(t.Boolean()),
    userNotificationsEnabled: t.Optional(t.Boolean()),
  },
  { description: 'An action that can be executed on a user (discipline or reward potentially).' },
)

export const UserActionPhaseSchema = t.UnionEnum(['start', 'modify', 'cancel', 'end'], {
  description: 'The phases of a time-based user action.',
  default: undefined,
})

export const UserActionEventSchema = t.Object(
  {
    applicationIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    action: t.Optional(t.String()),
    actionId: t.Optional(t.String({ format: 'uuid' })),
    actioneeUserId: t.Optional(t.String({ format: 'uuid' })),
    actionerUserId: t.Optional(t.String({ format: 'uuid' })),
    comment: t.Optional(t.String()),
    email: t.Optional(EmailSchema),
    emailedUser: t.Optional(t.Boolean()),
    expiry: t.Optional(ZonedDateTimeSchema),
    localizedAction: t.Optional(t.String()),
    localizedDuration: t.Optional(t.String()),
    localizedOption: t.Optional(t.String()),
    localizedReason: t.Optional(t.String()),
    notifyUser: t.Optional(t.Boolean()),
    option: t.Optional(t.String()),
    phase: t.Optional(UserActionPhaseSchema),
    reason: t.Optional(t.String()),
    reasonCode: t.Optional(t.String()),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Models the user action Event.' },
)

export const UserActionReasonSchema = t.Object(
  {
    code: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    localizedTexts: t.Optional(LocalizedStringsSchema),
    text: t.Optional(t.String()),
  },
  { description: 'Models action reasons.' },
)

export const UserActionReasonRequestSchema = t.Object(
  { userActionReason: t.Optional(UserActionReasonSchema) },
  { description: 'User Action Reason API request object.' },
)

export const UserActionReasonResponseSchema = t.Object(
  {
    userActionReason: t.Optional(UserActionReasonSchema),
    userActionReasons: t.Optional(t.Array(UserActionReasonSchema)),
  },
  { description: 'User Action Reason API response object.' },
)

export const UserActionRequestSchema = t.Object(
  { userAction: t.Optional(UserActionSchema) },
  { description: 'User Action API request object.' },
)

export const UserActionResponseSchema = t.Object(
  { userAction: t.Optional(UserActionSchema), userActions: t.Optional(t.Array(UserActionSchema)) },
  { description: 'User Action API response object.' },
)

export const UserBulkCreateEventSchema = t.Object(
  {
    users: t.Optional(t.Array(UserSchema)),
    createInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    info: t.Optional(EventInfoSchema),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(EventTypeSchema),
  },
  { description: 'Models the User Bulk Create Event.' },
)

export const UserCommentSchema = t.Object(
  {
    comment: t.Optional(t.String()),
    commenterId: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'A log for an event that happened to a User.' },
)

export const UserCommentRequestSchema = t.Object(
  { userComment: t.Optional(UserCommentSchema) },
  { description: '' },
)

export const UserCommentResponseSchema = t.Object(
  {
    userComment: t.Optional(UserCommentSchema),
    userComments: t.Optional(t.Array(UserCommentSchema)),
  },
  { description: 'User Comment Response' },
)

export const UserCommentSearchCriteriaSchema = t.Object(
  {
    comment: t.Optional(t.String()),
    commenterId: t.Optional(t.String({ format: 'uuid' })),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    userId: t.Optional(t.String({ format: 'uuid' })),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for user comments.' },
)

export const UserCommentSearchRequestSchema = t.Object(
  { search: t.Optional(UserCommentSearchCriteriaSchema) },
  { description: 'Search request for user comments' },
)

export const UserCommentSearchResponseSchema = t.Object(
  {
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    userComments: t.Optional(t.Array(UserCommentSchema)),
  },
  { description: 'User comment search response' },
)

export const UserConsentSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    consent: t.Optional(ConsentSchema),
    consentId: t.Optional(t.String({ format: 'uuid' })),
    giverUserId: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    status: t.Optional(ConsentStatusSchema),
    userId: t.Optional(t.String({ format: 'uuid' })),
    values: t.Optional(t.Array(t.String())),
  },
  { description: 'Models a User consent.' },
)

export const UserConsentRequestSchema = t.Object(
  { userConsent: t.Optional(UserConsentSchema) },
  { description: 'API response for User consent.' },
)

export const UserConsentResponseSchema = t.Object(
  {
    userConsent: t.Optional(UserConsentSchema),
    userConsents: t.Optional(t.Array(UserConsentSchema)),
  },
  { description: 'API response for User consent.' },
)

export const UserCreateCompleteEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  {
    description:
      'Models the User Created Event.  <p>  This is different than the user.create event in that it will be sent after the user has been created. This event cannot be made transactional.',
  },
)

export const UserCreateEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Create Event.' },
)

export const UserCredentialsAccessTokenRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    grant_type: t.Optional(t.String()),
    password: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    tenantId: t.Optional(t.String()),
    user_code: t.Optional(t.String()),
    username: t.Optional(t.String()),
  },
  {
    description:
      'The request object for exchanging user credentials (username and password) for an access token.',
  },
)

export const UserDeactivateEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Deactivate Event.' },
)

export const UserDeleteCompleteEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  {
    description:
      'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).  <p>  This is different than user.delete because it is sent after the tx is committed, this cannot be transactional.',
  },
)

export const UserDeleteEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  {
    description:
      'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).',
  },
)

export const UserDeleteRequestSchema = t.Object(
  {
    dryRun: t.Optional(t.Boolean()),
    hardDelete: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
    queryString: t.Optional(t.String()),
    userIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'User API delete request object.' },
)

export const UserDeleteResponseSchema = t.Object(
  {
    dryRun: t.Optional(t.Boolean()),
    hardDelete: t.Optional(t.Boolean()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    userIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'User API bulk response object.' },
)

export const UserDeleteSingleRequestSchema = t.Object(
  { hardDelete: t.Optional(t.Boolean()), eventInfo: t.Optional(EventInfoSchema) },
  { description: 'User API delete request object for a single user.' },
)

export const UserEmailUpdateEventSchema = t.Object(
  { previousEmail: t.Optional(t.String()), user: t.Optional(UserSchema) },
  {
    description:
      "Models an event where a user's email is updated outside of a forgot  change password workflow.",
  },
)

export const UserEmailVerifiedEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Email Verify Event.' },
)

export const UserIdentityProviderLinkEventSchema = t.Object(
  { identityProviderLink: t.Optional(IdentityProviderLinkSchema), user: t.Optional(UserSchema) },
  { description: 'Models the User Identity Provider Link Event.' },
)

export const UserIdentityProviderUnlinkEventSchema = t.Object(
  { identityProviderLink: t.Optional(IdentityProviderLinkSchema), user: t.Optional(UserSchema) },
  { description: 'Models the User Identity Provider Unlink Event.' },
)

export const UserIdentityUpdateEventSchema = t.Object(
  {
    loginIdType: t.Optional(t.String()),
    newLoginId: t.Optional(t.String()),
    previousLoginId: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the user identity update event' },
)

export const UserIdentityVerifiedEventSchema = t.Object(
  {
    loginId: t.Optional(t.String()),
    loginIdType: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the user identity verified event' },
)

export const UserLoginFailedReasonSchema = t.Object(
  {
    code: t.Optional(t.String()),
    lambdaId: t.Optional(t.String({ format: 'uuid' })),
    lambdaResult: t.Optional(ErrorsSchema),
  },
  { description: 'The reason for the login failure.' },
)

export const UserLoginFailedEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    authenticationType: t.Optional(t.String()),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    ipAddress: t.Optional(t.String()),
    reason: t.Optional(UserLoginFailedReasonSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the User Login Failed Event.' },
)

export const UserLoginFailedReasonCodeSchema = t.Object(
  {},
  { description: 'User login failed reason codes.' },
)

export const UserLoginIdDuplicateOnCreateEventSchema = t.Object(
  {
    existing: t.Optional(UserSchema),
    duplicateEmail: t.Optional(t.String()),
    duplicateIdentities: t.Optional(t.Array(IdentityInfoSchema)),
    duplicatePhoneNumber: t.Optional(t.String()),
    duplicateUsername: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'Models an event where a user is being created with an "in-use" login Id (email, username, or other identities).',
  },
)

export const UserLoginIdDuplicateOnUpdateEventSchema = t.Object(
  {
    existing: t.Optional(UserSchema),
    duplicateEmail: t.Optional(t.String()),
    duplicateIdentities: t.Optional(t.Array(IdentityInfoSchema)),
    duplicatePhoneNumber: t.Optional(t.String()),
    duplicateUsername: t.Optional(t.String()),
  },
  {
    description:
      'Models an event where a user is being updated and tries to use an "in-use" login Id (email or username).',
  },
)

export const UserLoginNewDeviceEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    authenticationType: t.Optional(t.String()),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    connectorId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderName: t.Optional(t.String()),
    ipAddress: t.Optional(t.String()),
  },
  { description: 'Models the User Login event for a new device (un-recognized)' },
)

export const UserLoginSuccessEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    authenticationType: t.Optional(t.String()),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    connectorId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderName: t.Optional(t.String()),
    ipAddress: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the User Login Success Event.' },
)

export const UserLoginSuspiciousEventSchema = t.Object(
  {
    threatsDetected: t.Optional(t.Array(t.Unknown(), { uniqueItems: true })),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    authenticationType: t.Optional(t.String()),
    cimdDomainId: t.Optional(t.String({ format: 'uuid' })),
    connectorId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderId: t.Optional(t.String({ format: 'uuid' })),
    identityProviderName: t.Optional(t.String()),
    ipAddress: t.Optional(t.String()),
  },
  { description: 'Models the User Login event that is suspicious.' },
)

export const UserPasswordBreachEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Password Breach Event.' },
)

export const UserPasswordResetSendEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Password Reset Send Event.' },
)

export const UserPasswordResetStartEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Password Reset Start Event.' },
)

export const UserPasswordResetSuccessEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Password Reset Success Event.' },
)

export const UserPasswordUpdateEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Password Update Event.' },
)

export const UserReactivateEventSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Models the User Reactivate Event.' },
)

export const UserRegistrationCreateCompleteEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    registration: t.Optional(UserRegistrationSchema),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'Models the User Created Registration Event.  <p>  This is different than the user.registration.create event in that it will be sent after the user has been created. This event cannot be made  transactional.',
  },
)

export const UserRegistrationCreateEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    registration: t.Optional(UserRegistrationSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the User Create Registration Event.' },
)

export const UserRegistrationDeleteCompleteEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    registration: t.Optional(UserRegistrationSchema),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'Models the User Deleted Registration Event.  <p>  This is different than user.registration.delete in that it is sent after the TX has been committed. This event cannot be transactional.',
  },
)

export const UserRegistrationDeleteEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    registration: t.Optional(UserRegistrationSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the User Delete Registration Event.' },
)

export const UserRegistrationUpdateCompleteEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    original: t.Optional(UserRegistrationSchema),
    registration: t.Optional(UserRegistrationSchema),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'Models the User Update Registration Event.  <p>  This is different than user.registration.update in that it is sent after this event completes, this cannot be transactional.',
  },
)

export const UserRegistrationUpdateEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    original: t.Optional(UserRegistrationSchema),
    registration: t.Optional(UserRegistrationSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the User Update Registration Event.' },
)

export const UserRegistrationVerifiedEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    registration: t.Optional(UserRegistrationSchema),
    user: t.Optional(UserSchema),
  },
  { description: 'Models the User Registration Verified Event.' },
)

export const UserRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    currentPassword: t.Optional(t.String()),
    disableDomainBlock: t.Optional(t.Boolean()),
    passwordFieldType: t.Optional(PasswordTypeSchema),
    sendSetPasswordEmail: t.Optional(t.Boolean()),
    sendSetPasswordIdentityType: t.Optional(SendSetPasswordIdentityTypeSchema),
    skipVerification: t.Optional(t.Boolean()),
    user: t.Optional(UserSchema),
    verificationIds: t.Optional(t.Array(t.String())),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'User API request object.' },
)

export const UserResponseSchema = t.Object(
  {
    emailVerificationId: t.Optional(t.String()),
    emailVerificationOneTimeCode: t.Optional(t.String()),
    registrationVerificationIds: t.Optional(t.Record(t.String(), t.String())),
    registrationVerificationOneTimeCodes: t.Optional(t.Record(t.String(), t.String())),
    token: t.Optional(t.String()),
    tokenExpirationInstant: t.Optional(ZonedDateTimeSchema),
    user: t.Optional(UserSchema),
    verificationIds: t.Optional(t.Array(VerificationIdSchema)),
  },
  { description: 'User API response object.' },
)

export const UserStateSchema = t.UnionEnum(
  [
    'Authenticated',
    'AuthenticatedNotRegistered',
    'AuthenticatedNotVerified',
    'AuthenticatedRegistrationNotVerified',
  ],
  { description: '', default: undefined },
)

export const UserTwoFactorChallengeEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    clientRisk: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'Models the User Two Factor Challenge Event. Fired when a two-factor challenge is started (before the user submits a code).',
  },
)

export const UserTwoFactorFailedAttemptEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    clientRisk: t.Optional(t.String()),
    messageType: t.Optional(t.String()),
    method: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'Models the User Two Factor Failed Attempt Event. Fired when a user fails a two-factor challenge.',
  },
)

export const UserTwoFactorMethodAddEventSchema = t.Object(
  { method: t.Optional(TwoFactorMethodSchema), user: t.Optional(UserSchema) },
  { description: 'Model a user event when a two-factor method has been removed.' },
)

export const UserTwoFactorMethodRemoveEventSchema = t.Object(
  { method: t.Optional(TwoFactorMethodSchema), user: t.Optional(UserSchema) },
  { description: 'Model a user event when a two-factor method has been added.' },
)

export const UserTwoFactorSuccessEventSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    clientRisk: t.Optional(t.String()),
    messageType: t.Optional(t.String()),
    method: t.Optional(t.String()),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'Models the User Two Factor Success Event. Fired when a user successfully completes a two-factor challenge.',
  },
)

export const UserUpdateCompleteEventSchema = t.Object(
  { original: t.Optional(UserSchema), user: t.Optional(UserSchema) },
  {
    description: 'Models the User Update Event once it is completed. This cannot be transactional.',
  },
)

export const UserUpdateEventSchema = t.Object(
  { original: t.Optional(UserSchema), user: t.Optional(UserSchema) },
  { description: 'Models the User Update Event.' },
)

export const UserinfoResponseSchema = t.Object({}, { description: '' })

export const ValidateDeviceRequestSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    user_code: t.Optional(t.String()),
  },
  {
    description:
      'The request object for validating an end-user provided user_code from the user-interaction of the Device Authorization Grant',
  },
)

export const ValidateResponseSchema = t.Object({ jwt: t.Optional(JWTSchema) }, { description: '' })

export const VerifyCompleteRequestSchema = t.Object(
  {
    oneTimeCode: t.Optional(t.String()),
    verificationId: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'Verify Complete API request object.' },
)

export const VerifyCompleteResponseSchema = t.Object(
  { state: t.Optional(t.Record(t.String(), t.Object({}))) },
  { description: 'Verify Complete API response object.' },
)

export const VerifyEmailRequestSchema = t.Object(
  {
    oneTimeCode: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    verificationId: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const VerifyEmailResponseSchema = t.Object(
  { oneTimeCode: t.Optional(t.String()), verificationId: t.Optional(t.String()) },
  { description: '' },
)

export const VerifyRegistrationRequestSchema = t.Object(
  {
    oneTimeCode: t.Optional(t.String()),
    verificationId: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: '' },
)

export const VerifyRegistrationResponseSchema = t.Object(
  { oneTimeCode: t.Optional(t.String()), verificationId: t.Optional(t.String()) },
  { description: '' },
)

export const VerifyRequestSchema = t.Object(
  {
    loginId: t.Optional(t.String()),
    loginIdType: t.Optional(t.String()),
    eventInfo: t.Optional(EventInfoSchema),
  },
  { description: 'Identity verify request. Used to administratively verify an identity.' },
)

export const VerifySendRequestSchema = t.Object(
  { verificationId: t.Optional(t.String()) },
  { description: 'Verify Send API request object.' },
)

export const VerifyStartRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    existingUserStrategy: t.Optional(ExistingUserStrategySchema),
    loginId: t.Optional(t.String()),
    loginIdType: t.Optional(t.String()),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
    verificationStrategy: t.Optional(VerificationStrategySchema),
  },
  { description: '' },
)

export const VerifyStartResponseSchema = t.Object(
  { oneTimeCode: t.Optional(t.String()), verificationId: t.Optional(t.String()) },
  { description: '' },
)

export const VersionResponseSchema = t.Object(
  { version: t.Optional(t.String()) },
  { description: '' },
)

export const VoiceMessageSchema = t.Object(
  {
    code: t.Optional(t.String()),
    locale: t.Optional(LocaleSchema),
    message: t.Optional(t.String()),
    phoneNumber: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: '' },
)

export const VoiceMessageTemplateSchema = t.Object(
  {
    defaultTemplate: t.Optional(t.String()),
    localizedTemplates: t.Optional(LocalizedStringsSchema),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    type: t.Optional(MessageTypeSchema),
  },
  { description: '' },
)

export const WebAuthnCredentialSchema = t.Object(
  {
    algorithm: t.Optional(CoseAlgorithmIdentifierSchema),
    attestationType: t.Optional(AttestationTypeSchema),
    authenticatorSupportsUserVerification: t.Optional(t.Boolean()),
    credentialId: t.Optional(t.String()),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    discoverable: t.Optional(t.Boolean()),
    displayName: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUseInstant: t.Optional(ZonedDateTimeSchema),
    name: t.Optional(t.String()),
    publicKey: t.Optional(t.String()),
    relyingPartyId: t.Optional(t.String()),
    signCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    transports: t.Optional(t.Array(t.String())),
    userAgent: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    description:
      "A User's WebAuthnCredential. Contains all data required to complete WebAuthn authentication ceremonies.",
  },
)

export const WebAuthnAssertResponseSchema = t.Object(
  { credential: t.Optional(WebAuthnCredentialSchema) },
  { description: 'API response for completing WebAuthn assertion' },
)

export const WebAuthnAuthenticatorAuthenticationResponseSchema = t.Object(
  {
    authenticatorData: t.Optional(t.String()),
    clientDataJSON: t.Optional(t.String()),
    signature: t.Optional(t.String()),
    userHandle: t.Optional(t.String()),
  },
  {
    description:
      "The <i>authenticator's<i> response for the authentication ceremony in its encoded format",
  },
)

export const WebAuthnAuthenticatorRegistrationResponseSchema = t.Object(
  { attestationObject: t.Optional(t.String()), clientDataJSON: t.Optional(t.String()) },
  {
    description:
      "The <i>authenticator's<i> response for the registration ceremony in its encoded format",
  },
)

export const WebAuthnCredentialImportRequestSchema = t.Object(
  {
    credentials: t.Optional(t.Array(WebAuthnCredentialSchema)),
    validateDbConstraints: t.Optional(t.Boolean()),
  },
  { description: 'API request to import an existing WebAuthn credential(s)' },
)

export const WebAuthnCredentialResponseSchema = t.Object(
  {
    credential: t.Optional(WebAuthnCredentialSchema),
    credentials: t.Optional(t.Array(WebAuthnCredentialSchema)),
  },
  { description: 'WebAuthn Credential API response' },
)

export const WebAuthnExtensionsClientOutputsSchema = t.Object(
  { credProps: t.Optional(CredentialPropertiesOutputSchema) },
  { description: 'Contains extension output for requested extensions during a WebAuthn ceremony' },
)

export const WebAuthnPublicKeyAuthenticationRequestSchema = t.Object(
  {
    clientExtensionResults: t.Optional(WebAuthnExtensionsClientOutputsSchema),
    id: t.Optional(t.String()),
    rpId: t.Optional(t.String()),
    response: t.Optional(WebAuthnAuthenticatorAuthenticationResponseSchema),
    type: t.Optional(t.String()),
  },
  { description: 'Request to authenticate with WebAuthn' },
)

export const WebAuthnLoginRequestSchema = t.Object(
  {
    credential: t.Optional(WebAuthnPublicKeyAuthenticationRequestSchema),
    origin: t.Optional(t.String()),
    rpId: t.Optional(t.String()),
    twoFactorTrustId: t.Optional(t.String()),
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    botDetectionScore: t.Optional(t.Number({ format: 'double' })),
    ipAddress: t.Optional(t.String()),
    metaData: t.Optional(MetaDataSchema),
    newDevice: t.Optional(t.Boolean()),
    noJWT: t.Optional(t.Boolean()),
  },
  { description: 'Request to complete the WebAuthn registration ceremony' },
)

export const WebAuthnPublicKeyRegistrationRequestSchema = t.Object(
  {
    clientExtensionResults: t.Optional(WebAuthnExtensionsClientOutputsSchema),
    id: t.Optional(t.String()),
    rpId: t.Optional(t.String()),
    response: t.Optional(WebAuthnAuthenticatorRegistrationResponseSchema),
    transports: t.Optional(t.Array(t.String())),
    type: t.Optional(t.String()),
  },
  { description: 'Request to register a new public key with WebAuthn' },
)

export const WebAuthnRegisterCompleteRequestSchema = t.Object(
  {
    credential: t.Optional(WebAuthnPublicKeyRegistrationRequestSchema),
    origin: t.Optional(t.String()),
    rpId: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'Request to complete the WebAuthn registration ceremony for a new credential,.' },
)

export const WebAuthnRegisterCompleteResponseSchema = t.Object(
  { credential: t.Optional(WebAuthnCredentialSchema) },
  { description: 'API response for completing WebAuthn credential registration or assertion' },
)

export const WebAuthnWorkflowSchema = t.UnionEnum(['bootstrap', 'general', 'reauthentication'], {
  description:
    'Identifies the WebAuthn workflow. This will affect the parameters used for credential creation  and request based on the Tenant configuration.',
  default: undefined,
})

export const WebAuthnRegisterStartRequestSchema = t.Object(
  {
    displayName: t.Optional(t.String()),
    name: t.Optional(t.String()),
    userAgent: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    workflow: t.Optional(WebAuthnWorkflowSchema),
  },
  { description: 'API request to start a WebAuthn registration ceremony' },
)

export const WebAuthnRegisterStartResponseSchema = t.Object(
  { options: t.Optional(PublicKeyCredentialCreationOptionsSchema) },
  { description: 'API response for starting a WebAuthn registration ceremony' },
)

export const WebAuthnStartRequestSchema = t.Object(
  {
    applicationId: t.Optional(t.String({ format: 'uuid' })),
    credentialId: t.Optional(t.String({ format: 'uuid' })),
    loginId: t.Optional(t.String()),
    loginIdTypes: t.Optional(t.Array(t.String())),
    state: t.Optional(t.Record(t.String(), t.Object({}))),
    userId: t.Optional(t.String({ format: 'uuid' })),
    workflow: t.Optional(WebAuthnWorkflowSchema),
  },
  { description: 'API request to start a WebAuthn authentication ceremony' },
)

export const WebAuthnStartResponseSchema = t.Object(
  { options: t.Optional(PublicKeyCredentialRequestOptionsSchema) },
  { description: 'API response for starting a WebAuthn authentication ceremony' },
)

export const WebhookSignatureConfigurationSchema = t.Object(
  { signingKeyId: t.Optional(t.String({ format: 'uuid' })), enabled: t.Optional(t.Boolean()) },
  { description: 'Configuration for signing webhooks.' },
)

export const WebhookSchema = t.Object(
  {
    connectTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    description: t.Optional(t.String()),
    eventsEnabled: t.Optional(t.Record(t.String(), t.Boolean())),
    global: t.Optional(t.Boolean()),
    headers: t.Optional(HTTPHeadersSchema),
    httpAuthenticationPassword: t.Optional(t.String()),
    httpAuthenticationUsername: t.Optional(t.String()),
    id: t.Optional(t.String({ format: 'uuid' })),
    insertInstant: t.Optional(ZonedDateTimeSchema),
    lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
    readTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    signatureConfiguration: t.Optional(WebhookSignatureConfigurationSchema),
    sslCertificate: t.Optional(t.String()),
    sslCertificateKeyId: t.Optional(t.String({ format: 'uuid' })),
    tenantIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    url: t.Optional(t.String()),
  },
  {
    description:
      'A server where events are sent. This includes user action events and any other events sent by FusionAuth.',
  },
)

export const WebhookCallResponseSchema = t.Object(
  {
    exception: t.Optional(t.String()),
    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    url: t.Optional(t.String()),
  },
  { description: 'A webhook call response.' },
)

export const WebhookAttemptResultSchema = t.UnionEnum(['Success', 'Failure', 'Unknown'], {
  description: 'The possible states of an individual webhook attempt to a single endpoint.',
  default: undefined,
})

export const WebhookAttemptLogSchema = t.Object(
  {
    data: t.Optional(t.Record(t.String(), t.Object({}))),
    endInstant: t.Optional(ZonedDateTimeSchema),
    id: t.Optional(t.String({ format: 'uuid' })),
    startInstant: t.Optional(ZonedDateTimeSchema),
    webhookCallResponse: t.Optional(WebhookCallResponseSchema),
    webhookEventLogId: t.Optional(t.String({ format: 'uuid' })),
    webhookId: t.Optional(t.String({ format: 'uuid' })),
    attemptResult: t.Optional(WebhookAttemptResultSchema),
  },
  { description: 'A webhook call attempt log.' },
)

export const WebhookAttemptLogResponseSchema = t.Object(
  { webhookAttemptLog: t.Optional(WebhookAttemptLogSchema) },
  { description: 'Webhook attempt log response.' },
)

export const WebhookEventResultSchema = t.UnionEnum(['Failed', 'Running', 'Succeeded'], {
  description:
    'The possible result states of a webhook event. This tracks the success of the overall webhook transaction according to the {@link TransactionType}  and configured webhooks.',
  default: undefined,
})

export const WebhookEventLogSchema = t.Object({
  attempts: t.Optional(t.Array(WebhookAttemptLogSchema)),
  data: t.Optional(t.Record(t.String(), t.Object({}))),
  event: t.Optional(EventRequestSchema),
  eventResult: t.Optional(WebhookEventResultSchema),
  eventType: t.Optional(EventTypeSchema),
  id: t.Optional(t.String({ format: 'uuid' })),
  insertInstant: t.Optional(ZonedDateTimeSchema),
  lastAttemptInstant: t.Optional(ZonedDateTimeSchema),
  lastUpdateInstant: t.Optional(ZonedDateTimeSchema),
  linkedObjectId: t.Optional(t.String({ format: 'uuid' })),
  sequence: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  failedAttempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  successfulAttempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WebhookEventLogResponseSchema = t.Object(
  { webhookEventLog: t.Optional(WebhookEventLogSchema) },
  { description: 'Webhook event log response.' },
)

export const WebhookEventLogSearchCriteriaSchema = t.Object(
  {
    end: t.Optional(ZonedDateTimeSchema),
    event: t.Optional(t.String()),
    eventResult: t.Optional(WebhookEventResultSchema),
    eventType: t.Optional(EventTypeSchema),
    start: t.Optional(ZonedDateTimeSchema),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for the webhook event log.' },
)

export const WebhookEventLogSearchRequestSchema = t.Object(
  { search: t.Optional(WebhookEventLogSearchCriteriaSchema) },
  { description: 'Webhook event log search request.' },
)

export const WebhookEventLogSearchResponseSchema = t.Object(
  {
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    webhookEventLogs: t.Optional(t.Array(WebhookEventLogSchema)),
  },
  { description: 'Webhook event log search response.' },
)

export const WebhookRequestSchema = t.Object(
  { webhook: t.Optional(WebhookSchema) },
  { description: 'Webhook API request object.' },
)

export const WebhookResponseSchema = t.Object(
  { webhook: t.Optional(WebhookSchema), webhooks: t.Optional(t.Array(WebhookSchema)) },
  { description: 'Webhook API response object.' },
)

export const WebhookSearchCriteriaSchema = t.Object(
  {
    description: t.Optional(t.String()),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
    url: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(t.String()),
    startRow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Search criteria for webhooks.' },
)

export const WebhookSearchRequestSchema = t.Object(
  { search: t.Optional(WebhookSearchCriteriaSchema) },
  { description: 'Search request for webhooks' },
)

export const WebhookSearchResponseSchema = t.Object(
  {
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    webhooks: t.Optional(t.Array(WebhookSchema)),
  },
  { description: 'Webhook search response' },
)
