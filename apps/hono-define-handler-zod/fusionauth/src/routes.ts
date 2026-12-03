import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ZonedDateTimeSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The number of milliseconds since the unix epoch: January 1, 1970 00:00:00 UTC. This value is always in UTC.',
    examples: ['1659380719000'],
  })

export type ZonedDateTime = z.infer<typeof ZonedDateTimeSchema>

export const APIKeyMetaDataSchema = z.object({
  attributes: z.record(z.string(), z.string()).exactOptional(),
})

export type APIKeyMetaData = z.infer<typeof APIKeyMetaDataSchema>

export const APIKeyPermissionsSchema = z.object({
  endpoints: z
    .record(
      z.string(),
      z.array(z.any()).refine((val) => new Set(val).size === val.length),
    )
    .exactOptional(),
})

export type APIKeyPermissions = z.infer<typeof APIKeyPermissionsSchema>

export const APIKeySchema = z
  .object({
    expirationInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    ipAccessControlListId: z.uuid().exactOptional(),
    key: z.string().exactOptional(),
    keyManager: z.boolean().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    metaData: APIKeyMetaDataSchema.exactOptional(),
    name: z.string().exactOptional(),
    permissions: APIKeyPermissionsSchema.exactOptional(),
    retrievable: z.boolean().exactOptional(),
    tenantId: z.uuid().exactOptional(),
  })
  .meta({ description: 'domain POJO to represent AuthenticationKey' })

export type APIKey = z.infer<typeof APIKeySchema>

export const APIKeyRequestSchema = z
  .object({ apiKey: APIKeySchema.exactOptional(), sourceKeyId: z.uuid().exactOptional() })
  .meta({ description: 'Authentication key request object.' })

export type APIKeyRequest = z.infer<typeof APIKeyRequestSchema>

export const APIKeyResponseSchema = z
  .object({ apiKey: APIKeySchema.exactOptional() })
  .meta({ description: 'Authentication key response object.' })

export type APIKeyResponse = z.infer<typeof APIKeyResponseSchema>

export const TokenTypeSchema = z
  .enum(['Bearer', 'MAC', 'DPoP'])
  .meta({
    description:
      '<ul>  <li>Bearer Token type as defined by <a href="https:tools.ietf.orghtmlrfc6750">RFC 6750<a>.<li>  <li>MAC Token type as referenced by <a href="https:tools.ietf.orghtmlrfc6749">RFC 6749<a> and  <a href="https:tools.ietf.orghtmldraft-ietf-oauth-v2-http-mac-05">  Draft RFC on OAuth 2.0 Message Authentication Code (MAC) Tokens<a>  <li>  <li>DPoP Token type as defined by <a href="https:datatracker.ietf.orgdochtmlrfc9449">RFC 9449<a><li>  <ul>',
  })

export type TokenType = z.infer<typeof TokenTypeSchema>

export const AccessTokenSchema = z
  .object({
    expires_in: z.int().exactOptional(),
    id_token: z.string().exactOptional(),
    issued_token_type: z.string().exactOptional(),
    refresh_token: z.string().exactOptional(),
    refresh_token_id: z.uuid().exactOptional(),
    scope: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
    token_type: TokenTypeSchema.exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AccessTokenIntrospectRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    tenantId: z.string().exactOptional(),
    token: z.string().exactOptional(),
    token_type_hint: z.string().exactOptional(),
  })
  .meta({ description: 'The request object for introspecting an access token.' })

export type AccessTokenIntrospectRequest = z.infer<typeof AccessTokenIntrospectRequestSchema>

export const ActionDataSchema = z.object({
  actioneeUserId: z.uuid().exactOptional(),
  actionerUserId: z.uuid().exactOptional(),
  applicationIds: z.array(z.uuid()).exactOptional(),
  comment: z.string().exactOptional(),
  emailUser: z.boolean().exactOptional(),
  expiry: ZonedDateTimeSchema.exactOptional(),
  notifyUser: z.boolean().exactOptional(),
  option: z.string().exactOptional(),
  reasonId: z.uuid().exactOptional(),
  userActionId: z.uuid().exactOptional(),
})

export type ActionData = z.infer<typeof ActionDataSchema>

export const LocationSchema = z
  .object({
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    latitude: z.number().exactOptional(),
    longitude: z.number().exactOptional(),
    region: z.string().exactOptional(),
    zipcode: z.string().exactOptional(),
    displayString: z.string().exactOptional(),
  })
  .meta({
    description:
      'Location information. Useful for IP addresses and other displayable data objects.',
  })

export type Location = z.infer<typeof LocationSchema>

export const EventInfoSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    deviceDescription: z.string().exactOptional(),
    deviceName: z.string().exactOptional(),
    deviceType: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    location: LocationSchema.exactOptional(),
    os: z.string().exactOptional(),
    userAgent: z.string().exactOptional(),
  })
  .meta({
    description:
      'Information about a user event (login, register, etc) that helps identify the source of the event (location, device type, OS, etc).',
  })

export type EventInfo = z.infer<typeof EventInfoSchema>

export const ActionRequestSchema = z
  .object({
    action: ActionDataSchema.exactOptional(),
    broadcast: z.boolean().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'The user action request object.' })

export type ActionRequest = z.infer<typeof ActionRequestSchema>

export const HistoryItemSchema = z.object({
  actionerUserId: z.uuid().exactOptional(),
  comment: z.string().exactOptional(),
  createInstant: ZonedDateTimeSchema.exactOptional(),
  expiry: ZonedDateTimeSchema.exactOptional(),
})

export type HistoryItem = z.infer<typeof HistoryItemSchema>

export const LogHistorySchema = z
  .object({ historyItems: z.array(HistoryItemSchema).exactOptional() })
  .meta({
    description:
      'A historical state of a user log event. Since events can be modified, this stores the historical state.',
  })

export type LogHistory = z.infer<typeof LogHistorySchema>

export const UserActionLogSchema = z
  .object({
    actioneeUserId: z.uuid().exactOptional(),
    actionerUserId: z.uuid().exactOptional(),
    applicationIds: z.array(z.uuid()).exactOptional(),
    comment: z.string().exactOptional(),
    emailUserOnEnd: z.boolean().exactOptional(),
    endEventSent: z.boolean().exactOptional(),
    expiry: ZonedDateTimeSchema.exactOptional(),
    history: LogHistorySchema.exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    localizedName: z.string().exactOptional(),
    localizedOption: z.string().exactOptional(),
    localizedReason: z.string().exactOptional(),
    name: z.string().exactOptional(),
    notifyUserOnEnd: z.boolean().exactOptional(),
    option: z.string().exactOptional(),
    reason: z.string().exactOptional(),
    reasonCode: z.string().exactOptional(),
    userActionId: z.uuid().exactOptional(),
  })
  .meta({ description: 'A log for an action that was taken on a User.' })

export type UserActionLog = z.infer<typeof UserActionLogSchema>

export const ActionResponseSchema = z
  .object({
    action: UserActionLogSchema.exactOptional(),
    actions: z.array(UserActionLogSchema).exactOptional(),
  })
  .meta({ description: 'The user action response object.' })

export type ActionResponse = z.infer<typeof ActionResponseSchema>

export const AlgorithmSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Available JSON Web Algorithms (JWA) as described in RFC 7518 available for this JWT implementation.',
  })

export type Algorithm = z.infer<typeof AlgorithmSchema>

export const AppleApplicationConfigurationSchema = z
  .object({
    bundleId: z.string().exactOptional(),
    buttonText: z.string().exactOptional(),
    keyId: z.uuid().exactOptional(),
    scope: z.string().exactOptional(),
    servicesId: z.string().exactOptional(),
    teamId: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type AppleApplicationConfiguration = z.infer<typeof AppleApplicationConfigurationSchema>

export const ProviderLambdaConfigurationSchema = z.object({ reconcileId: z.uuid().exactOptional() })

export type ProviderLambdaConfiguration = z.infer<typeof ProviderLambdaConfigurationSchema>

export const IdentityProviderLinkingStrategySchema = z
  .enum([
    'CreatePendingLink',
    'Disabled',
    'LinkAnonymously',
    'LinkByEmail',
    'LinkByEmailForExistingUser',
    'LinkByUsername',
    'LinkByUsernameForExistingUser',
    'Unsupported',
  ])
  .meta({ description: 'The IdP behavior when no user link has been made yet.' })

export type IdentityProviderLinkingStrategy = z.infer<typeof IdentityProviderLinkingStrategySchema>

export const IdentityProviderLimitUserLinkingPolicySchema = z
  .object({ maximumLinks: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: '' })

export type IdentityProviderLimitUserLinkingPolicy = z.infer<
  typeof IdentityProviderLimitUserLinkingPolicySchema
>

export const IdentityProviderTenantConfigurationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    limitUserLinkCount: IdentityProviderLimitUserLinkingPolicySchema.exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderTenantConfiguration = z.infer<
  typeof IdentityProviderTenantConfigurationSchema
>

export const IdentityProviderTypeSchema = z
  .enum([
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
  ])
  .meta({ description: '' })

export type IdentityProviderType = z.infer<typeof IdentityProviderTypeSchema>

export const AppleIdentityProviderSchema = z
  .object({
    bundleId: z.string().exactOptional(),
    buttonText: z.string().exactOptional(),
    keyId: z.uuid().exactOptional(),
    scope: z.string().exactOptional(),
    servicesId: z.string().exactOptional(),
    teamId: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), AppleApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type AppleIdentityProvider = z.infer<typeof AppleIdentityProviderSchema>

export const ApplicationAccessControlConfigurationSchema = z
  .object({ uiIPAccessControlListId: z.uuid().exactOptional() })
  .meta({ description: '' })

export type ApplicationAccessControlConfiguration = z.infer<
  typeof ApplicationAccessControlConfigurationSchema
>

export const AuthenticationTokenConfigurationSchema = z.object({
  enabled: z.boolean().exactOptional(),
})

export type AuthenticationTokenConfiguration = z.infer<
  typeof AuthenticationTokenConfigurationSchema
>

export const UsernameModerationSchema = z.object({
  applicationId: z.uuid().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type UsernameModeration = z.infer<typeof UsernameModerationSchema>

export const CleanSpeakConfigurationSchema = z
  .object({
    apiKey: z.string().exactOptional(),
    applicationIds: z.array(z.uuid()).exactOptional(),
    url: z.url().exactOptional(),
    usernameModeration: UsernameModerationSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'CleanSpeak configuration at the system and application level.' })

export type CleanSpeakConfiguration = z.infer<typeof CleanSpeakConfigurationSchema>

export const ApplicationEmailConfigurationSchema = z.object({
  emailUpdateEmailTemplateId: z.uuid().exactOptional(),
  emailVerificationEmailTemplateId: z.uuid().exactOptional(),
  emailVerifiedEmailTemplateId: z.uuid().exactOptional(),
  forgotPasswordEmailTemplateId: z.uuid().exactOptional(),
  loginIdInUseOnCreateEmailTemplateId: z.uuid().exactOptional(),
  loginIdInUseOnUpdateEmailTemplateId: z.uuid().exactOptional(),
  loginNewDeviceEmailTemplateId: z.uuid().exactOptional(),
  loginSuspiciousEmailTemplateId: z.uuid().exactOptional(),
  passwordResetSuccessEmailTemplateId: z.uuid().exactOptional(),
  passwordUpdateEmailTemplateId: z.uuid().exactOptional(),
  passwordlessEmailTemplateId: z.uuid().exactOptional(),
  setPasswordEmailTemplateId: z.uuid().exactOptional(),
  twoFactorMethodAddEmailTemplateId: z.uuid().exactOptional(),
  twoFactorMethodRemoveEmailTemplateId: z.uuid().exactOptional(),
})

export type ApplicationEmailConfiguration = z.infer<typeof ApplicationEmailConfigurationSchema>

export const ApplicationExternalIdentifierConfigurationSchema = z
  .object({ twoFactorTrustIdTimeToLiveInSeconds: z.int().exactOptional() })
  .meta({ description: '' })

export type ApplicationExternalIdentifierConfiguration = z.infer<
  typeof ApplicationExternalIdentifierConfigurationSchema
>

export const SelfServiceFormConfigurationSchema = z
  .object({ requireCurrentPasswordOnPasswordChange: z.boolean().exactOptional() })
  .meta({ description: '' })

export type SelfServiceFormConfiguration = z.infer<typeof SelfServiceFormConfigurationSchema>

export const ApplicationFormConfigurationSchema = z
  .object({
    adminRegistrationFormId: z.uuid().exactOptional(),
    selfServiceFormConfiguration: SelfServiceFormConfigurationSchema.exactOptional(),
    selfServiceFormId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type ApplicationFormConfiguration = z.infer<typeof ApplicationFormConfigurationSchema>

export const RefreshTokenExpirationPolicySchema = z
  .enum(['Fixed', 'SlidingWindow', 'SlidingWindowWithMaximumLifetime'])
  .meta({ description: '' })

export type RefreshTokenExpirationPolicy = z.infer<typeof RefreshTokenExpirationPolicySchema>

export const RefreshTokenOneTimeUseConfigurationSchema = z
  .object({ gracePeriodInSeconds: z.int().exactOptional() })
  .meta({
    description:
      'Refresh token one-time use configuration. This configuration is utilized when the usage policy is  configured for one-time use.',
  })

export type RefreshTokenOneTimeUseConfiguration = z.infer<
  typeof RefreshTokenOneTimeUseConfigurationSchema
>

export const RefreshTokenRevocationPolicySchema = z
  .object({
    onLoginPrevented: z.boolean().exactOptional(),
    onMultiFactorEnable: z.boolean().exactOptional(),
    onOneTimeTokenReuse: z.boolean().exactOptional(),
    onPasswordChanged: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type RefreshTokenRevocationPolicy = z.infer<typeof RefreshTokenRevocationPolicySchema>

export const RefreshTokenSlidingWindowConfigurationSchema = z
  .object({ maximumTimeToLiveInMinutes: z.int().exactOptional() })
  .meta({ description: '' })

export type RefreshTokenSlidingWindowConfiguration = z.infer<
  typeof RefreshTokenSlidingWindowConfigurationSchema
>

export const RefreshTokenUsagePolicySchema = z
  .enum(['Reusable', 'OneTimeUse'])
  .meta({ description: '' })

export type RefreshTokenUsagePolicy = z.infer<typeof RefreshTokenUsagePolicySchema>

export const JWTConfigurationSchema = z
  .object({
    accessTokenKeyId: z.uuid().exactOptional(),
    accessTokenVerificationKeyIds: z.array(z.uuid()).exactOptional(),
    idTokenKeyId: z.uuid().exactOptional(),
    idTokenVerificationKeyIds: z.array(z.uuid()).exactOptional(),
    refreshTokenExpirationPolicy: RefreshTokenExpirationPolicySchema.exactOptional(),
    refreshTokenOneTimeUseConfiguration: RefreshTokenOneTimeUseConfigurationSchema.exactOptional(),
    refreshTokenRevocationPolicy: RefreshTokenRevocationPolicySchema.exactOptional(),
    refreshTokenSlidingWindowConfiguration:
      RefreshTokenSlidingWindowConfigurationSchema.exactOptional(),
    refreshTokenTimeToLiveInMinutes: z.int().exactOptional(),
    refreshTokenUsagePolicy: RefreshTokenUsagePolicySchema.exactOptional(),
    timeToLiveInSeconds: z.int().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'JWT Configuration. A JWT Configuration for an Application may not be active if it is using the global configuration, the configuration  may be <code>enabled = false<code>.',
  })

export type JWTConfiguration = z.infer<typeof JWTConfigurationSchema>

export const LambdaConfigurationSchema = z.object({
  accessTokenPopulateId: z.uuid().exactOptional(),
  idTokenPopulateId: z.uuid().exactOptional(),
  multiFactorRequirementId: z.uuid().exactOptional(),
  samlv2PopulateId: z.uuid().exactOptional(),
  selfServiceRegistrationValidationId: z.uuid().exactOptional(),
  userinfoPopulateId: z.uuid().exactOptional(),
})

export type LambdaConfiguration = z.infer<typeof LambdaConfigurationSchema>

export const LoginConfigurationSchema = z.object({
  allowTokenRefresh: z.boolean().exactOptional(),
  generateRefreshTokens: z.boolean().exactOptional(),
  requireAuthentication: z.boolean().exactOptional(),
})

export type LoginConfiguration = z.infer<typeof LoginConfigurationSchema>

export const MultiFactorEmailTemplateSchema = z.object({ templateId: z.uuid().exactOptional() })

export type MultiFactorEmailTemplate = z.infer<typeof MultiFactorEmailTemplateSchema>

export const MultiFactorLoginPolicySchema = z
  .enum(['ChallengeOnHighRisk', 'ChallengeOnMediumRisk', 'Disabled', 'Enabled', 'Required'])
  .meta({ description: '' })

export type MultiFactorLoginPolicy = z.infer<typeof MultiFactorLoginPolicySchema>

export const MultiFactorSMSTemplateSchema = z.object({ templateId: z.uuid().exactOptional() })

export type MultiFactorSMSTemplate = z.infer<typeof MultiFactorSMSTemplateSchema>

export const ApplicationMultiFactorTrustPolicySchema = z
  .enum(['Any', 'This', 'None'])
  .meta({ description: '' })

export type ApplicationMultiFactorTrustPolicy = z.infer<
  typeof ApplicationMultiFactorTrustPolicySchema
>

export const MultiFactorVoiceTemplateSchema = z.object({ templateId: z.uuid().exactOptional() })

export type MultiFactorVoiceTemplate = z.infer<typeof MultiFactorVoiceTemplateSchema>

export const ApplicationMultiFactorConfigurationSchema = z
  .object({
    email: MultiFactorEmailTemplateSchema.exactOptional(),
    loginPolicy: MultiFactorLoginPolicySchema.exactOptional(),
    sms: MultiFactorSMSTemplateSchema.exactOptional(),
    trustPolicy: ApplicationMultiFactorTrustPolicySchema.exactOptional(),
    voice: MultiFactorVoiceTemplateSchema.exactOptional(),
  })
  .meta({ description: '' })

export type ApplicationMultiFactorConfiguration = z.infer<
  typeof ApplicationMultiFactorConfigurationSchema
>

export const Oauth2AuthorizedURLValidationPolicySchema = z
  .enum(['AllowWildcards', 'ExactMatch'])
  .meta({ description: '' })

export type Oauth2AuthorizedURLValidationPolicy = z.infer<
  typeof Oauth2AuthorizedURLValidationPolicySchema
>

export const ClientAuthenticationPolicySchema = z
  .enum(['Required', 'NotRequired', 'NotRequiredWhenUsingPKCE'])
  .meta({ description: '' })

export type ClientAuthenticationPolicy = z.infer<typeof ClientAuthenticationPolicySchema>

export const OAuthScopeConsentModeSchema = z
  .enum(['AlwaysPrompt', 'RememberDecision', 'NeverPrompt'])
  .meta({
    description:
      'Controls the policy for requesting user permission to grant access to requested scopes during an OAuth workflow  for a third-party application.',
  })

export type OAuthScopeConsentMode = z.infer<typeof OAuthScopeConsentModeSchema>

export const LogoutBehaviorSchema = z
  .enum(['RedirectOnly', 'AllApplications'])
  .meta({ description: '' })

export type LogoutBehavior = z.infer<typeof LogoutBehaviorSchema>

export const ProofKeyForCodeExchangePolicySchema = z
  .enum(['Required', 'NotRequired', 'NotRequiredWhenUsingClientAuthentication'])
  .meta({ description: '' })

export type ProofKeyForCodeExchangePolicy = z.infer<typeof ProofKeyForCodeExchangePolicySchema>

export const RequirableSchema = z
  .object({ required: z.boolean().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({
    description:
      'Something that can be required and thus also optional. This currently extends Enableable because anything that is  requiredoptional is almost always enableable as well.',
  })

export type Requirable = z.infer<typeof RequirableSchema>

export const ProvidedScopePolicySchema = z
  .object({
    address: RequirableSchema.exactOptional(),
    email: RequirableSchema.exactOptional(),
    phone: RequirableSchema.exactOptional(),
    profile: RequirableSchema.exactOptional(),
  })
  .meta({ description: 'The handling policy for scopes provided by FusionAuth' })

export type ProvidedScopePolicy = z.infer<typeof ProvidedScopePolicySchema>

export const OAuthApplicationRelationshipSchema = z
  .enum(['FirstParty', 'ThirdParty'])
  .meta({
    description:
      "The application's relationship to the authorization server. First-party applications will be granted implicit permission for requested scopes.  Third-party applications will use the {@link OAuthScopeConsentMode} policy.",
  })

export type OAuthApplicationRelationship = z.infer<typeof OAuthApplicationRelationshipSchema>

export const OAuthScopeHandlingPolicySchema = z
  .enum(['Compatibility', 'Strict'])
  .meta({
    description:
      'Controls the policy for whether OAuth workflows will more strictly adhere to the OAuth and OIDC specification  or run in backwards compatibility mode.',
  })

export type OAuthScopeHandlingPolicy = z.infer<typeof OAuthScopeHandlingPolicySchema>

export const UnknownScopePolicySchema = z
  .enum(['Allow', 'Remove', 'Reject'])
  .meta({ description: 'Policy for handling unknown OAuth scopes in the request' })

export type UnknownScopePolicy = z.infer<typeof UnknownScopePolicySchema>

export const OAuth2ConfigurationSchema = z
  .object({
    authorizedOriginURLs: z.array(z.url()).exactOptional(),
    authorizedRedirectURLs: z.array(z.url()).exactOptional(),
    authorizedResourceUris: z.array(z.url()).exactOptional(),
    authorizedURLValidationPolicy: Oauth2AuthorizedURLValidationPolicySchema.exactOptional(),
    clientAuthenticationPolicy: ClientAuthenticationPolicySchema.exactOptional(),
    clientId: z.string().exactOptional(),
    clientSecret: z.string().exactOptional(),
    consentMode: OAuthScopeConsentModeSchema.exactOptional(),
    debug: z.boolean().exactOptional(),
    deviceVerificationURL: z.url().exactOptional(),
    enabledGrants: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    generateRefreshTokens: z.boolean().exactOptional(),
    logoutBehavior: LogoutBehaviorSchema.exactOptional(),
    logoutURL: z.url().exactOptional(),
    proofKeyForCodeExchangePolicy: ProofKeyForCodeExchangePolicySchema.exactOptional(),
    providedScopePolicy: ProvidedScopePolicySchema.exactOptional(),
    relationship: OAuthApplicationRelationshipSchema.exactOptional(),
    requireClientAuthentication: z.boolean().exactOptional(),
    requireRegistration: z.boolean().exactOptional(),
    scopeHandlingPolicy: OAuthScopeHandlingPolicySchema.exactOptional(),
    unknownScopePolicy: UnknownScopePolicySchema.exactOptional(),
  })
  .meta({ description: '' })

export type OAuth2Configuration = z.infer<typeof OAuth2ConfigurationSchema>

export const PasswordlessStrategySchema = z
  .enum(['ClickableLink', 'FormField'])
  .meta({ description: '' })

export type PasswordlessStrategy = z.infer<typeof PasswordlessStrategySchema>

export const PasswordlessConfigurationSchema = z.object({
  emailLoginStrategy: PasswordlessStrategySchema.exactOptional(),
  phoneLoginStrategy: PasswordlessStrategySchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type PasswordlessConfiguration = z.infer<typeof PasswordlessConfigurationSchema>

export const ApplicationPhoneConfigurationSchema = z
  .object({
    forgotPasswordTemplateId: z.uuid().exactOptional(),
    identityUpdateTemplateId: z.uuid().exactOptional(),
    loginIdInUseOnCreateTemplateId: z.uuid().exactOptional(),
    loginIdInUseOnUpdateTemplateId: z.uuid().exactOptional(),
    loginNewDeviceTemplateId: z.uuid().exactOptional(),
    loginSuspiciousTemplateId: z.uuid().exactOptional(),
    passwordResetSuccessTemplateId: z.uuid().exactOptional(),
    passwordUpdateTemplateId: z.uuid().exactOptional(),
    passwordlessTemplateId: z.uuid().exactOptional(),
    setPasswordTemplateId: z.uuid().exactOptional(),
    twoFactorMethodAddTemplateId: z.uuid().exactOptional(),
    twoFactorMethodRemoveTemplateId: z.uuid().exactOptional(),
    verificationCompleteTemplateId: z.uuid().exactOptional(),
    verificationTemplateId: z.uuid().exactOptional(),
  })
  .meta({ description: 'Hold application phone configuration for template overrides.' })

export type ApplicationPhoneConfiguration = z.infer<typeof ApplicationPhoneConfigurationSchema>

export const LoginIdTypeSchema = z
  .enum(['email', 'phoneNumber', 'username'])
  .meta({ description: 'This is separate from IdentityType.' })

export type LoginIdType = z.infer<typeof LoginIdTypeSchema>

export const RegistrationTypeSchema = z.enum(['basic', 'advanced'])

export type RegistrationType = z.infer<typeof RegistrationTypeSchema>

export const RegistrationConfigurationSchema = z.object({
  birthDate: RequirableSchema.exactOptional(),
  completeRegistration: z.boolean().exactOptional(),
  confirmPassword: z.boolean().exactOptional(),
  firstName: RequirableSchema.exactOptional(),
  formId: z.uuid().exactOptional(),
  fullName: RequirableSchema.exactOptional(),
  lastName: RequirableSchema.exactOptional(),
  loginIdType: LoginIdTypeSchema.exactOptional(),
  middleName: RequirableSchema.exactOptional(),
  mobilePhone: RequirableSchema.exactOptional(),
  preferredLanguages: RequirableSchema.exactOptional(),
  type: RegistrationTypeSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type RegistrationConfiguration = z.infer<typeof RegistrationConfigurationSchema>

export const TimeBasedDeletePolicySchema = z
  .object({
    enabledInstant: ZonedDateTimeSchema.exactOptional(),
    numberOfDaysToRetain: z.int().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'A policy for deleting Users based upon some external criteria.' })

export type TimeBasedDeletePolicy = z.infer<typeof TimeBasedDeletePolicySchema>

export const ApplicationRegistrationDeletePolicySchema = z
  .object({ unverified: TimeBasedDeletePolicySchema.exactOptional() })
  .meta({ description: 'A Application-level policy for deleting Users.' })

export type ApplicationRegistrationDeletePolicy = z.infer<
  typeof ApplicationRegistrationDeletePolicySchema
>

export const ApplicationRoleSchema = z
  .object({
    description: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    isDefault: z.boolean().exactOptional(),
    isSuperRole: z.boolean().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'A role given to a user for a specific application.' })

export type ApplicationRole = z.infer<typeof ApplicationRoleSchema>

export const SAMLv2AssertionEncryptionConfigurationSchema = z.object({
  digestAlgorithm: z.string().exactOptional(),
  encryptionAlgorithm: z.string().exactOptional(),
  keyLocation: z.string().exactOptional(),
  keyTransportAlgorithm: z.string().exactOptional(),
  keyTransportEncryptionKeyId: z.uuid().exactOptional(),
  maskGenerationFunction: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type SAMLv2AssertionEncryptionConfiguration = z.infer<
  typeof SAMLv2AssertionEncryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedLoginConfigurationSchema = z
  .object({ nameIdFormat: z.string().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: 'IdP Initiated login configuration' })

export type SAMLv2IdPInitiatedLoginConfiguration = z.infer<
  typeof SAMLv2IdPInitiatedLoginConfigurationSchema
>

export const LoginHintConfigurationSchema = z
  .object({ parameterName: z.string().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: '' })

export type LoginHintConfiguration = z.infer<typeof LoginHintConfigurationSchema>

export const SAMLLogoutBehaviorSchema = z.enum(['AllParticipants', 'OnlyOriginator'])

export type SAMLLogoutBehavior = z.infer<typeof SAMLLogoutBehaviorSchema>

export const CanonicalizationMethodSchema = z
  .enum(['exclusive', 'exclusive_with_comments', 'inclusive', 'inclusive_with_comments'])
  .meta({
    description:
      'XML canonicalization method enumeration. This is used for the IdP and SP side of FusionAuth SAML.',
  })

export type CanonicalizationMethod = z.infer<typeof CanonicalizationMethodSchema>

export const SAMLv2SingleLogoutSchema = z.object({
  keyId: z.uuid().exactOptional(),
  url: z.url().exactOptional(),
  xmlSignatureC14nMethod: CanonicalizationMethodSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type SAMLv2SingleLogout = z.infer<typeof SAMLv2SingleLogoutSchema>

export const SAMLv2LogoutSchema = z.object({
  behavior: SAMLLogoutBehaviorSchema.exactOptional(),
  defaultVerificationKeyId: z.uuid().exactOptional(),
  keyId: z.uuid().exactOptional(),
  requireSignedRequests: z.boolean().exactOptional(),
  singleLogout: SAMLv2SingleLogoutSchema.exactOptional(),
  verificationKeyIds: z.array(z.uuid()).exactOptional(),
  xmlSignatureC14nMethod: CanonicalizationMethodSchema.exactOptional(),
})

export type SAMLv2Logout = z.infer<typeof SAMLv2LogoutSchema>

export const XMLSignatureLocationSchema = z.enum(['Assertion', 'Response'])

export type XMLSignatureLocation = z.infer<typeof XMLSignatureLocationSchema>

export const SAMLv2ConfigurationSchema = z.object({
  assertionEncryptionConfiguration: SAMLv2AssertionEncryptionConfigurationSchema.exactOptional(),
  audience: z.string().exactOptional(),
  authorizedRedirectURLs: z.array(z.url()).exactOptional(),
  debug: z.boolean().exactOptional(),
  defaultVerificationKeyId: z.uuid().exactOptional(),
  initiatedLogin: SAMLv2IdPInitiatedLoginConfigurationSchema.exactOptional(),
  issuer: z.string().exactOptional(),
  keyId: z.uuid().exactOptional(),
  loginHintConfiguration: LoginHintConfigurationSchema.exactOptional(),
  logout: SAMLv2LogoutSchema.exactOptional(),
  logoutURL: z.url().exactOptional(),
  requireSignedRequests: z.boolean().exactOptional(),
  verificationKeyIds: z.array(z.uuid()).exactOptional(),
  xmlSignatureC14nMethod: CanonicalizationMethodSchema.exactOptional(),
  xmlSignatureLocation: XMLSignatureLocationSchema.exactOptional(),
  callbackURL: z.url().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type SAMLv2Configuration = z.infer<typeof SAMLv2ConfigurationSchema>

export const ApplicationOAuthScopeSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    defaultConsentDetail: z.string().exactOptional(),
    defaultConsentMessage: z.string().exactOptional(),
    description: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    required: z.boolean().exactOptional(),
  })
  .meta({ description: 'A custom OAuth scope for a specific application.' })

export type ApplicationOAuthScope = z.infer<typeof ApplicationOAuthScopeSchema>

export const ObjectStateSchema = z
  .enum(['Active', 'Inactive', 'PendingDelete'])
  .meta({ description: '' })

export type ObjectState = z.infer<typeof ObjectStateSchema>

export const UniversalApplicationConfigurationSchema = z
  .object({ universal: z.boolean().exactOptional() })
  .meta({ description: '' })

export type UniversalApplicationConfiguration = z.infer<
  typeof UniversalApplicationConfigurationSchema
>

export const UnverifiedBehaviorSchema = z.enum(['Allow', 'Gated']).meta({ description: '' })

export type UnverifiedBehavior = z.infer<typeof UnverifiedBehaviorSchema>

export const RegistrationUnverifiedOptionsSchema = z
  .object({ behavior: UnverifiedBehaviorSchema.exactOptional() })
  .meta({ description: '' })

export type RegistrationUnverifiedOptions = z.infer<typeof RegistrationUnverifiedOptionsSchema>

export const VerificationStrategySchema = z
  .enum(['ClickableLink', 'FormField'])
  .meta({ description: '' })

export type VerificationStrategy = z.infer<typeof VerificationStrategySchema>

export const ApplicationWebAuthnWorkflowConfigurationSchema = z
  .object({ enabled: z.boolean().exactOptional() })
  .meta({ description: '' })

export type ApplicationWebAuthnWorkflowConfiguration = z.infer<
  typeof ApplicationWebAuthnWorkflowConfigurationSchema
>

export const ApplicationWebAuthnConfigurationSchema = z
  .object({
    bootstrapWorkflow: ApplicationWebAuthnWorkflowConfigurationSchema.exactOptional(),
    reauthenticationWorkflow: ApplicationWebAuthnWorkflowConfigurationSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'Application-level configuration for WebAuthn' })

export type ApplicationWebAuthnConfiguration = z.infer<
  typeof ApplicationWebAuthnConfigurationSchema
>

export const ApplicationSchema = z
  .object({
    accessControlConfiguration: ApplicationAccessControlConfigurationSchema.exactOptional(),
    active: z.boolean().exactOptional(),
    authenticationTokenConfiguration: AuthenticationTokenConfigurationSchema.exactOptional(),
    baseURL: z.url().exactOptional(),
    cleanSpeakConfiguration: CleanSpeakConfigurationSchema.exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    emailConfiguration: ApplicationEmailConfigurationSchema.exactOptional(),
    externalIdentifierConfiguration:
      ApplicationExternalIdentifierConfigurationSchema.exactOptional(),
    formConfiguration: ApplicationFormConfigurationSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    jwtConfiguration: JWTConfigurationSchema.exactOptional(),
    lambdaConfiguration: LambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    loginConfiguration: LoginConfigurationSchema.exactOptional(),
    multiFactorConfiguration: ApplicationMultiFactorConfigurationSchema.exactOptional(),
    name: z.string().exactOptional(),
    oauthConfiguration: OAuth2ConfigurationSchema.exactOptional(),
    passwordlessConfiguration: PasswordlessConfigurationSchema.exactOptional(),
    phoneConfiguration: ApplicationPhoneConfigurationSchema.exactOptional(),
    registrationConfiguration: RegistrationConfigurationSchema.exactOptional(),
    registrationDeletePolicy: ApplicationRegistrationDeletePolicySchema.exactOptional(),
    roles: z.array(ApplicationRoleSchema).exactOptional(),
    samlv2Configuration: SAMLv2ConfigurationSchema.exactOptional(),
    scopes: z.array(ApplicationOAuthScopeSchema).exactOptional(),
    state: ObjectStateSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    themeId: z.uuid().exactOptional(),
    universalConfiguration: UniversalApplicationConfigurationSchema.exactOptional(),
    unverified: RegistrationUnverifiedOptionsSchema.exactOptional(),
    verificationEmailTemplateId: z.uuid().exactOptional(),
    verificationStrategy: VerificationStrategySchema.exactOptional(),
    verifyRegistration: z.boolean().exactOptional(),
    webAuthnConfiguration: ApplicationWebAuthnConfigurationSchema.exactOptional(),
  })
  .meta({ description: '' })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationEventSchema = z
  .object({})
  .meta({ description: 'Events that are bound to applications.' })

export type ApplicationEvent = z.infer<typeof ApplicationEventSchema>

export const ApplicationOAuthScopeRequestSchema = z
  .object({ scope: ApplicationOAuthScopeSchema.exactOptional() })
  .meta({ description: 'The Application Scope API request object.' })

export type ApplicationOAuthScopeRequest = z.infer<typeof ApplicationOAuthScopeRequestSchema>

export const ApplicationOAuthScopeResponseSchema = z
  .object({ scope: ApplicationOAuthScopeSchema.exactOptional() })
  .meta({ description: 'The Application Scope API response.' })

export type ApplicationOAuthScopeResponse = z.infer<typeof ApplicationOAuthScopeResponseSchema>

export const ApplicationRequestSchema = z
  .object({
    application: ApplicationSchema.exactOptional(),
    role: ApplicationRoleSchema.exactOptional(),
    sourceApplicationId: z.uuid().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'The Application API request object.' })

export type ApplicationRequest = z.infer<typeof ApplicationRequestSchema>

export const ApplicationResponseSchema = z
  .object({
    application: ApplicationSchema.exactOptional(),
    applications: z.array(ApplicationSchema).exactOptional(),
    role: ApplicationRoleSchema.exactOptional(),
  })
  .meta({ description: 'The Application API response.' })

export type ApplicationResponse = z.infer<typeof ApplicationResponseSchema>

export const ApplicationSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    state: ObjectStateSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    universal: z.boolean().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Applications' })

export type ApplicationSearchCriteria = z.infer<typeof ApplicationSearchCriteriaSchema>

export const ApplicationSearchRequestSchema = z
  .object({
    search: ApplicationSearchCriteriaSchema.exactOptional(),
    expand: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Search request for Applications' })

export type ApplicationSearchRequest = z.infer<typeof ApplicationSearchRequestSchema>

export const ApplicationSearchResponseSchema = z
  .object({
    applications: z.array(ApplicationSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    expandable: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Application search response' })

export type ApplicationSearchResponse = z.infer<typeof ApplicationSearchResponseSchema>

export const AttachmentSchema = z
  .object({
    attachment: z.file().exactOptional(),
    mime: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'This class is a simple attachment with a byte array, name and MIME type.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttestationConveyancePreferenceSchema = z
  .enum(['none', 'indirect', 'direct', 'enterprise'])
  .meta({
    description:
      'Used to communicate whether and how authenticator attestation should be delivered to the Relying Party',
  })

export type AttestationConveyancePreference = z.infer<typeof AttestationConveyancePreferenceSchema>

export const AttestationTypeSchema = z
  .enum(['basic', 'self', 'attestationCa', 'anonymizationCa', 'none'])
  .meta({
    description:
      'Used to indicate what type of attestation was included in the authenticator response for a given WebAuthn credential at the time it was created',
  })

export type AttestationType = z.infer<typeof AttestationTypeSchema>

export const AuditLogSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    insertUser: z.string().exactOptional(),
    message: z.string().exactOptional(),
    newValue: z.object({}).exactOptional(),
    oldValue: z.object({}).exactOptional(),
    reason: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
  })
  .meta({ description: 'An audit log.' })

export type AuditLog = z.infer<typeof AuditLogSchema>

export const DeleteConfigurationSchema = z.object({
  numberOfDaysToRetain: z.int().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type DeleteConfiguration = z.infer<typeof DeleteConfigurationSchema>

export const AuditLogConfigurationSchema = z.object({
  delete: DeleteConfigurationSchema.exactOptional(),
})

export type AuditLogConfiguration = z.infer<typeof AuditLogConfigurationSchema>

export const EventTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Models the event types that FusionAuth produces.' })

export type EventType = z.infer<typeof EventTypeSchema>

export const AuditLogCreateEventSchema = z
  .object({
    auditLog: AuditLogSchema.exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Event to indicate an audit log was created.' })

export type AuditLogCreateEvent = z.infer<typeof AuditLogCreateEventSchema>

export const AuditLogSearchCriteriaSchema = z
  .object({
    end: ZonedDateTimeSchema.exactOptional(),
    message: z.string().exactOptional(),
    newValue: z.string().exactOptional(),
    oldValue: z.string().exactOptional(),
    reason: z.string().exactOptional(),
    start: ZonedDateTimeSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    user: z.string().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type AuditLogSearchCriteria = z.infer<typeof AuditLogSearchCriteriaSchema>

export const ZoneIdSchema = z
  .string()
  .regex(/^w+\/w+$/)
  .meta({ description: 'Timezone Identifier', examples: ['America/Denver'] })

export type ZoneId = z.infer<typeof ZoneIdSchema>

export const AuditLogExportRequestSchema = z
  .object({
    criteria: AuditLogSearchCriteriaSchema.exactOptional(),
    dateTimeSecondsFormat: z.string().exactOptional(),
    zoneId: ZoneIdSchema.exactOptional(),
  })
  .meta({ description: '' })

export type AuditLogExportRequest = z.infer<typeof AuditLogExportRequestSchema>

export const AuditLogRequestSchema = z
  .object({ auditLog: AuditLogSchema.exactOptional(), eventInfo: EventInfoSchema.exactOptional() })
  .meta({ description: '' })

export type AuditLogRequest = z.infer<typeof AuditLogRequestSchema>

export const AuditLogResponseSchema = z
  .object({ auditLog: AuditLogSchema.exactOptional() })
  .meta({ description: 'Audit log response.' })

export type AuditLogResponse = z.infer<typeof AuditLogResponseSchema>

export const AuditLogSearchRequestSchema = z
  .object({ search: AuditLogSearchCriteriaSchema.exactOptional() })
  .meta({ description: '' })

export type AuditLogSearchRequest = z.infer<typeof AuditLogSearchRequestSchema>

export const AuditLogSearchResponseSchema = z
  .object({
    auditLogs: z.array(AuditLogSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Audit log response.' })

export type AuditLogSearchResponse = z.infer<typeof AuditLogSearchResponseSchema>

export const AuthenticationThreatsSchema = z
  .enum([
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
  ])
  .meta({ description: '' })

export type AuthenticationThreats = z.infer<typeof AuthenticationThreatsSchema>

export const AuthenticatorAttachmentSchema = z
  .enum(['platform', 'crossPlatform'])
  .meta({
    description:
      'Describes the <a href="https:www.w3.orgTRwebauthn-2#authenticator-attachment-modality">authenticator attachment modality<a>.',
  })

export type AuthenticatorAttachment = z.infer<typeof AuthenticatorAttachmentSchema>

export const AuthenticatorAttachmentPreferenceSchema = z
  .enum(['any', 'platform', 'crossPlatform'])
  .meta({
    description:
      'Describes the authenticator attachment modality preference for a WebAuthn workflow. See {@link AuthenticatorAttachment}',
  })

export type AuthenticatorAttachmentPreference = z.infer<
  typeof AuthenticatorAttachmentPreferenceSchema
>

export const TOTPAlgorithmSchema = z.enum(['HmacSHA1', 'HmacSHA256', 'HmacSHA512'])

export type TOTPAlgorithm = z.infer<typeof TOTPAlgorithmSchema>

export const AuthenticatorConfigurationSchema = z
  .object({
    algorithm: TOTPAlgorithmSchema.exactOptional(),
    codeLength: z.int().exactOptional(),
    timeStep: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type AuthenticatorConfiguration = z.infer<typeof AuthenticatorConfigurationSchema>

export const ResidentKeyRequirementSchema = z
  .enum(['discouraged', 'preferred', 'required'])
  .meta({
    description:
      'Describes the Relying Party\'s requirements for <a href="https:www.w3.orgTRwebauthn-2#client-side-discoverable-credential">client-side  discoverable credentials<a> (formerly known as "resident keys")',
  })

export type ResidentKeyRequirement = z.infer<typeof ResidentKeyRequirementSchema>

export const UserVerificationRequirementSchema = z
  .enum(['required', 'preferred', 'discouraged'])
  .meta({
    description:
      'Used to express whether the Relying Party requires <a href="https:www.w3.orgTRwebauthn-2#user-verification">user verification<a> for the  current operation.',
  })

export type UserVerificationRequirement = z.infer<typeof UserVerificationRequirementSchema>

export const AuthenticatorSelectionCriteriaSchema = z
  .object({
    authenticatorAttachment: AuthenticatorAttachmentSchema.exactOptional(),
    requireResidentKey: z.boolean().exactOptional(),
    residentKey: ResidentKeyRequirementSchema.exactOptional(),
    userVerification: UserVerificationRequirementSchema.exactOptional(),
  })
  .meta({
    description:
      'Used by the Relying Party to specify their requirements for authenticator attributes. Fields use the deprecated "resident key" terminology to refer  to client-side discoverable credentials to maintain backwards compatibility with WebAuthn Level 1.',
  })

export type AuthenticatorSelectionCriteria = z.infer<typeof AuthenticatorSelectionCriteriaSchema>

export const ConnectorTypeSchema = z
  .enum(['FusionAuth', 'Generic', 'LDAP'])
  .meta({
    description:
      'The types of connectors. This enum is stored as an ordinal on the <code>identities<code> table, order must be maintained.',
  })

export type ConnectorType = z.infer<typeof ConnectorTypeSchema>

export const BaseConnectorConfigurationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: ConnectorTypeSchema.exactOptional(),
  })
  .meta({
    description:
      "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  })

export type BaseConnectorConfiguration = z.infer<typeof BaseConnectorConfigurationSchema>

export const SortSchema = z.enum(['asc', 'desc']).meta({ description: '' })

export type Sort = z.infer<typeof SortSchema>

export const SortFieldSchema = z
  .object({
    missing: z.string().exactOptional(),
    name: z.string().exactOptional(),
    order: SortSchema.exactOptional(),
  })
  .meta({ description: '' })

export type SortField = z.infer<typeof SortFieldSchema>

export const BaseElasticSearchCriteriaSchema = z
  .object({
    accurateTotal: z.boolean().exactOptional(),
    ids: z.array(z.uuid()).exactOptional(),
    nextResults: z.string().exactOptional(),
    query: z.string().exactOptional(),
    queryString: z.string().exactOptional(),
    sortFields: z.array(SortFieldSchema).exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type BaseElasticSearchCriteria = z.infer<typeof BaseElasticSearchCriteriaSchema>

export const EntityJWTConfigurationSchema = z
  .object({
    accessTokenKeyId: z.uuid().exactOptional(),
    accessTokenVerificationKeyIds: z.array(z.uuid()).exactOptional(),
    timeToLiveInSeconds: z.int().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'JWT Configuration for entities.' })

export type EntityJWTConfiguration = z.infer<typeof EntityJWTConfigurationSchema>

export const EntityTypePermissionSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    description: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    isDefault: z.boolean().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description:
      'Models a specific entity type permission. This permission can be granted to users or other entities.',
  })

export type EntityTypePermission = z.infer<typeof EntityTypePermissionSchema>

export const EntityTypeSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    jwtConfiguration: EntityJWTConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    permissions: z.array(EntityTypePermissionSchema).exactOptional(),
  })
  .meta({
    description:
      'Models an entity type that has a specific set of permissions. These are global objects and can be used across tenants.',
  })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const EntitySchema = z
  .object({
    actAsTokenExchangeClient: z.boolean().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    clientId: z.string().exactOptional(),
    clientSecret: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    parentId: z.uuid().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EntityTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Models an entity that a user can be granted permissions to. Or an entity that can be granted permissions to another entity.',
  })

export type Entity = z.infer<typeof EntitySchema>

export const BaseEntityEventSchema = z
  .object({
    entity: EntitySchema.exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Base class for all {@link Entity}-related events.' })

export type BaseEntityEvent = z.infer<typeof BaseEntityEventSchema>

export const BaseEventSchema = z
  .object({
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Base class for all FusionAuth events.' })

export type BaseEvent = z.infer<typeof BaseEventSchema>

export const BaseEventRequestSchema = z
  .object({ eventInfo: EventInfoSchema.exactOptional() })
  .meta({
    description:
      'Base class for requests that can contain event information. This event information is used when sending Webhooks or emails  during the transaction. The caller is responsible for ensuring that the event information is correct.',
  })

export type BaseEventRequest = z.infer<typeof BaseEventRequestSchema>

export const BaseExportRequestSchema = z
  .object({
    dateTimeSecondsFormat: z.string().exactOptional(),
    zoneId: ZoneIdSchema.exactOptional(),
  })
  .meta({ description: '' })

export type BaseExportRequest = z.infer<typeof BaseExportRequestSchema>

export const GroupSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    roles: z.record(z.string(), z.array(ApplicationRoleSchema)).exactOptional(),
    tenantId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type Group = z.infer<typeof GroupSchema>

export const BaseGroupEventSchema = z
  .object({
    group: GroupSchema.exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Base class for all {@link Group} and {@link GroupMember} events.' })

export type BaseGroupEvent = z.infer<typeof BaseGroupEventSchema>

export const BaseIdentityProviderApplicationConfigurationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type BaseIdentityProviderApplicationConfiguration = z.infer<
  typeof BaseIdentityProviderApplicationConfigurationSchema
>

export const DeviceInfoSchema = z
  .object({
    description: z.string().exactOptional(),
    lastAccessedAddress: z.string().exactOptional(),
    lastAccessedInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type DeviceInfo = z.infer<typeof DeviceInfoSchema>

export const MetaDataSchema = z.object({
  data: z.record(z.string(), z.object({})).exactOptional(),
  device: DeviceInfoSchema.exactOptional(),
  resources: z.array(z.url()).exactOptional(),
  scopes: z
    .array(z.any())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type MetaData = z.infer<typeof MetaDataSchema>

export const BaseLoginRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type BaseLoginRequest = z.infer<typeof BaseLoginRequestSchema>

export const MessengerTypeSchema = z.enum(['Generic', 'Kafka', 'Twilio']).meta({ description: '' })

export type MessengerType = z.infer<typeof MessengerTypeSchema>

export const BaseMessengerConfigurationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    messageTypes: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    transport: z.string().exactOptional(),
    type: MessengerTypeSchema.exactOptional(),
  })
  .meta({
    description:
      "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  })

export type BaseMessengerConfiguration = z.infer<typeof BaseMessengerConfigurationSchema>

export const BaseSearchCriteriaSchema = z
  .object({
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type BaseSearchCriteria = z.infer<typeof BaseSearchCriteriaSchema>

export const LocaleSchema = z
  .string()
  .meta({
    description:
      'A Locale object represents a specific geographical, political, or cultural region.',
    examples: ['en_US'],
  })

export type Locale = z.infer<typeof LocaleSchema>

export const LocalDateSchema = z
  .string()
  .regex(/^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$/)
  .meta({
    description: 'A date without a time-zone in the ISO-8601 calendar system, such as 2007-12-03.',
    examples: ['2007-12-03'],
  })

export type LocalDate = z.infer<typeof LocalDateSchema>

export const TwoFactorMethodSchema = z
  .object({
    authenticator: AuthenticatorConfigurationSchema.exactOptional(),
    email: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastUsed: z.boolean().exactOptional(),
    method: z.string().exactOptional(),
    mobilePhone: z.string().exactOptional(),
    name: z.string().exactOptional(),
    secret: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorMethod = z.infer<typeof TwoFactorMethodSchema>

export const UserTwoFactorConfigurationSchema = z
  .object({
    methods: z.array(TwoFactorMethodSchema).exactOptional(),
    recoveryCodes: z.array(z.string()).exactOptional(),
  })
  .meta({ description: '' })

export type UserTwoFactorConfiguration = z.infer<typeof UserTwoFactorConfigurationSchema>

export const GroupMemberSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    groupId: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: "A User's membership into a Group" })

export type GroupMember = z.infer<typeof GroupMemberSchema>

export const ContentStatusSchema = z
  .enum(['ACTIVE', 'PENDING', 'REJECTED'])
  .meta({ description: 'Status for content like usernames, profile attributes, etc.' })

export type ContentStatus = z.infer<typeof ContentStatusSchema>

export const UserRegistrationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    preferredLanguages: z.array(LocaleSchema).exactOptional(),
    tokens: z.record(z.string(), z.string()).exactOptional(),
    applicationId: z.uuid().exactOptional(),
    authenticationToken: z.string().exactOptional(),
    cleanSpeakId: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastLoginInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    roles: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    timezone: ZoneIdSchema.exactOptional(),
    username: z.string().exactOptional(),
    usernameStatus: ContentStatusSchema.exactOptional(),
    verified: z.boolean().exactOptional(),
    verifiedInstant: ZonedDateTimeSchema.exactOptional(),
  })
  .meta({ description: 'User registration information for a single application.' })

export type UserRegistration = z.infer<typeof UserRegistrationSchema>

export const IdentityTypeSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: 'Model identity types provided by FusionAuth.' })

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const IdentityVerifiedReasonSchema = z
  .enum([
    'Skipped',
    'Trusted',
    'Unverifiable',
    'Implicit',
    'Pending',
    'Completed',
    'Disabled',
    'Administrative',
    'Import',
  ])
  .meta({
    description: 'Models the reason that {@link UserIdentity#verified} was set to true or false.',
  })

export type IdentityVerifiedReason = z.infer<typeof IdentityVerifiedReasonSchema>

export const UserIdentitySchema = z
  .object({
    displayValue: z.string().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastLoginInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    moderationStatus: ContentStatusSchema.exactOptional(),
    primary: z.boolean().exactOptional(),
    type: IdentityTypeSchema.exactOptional(),
    value: z.string().exactOptional(),
    verified: z.boolean().exactOptional(),
    verifiedInstant: ZonedDateTimeSchema.exactOptional(),
    verifiedReason: IdentityVerifiedReasonSchema.exactOptional(),
  })
  .meta({ description: '' })

export type UserIdentity = z.infer<typeof UserIdentitySchema>

export const BreachedPasswordStatusSchema = z
  .enum(['None', 'ExactMatch', 'SubAddressMatch', 'PasswordOnly', 'CommonPassword'])
  .meta({ description: '' })

export type BreachedPasswordStatus = z.infer<typeof BreachedPasswordStatusSchema>

export const ChangePasswordReasonSchema = z
  .enum(['Administrative', 'Breached', 'Expired', 'Validation'])
  .meta({ description: '' })

export type ChangePasswordReason = z.infer<typeof ChangePasswordReasonSchema>

export const UserSchema = z
  .object({
    preferredLanguages: z.array(LocaleSchema).exactOptional(),
    active: z.boolean().exactOptional(),
    birthDate: LocalDateSchema.exactOptional(),
    cleanSpeakId: z.uuid().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    email: z.string().exactOptional(),
    expiry: ZonedDateTimeSchema.exactOptional(),
    firstName: z.string().exactOptional(),
    fullName: z.string().exactOptional(),
    imageUrl: z.url().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastName: z.string().exactOptional(),
    legacyIdentifier: z.string().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    middleName: z.string().exactOptional(),
    mobilePhone: z.string().exactOptional(),
    parentEmail: z.string().exactOptional(),
    phoneNumber: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    timezone: ZoneIdSchema.exactOptional(),
    twoFactor: UserTwoFactorConfigurationSchema.exactOptional(),
    memberships: z.array(GroupMemberSchema).exactOptional(),
    registrations: z.array(UserRegistrationSchema).exactOptional(),
    identities: z.array(UserIdentitySchema).exactOptional(),
    breachedPasswordLastCheckedInstant: ZonedDateTimeSchema.exactOptional(),
    breachedPasswordStatus: BreachedPasswordStatusSchema.exactOptional(),
    connectorId: z.uuid().exactOptional(),
    encryptionScheme: z.string().exactOptional(),
    factor: z.int().exactOptional(),
    id: z.uuid().exactOptional(),
    lastLoginInstant: ZonedDateTimeSchema.exactOptional(),
    password: z.string().exactOptional(),
    passwordChangeReason: ChangePasswordReasonSchema.exactOptional(),
    passwordChangeRequired: z.boolean().exactOptional(),
    passwordLastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    salt: z.string().exactOptional(),
    uniqueUsername: z.string().exactOptional(),
    username: z.string().exactOptional(),
    usernameStatus: ContentStatusSchema.exactOptional(),
    verified: z.boolean().exactOptional(),
    verifiedInstant: ZonedDateTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'The public, global view of a User. This object contains all global information about the user including birthdate, registration information  preferred languages, global attributes, etc.',
  })

export type User = z.infer<typeof UserSchema>

export const BaseUserEventSchema = z
  .object({
    user: UserSchema.exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Base class for all {@link User}-related events.' })

export type BaseUserEvent = z.infer<typeof BaseUserEventSchema>

export const BreachActionSchema = z.enum(['Off', 'RecordOnly', 'NotifyUser', 'RequireChange'])

export type BreachAction = z.infer<typeof BreachActionSchema>

export const BreachMatchModeSchema = z.enum(['Low', 'Medium', 'High'])

export type BreachMatchMode = z.infer<typeof BreachMatchModeSchema>

export const BreachedPasswordTenantMetricSchema = z
  .object({
    actionRequired: z.int().exactOptional(),
    matchedCommonPasswordCount: z.int().exactOptional(),
    matchedExactCount: z.int().exactOptional(),
    matchedPasswordCount: z.int().exactOptional(),
    matchedSubAddressCount: z.int().exactOptional(),
    passwordsCheckedCount: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type BreachedPasswordTenantMetric = z.infer<typeof BreachedPasswordTenantMetricSchema>

export const HTTPMethodSchema = z
  .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'OPTIONS', 'PATCH'])
  .meta({ description: '' })

export type HTTPMethod = z.infer<typeof HTTPMethodSchema>

export const CORSConfigurationSchema = z
  .object({
    allowCredentials: z.boolean().exactOptional(),
    allowedHeaders: z.array(z.string()).exactOptional(),
    allowedMethods: z.array(HTTPMethodSchema).exactOptional(),
    allowedOrigins: z.array(z.url()).exactOptional(),
    debug: z.boolean().exactOptional(),
    exposedHeaders: z.array(z.string()).exactOptional(),
    preflightMaxAgeInSeconds: z.int().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type CORSConfiguration = z.infer<typeof CORSConfigurationSchema>

export const CaptchaMethodSchema = z
  .enum(['GoogleRecaptchaV2', 'GoogleRecaptchaV3', 'HCaptcha', 'HCaptchaEnterprise'])
  .meta({ description: '' })

export type CaptchaMethod = z.infer<typeof CaptchaMethodSchema>

export const CertificateInformationSchema = z.object({
  issuer: z.string().exactOptional(),
  md5Fingerprint: z.string().exactOptional(),
  serialNumber: z.string().exactOptional(),
  sha1Fingerprint: z.string().exactOptional(),
  sha1Thumbprint: z.string().exactOptional(),
  sha256Fingerprint: z.string().exactOptional(),
  sha256Thumbprint: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  validFrom: ZonedDateTimeSchema.exactOptional(),
  validTo: ZonedDateTimeSchema.exactOptional(),
})

export type CertificateInformation = z.infer<typeof CertificateInformationSchema>

export const ChangePasswordRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    changePasswordId: z.string().exactOptional(),
    currentPassword: z.string().exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdTypes: z.array(z.string()).exactOptional(),
    password: z.string().exactOptional(),
    refreshToken: z.string().exactOptional(),
    trustChallenge: z.string().exactOptional(),
    trustToken: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'Change password request object.' })

export type ChangePasswordRequest = z.infer<typeof ChangePasswordRequestSchema>

export const ChangePasswordResponseSchema = z
  .object({
    oneTimePassword: z.string().exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
  })
  .meta({ description: 'Change password response object.' })

export type ChangePasswordResponse = z.infer<typeof ChangePasswordResponseSchema>

export const CimdClientRegistrationResourceOverrideSchema = z
  .object({
    providedScopePolicy: ProvidedScopePolicySchema.exactOptional(),
    scopes: z.array(ApplicationOAuthScopeSchema).exactOptional(),
  })
  .meta({
    description:
      'Application configuration overrides for one OAuth resource requested by a CIMD client registration.',
  })

export type CimdClientRegistrationResourceOverride = z.infer<
  typeof CimdClientRegistrationResourceOverrideSchema
>

export const CimdClientRegistrationStateSchema = z
  .enum(['Active', 'Grace', 'Expired'])
  .meta({
    description:
      'The computed lifecycle state of a {@link CimdClientRegistration}. Never persisted; derived at read time from  {@code cacheExpirationInstant} and {@code graceExpirationInstant}.',
  })

export type CimdClientRegistrationState = z.infer<typeof CimdClientRegistrationStateSchema>

export const CimdClientRegistrationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    cacheExpirationInstant: ZonedDateTimeSchema.exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    clientIdUrl: z.string().exactOptional(),
    clientName: z.string().exactOptional(),
    clientUri: z.string().exactOptional(),
    graceExpirationInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    jwtPopulateLambdaId: z.uuid().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    overridesByResource: z
      .record(z.string(), CimdClientRegistrationResourceOverrideSchema)
      .exactOptional(),
    redirectUris: z.array(z.string()).exactOptional(),
    tenantId: z.uuid().exactOptional(),
    state: CimdClientRegistrationStateSchema.exactOptional(),
  })
  .meta({
    description:
      'A CIMD (Client ID Metadata Document) client registration. Represents one concrete, fetched {@code client_id} URL registered against  a {@link CimdDomain}.',
  })

export type CimdClientRegistration = z.infer<typeof CimdClientRegistrationSchema>

export const CimdClientRegistrationDecisionSchema = z
  .enum(['ALLOW', 'DENY', 'REVOKE'])
  .meta({ description: 'The decision returned by a CIMD Client Registration lambda.' })

export type CimdClientRegistrationDecision = z.infer<typeof CimdClientRegistrationDecisionSchema>

export const CimdClientRegistrationResponseSchema = z
  .object({ registration: CimdClientRegistrationSchema.exactOptional() })
  .meta({ description: 'CIMD client registration API response object.' })

export type CimdClientRegistrationResponse = z.infer<typeof CimdClientRegistrationResponseSchema>

export const CimdClientRegistrationSearchCriteriaSchema = z
  .object({
    cimdDomainId: z.uuid().exactOptional(),
    clientId: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for CIMD client registrations.' })

export type CimdClientRegistrationSearchCriteria = z.infer<
  typeof CimdClientRegistrationSearchCriteriaSchema
>

export const CimdClientRegistrationSearchRequestSchema = z
  .object({ search: CimdClientRegistrationSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for CIMD client registrations.' })

export type CimdClientRegistrationSearchRequest = z.infer<
  typeof CimdClientRegistrationSearchRequestSchema
>

export const CimdClientRegistrationSearchResponseSchema = z
  .object({
    registrations: z.array(CimdClientRegistrationSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'CIMD client registration search response.' })

export type CimdClientRegistrationSearchResponse = z.infer<
  typeof CimdClientRegistrationSearchResponseSchema
>

export const CimdDomainOAuthScopeSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    defaultConsentDetail: z.string().exactOptional(),
    defaultConsentMessage: z.string().exactOptional(),
    description: z.string().exactOptional(),
    domainId: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    required: z.boolean().exactOptional(),
  })
  .meta({ description: 'A custom OAuth scope for a CIMD domain.' })

export type CimdDomainOAuthScope = z.infer<typeof CimdDomainOAuthScopeSchema>

export const CimdDomainSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    allowLocalhostRedirectUris: z.boolean().exactOptional(),
    authorizedResourceUris: z.array(z.url()).exactOptional(),
    consentMode: OAuthScopeConsentModeSchema.exactOptional(),
    debug: z.boolean().exactOptional(),
    domain: z.string().exactOptional(),
    gracePeriodInSeconds: z.int().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    jwtPopulateLambdaId: z.uuid().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    maxCacheTtlInSeconds: z.int().exactOptional(),
    name: z.string().exactOptional(),
    providedScopePolicy: ProvidedScopePolicySchema.exactOptional(),
    registrationLambdaId: z.uuid().exactOptional(),
    scopes: z.array(CimdDomainOAuthScopeSchema).exactOptional(),
    tenantId: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'A CIMD (Client ID Metadata Document) domain. Represents one trusted {@code client_id} domain (or the wildcard {@code } for open mode)  within a tenant.',
  })

export type CimdDomain = z.infer<typeof CimdDomainSchema>

export const CimdDomainOAuthScopeRequestSchema = z
  .object({ scope: CimdDomainOAuthScopeSchema.exactOptional() })
  .meta({ description: 'The CIMD domain OAuth scope API request object.' })

export type CimdDomainOAuthScopeRequest = z.infer<typeof CimdDomainOAuthScopeRequestSchema>

export const CimdDomainOAuthScopeResponseSchema = z
  .object({ scope: CimdDomainOAuthScopeSchema.exactOptional() })
  .meta({ description: 'The CIMD domain OAuth scope API response object.' })

export type CimdDomainOAuthScopeResponse = z.infer<typeof CimdDomainOAuthScopeResponseSchema>

export const CimdDomainRequestSchema = z
  .object({ domain: CimdDomainSchema.exactOptional() })
  .meta({ description: 'CIMD domain API request object.' })

export type CimdDomainRequest = z.infer<typeof CimdDomainRequestSchema>

export const CimdDomainResponseSchema = z
  .object({
    domain: CimdDomainSchema.exactOptional(),
    domains: z.array(CimdDomainSchema).exactOptional(),
  })
  .meta({ description: 'CIMD domain API response object.' })

export type CimdDomainResponse = z.infer<typeof CimdDomainResponseSchema>

export const CimdDomainSearchCriteriaSchema = z
  .object({
    domain: z.string().exactOptional(),
    name: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for CIMD domains.' })

export type CimdDomainSearchCriteria = z.infer<typeof CimdDomainSearchCriteriaSchema>

export const CimdDomainSearchRequestSchema = z
  .object({ search: CimdDomainSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for CIMD domains.' })

export type CimdDomainSearchRequest = z.infer<typeof CimdDomainSearchRequestSchema>

export const CimdDomainSearchResponseSchema = z
  .object({
    domains: z.array(CimdDomainSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'CIMD domain search response.' })

export type CimdDomainSearchResponse = z.infer<typeof CimdDomainSearchResponseSchema>

export const CimdRegistrationFailedReasonSchema = z
  .object({ code: z.string().exactOptional() })
  .meta({ description: 'Information about why a CIMD client registration failed.' })

export type CimdRegistrationFailedReason = z.infer<typeof CimdRegistrationFailedReasonSchema>

export const CimdRegistrationFailedEventSchema = z
  .object({
    cimdDomainId: z.uuid().exactOptional(),
    clientId: z.string().exactOptional(),
    reason: CimdRegistrationFailedReasonSchema.exactOptional(),
    resource: z.string().exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the CIMD Registration Failed Event.  <p>  This event is fired when a CIMD client registration fails. This event cannot be made transactional.',
  })

export type CimdRegistrationFailedEvent = z.infer<typeof CimdRegistrationFailedEventSchema>

export const CimdRegistrationFailedReasonCodeSchema = z
  .object({})
  .meta({ description: 'Reasons why a CIMD client registration failed.' })

export type CimdRegistrationFailedReasonCode = z.infer<
  typeof CimdRegistrationFailedReasonCodeSchema
>

export const CimdRegistrationSuccessEventSchema = z
  .object({
    cimdClientRegistrationId: z.uuid().exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    clientId: z.string().exactOptional(),
    clientName: z.string().exactOptional(),
    resource: z.string().exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the CIMD Registration Success Event.  <p>  This event is fired when a CIMD client registration succeeds. This event cannot be made transactional.',
  })

export type CimdRegistrationSuccessEvent = z.infer<typeof CimdRegistrationSuccessEventSchema>

export const ClientAuthenticationMethodSchema = z.enum([
  'none',
  'client_secret_basic',
  'client_secret_post',
])

export type ClientAuthenticationMethod = z.infer<typeof ClientAuthenticationMethodSchema>

export const ClientCredentialsAccessTokenIntrospectRequestSchema = z
  .object({ tenantId: z.string().exactOptional(), token: z.string().exactOptional() })
  .meta({
    description:
      'Contains the parameters used to introspect an access token that was obtained via the client credentials grant.',
  })

export type ClientCredentialsAccessTokenIntrospectRequest = z.infer<
  typeof ClientCredentialsAccessTokenIntrospectRequestSchema
>

export const ClientCredentialsGrantRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    grant_type: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    tenantId: z.string().exactOptional(),
  })
  .meta({
    description:
      'The request object to make a Client Credentials grant request to obtain an access token.',
  })

export type ClientCredentialsGrantRequest = z.infer<typeof ClientCredentialsGrantRequestSchema>

export const ClientMetadataSchema = z
  .object({
    clientId: z.string().exactOptional(),
    clientIdHost: z.string().exactOptional(),
    clientIdPath: z.string().exactOptional(),
    clientName: z.string().exactOptional(),
    clientUri: z.string().exactOptional(),
    clientUriHost: z.string().exactOptional(),
    clientUriPath: z.string().exactOptional(),
    redirectUris: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      "Represents the inbound lambda parameter 'clientMetadata' for CIMD Client Registration lambdas.",
  })

export type ClientMetadata = z.infer<typeof ClientMetadataSchema>

export const ClientRegistrationContextSchema = z
  .object({
    authenticationThreats: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
    resource: z.string().exactOptional(),
  })
  .meta({
    description:
      "Represents the inbound lambda parameter 'context' for CIMD Client Registration lambdas.",
  })

export type ClientRegistrationContext = z.infer<typeof ClientRegistrationContextSchema>

export const ClientRegistrationLambdaResultSchema = z
  .object({
    decision: CimdClientRegistrationDecisionSchema.exactOptional(),
    jwtPopulateLambdaId: z.uuid().exactOptional(),
    providedScopePolicy: ProvidedScopePolicySchema.exactOptional(),
    scopes: z.array(CimdDomainOAuthScopeSchema).exactOptional(),
    ttlInSeconds: z.int().exactOptional(),
  })
  .meta({
    description:
      "Represents the outbound parameter 'result' for CIMD Client Registration lambdas. The parameter is pre-populated with defaults from the CIMD Domain  configuration",
  })

export type ClientRegistrationLambdaResult = z.infer<typeof ClientRegistrationLambdaResultSchema>

export const ClientRiskSchema = z
  .object({ status: z.string().exactOptional() })
  .meta({
    description:
      "Represents the inbound lambda parameter 'clientRisk' inside the 'context' parameter for MFA Required lambdas.",
  })

export type ClientRisk = z.infer<typeof ClientRiskSchema>

export const ClientRiskConfigurationSchema = z
  .object({
    blocklistedIp: z.boolean().exactOptional(),
    botDetected: z.boolean().exactOptional(),
    dormantAccount: z.boolean().exactOptional(),
    dormantPassword: z.boolean().exactOptional(),
    impossibleTravel: z.boolean().exactOptional(),
    recentIdentityChange: z.boolean().exactOptional(),
    recentPasswordChange: z.boolean().exactOptional(),
    suspiciousUserAgent: z.boolean().exactOptional(),
    unrecognizedDevice: z.boolean().exactOptional(),
    untrustedDevice: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Flags to enable or disable specific risk signals that contribute to the composite client risk calculation.',
  })

export type ClientRiskConfiguration = z.infer<typeof ClientRiskConfigurationSchema>

export const ConnectorLambdaConfigurationSchema = z.object({
  reconcileId: z.uuid().exactOptional(),
})

export type ConnectorLambdaConfiguration = z.infer<typeof ConnectorLambdaConfigurationSchema>

export const ConnectorPolicySchema = z
  .object({
    connectorId: z.uuid().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    domains: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    migrate: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type ConnectorPolicy = z.infer<typeof ConnectorPolicySchema>

export const ConnectorRequestSchema = z
  .object({ connector: BaseConnectorConfigurationSchema.exactOptional() })
  .meta({ description: '' })

export type ConnectorRequest = z.infer<typeof ConnectorRequestSchema>

export const ConnectorResponseSchema = z
  .object({
    connector: BaseConnectorConfigurationSchema.exactOptional(),
    connectors: z.array(BaseConnectorConfigurationSchema).exactOptional(),
  })
  .meta({ description: '' })

export type ConnectorResponse = z.infer<typeof ConnectorResponseSchema>

export const LocalizedIntegersSchema = z
  .object({})
  .meta({ description: 'Models a set of localized Integers that can be stored as JSON.' })

export type LocalizedIntegers = z.infer<typeof LocalizedIntegersSchema>

export const EmailPlusSchema = z.object({
  emailTemplateId: z.uuid().exactOptional(),
  maximumTimeToSendEmailInHours: z.int().exactOptional(),
  minimumTimeToSendEmailInHours: z.int().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type EmailPlus = z.infer<typeof EmailPlusSchema>

export const ConsentSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    consentEmailTemplateId: z.uuid().exactOptional(),
    countryMinimumAgeForSelfConsent: LocalizedIntegersSchema.exactOptional(),
    defaultMinimumAgeForSelfConsent: z.int().exactOptional(),
    emailPlus: EmailPlusSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    multipleValuesAllowed: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    values: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Models a consent.' })

export type Consent = z.infer<typeof ConsentSchema>

export const ConsentRequestSchema = z
  .object({ consent: ConsentSchema.exactOptional() })
  .meta({ description: 'API request for User consent types.' })

export type ConsentRequest = z.infer<typeof ConsentRequestSchema>

export const ConsentResponseSchema = z
  .object({
    consent: ConsentSchema.exactOptional(),
    consents: z.array(ConsentSchema).exactOptional(),
  })
  .meta({ description: 'API response for consent.' })

export type ConsentResponse = z.infer<typeof ConsentResponseSchema>

export const ConsentSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Consents' })

export type ConsentSearchCriteria = z.infer<typeof ConsentSearchCriteriaSchema>

export const ConsentSearchRequestSchema = z
  .object({ search: ConsentSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Consents' })

export type ConsentSearchRequest = z.infer<typeof ConsentSearchRequestSchema>

export const ConsentSearchResponseSchema = z
  .object({
    consents: z.array(ConsentSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Consent search response' })

export type ConsentSearchResponse = z.infer<typeof ConsentSearchResponseSchema>

export const ConsentStatusSchema = z
  .enum(['Active', 'Revoked'])
  .meta({ description: 'Models a consent.' })

export type ConsentStatus = z.infer<typeof ConsentStatusSchema>

export const MultiFactorActionSchema = z
  .enum(['changePassword', 'login', 'stepUp'])
  .meta({
    description:
      'Communicate various actionscontexts in which multi-factor authentication can be used.',
  })

export type MultiFactorAction = z.infer<typeof MultiFactorActionSchema>

export const StartInstantSchema = z.object({
  applications: z.record(z.string(), ZonedDateTimeSchema).exactOptional(),
  tenant: ZonedDateTimeSchema.exactOptional(),
})

export type StartInstant = z.infer<typeof StartInstantSchema>

export const TrustSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    expirationInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.string().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    startInstants: StartInstantSchema.exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
    tenantId: z.uuid().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({
    description:
      "Represents the inbound lambda parameter 'mfaTrust' inside the 'context' parameter for MFA Required lambdas.",
  })

export type Trust = z.infer<typeof TrustSchema>

export const PoliciesSchema = z
  .object({
    applicationLoginPolicy: MultiFactorLoginPolicySchema.exactOptional(),
    applicationMultiFactorTrustPolicy: ApplicationMultiFactorTrustPolicySchema.exactOptional(),
    tenantLoginPolicy: MultiFactorLoginPolicySchema.exactOptional(),
  })
  .meta({
    description: "Represents the inbound lambda parameter 'policies' for MFA Required lambdas.",
  })

export type Policies = z.infer<typeof PoliciesSchema>

export const ContextSchema = z
  .object({
    accessToken: z.string().exactOptional(),
    action: MultiFactorActionSchema.exactOptional(),
    application: ApplicationSchema.exactOptional(),
    authenticationThreats: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    authenticationType: z.string().exactOptional(),
    clientRisk: ClientRiskSchema.exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
    mfaTrust: TrustSchema.exactOptional(),
    policies: PoliciesSchema.exactOptional(),
  })
  .meta({
    description: "Represents the inbound lambda parameter 'context' for MFA Required lambdas.",
  })

export type Context = z.infer<typeof ContextSchema>

export const CoseAlgorithmIdentifierSchema = z
  .enum(['ES256', 'ES384', 'ES512', 'RS256', 'RS384', 'RS512', 'PS256', 'PS384', 'PS512'])
  .meta({
    description:
      'A number identifying a cryptographic algorithm. Values should be registered with the <a  href="https:www.iana.orgassignmentscosecose.xhtml#algorithms">IANA COSE Algorithms registry<a>',
  })

export type CoseAlgorithmIdentifier = z.infer<typeof CoseAlgorithmIdentifierSchema>

export const CoseEllipticCurveSchema = z
  .enum(['Reserved', 'P256', 'P384', 'P521', 'X25519', 'X448', 'Ed25519', 'Ed448', 'Secp256k1'])
  .meta({
    description:
      'COSE Elliptic Curve identifier to determine which elliptic curve to use with a given key',
  })

export type CoseEllipticCurve = z.infer<typeof CoseEllipticCurveSchema>

export const CoseKeyTypeSchema = z
  .enum(['Reserved', 'OKP', 'EC2', 'RSA', 'Symmetric'])
  .meta({ description: 'COSE key type' })

export type CoseKeyType = z.infer<typeof CoseKeyTypeSchema>

export const CountSchema = z
  .object({ count: z.int().exactOptional(), interval: z.int().exactOptional() })
  .meta({ description: '' })

export type Count = z.infer<typeof CountSchema>

export const CredentialPropertiesOutputSchema = z
  .object({ rk: z.boolean().exactOptional() })
  .meta({ description: 'Contains the output for the {@code credProps} extension' })

export type CredentialPropertiesOutput = z.infer<typeof CredentialPropertiesOutputSchema>

export const DailyActiveUserReportResponseSchema = z
  .object({
    dailyActiveUsers: z.array(CountSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Response for the daily active user report.' })

export type DailyActiveUserReportResponse = z.infer<typeof DailyActiveUserReportResponseSchema>

export const DenialSchema = z.object({
  error_code: z.string().exactOptional(),
  error_description: z.string().exactOptional(),
})

export type Denial = z.infer<typeof DenialSchema>

export const DeviceApprovalRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    token: z.string().exactOptional(),
    user_code: z.string().exactOptional(),
  })
  .meta({ description: 'The request object to approve a device grant.' })

export type DeviceApprovalRequest = z.infer<typeof DeviceApprovalRequestSchema>

export const IdentityProviderLinkSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    displayName: z.string().exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    identityProviderName: z.string().exactOptional(),
    identityProviderType: IdentityProviderTypeSchema.exactOptional(),
    identityProviderUserId: z.string().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastLoginInstant: ZonedDateTimeSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    token: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderLink = z.infer<typeof IdentityProviderLinkSchema>

export const DeviceApprovalResponseSchema = z
  .object({
    deviceGrantStatus: z.string().exactOptional(),
    deviceInfo: DeviceInfoSchema.exactOptional(),
    identityProviderLink: IdentityProviderLinkSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type DeviceApprovalResponse = z.infer<typeof DeviceApprovalResponseSchema>

export const DeviceAuthorizationRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type DeviceAuthorizationRequest = z.infer<typeof DeviceAuthorizationRequestSchema>

export const DeviceResponseSchema = z
  .object({
    device_code: z.string().exactOptional(),
    expires_in: z.int().exactOptional(),
    interval: z.int().exactOptional(),
    user_code: z.string().exactOptional(),
    verification_uri: z.url().exactOptional(),
    verification_uri_complete: z.url().exactOptional(),
  })
  .meta({ description: '' })

export type DeviceResponse = z.infer<typeof DeviceResponseSchema>

export const DeviceTypeSchema = z.enum([
  'BROWSER',
  'DESKTOP',
  'LAPTOP',
  'MOBILE',
  'OTHER',
  'SERVER',
  'TABLET',
  'TV',
  'UNKNOWN',
])

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const PendingIdPLinkSchema = z
  .object({
    displayName: z.string().exactOptional(),
    email: z.string().exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    identityProviderLinks: z.array(IdentityProviderLinkSchema).exactOptional(),
    identityProviderName: z.string().exactOptional(),
    identityProviderTenantConfiguration: IdentityProviderTenantConfigurationSchema.exactOptional(),
    identityProviderType: IdentityProviderTypeSchema.exactOptional(),
    identityProviderUserId: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type PendingIdPLink = z.infer<typeof PendingIdPLinkSchema>

export const DeviceUserCodeResponseSchema = z
  .object({
    client_id: z.string().exactOptional(),
    deviceInfo: DeviceInfoSchema.exactOptional(),
    expires_in: z.int().exactOptional(),
    pendingIdPLink: PendingIdPLinkSchema.exactOptional(),
    scope: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    user_code: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type DeviceUserCodeResponse = z.infer<typeof DeviceUserCodeResponseSchema>

export const DisplayableRawLoginSchema = z
  .object({
    applicationName: z.string().exactOptional(),
    location: LocationSchema.exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdType: IdentityTypeSchema.exactOptional(),
    applicationId: z.uuid().exactOptional(),
    instant: ZonedDateTimeSchema.exactOptional(),
    ipAddress: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: 'A displayable raw login that includes application name and user loginId.' })

export type DisplayableRawLogin = z.infer<typeof DisplayableRawLoginSchema>

export const DomainBasedIdentityProviderSchema = z
  .object({})
  .meta({ description: 'Interface for all identity providers that can be domain based.' })

export type DomainBasedIdentityProvider = z.infer<typeof DomainBasedIdentityProviderSchema>

export const EmailAddressSchema = z
  .object({ address: z.string().exactOptional(), display: z.string().exactOptional() })
  .meta({ description: 'An email address.' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const EmailSchema = z
  .object({
    attachments: z.array(AttachmentSchema).exactOptional(),
    bcc: z.array(EmailAddressSchema).exactOptional(),
    cc: z.array(EmailAddressSchema).exactOptional(),
    from: EmailAddressSchema.exactOptional(),
    html: z.string().exactOptional(),
    replyTo: EmailAddressSchema.exactOptional(),
    subject: z.string().exactOptional(),
    text: z.string().exactOptional(),
    to: z.array(EmailAddressSchema).exactOptional(),
  })
  .meta({ description: 'This class is an abstraction of a simple email message.' })

export type Email = z.infer<typeof EmailSchema>

export const EmailHeaderSchema = z
  .object({ name: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({ description: '' })

export type EmailHeader = z.infer<typeof EmailHeaderSchema>

export const EmailSecurityTypeSchema = z.enum(['NONE', 'SSL', 'TLS'])

export type EmailSecurityType = z.infer<typeof EmailSecurityTypeSchema>

export const EmailUnverifiedOptionsSchema = z
  .object({
    allowEmailChangeWhenGated: z.boolean().exactOptional(),
    behavior: UnverifiedBehaviorSchema.exactOptional(),
  })
  .meta({ description: '' })

export type EmailUnverifiedOptions = z.infer<typeof EmailUnverifiedOptionsSchema>

export const EmailConfigurationSchema = z
  .object({
    additionalHeaders: z.array(EmailHeaderSchema).exactOptional(),
    adminTwoFactorMethodRemoveEmailTemplateId: z.uuid().exactOptional(),
    debug: z.boolean().exactOptional(),
    defaultFromEmail: z.string().exactOptional(),
    defaultFromName: z.string().exactOptional(),
    emailUpdateEmailTemplateId: z.uuid().exactOptional(),
    emailVerifiedEmailTemplateId: z.uuid().exactOptional(),
    forgotPasswordEmailTemplateId: z.uuid().exactOptional(),
    host: z.string().exactOptional(),
    implicitEmailVerificationAllowed: z.boolean().exactOptional(),
    loginIdInUseOnCreateEmailTemplateId: z.uuid().exactOptional(),
    loginIdInUseOnUpdateEmailTemplateId: z.uuid().exactOptional(),
    loginNewDeviceEmailTemplateId: z.uuid().exactOptional(),
    loginSuspiciousEmailTemplateId: z.uuid().exactOptional(),
    password: z.string().exactOptional(),
    passwordResetSuccessEmailTemplateId: z.uuid().exactOptional(),
    passwordUpdateEmailTemplateId: z.uuid().exactOptional(),
    passwordlessEmailTemplateId: z.uuid().exactOptional(),
    port: z.int().exactOptional(),
    properties: z.string().exactOptional(),
    security: EmailSecurityTypeSchema.exactOptional(),
    setPasswordEmailTemplateId: z.uuid().exactOptional(),
    twoFactorMethodAddEmailTemplateId: z.uuid().exactOptional(),
    twoFactorMethodRemoveEmailTemplateId: z.uuid().exactOptional(),
    unverified: EmailUnverifiedOptionsSchema.exactOptional(),
    username: z.string().exactOptional(),
    verificationEmailTemplateId: z.uuid().exactOptional(),
    verificationStrategy: VerificationStrategySchema.exactOptional(),
    verifyEmail: z.boolean().exactOptional(),
    verifyEmailWhenChanged: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type EmailConfiguration = z.infer<typeof EmailConfigurationSchema>

export const LocalizedStringsSchema = z
  .object({})
  .meta({ description: 'Models a set of localized Strings that can be stored as JSON.' })

export type LocalizedStrings = z.infer<typeof LocalizedStringsSchema>

export const EmailTemplateSchema = z
  .object({
    defaultFromName: z.string().exactOptional(),
    defaultHtmlTemplate: z.string().exactOptional(),
    defaultSubject: z.string().exactOptional(),
    defaultTextTemplate: z.string().exactOptional(),
    fromEmail: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    localizedFromNames: LocalizedStringsSchema.exactOptional(),
    localizedHtmlTemplates: LocalizedStringsSchema.exactOptional(),
    localizedSubjects: LocalizedStringsSchema.exactOptional(),
    localizedTextTemplates: LocalizedStringsSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'Stores an email template used to send emails to users.' })

export type EmailTemplate = z.infer<typeof EmailTemplateSchema>

export const EmailTemplateErrorsSchema = z.object({
  parseErrors: z.record(z.string(), z.string()).exactOptional(),
  renderErrors: z.record(z.string(), z.string()).exactOptional(),
})

export type EmailTemplateErrors = z.infer<typeof EmailTemplateErrorsSchema>

export const EmailTemplateRequestSchema = z
  .object({ emailTemplate: EmailTemplateSchema.exactOptional() })
  .meta({ description: 'Email template request.' })

export type EmailTemplateRequest = z.infer<typeof EmailTemplateRequestSchema>

export const EmailTemplateResponseSchema = z
  .object({
    emailTemplate: EmailTemplateSchema.exactOptional(),
    emailTemplates: z.array(EmailTemplateSchema).exactOptional(),
  })
  .meta({ description: 'Email template response.' })

export type EmailTemplateResponse = z.infer<typeof EmailTemplateResponseSchema>

export const EmailTemplateSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Email templates' })

export type EmailTemplateSearchCriteria = z.infer<typeof EmailTemplateSearchCriteriaSchema>

export const EmailTemplateSearchRequestSchema = z
  .object({ search: EmailTemplateSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for email templates' })

export type EmailTemplateSearchRequest = z.infer<typeof EmailTemplateSearchRequestSchema>

export const EmailTemplateSearchResponseSchema = z
  .object({
    emailTemplates: z.array(EmailTemplateSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Email template search response' })

export type EmailTemplateSearchResponse = z.infer<typeof EmailTemplateSearchResponseSchema>

export const EnableableSchema = z
  .object({ enabled: z.boolean().exactOptional() })
  .meta({ description: 'Something that can be enabled and thus also disabled.' })

export type Enableable = z.infer<typeof EnableableSchema>

export const EntityCreateCompleteEventSchema = z
  .object({ entity: EntitySchema.exactOptional() })
  .meta({
    description:
      'Models the Entity Create Complete Event.  <p>  This is different than the entity.create event in that it will be sent after the entity has been created. This event cannot be made  transactional.',
  })

export type EntityCreateCompleteEvent = z.infer<typeof EntityCreateCompleteEventSchema>

export const EntityCreateEventSchema = z
  .object({ entity: EntitySchema.exactOptional() })
  .meta({ description: 'Models the Entity Create Event.' })

export type EntityCreateEvent = z.infer<typeof EntityCreateEventSchema>

export const EntityDeleteCompleteEventSchema = z
  .object({ entity: EntitySchema.exactOptional() })
  .meta({
    description:
      'Models the Entity Delete Complete Event.  <p>  This is different than the entity.delete event in that it will be sent after the entity has been deleted. This event cannot be made  transactional.',
  })

export type EntityDeleteCompleteEvent = z.infer<typeof EntityDeleteCompleteEventSchema>

export const EntityDeleteEventSchema = z
  .object({ entity: EntitySchema.exactOptional() })
  .meta({ description: 'Models the Entity Delete Event.' })

export type EntityDeleteEvent = z.infer<typeof EntityDeleteEventSchema>

export const EntityGrantSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    entity: EntitySchema.exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    permissions: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    recipientEntityId: z.uuid().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: 'A grant for an entity to a user or another entity.' })

export type EntityGrant = z.infer<typeof EntityGrantSchema>

export const EntityGrantRequestSchema = z
  .object({ grant: EntityGrantSchema.exactOptional() })
  .meta({ description: 'Entity grant API request object.' })

export type EntityGrantRequest = z.infer<typeof EntityGrantRequestSchema>

export const EntityGrantResponseSchema = z
  .object({
    grants: z.array(EntityGrantSchema).exactOptional(),
    grant: EntityGrantSchema.exactOptional(),
  })
  .meta({ description: 'Entity grant API response object.' })

export type EntityGrantResponse = z.infer<typeof EntityGrantResponseSchema>

export const EntityGrantSearchCriteriaSchema = z
  .object({
    entityId: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for entity grants.' })

export type EntityGrantSearchCriteria = z.infer<typeof EntityGrantSearchCriteriaSchema>

export const EntityGrantSearchRequestSchema = z
  .object({ search: EntityGrantSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for entity grants.' })

export type EntityGrantSearchRequest = z.infer<typeof EntityGrantSearchRequestSchema>

export const EntityGrantSearchResponseSchema = z
  .object({
    grants: z.array(EntityGrantSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Search request for entity grants.' })

export type EntityGrantSearchResponse = z.infer<typeof EntityGrantSearchResponseSchema>

export const EntityRequestSchema = z
  .object({ entity: EntitySchema.exactOptional() })
  .meta({ description: 'Entity API request object.' })

export type EntityRequest = z.infer<typeof EntityRequestSchema>

export const EntityResponseSchema = z
  .object({ entity: EntitySchema.exactOptional() })
  .meta({ description: 'Entity API response object.' })

export type EntityResponse = z.infer<typeof EntityResponseSchema>

export const EntitySearchCriteriaSchema = z
  .object({
    accurateTotal: z.boolean().exactOptional(),
    ids: z.array(z.uuid()).exactOptional(),
    nextResults: z.string().exactOptional(),
    query: z.string().exactOptional(),
    queryString: z.string().exactOptional(),
    sortFields: z.array(SortFieldSchema).exactOptional(),
  })
  .meta({
    description:
      'This class is the entity query. It provides a build pattern as well as public fields for use on forms and in actions.',
  })

export type EntitySearchCriteria = z.infer<typeof EntitySearchCriteriaSchema>

export const EntitySearchRequestSchema = z
  .object({ search: EntitySearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for entities' })

export type EntitySearchRequest = z.infer<typeof EntitySearchRequestSchema>

export const EntitySearchResponseSchema = z
  .object({
    entities: z.array(EntitySchema).exactOptional(),
    nextResults: z.string().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Search request for entities' })

export type EntitySearchResponse = z.infer<typeof EntitySearchResponseSchema>

export const EntityTypeRequestSchema = z
  .object({
    entityType: EntityTypeSchema.exactOptional(),
    permission: EntityTypePermissionSchema.exactOptional(),
  })
  .meta({ description: 'Entity Type API request object.' })

export type EntityTypeRequest = z.infer<typeof EntityTypeRequestSchema>

export const EntityTypeResponseSchema = z
  .object({
    entityType: EntityTypeSchema.exactOptional(),
    entityTypes: z.array(EntityTypeSchema).exactOptional(),
    permission: EntityTypePermissionSchema.exactOptional(),
  })
  .meta({ description: 'Entity Type API response object.' })

export type EntityTypeResponse = z.infer<typeof EntityTypeResponseSchema>

export const EntityTypeSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for entity types.' })

export type EntityTypeSearchCriteria = z.infer<typeof EntityTypeSearchCriteriaSchema>

export const EntityTypeSearchRequestSchema = z
  .object({ search: EntityTypeSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for entity types.' })

export type EntityTypeSearchRequest = z.infer<typeof EntityTypeSearchRequestSchema>

export const EntityTypeSearchResponseSchema = z
  .object({
    entityTypes: z.array(EntityTypeSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Search response for entity types.' })

export type EntityTypeSearchResponse = z.infer<typeof EntityTypeSearchResponseSchema>

export const EntityUpdateCompleteEventSchema = z
  .object({ original: EntitySchema.exactOptional(), entity: EntitySchema.exactOptional() })
  .meta({
    description:
      'Models the Entity Update Complete Event.  <p>  This is different than the entity.update event in that it will be sent after the entity has been updated. This event cannot be made  transactional.',
  })

export type EntityUpdateCompleteEvent = z.infer<typeof EntityUpdateCompleteEventSchema>

export const EntityUpdateEventSchema = z
  .object({ original: EntitySchema.exactOptional(), entity: EntitySchema.exactOptional() })
  .meta({ description: 'Models the Entity Update Event.' })

export type EntityUpdateEvent = z.infer<typeof EntityUpdateEventSchema>

export const EpicGamesApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type EpicGamesApplicationConfiguration = z.infer<
  typeof EpicGamesApplicationConfigurationSchema
>

export const EpicGamesIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), EpicGamesApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Epic gaming login provider.' })

export type EpicGamesIdentityProvider = z.infer<typeof EpicGamesIdentityProviderSchema>

export const ErrorSchema = z
  .object({
    code: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ description: 'Defines an error.' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z
  .object({
    fieldErrors: z.record(z.string(), z.array(ErrorSchema)).exactOptional(),
    generalErrors: z.array(ErrorSchema).exactOptional(),
  })
  .meta({
    description:
      'Standard error domain object that can also be used as the response from an API call.',
  })

export type Errors = z.infer<typeof ErrorsSchema>

export const TransactionTypeSchema = z
  .enum(['None', 'Any', 'SimpleMajority', 'SuperMajority', 'AbsoluteMajority'])
  .meta({
    description: 'The transaction types for Webhooks and other event systems within FusionAuth.',
  })

export type TransactionType = z.infer<typeof TransactionTypeSchema>

export const EventConfigurationDataSchema = z.object({
  transactionType: TransactionTypeSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type EventConfigurationData = z.infer<typeof EventConfigurationDataSchema>

export const EventConfigurationSchema = z
  .object({ events: z.record(z.string(), EventConfigurationDataSchema).exactOptional() })
  .meta({ description: '' })

export type EventConfiguration = z.infer<typeof EventConfigurationSchema>

export const EventLogTypeSchema = z
  .enum(['Information', 'Debug', 'Error'])
  .meta({ description: 'Event Log Type' })

export type EventLogType = z.infer<typeof EventLogTypeSchema>

export const EventLogSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    message: z.string().exactOptional(),
    type: EventLogTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Event log used internally by FusionAuth to help developers debug hooks, Webhooks, email templates, etc.',
  })

export type EventLog = z.infer<typeof EventLogSchema>

export const EventLogConfigurationSchema = z.object({ numberToRetain: z.int().exactOptional() })

export type EventLogConfiguration = z.infer<typeof EventLogConfigurationSchema>

export const EventLogCreateEventSchema = z
  .object({
    eventLog: EventLogSchema.exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'An Event "event" to indicate an event log was created.' })

export type EventLogCreateEvent = z.infer<typeof EventLogCreateEventSchema>

export const EventLogResponseSchema = z
  .object({ eventLog: EventLogSchema.exactOptional() })
  .meta({ description: 'Event log response.' })

export type EventLogResponse = z.infer<typeof EventLogResponseSchema>

export const EventLogSearchCriteriaSchema = z
  .object({
    end: ZonedDateTimeSchema.exactOptional(),
    message: z.string().exactOptional(),
    start: ZonedDateTimeSchema.exactOptional(),
    type: EventLogTypeSchema.exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for the event log.' })

export type EventLogSearchCriteria = z.infer<typeof EventLogSearchCriteriaSchema>

export const EventLogSearchRequestSchema = z
  .object({ search: EventLogSearchCriteriaSchema.exactOptional() })
  .meta({ description: '' })

export type EventLogSearchRequest = z.infer<typeof EventLogSearchRequestSchema>

export const EventLogSearchResponseSchema = z
  .object({
    eventLogs: z.array(EventLogSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Event log response.' })

export type EventLogSearchResponse = z.infer<typeof EventLogSearchResponseSchema>

export const EventRequestSchema = z
  .object({ event: BaseEventSchema.exactOptional() })
  .meta({
    description:
      'Container for the event information. This is the JSON that is sent from FusionAuth to webhooks.',
  })

export type EventRequest = z.infer<typeof EventRequestSchema>

export const ExistingUserStrategySchema = z
  .enum(['mustExist', 'mustNotExist'])
  .meta({
    description:
      'Represent the various statesexpectations of a user in the context of starting verification',
  })

export type ExistingUserStrategy = z.infer<typeof ExistingUserStrategySchema>

export const ExpandableRequestSchema = z
  .object({ expand: z.array(z.string()).exactOptional() })
  .meta({ description: 'An expandable API request.' })

export type ExpandableRequest = z.infer<typeof ExpandableRequestSchema>

export const ExpandableResponseSchema = z
  .object({ expandable: z.array(z.string()).exactOptional() })
  .meta({ description: 'An expandable API response.' })

export type ExpandableResponse = z.infer<typeof ExpandableResponseSchema>

export const ExpiryUnitSchema = z
  .enum(['MINUTES', 'HOURS', 'DAYS', 'WEEKS', 'MONTHS', 'YEARS'])
  .meta({ description: '' })

export type ExpiryUnit = z.infer<typeof ExpiryUnitSchema>

export const SecureGeneratorTypeSchema = z
  .enum(['randomDigits', 'randomBytes', 'randomAlpha', 'randomAlphaNumeric'])
  .meta({ description: '' })

export type SecureGeneratorType = z.infer<typeof SecureGeneratorTypeSchema>

export const SecureGeneratorConfigurationSchema = z
  .object({ length: z.int().exactOptional(), type: SecureGeneratorTypeSchema.exactOptional() })
  .meta({ description: '' })

export type SecureGeneratorConfiguration = z.infer<typeof SecureGeneratorConfigurationSchema>

export const ExternalIdentifierConfigurationSchema = z
  .object({
    authorizationGrantIdTimeToLiveInSeconds: z.int().exactOptional(),
    changePasswordIdGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    changePasswordIdTimeToLiveInSeconds: z.int().exactOptional(),
    deviceCodeTimeToLiveInSeconds: z.int().exactOptional(),
    deviceUserCodeIdGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    emailVerificationIdGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    emailVerificationIdTimeToLiveInSeconds: z.int().exactOptional(),
    emailVerificationOneTimeCodeGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    externalAuthenticationIdTimeToLiveInSeconds: z.int().exactOptional(),
    identityProviderConnectionTestTimeToLiveInSeconds: z.int().exactOptional(),
    loginIntentTimeToLiveInSeconds: z.int().exactOptional(),
    oneTimePasswordTimeToLiveInSeconds: z.int().exactOptional(),
    passwordlessLoginGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    passwordlessLoginOneTimeCodeGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    passwordlessLoginTimeToLiveInSeconds: z.int().exactOptional(),
    pendingAccountLinkTimeToLiveInSeconds: z.int().exactOptional(),
    phoneVerificationIdGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    phoneVerificationIdTimeToLiveInSeconds: z.int().exactOptional(),
    phoneVerificationOneTimeCodeGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    registrationVerificationIdGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    registrationVerificationIdTimeToLiveInSeconds: z.int().exactOptional(),
    registrationVerificationOneTimeCodeGenerator:
      SecureGeneratorConfigurationSchema.exactOptional(),
    rememberOAuthScopeConsentChoiceTimeToLiveInSeconds: z.int().exactOptional(),
    samlv2AuthNRequestIdTimeToLiveInSeconds: z.int().exactOptional(),
    setupPasswordIdGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    setupPasswordIdTimeToLiveInSeconds: z.int().exactOptional(),
    trustTokenTimeToLiveInSeconds: z.int().exactOptional(),
    twoFactorIdTimeToLiveInSeconds: z.int().exactOptional(),
    twoFactorOneTimeCodeIdGenerator: SecureGeneratorConfigurationSchema.exactOptional(),
    twoFactorOneTimeCodeIdTimeToLiveInSeconds: z.int().exactOptional(),
    twoFactorTrustIdTimeToLiveInSeconds: z.int().exactOptional(),
    webAuthnAuthenticationChallengeTimeToLiveInSeconds: z.int().exactOptional(),
    webAuthnRegistrationChallengeTimeToLiveInSeconds: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type ExternalIdentifierConfiguration = z.infer<typeof ExternalIdentifierConfigurationSchema>

export const ExternalJWTApplicationConfigurationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type ExternalJWTApplicationConfiguration = z.infer<
  typeof ExternalJWTApplicationConfigurationSchema
>

export const IdentityProviderOauth2ConfigurationSchema = z
  .object({
    authorization_endpoint: z.url().exactOptional(),
    clientAuthenticationMethod: ClientAuthenticationMethodSchema.exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    emailClaim: z.string().exactOptional(),
    emailVerifiedClaim: z.string().exactOptional(),
    issuer: z.url().exactOptional(),
    scope: z.string().exactOptional(),
    token_endpoint: z.url().exactOptional(),
    uniqueIdClaim: z.string().exactOptional(),
    userinfo_endpoint: z.url().exactOptional(),
    usernameClaim: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderOauth2Configuration = z.infer<
  typeof IdentityProviderOauth2ConfigurationSchema
>

export const ExternalJWTIdentityProviderSchema = z
  .object({
    claimMap: z.record(z.string(), z.string()).exactOptional(),
    domains: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    defaultKeyId: z.uuid().exactOptional(),
    verificationKeyIds: z.array(z.uuid()).exactOptional(),
    headerKeyParameter: z.string().exactOptional(),
    oauth2: IdentityProviderOauth2ConfigurationSchema.exactOptional(),
    uniqueIdentityClaim: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), ExternalJWTApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'External JWT-only identity provider.' })

export type ExternalJWTIdentityProvider = z.infer<typeof ExternalJWTIdentityProviderSchema>

export const FIPSSchema = z
  .object({})
  .meta({
    description:
      'Determines if FusionAuth is in FIPS mode based on the system property <code>fusionauth.fips.enabled<code>. This can only be enabled once and  should be enabled when the VM starts or as close to that point as possible.  <p>  Once this has been enabled, it cannot be disabled.  <p>  This also provides some helpers for FIPS things such as password length requirements.',
  })

export type FIPS = z.infer<typeof FIPSSchema>

export const IdentityProviderLoginMethodSchema = z
  .enum(['UsePopup', 'UseRedirect', 'UseVendorJavaScript'])
  .meta({ description: '' })

export type IdentityProviderLoginMethod = z.infer<typeof IdentityProviderLoginMethodSchema>

export const FacebookApplicationConfigurationSchema = z
  .object({
    appId: z.string().exactOptional(),
    buttonText: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    loginMethod: IdentityProviderLoginMethodSchema.exactOptional(),
    permissions: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type FacebookApplicationConfiguration = z.infer<
  typeof FacebookApplicationConfigurationSchema
>

export const FacebookIdentityProviderSchema = z
  .object({
    appId: z.string().exactOptional(),
    buttonText: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    loginMethod: IdentityProviderLoginMethodSchema.exactOptional(),
    permissions: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), FacebookApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Facebook social login provider.' })

export type FacebookIdentityProvider = z.infer<typeof FacebookIdentityProviderSchema>

export const FailedAuthenticationActionCancelPolicySchema = z
  .object({ onPasswordReset: z.boolean().exactOptional() })
  .meta({
    description:
      'A policy to configure if and when the user-action is canceled prior to the expiration of the action.',
  })

export type FailedAuthenticationActionCancelPolicy = z.infer<
  typeof FailedAuthenticationActionCancelPolicySchema
>

export const FailedAuthenticationConfigurationSchema = z
  .object({
    actionCancelPolicy: FailedAuthenticationActionCancelPolicySchema.exactOptional(),
    actionDuration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    actionDurationUnit: ExpiryUnitSchema.exactOptional(),
    emailUser: z.boolean().exactOptional(),
    resetCountInSeconds: z.int().exactOptional(),
    tooManyAttempts: z.int().exactOptional(),
    userActionId: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'Configuration for the behavior of failed login attempts. This helps us protect against brute force password attacks.',
  })

export type FailedAuthenticationConfiguration = z.infer<
  typeof FailedAuthenticationConfigurationSchema
>

export const FamilyRoleSchema = z.enum(['Child', 'Teen', 'Adult'])

export type FamilyRole = z.infer<typeof FamilyRoleSchema>

export const FamilyMemberSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    owner: z.boolean().exactOptional(),
    role: FamilyRoleSchema.exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: 'Models a single family member.' })

export type FamilyMember = z.infer<typeof FamilyMemberSchema>

export const FamilySchema = z
  .object({
    members: z.array(FamilyMemberSchema).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
  })
  .meta({ description: 'Models a family grouping of users.' })

export type Family = z.infer<typeof FamilySchema>

export const FamilyConfigurationSchema = z
  .object({
    allowChildRegistrations: z.boolean().exactOptional(),
    confirmChildEmailTemplateId: z.uuid().exactOptional(),
    deleteOrphanedAccounts: z.boolean().exactOptional(),
    deleteOrphanedAccountsDays: z.int().exactOptional(),
    familyRequestEmailTemplateId: z.uuid().exactOptional(),
    maximumChildAge: z.int().exactOptional(),
    minimumOwnerAge: z.int().exactOptional(),
    parentEmailRequired: z.boolean().exactOptional(),
    parentRegistrationEmailTemplateId: z.uuid().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type FamilyConfiguration = z.infer<typeof FamilyConfigurationSchema>

export const FamilyEmailRequestSchema = z
  .object({ parentEmail: z.string().exactOptional() })
  .meta({ description: "API request for sending out family requests to parent's." })

export type FamilyEmailRequest = z.infer<typeof FamilyEmailRequestSchema>

export const FamilyRequestSchema = z
  .object({ familyMember: FamilyMemberSchema.exactOptional() })
  .meta({ description: 'API request for managing families and members.' })

export type FamilyRequest = z.infer<typeof FamilyRequestSchema>

export const FamilyResponseSchema = z
  .object({ families: z.array(FamilySchema).exactOptional(), family: FamilySchema.exactOptional() })
  .meta({ description: 'API response for managing families and members.' })

export type FamilyResponse = z.infer<typeof FamilyResponseSchema>

export const FaviconSchema = z
  .object({
    href: z.url().exactOptional(),
    rel: z.string().exactOptional(),
    sizes: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'Components of a Favicon in an HTML {@code <head>} element.' })

export type Favicon = z.infer<typeof FaviconSchema>

export const ForgotPasswordRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    changePasswordId: z.string().exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdTypes: z.array(z.string()).exactOptional(),
    sendForgotPasswordEmail: z.boolean().exactOptional(),
    sendForgotPasswordMessage: z.boolean().exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
    email: z.string().exactOptional(),
    username: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'Forgot password request object.' })

export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordRequestSchema>

export const ForgotPasswordResponseSchema = z
  .object({ changePasswordId: z.string().exactOptional() })
  .meta({ description: 'Forgot password response object.' })

export type ForgotPasswordResponse = z.infer<typeof ForgotPasswordResponseSchema>

export const FormStepTypeSchema = z
  .enum(['collectData', 'verifyEmail', 'verifyPhoneNumber'])
  .meta({
    description:
      'Denotes the type of form step. This is used to configure different behavior on form steps in the registration flow.',
  })

export type FormStepType = z.infer<typeof FormStepTypeSchema>

export const FormStepSchema = z
  .object({ fields: z.array(z.uuid()).exactOptional(), type: FormStepTypeSchema.exactOptional() })
  .meta({ description: '' })

export type FormStep = z.infer<typeof FormStepSchema>

export const FormTypeSchema = z
  .enum(['registration', 'adminRegistration', 'adminUser', 'selfServiceUser'])
  .meta({ description: '' })

export type FormType = z.infer<typeof FormTypeSchema>

export const FormSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    steps: z.array(FormStepSchema).exactOptional(),
    type: FormTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type Form = z.infer<typeof FormSchema>

export const FormControlSchema = z
  .enum(['checkbox', 'number', 'password', 'radio', 'select', 'textarea', 'text'])
  .meta({ description: '' })

export type FormControl = z.infer<typeof FormControlSchema>

export const FormDataTypeSchema = z
  .enum(['bool', 'consent', 'date', 'email', 'number', 'phoneNumber', 'string'])
  .meta({ description: '' })

export type FormDataType = z.infer<typeof FormDataTypeSchema>

export const FormFieldValidatorSchema = z
  .object({ expression: z.string().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: '' })

export type FormFieldValidator = z.infer<typeof FormFieldValidatorSchema>

export const FormFieldSchema = z
  .object({
    confirm: z.boolean().exactOptional(),
    consentId: z.uuid().exactOptional(),
    control: FormControlSchema.exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    description: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    key: z.string().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    options: z.array(z.string()).exactOptional(),
    required: z.boolean().exactOptional(),
    type: FormDataTypeSchema.exactOptional(),
    validator: FormFieldValidatorSchema.exactOptional(),
  })
  .meta({ description: '' })

export type FormField = z.infer<typeof FormFieldSchema>

export const FormFieldAdminPolicySchema = z.enum(['Edit', 'View']).meta({ description: '' })

export type FormFieldAdminPolicy = z.infer<typeof FormFieldAdminPolicySchema>

export const FormFieldRequestSchema = z
  .object({
    field: FormFieldSchema.exactOptional(),
    fields: z.array(FormFieldSchema).exactOptional(),
  })
  .meta({ description: 'The FormField API request object.' })

export type FormFieldRequest = z.infer<typeof FormFieldRequestSchema>

export const FormFieldResponseSchema = z
  .object({
    field: FormFieldSchema.exactOptional(),
    fields: z.array(FormFieldSchema).exactOptional(),
  })
  .meta({ description: 'Form field response.' })

export type FormFieldResponse = z.infer<typeof FormFieldResponseSchema>

export const FormRequestSchema = z
  .object({ form: FormSchema.exactOptional() })
  .meta({ description: 'Form response.' })

export type FormRequest = z.infer<typeof FormRequestSchema>

export const FormResponseSchema = z
  .object({ form: FormSchema.exactOptional(), forms: z.array(FormSchema).exactOptional() })
  .meta({ description: 'Form response.' })

export type FormResponse = z.infer<typeof FormResponseSchema>

export const FusionAuthConnectorConfigurationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: ConnectorTypeSchema.exactOptional(),
  })
  .meta({ description: 'Models the FusionAuth connector.' })

export type FusionAuthConnectorConfiguration = z.infer<
  typeof FusionAuthConnectorConfigurationSchema
>

export const HTTPHeadersSchema = z.object({}).meta({ description: 'Type for webhook headers.' })

export type HTTPHeaders = z.infer<typeof HTTPHeadersSchema>

export const GenericConnectorConfigurationSchema = z
  .object({
    authenticationURL: z.url().exactOptional(),
    connectTimeout: z.int().exactOptional(),
    headers: HTTPHeadersSchema.exactOptional(),
    httpAuthenticationPassword: z.string().exactOptional(),
    httpAuthenticationUsername: z.string().exactOptional(),
    readTimeout: z.int().exactOptional(),
    sslCertificateKeyId: z.uuid().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: ConnectorTypeSchema.exactOptional(),
  })
  .meta({ description: 'Models a generic connector.' })

export type GenericConnectorConfiguration = z.infer<typeof GenericConnectorConfigurationSchema>

export const GenericMessengerConfigurationSchema = z
  .object({
    connectTimeout: z.int().exactOptional(),
    headers: HTTPHeadersSchema.exactOptional(),
    httpAuthenticationPassword: z.string().exactOptional(),
    httpAuthenticationUsername: z.string().exactOptional(),
    readTimeout: z.int().exactOptional(),
    sslCertificate: z.string().exactOptional(),
    url: z.url().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    messageTypes: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    transport: z.string().exactOptional(),
    type: MessengerTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type GenericMessengerConfiguration = z.infer<typeof GenericMessengerConfigurationSchema>

export const GoogleIdentityProviderPropertiesSchema = z
  .object({ api: z.string().exactOptional(), button: z.string().exactOptional() })
  .meta({ description: 'Google social login provider parameters.' })

export type GoogleIdentityProviderProperties = z.infer<
  typeof GoogleIdentityProviderPropertiesSchema
>

export const GoogleApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    loginMethod: IdentityProviderLoginMethodSchema.exactOptional(),
    properties: GoogleIdentityProviderPropertiesSchema.exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type GoogleApplicationConfiguration = z.infer<typeof GoogleApplicationConfigurationSchema>

export const GoogleIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    loginMethod: IdentityProviderLoginMethodSchema.exactOptional(),
    properties: GoogleIdentityProviderPropertiesSchema.exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), GoogleApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Google social login provider.' })

export type GoogleIdentityProvider = z.infer<typeof GoogleIdentityProviderSchema>

export const GrantTypeSchema = z
  .enum([
    'authorization_code',
    'implicit',
    'password',
    'client_credentials',
    'token_exchange',
    'refresh_token',
    'unknown',
    'device_code',
  ])
  .meta({
    description:
      'Authorization Grant types as defined by the <a href="https:tools.ietf.orghtmlrfc6749">OAuth 2.0 Authorization  Framework - RFC 6749<a>.  <p>  Specific names as defined by <a href="https:tools.ietf.orghtmlrfc7591#section-4.1">  OAuth 2.0 Dynamic Client Registration Protocol - RFC 7591 Section 4.1<a>',
  })

export type GrantType = z.infer<typeof GrantTypeSchema>

export const GrantedSchema = z.object({
  aud: z.array(z.string()).exactOptional(),
  expires_in: z.int().exactOptional(),
  scope: z.array(z.string()).exactOptional(),
})

export type Granted = z.infer<typeof GrantedSchema>

export const GroupCreateCompleteEventSchema = z
  .object({ group: GroupSchema.exactOptional() })
  .meta({ description: 'Models the Group Created Event.' })

export type GroupCreateCompleteEvent = z.infer<typeof GroupCreateCompleteEventSchema>

export const GroupCreateEventSchema = z
  .object({ group: GroupSchema.exactOptional() })
  .meta({ description: 'Models the Group Create Event.' })

export type GroupCreateEvent = z.infer<typeof GroupCreateEventSchema>

export const GroupDeleteCompleteEventSchema = z
  .object({ group: GroupSchema.exactOptional() })
  .meta({ description: 'Models the Group Create Complete Event.' })

export type GroupDeleteCompleteEvent = z.infer<typeof GroupDeleteCompleteEventSchema>

export const GroupDeleteEventSchema = z
  .object({ group: GroupSchema.exactOptional() })
  .meta({ description: 'Models the Group Delete Event.' })

export type GroupDeleteEvent = z.infer<typeof GroupDeleteEventSchema>

export const GroupMemberAddCompleteEventSchema = z
  .object({
    members: z.array(GroupMemberSchema).exactOptional(),
    group: GroupSchema.exactOptional(),
  })
  .meta({ description: 'Models the Group Member Add Complete Event.' })

export type GroupMemberAddCompleteEvent = z.infer<typeof GroupMemberAddCompleteEventSchema>

export const GroupMemberAddEventSchema = z
  .object({
    members: z.array(GroupMemberSchema).exactOptional(),
    group: GroupSchema.exactOptional(),
  })
  .meta({ description: 'Models the Group Member Add Event.' })

export type GroupMemberAddEvent = z.infer<typeof GroupMemberAddEventSchema>

export const GroupMemberRemoveCompleteEventSchema = z
  .object({
    members: z.array(GroupMemberSchema).exactOptional(),
    group: GroupSchema.exactOptional(),
  })
  .meta({ description: 'Models the Group Member Remove Complete Event.' })

export type GroupMemberRemoveCompleteEvent = z.infer<typeof GroupMemberRemoveCompleteEventSchema>

export const GroupMemberRemoveEventSchema = z
  .object({
    members: z.array(GroupMemberSchema).exactOptional(),
    group: GroupSchema.exactOptional(),
  })
  .meta({ description: 'Models the Group Member Remove Event.' })

export type GroupMemberRemoveEvent = z.infer<typeof GroupMemberRemoveEventSchema>

export const GroupMemberSearchCriteriaSchema = z
  .object({
    groupId: z.uuid().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    userId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Group Members' })

export type GroupMemberSearchCriteria = z.infer<typeof GroupMemberSearchCriteriaSchema>

export const GroupMemberSearchRequestSchema = z
  .object({ search: GroupMemberSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Group Members.' })

export type GroupMemberSearchRequest = z.infer<typeof GroupMemberSearchRequestSchema>

export const GroupMemberSearchResponseSchema = z
  .object({
    members: z.array(GroupMemberSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Search response for Group Members' })

export type GroupMemberSearchResponse = z.infer<typeof GroupMemberSearchResponseSchema>

export const GroupMemberUpdateCompleteEventSchema = z
  .object({
    members: z.array(GroupMemberSchema).exactOptional(),
    group: GroupSchema.exactOptional(),
  })
  .meta({ description: 'Models the Group Member Update Complete Event.' })

export type GroupMemberUpdateCompleteEvent = z.infer<typeof GroupMemberUpdateCompleteEventSchema>

export const GroupMemberUpdateEventSchema = z
  .object({
    members: z.array(GroupMemberSchema).exactOptional(),
    group: GroupSchema.exactOptional(),
  })
  .meta({ description: 'Models the Group Member Update Event.' })

export type GroupMemberUpdateEvent = z.infer<typeof GroupMemberUpdateEventSchema>

export const GroupRequestSchema = z
  .object({ group: GroupSchema.exactOptional(), roleIds: z.array(z.uuid()).exactOptional() })
  .meta({ description: 'Group API request object.' })

export type GroupRequest = z.infer<typeof GroupRequestSchema>

export const GroupResponseSchema = z
  .object({ group: GroupSchema.exactOptional(), groups: z.array(GroupSchema).exactOptional() })
  .meta({ description: 'Group API response object.' })

export type GroupResponse = z.infer<typeof GroupResponseSchema>

export const GroupSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Groups' })

export type GroupSearchCriteria = z.infer<typeof GroupSearchCriteriaSchema>

export const GroupSearchRequestSchema = z
  .object({ search: GroupSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Groups.' })

export type GroupSearchRequest = z.infer<typeof GroupSearchRequestSchema>

export const GroupSearchResponseSchema = z
  .object({
    groups: z.array(GroupSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Search response for Groups' })

export type GroupSearchResponse = z.infer<typeof GroupSearchResponseSchema>

export const GroupUpdateCompleteEventSchema = z
  .object({ original: GroupSchema.exactOptional(), group: GroupSchema.exactOptional() })
  .meta({ description: 'Models the Group Update Complete Event.' })

export type GroupUpdateCompleteEvent = z.infer<typeof GroupUpdateCompleteEventSchema>

export const GroupUpdateEventSchema = z
  .object({ original: GroupSchema.exactOptional(), group: GroupSchema.exactOptional() })
  .meta({ description: 'Models the Group Update Event.' })

export type GroupUpdateEvent = z.infer<typeof GroupUpdateEventSchema>

export const HYPRApplicationConfigurationSchema = z
  .object({
    relyingPartyApplicationId: z.string().exactOptional(),
    relyingPartyURL: z.url().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type HYPRApplicationConfiguration = z.infer<typeof HYPRApplicationConfigurationSchema>

export const HYPRIdentityProviderSchema = z
  .object({
    relyingPartyApplicationId: z.string().exactOptional(),
    relyingPartyURL: z.url().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), HYPRApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type HYPRIdentityProvider = z.infer<typeof HYPRIdentityProviderSchema>

export const IPAccessControlEntryActionSchema = z.enum(['Allow', 'Block']).meta({ description: '' })

export type IPAccessControlEntryAction = z.infer<typeof IPAccessControlEntryActionSchema>

export const IPAccessControlEntrySchema = z
  .object({
    action: IPAccessControlEntryActionSchema.exactOptional(),
    endIPAddress: z.string().exactOptional(),
    startIPAddress: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type IPAccessControlEntry = z.infer<typeof IPAccessControlEntrySchema>

export const IPAccessControlListSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    entries: z.array(IPAccessControlEntrySchema).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type IPAccessControlList = z.infer<typeof IPAccessControlListSchema>

export const IPAccessControlListRequestSchema = z
  .object({ ipAccessControlList: IPAccessControlListSchema.exactOptional() })
  .meta({ description: '' })

export type IPAccessControlListRequest = z.infer<typeof IPAccessControlListRequestSchema>

export const IPAccessControlListResponseSchema = z
  .object({
    ipAccessControlList: IPAccessControlListSchema.exactOptional(),
    ipAccessControlLists: z.array(IPAccessControlListSchema).exactOptional(),
  })
  .meta({ description: '' })

export type IPAccessControlListResponse = z.infer<typeof IPAccessControlListResponseSchema>

export const IPAccessControlListSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type IPAccessControlListSearchCriteria = z.infer<
  typeof IPAccessControlListSearchCriteriaSchema
>

export const IPAccessControlListSearchRequestSchema = z
  .object({ search: IPAccessControlListSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for IP ACLs .' })

export type IPAccessControlListSearchRequest = z.infer<
  typeof IPAccessControlListSearchRequestSchema
>

export const IPAccessControlListSearchResponseSchema = z
  .object({
    ipAccessControlLists: z.array(IPAccessControlListSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: '' })

export type IPAccessControlListSearchResponse = z.infer<
  typeof IPAccessControlListSearchResponseSchema
>

export const IdentityInfoSchema = z.object({
  type: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type IdentityInfo = z.infer<typeof IdentityInfoSchema>

export const IdentityProviderConnectionTestRequestSchema = z
  .object({ identityProviderId: z.uuid().exactOptional(), tenantId: z.uuid().exactOptional() })
  .meta({ description: 'A request for interacting with the identity provider connection test API' })

export type IdentityProviderConnectionTestRequest = z.infer<
  typeof IdentityProviderConnectionTestRequestSchema
>

export const IdentityProviderLoginStepSchema = z.object({
  detail: z.string().exactOptional(),
  success: z.boolean().exactOptional(),
  title: z.string().exactOptional(),
})

export type IdentityProviderLoginStep = z.infer<typeof IdentityProviderLoginStepSchema>

export const IdentityProviderConnectionTestResultSchema = z
  .object({
    email: z.string().exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    identityProviderUserId: z.string().exactOptional(),
    startInstant: ZonedDateTimeSchema.exactOptional(),
    steps: z.array(IdentityProviderLoginStepSchema).exactOptional(),
    success: z.boolean().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ description: 'The results of an identity provider connection test.' })

export type IdentityProviderConnectionTestResult = z.infer<
  typeof IdentityProviderConnectionTestResultSchema
>

export const IdentityProviderConnectionTestResponseSchema = z
  .object({
    connectionTestId: z.string().exactOptional(),
    result: IdentityProviderConnectionTestResultSchema.exactOptional(),
  })
  .meta({ description: 'A response for the identity provider connection test API' })

export type IdentityProviderConnectionTestResponse = z.infer<
  typeof IdentityProviderConnectionTestResponseSchema
>

export const IdentityProviderDetailsSchema = z.object({
  applicationIds: z.array(z.uuid()).exactOptional(),
  id: z.uuid().exactOptional(),
  idpEndpoint: z.url().exactOptional(),
  name: z.string().exactOptional(),
  oauth2: IdentityProviderOauth2ConfigurationSchema.exactOptional(),
  tenantId: z.uuid().exactOptional(),
  type: IdentityProviderTypeSchema.exactOptional(),
})

export type IdentityProviderDetails = z.infer<typeof IdentityProviderDetailsSchema>

export const LinkedInApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type LinkedInApplicationConfiguration = z.infer<
  typeof LinkedInApplicationConfigurationSchema
>

export const LinkedInIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), LinkedInApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type LinkedInIdentityProvider = z.infer<typeof LinkedInIdentityProviderSchema>

export const NintendoApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    emailClaim: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    uniqueIdClaim: z.string().exactOptional(),
    usernameClaim: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type NintendoApplicationConfiguration = z.infer<
  typeof NintendoApplicationConfigurationSchema
>

export const NintendoIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    emailClaim: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    uniqueIdClaim: z.string().exactOptional(),
    usernameClaim: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), NintendoApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Nintendo gaming login provider.' })

export type NintendoIdentityProvider = z.infer<typeof NintendoIdentityProviderSchema>

export const OpenIdConnectApplicationConfigurationSchema = z
  .object({
    buttonImageURL: z.url().exactOptional(),
    buttonText: z.string().exactOptional(),
    oauth2: IdentityProviderOauth2ConfigurationSchema.exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type OpenIdConnectApplicationConfiguration = z.infer<
  typeof OpenIdConnectApplicationConfigurationSchema
>

export const OpenIdConnectIdentityProviderSchema = z
  .object({
    domains: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    buttonImageURL: z.url().exactOptional(),
    buttonText: z.string().exactOptional(),
    oauth2: IdentityProviderOauth2ConfigurationSchema.exactOptional(),
    postRequest: z.boolean().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), OpenIdConnectApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OpenIdConnectIdentityProvider = z.infer<typeof OpenIdConnectIdentityProviderSchema>

export const SAMLv2AssertionDecryptionConfigurationSchema = z
  .object({
    keyTransportDecryptionKeyId: z.uuid().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({
    description: 'Configuration for encrypted assertions when acting as SAML Service Provider',
  })

export type SAMLv2AssertionDecryptionConfiguration = z.infer<
  typeof SAMLv2AssertionDecryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedIdentityProviderSchema = z
  .object({
    issuer: z.string().exactOptional(),
    assertionDecryptionConfiguration: SAMLv2AssertionDecryptionConfigurationSchema.exactOptional(),
    emailClaim: z.string().exactOptional(),
    keyId: z.uuid().exactOptional(),
    verificationKeyIds: z.array(z.uuid()).exactOptional(),
    uniqueIdClaim: z.string().exactOptional(),
    useNameIdForEmail: z.boolean().exactOptional(),
    usernameClaim: z.string().exactOptional(),
  })
  .meta({ description: 'SAML v2 IdP Initiated identity provider configuration.' })

export type SAMLv2IdPInitiatedIdentityProvider = z.infer<
  typeof SAMLv2IdPInitiatedIdentityProviderSchema
>

export const SAMLv2DestinationAssertionPolicySchema = z
  .enum(['Enabled', 'Disabled', 'AllowAlternates'])
  .meta({ description: '' })

export type SAMLv2DestinationAssertionPolicy = z.infer<
  typeof SAMLv2DestinationAssertionPolicySchema
>

export const SAMLv2DestinationAssertionConfigurationSchema = z
  .object({
    alternates: z.array(z.string()).exactOptional(),
    policy: SAMLv2DestinationAssertionPolicySchema.exactOptional(),
  })
  .meta({ description: '' })

export type SAMLv2DestinationAssertionConfiguration = z.infer<
  typeof SAMLv2DestinationAssertionConfigurationSchema
>

export const SAMLv2AssertionConfigurationSchema = z
  .object({ destination: SAMLv2DestinationAssertionConfigurationSchema.exactOptional() })
  .meta({ description: '' })

export type SAMLv2AssertionConfiguration = z.infer<typeof SAMLv2AssertionConfigurationSchema>

export const SAMLv2IdpInitiatedConfigurationSchema = z
  .object({ issuer: z.string().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({
    description: 'Config for regular SAML IDP configurations that support IdP initiated requests',
  })

export type SAMLv2IdpInitiatedConfiguration = z.infer<typeof SAMLv2IdpInitiatedConfigurationSchema>

export const SAMLv2IdentityProviderSchema = z
  .object({
    domains: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    assertionConfiguration: SAMLv2AssertionConfigurationSchema.exactOptional(),
    buttonImageURL: z.url().exactOptional(),
    buttonText: z.string().exactOptional(),
    idpEndpoint: z.url().exactOptional(),
    idpInitiatedConfiguration: SAMLv2IdpInitiatedConfigurationSchema.exactOptional(),
    issuer: z.string().exactOptional(),
    loginHintConfiguration: LoginHintConfigurationSchema.exactOptional(),
    nameIdFormat: z.string().exactOptional(),
    postRequest: z.boolean().exactOptional(),
    requestSigningKeyId: z.uuid().exactOptional(),
    signRequest: z.boolean().exactOptional(),
    xmlSignatureC14nMethod: CanonicalizationMethodSchema.exactOptional(),
    assertionDecryptionConfiguration: SAMLv2AssertionDecryptionConfigurationSchema.exactOptional(),
    emailClaim: z.string().exactOptional(),
    keyId: z.uuid().exactOptional(),
    verificationKeyIds: z.array(z.uuid()).exactOptional(),
    uniqueIdClaim: z.string().exactOptional(),
    useNameIdForEmail: z.boolean().exactOptional(),
    usernameClaim: z.string().exactOptional(),
  })
  .meta({ description: 'SAML v2 identity provider configuration.' })

export type SAMLv2IdentityProvider = z.infer<typeof SAMLv2IdentityProviderSchema>

export const SonyPSNApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type SonyPSNApplicationConfiguration = z.infer<typeof SonyPSNApplicationConfigurationSchema>

export const SonyPSNIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), SonyPSNApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'SonyPSN gaming login provider.' })

export type SonyPSNIdentityProvider = z.infer<typeof SonyPSNIdentityProviderSchema>

export const SteamAPIModeSchema = z
  .enum(['Public', 'Partner'])
  .meta({ description: 'Steam API modes.' })

export type SteamAPIMode = z.infer<typeof SteamAPIModeSchema>

export const SteamApplicationConfigurationSchema = z
  .object({
    apiMode: SteamAPIModeSchema.exactOptional(),
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    webAPIKey: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type SteamApplicationConfiguration = z.infer<typeof SteamApplicationConfigurationSchema>

export const SteamIdentityProviderSchema = z
  .object({
    apiMode: SteamAPIModeSchema.exactOptional(),
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    webAPIKey: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), SteamApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Steam gaming login provider.' })

export type SteamIdentityProvider = z.infer<typeof SteamIdentityProviderSchema>

export const TwitchApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type TwitchApplicationConfiguration = z.infer<typeof TwitchApplicationConfigurationSchema>

export const TwitchIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), TwitchApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Twitch gaming login provider.' })

export type TwitchIdentityProvider = z.infer<typeof TwitchIdentityProviderSchema>

export const TwitterApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    consumerKey: z.string().exactOptional(),
    consumerSecret: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type TwitterApplicationConfiguration = z.infer<typeof TwitterApplicationConfigurationSchema>

export const TwitterIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    consumerKey: z.string().exactOptional(),
    consumerSecret: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), TwitterApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Twitter social login provider.' })

export type TwitterIdentityProvider = z.infer<typeof TwitterIdentityProviderSchema>

export const XboxApplicationConfigurationSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type XboxApplicationConfiguration = z.infer<typeof XboxApplicationConfigurationSchema>

export const XboxIdentityProviderSchema = z
  .object({
    buttonText: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    applicationConfiguration: z
      .record(z.string(), XboxApplicationConfigurationSchema)
      .exactOptional(),
    attributeMappings: z.record(z.string(), z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lambdaConfiguration: ProviderLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantConfiguration: z
      .record(z.string(), IdentityProviderTenantConfigurationSchema)
      .exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
  })
  .meta({ description: 'Xbox gaming login provider.' })

export type XboxIdentityProvider = z.infer<typeof XboxIdentityProviderSchema>

export const IdentityProviderFieldSchema = z.xor([
  z.intersection(AppleIdentityProviderSchema, z.object({ type: z.literal('Apple') })),
  z.intersection(EpicGamesIdentityProviderSchema, z.object({ type: z.literal('EpicGames') })),
  z.intersection(ExternalJWTIdentityProviderSchema, z.object({ type: z.literal('ExternalJWT') })),
  z.intersection(FacebookIdentityProviderSchema, z.object({ type: z.literal('Facebook') })),
  z.intersection(GoogleIdentityProviderSchema, z.object({ type: z.literal('Google') })),
  z.intersection(HYPRIdentityProviderSchema, z.object({ type: z.literal('HYPR') })),
  z.intersection(LinkedInIdentityProviderSchema, z.object({ type: z.literal('LinkedIn') })),
  z.intersection(NintendoIdentityProviderSchema, z.object({ type: z.literal('Nintendo') })),
  z.intersection(
    OpenIdConnectIdentityProviderSchema,
    z.object({ type: z.literal('OpenIdConnect') }),
  ),
  z.intersection(
    SAMLv2IdPInitiatedIdentityProviderSchema,
    z.object({ type: z.literal('SAMLv2IdPInitiated') }),
  ),
  z.intersection(SAMLv2IdentityProviderSchema, z.object({ type: z.literal('SAMLv2') })),
  z.intersection(SonyPSNIdentityProviderSchema, z.object({ type: z.literal('SonyPSN') })),
  z.intersection(SteamIdentityProviderSchema, z.object({ type: z.literal('Steam') })),
  z.intersection(TwitchIdentityProviderSchema, z.object({ type: z.literal('Twitch') })),
  z.intersection(TwitterIdentityProviderSchema, z.object({ type: z.literal('Twitter') })),
  z.intersection(XboxIdentityProviderSchema, z.object({ type: z.literal('Xbox') })),
])

export type IdentityProviderField = z.infer<typeof IdentityProviderFieldSchema>

export const IdentityProviderLinkRequestSchema = z
  .object({
    identityProviderLink: IdentityProviderLinkSchema.exactOptional(),
    pendingIdPLinkId: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderLinkRequest = z.infer<typeof IdentityProviderLinkRequestSchema>

export const IdentityProviderLinkResponseSchema = z
  .object({
    identityProviderLink: IdentityProviderLinkSchema.exactOptional(),
    identityProviderLinks: z.array(IdentityProviderLinkSchema).exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderLinkResponse = z.infer<typeof IdentityProviderLinkResponseSchema>

export const IdentityProviderLoginRequestSchema = z
  .object({
    connectionTestId: z.string().exactOptional(),
    data: z.record(z.string(), z.string()).exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    noLink: z.boolean().exactOptional(),
    encodedJWT: z.string().exactOptional(),
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Login API request object used for login to third-party systems (i.e. Login with Facebook).',
  })

export type IdentityProviderLoginRequest = z.infer<typeof IdentityProviderLoginRequestSchema>

export const IdentityProviderPendingLinkResponseSchema = z
  .object({
    identityProviderTenantConfiguration: IdentityProviderTenantConfigurationSchema.exactOptional(),
    linkCount: z.int().exactOptional(),
    pendingIdPLink: PendingIdPLinkSchema.exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderPendingLinkResponse = z.infer<
  typeof IdentityProviderPendingLinkResponseSchema
>

export const IdentityProviderRequestSchema = z
  .object({ identityProvider: IdentityProviderFieldSchema.exactOptional() })
  .meta({ description: '' })

export type IdentityProviderRequest = z.infer<typeof IdentityProviderRequestSchema>

export const IdentityProviderResponseSchema = z
  .object({
    identityProvider: IdentityProviderFieldSchema.exactOptional(),
    identityProviders: z.array(IdentityProviderFieldSchema).exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderResponse = z.infer<typeof IdentityProviderResponseSchema>

export const IdentityProviderSearchCriteriaSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Identity Providers.' })

export type IdentityProviderSearchCriteria = z.infer<typeof IdentityProviderSearchCriteriaSchema>

export const IdentityProviderSearchRequestSchema = z
  .object({ search: IdentityProviderSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Identity Providers' })

export type IdentityProviderSearchRequest = z.infer<typeof IdentityProviderSearchRequestSchema>

export const IdentityProviderSearchResponseSchema = z
  .object({
    identityProviders: z.array(IdentityProviderFieldSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Identity Provider response.' })

export type IdentityProviderSearchResponse = z.infer<typeof IdentityProviderSearchResponseSchema>

export const IdentityProviderStartLoginRequestSchema = z
  .object({
    connectionTestId: z.string().exactOptional(),
    data: z.record(z.string(), z.string()).exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdTypes: z.array(z.string()).exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type IdentityProviderStartLoginRequest = z.infer<
  typeof IdentityProviderStartLoginRequestSchema
>

export const IdentityProviderStartLoginResponseSchema = z
  .object({ code: z.string().exactOptional() })
  .meta({ description: '' })

export type IdentityProviderStartLoginResponse = z.infer<
  typeof IdentityProviderStartLoginResponseSchema
>

export const ImportRequestSchema = z
  .object({
    encryptionScheme: z.string().exactOptional(),
    factor: z.int().exactOptional(),
    users: z.array(UserSchema).exactOptional(),
    validateDbConstraints: z.boolean().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'Import request.' })

export type ImportRequest = z.infer<typeof ImportRequestSchema>

export const InstanceEventSchema = z
  .object({})
  .meta({
    description:
      'A marker interface indicating this event is not scoped to a tenant and will be sent to all webhooks.',
  })

export type InstanceEvent = z.infer<typeof InstanceEventSchema>

export const KafkaConfigurationSchema = z
  .object({
    defaultTopic: z.string().exactOptional(),
    producer: z.record(z.string(), z.string()).exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type KafkaConfiguration = z.infer<typeof KafkaConfigurationSchema>

export const IntegrationsSchema = z
  .object({
    cleanspeak: CleanSpeakConfigurationSchema.exactOptional(),
    kafka: KafkaConfigurationSchema.exactOptional(),
  })
  .meta({ description: 'Available Integrations' })

export type Integrations = z.infer<typeof IntegrationsSchema>

export const IntegrationRequestSchema = z
  .object({ integrations: IntegrationsSchema.exactOptional() })
  .meta({ description: 'The Integration Request' })

export type IntegrationRequest = z.infer<typeof IntegrationRequestSchema>

export const IntegrationResponseSchema = z
  .object({ integrations: IntegrationsSchema.exactOptional() })
  .meta({ description: 'The Integration Response' })

export type IntegrationResponse = z.infer<typeof IntegrationResponseSchema>

export const IntrospectResponseSchema = z.object({}).meta({ description: '' })

export type IntrospectResponse = z.infer<typeof IntrospectResponseSchema>

export const IssueResponseSchema = z
  .object({ refreshToken: z.string().exactOptional(), token: z.string().exactOptional() })
  .meta({ description: '' })

export type IssueResponse = z.infer<typeof IssueResponseSchema>

export const TokenExchangeDelegationSemanticsSchema = z
  .enum(['DELEGATION', 'IMPERSONATION'])
  .meta({
    description:
      'The delegation semantics applied to the issued token. These are RFC 8693 terms.  FusionAuth does not support token exchange impersonation.',
  })

export type TokenExchangeDelegationSemantics = z.infer<
  typeof TokenExchangeDelegationSemanticsSchema
>

export const IssuedTokenInfoSchema = z
  .object({
    delegationSemantics: TokenExchangeDelegationSemanticsSchema.exactOptional(),
    grantedAudience: z.array(z.string()).exactOptional(),
    grantedScope: z.string().exactOptional(),
    jti: z.string().exactOptional(),
  })
  .meta({ description: 'Nested structure for issued token information in the webhook payload.' })

export type IssuedTokenInfo = z.infer<typeof IssuedTokenInfoSchema>

export const KeyTypeSchema = z.enum(['EC', 'RSA', 'HMAC', 'OKP', 'Secret'])

export type KeyType = z.infer<typeof KeyTypeSchema>

export const JSONWebKeySchema = z
  .object({
    alg: AlgorithmSchema.exactOptional(),
    crv: z.string().exactOptional(),
    d: z.string().exactOptional(),
    dp: z.string().exactOptional(),
    dq: z.string().exactOptional(),
    e: z.string().exactOptional(),
    kid: z.string().exactOptional(),
    kty: KeyTypeSchema.exactOptional(),
    n: z.string().exactOptional(),
    other: z.record(z.string(), z.object({})).exactOptional(),
    p: z.string().exactOptional(),
    q: z.string().exactOptional(),
    qi: z.string().exactOptional(),
    use: z.string().exactOptional(),
    x: z.string().exactOptional(),
    x5c: z.array(z.string()).exactOptional(),
    x5t: z.string().exactOptional(),
    'x5t#S256': z.string().exactOptional(),
    y: z.string().exactOptional(),
  })
  .meta({
    description:
      'A JSON Web Key as defined by <a href="https:tools.ietf.orghtmlrfc7517#section-4">RFC 7517 JSON Web Key (JWK)  Section 4<a> and <a href="https:tools.ietf.orghtmlrfc7518">RFC 7518 JSON Web Algorithms (JWA)<a>.',
  })

export type JSONWebKey = z.infer<typeof JSONWebKeySchema>

export const JSONWebKeyInfoProviderSchema = z
  .object({})
  .meta({ description: 'Interface for any object that can provide JSON Web key Information.' })

export type JSONWebKeyInfoProvider = z.infer<typeof JSONWebKeyInfoProviderSchema>

export const JWKSResponseSchema = z
  .object({ keys: z.array(JSONWebKeySchema).exactOptional() })
  .meta({ description: '' })

export type JWKSResponse = z.infer<typeof JWKSResponseSchema>

export const JWTSchema = z
  .object({
    aud: z.object({}).exactOptional(),
    exp: ZonedDateTimeSchema.exactOptional(),
    iat: ZonedDateTimeSchema.exactOptional(),
    iss: z.string().exactOptional(),
    nbf: ZonedDateTimeSchema.exactOptional(),
    otherClaims: z.record(z.string(), z.object({})).exactOptional(),
    sub: z.string().exactOptional(),
    jti: z.string().exactOptional(),
  })
  .meta({
    description:
      'JSON Web Token (JWT) as defined by RFC 7519.  <pre>  From RFC 7519 Section 1. Introduction:     The suggested pronunciation of JWT is the same as the English word "jot".  <pre>  The JWT is not Thread-Safe and should not be re-used.',
  })

export type JWT = z.infer<typeof JWTSchema>

export const JWTPublicKeyUpdateEventSchema = z
  .object({
    applicationIds: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the JWT public key Refresh Token Revoke Event. This event might be for a single  token, a user or an entire application.',
  })

export type JWTPublicKeyUpdateEvent = z.infer<typeof JWTPublicKeyUpdateEventSchema>

export const JWTRefreshEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    original: z.string().exactOptional(),
    refreshToken: z.string().exactOptional(),
    resources: z.array(z.string()).exactOptional(),
    token: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the JWT Refresh Event. This event will be fired when a JWT is "refreshed" (generated) using a Refresh Token.',
  })

export type JWTRefreshEvent = z.infer<typeof JWTRefreshEventSchema>

export const JWTRefreshResponseSchema = z
  .object({
    refreshToken: z.string().exactOptional(),
    refreshTokenId: z.uuid().exactOptional(),
    token: z.string().exactOptional(),
  })
  .meta({
    description:
      'API response for refreshing a JWT with a Refresh Token.  <p>  Using a different response object from RefreshTokenResponse because the retrieve response will return an object for refreshToken, and this is a  string.',
  })

export type JWTRefreshResponse = z.infer<typeof JWTRefreshResponseSchema>

export const RefreshTokenSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    cimdClientRegistrationId: z.uuid().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    startInstant: ZonedDateTimeSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    token: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: 'Models a JWT Refresh Token.' })

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const JWTRefreshTokenRevokeEventSchema = z
  .object({
    user: UserSchema.exactOptional(),
    applicationId: z.uuid().exactOptional(),
    applicationTimeToLiveInSeconds: z.record(z.string(), z.int()).exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    refreshToken: RefreshTokenSchema.exactOptional(),
    resources: z.array(z.string()).exactOptional(),
    userId: z.uuid().exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the Refresh Token Revoke Event. This event might be for a single token, a user  or an entire application.',
  })

export type JWTRefreshTokenRevokeEvent = z.infer<typeof JWTRefreshTokenRevokeEventSchema>

export const JWTVendRequestSchema = z
  .object({
    claims: z.record(z.string(), z.object({})).exactOptional(),
    keyId: z.uuid().exactOptional(),
    timeToLiveInSeconds: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type JWTVendRequest = z.infer<typeof JWTVendRequestSchema>

export const JWTVendResponseSchema = z
  .object({ token: z.string().exactOptional() })
  .meta({ description: '' })

export type JWTVendResponse = z.infer<typeof JWTVendResponseSchema>

export const KafkaMessengerConfigurationSchema = z
  .object({
    defaultTopic: z.string().exactOptional(),
    producer: z.record(z.string(), z.string()).exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    messageTypes: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    transport: z.string().exactOptional(),
    type: MessengerTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type KafkaMessengerConfiguration = z.infer<typeof KafkaMessengerConfigurationSchema>

export const KeyAlgorithmSchema = z.enum([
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
])

export type KeyAlgorithm = z.infer<typeof KeyAlgorithmSchema>

export const KeySchema = z
  .object({
    algorithm: KeyAlgorithmSchema.exactOptional(),
    certificate: z.string().exactOptional(),
    certificateInformation: CertificateInformationSchema.exactOptional(),
    expirationInstant: ZonedDateTimeSchema.exactOptional(),
    hasPrivateKey: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    issuer: z.string().exactOptional(),
    kid: z.string().exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    length: z.int().exactOptional(),
    name: z.string().exactOptional(),
    privateKey: z.string().exactOptional(),
    publicKey: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    type: KeyTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Domain for a public key, key pair or an HMAC secret. This is used by KeyMaster to manage keys for JWTs, SAML, etc.',
  })

export type Key = z.infer<typeof KeySchema>

export const KeyRequestSchema = z
  .object({ key: KeySchema.exactOptional() })
  .meta({ description: 'Key API request object.' })

export type KeyRequest = z.infer<typeof KeyRequestSchema>

export const KeyResponseSchema = z
  .object({ key: KeySchema.exactOptional(), keys: z.array(KeySchema).exactOptional() })
  .meta({ description: 'Key API response object.' })

export type KeyResponse = z.infer<typeof KeyResponseSchema>

export const KeySearchCriteriaSchema = z
  .object({
    algorithm: KeyAlgorithmSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: KeyTypeSchema.exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Keys' })

export type KeySearchCriteria = z.infer<typeof KeySearchCriteriaSchema>

export const KeySearchRequestSchema = z
  .object({ search: KeySearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Keys' })

export type KeySearchRequest = z.infer<typeof KeySearchRequestSchema>

export const KeySearchResponseSchema = z
  .object({
    keys: z.array(KeySchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Key search response' })

export type KeySearchResponse = z.infer<typeof KeySearchResponseSchema>

export const KeyUseSchema = z
  .enum(['SignOnly', 'SignAndVerify', 'VerifyOnly', 'None'])
  .meta({ description: 'The use type of a key.' })

export type KeyUse = z.infer<typeof KeyUseSchema>

export const KickstartSuccessEventSchema = z
  .object({
    instanceId: z.uuid().exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Event to indicate kickstart has been successfully completed.' })

export type KickstartSuccessEvent = z.infer<typeof KickstartSuccessEventSchema>

export const LDAPSecurityMethodSchema = z.enum(['None', 'LDAPS', 'StartTLS'])

export type LDAPSecurityMethod = z.infer<typeof LDAPSecurityMethodSchema>

export const LDAPConnectorConfigurationSchema = z
  .object({
    authenticationURL: z.url().exactOptional(),
    baseStructure: z.string().exactOptional(),
    connectTimeout: z.int().exactOptional(),
    identifyingAttribute: z.string().exactOptional(),
    lambdaConfiguration: ConnectorLambdaConfigurationSchema.exactOptional(),
    loginIdAttribute: z.string().exactOptional(),
    readTimeout: z.int().exactOptional(),
    requestedAttributes: z.array(z.string()).exactOptional(),
    securityMethod: LDAPSecurityMethodSchema.exactOptional(),
    systemAccountDN: z.string().exactOptional(),
    systemAccountPassword: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: ConnectorTypeSchema.exactOptional(),
  })
  .meta({ description: 'Models an LDAP connector.' })

export type LDAPConnectorConfiguration = z.infer<typeof LDAPConnectorConfigurationSchema>

export const LambdaEngineTypeSchema = z.enum(['GraalJS', 'Nashorn']).meta({ description: '' })

export type LambdaEngineType = z.infer<typeof LambdaEngineTypeSchema>

export const LambdaTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The types of lambdas that indicate how they are invoked by FusionAuth.' })

export type LambdaType = z.infer<typeof LambdaTypeSchema>

export const LambdaSchema = z
  .object({
    body: z.string().exactOptional(),
    debug: z.boolean().exactOptional(),
    engineType: LambdaEngineTypeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: LambdaTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'A JavaScript lambda function that is executed during certain events inside FusionAuth.',
  })

export type Lambda = z.infer<typeof LambdaSchema>

export const LambdaRequestSchema = z
  .object({ lambda: LambdaSchema.exactOptional() })
  .meta({ description: 'Lambda API request object.' })

export type LambdaRequest = z.infer<typeof LambdaRequestSchema>

export const LambdaResponseSchema = z
  .object({ lambda: LambdaSchema.exactOptional(), lambdas: z.array(LambdaSchema).exactOptional() })
  .meta({ description: 'Lambda API response object.' })

export type LambdaResponse = z.infer<typeof LambdaResponseSchema>

export const LambdaSearchCriteriaSchema = z
  .object({
    body: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: LambdaTypeSchema.exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Lambdas' })

export type LambdaSearchCriteria = z.infer<typeof LambdaSearchCriteriaSchema>

export const LambdaSearchRequestSchema = z
  .object({ search: LambdaSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Lambdas' })

export type LambdaSearchRequest = z.infer<typeof LambdaSearchRequestSchema>

export const LambdaSearchResponseSchema = z
  .object({
    lambdas: z.array(LambdaSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Lambda search response' })

export type LambdaSearchResponse = z.infer<typeof LambdaSearchResponseSchema>

export const LoginPingRequestSchema = z
  .object({
    userId: z.uuid().exactOptional(),
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
  })
  .meta({ description: 'Login Ping API request object.' })

export type LoginPingRequest = z.infer<typeof LoginPingRequestSchema>

export const LoginPreventedResponseSchema = z
  .object({
    actionId: z.uuid().exactOptional(),
    actionerUserId: z.uuid().exactOptional(),
    expiry: ZonedDateTimeSchema.exactOptional(),
    localizedName: z.string().exactOptional(),
    localizedOption: z.string().exactOptional(),
    localizedReason: z.string().exactOptional(),
    name: z.string().exactOptional(),
    option: z.string().exactOptional(),
    reason: z.string().exactOptional(),
    reasonCode: z.string().exactOptional(),
  })
  .meta({
    description:
      'The summary of the action that is preventing login to be returned on the login response.',
  })

export type LoginPreventedResponse = z.infer<typeof LoginPreventedResponseSchema>

export const LoginRecordConfigurationSchema = z.object({
  delete: DeleteConfigurationSchema.exactOptional(),
})

export type LoginRecordConfiguration = z.infer<typeof LoginRecordConfigurationSchema>

export const LoginRecordSearchCriteriaSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    end: ZonedDateTimeSchema.exactOptional(),
    start: ZonedDateTimeSchema.exactOptional(),
    userId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type LoginRecordSearchCriteria = z.infer<typeof LoginRecordSearchCriteriaSchema>

export const LoginRecordExportRequestSchema = z
  .object({
    criteria: LoginRecordSearchCriteriaSchema.exactOptional(),
    dateTimeSecondsFormat: z.string().exactOptional(),
    zoneId: ZoneIdSchema.exactOptional(),
  })
  .meta({ description: '' })

export type LoginRecordExportRequest = z.infer<typeof LoginRecordExportRequestSchema>

export const LoginRecordSearchRequestSchema = z
  .object({
    retrieveTotal: z.boolean().exactOptional(),
    search: LoginRecordSearchCriteriaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type LoginRecordSearchRequest = z.infer<typeof LoginRecordSearchRequestSchema>

export const LoginRecordSearchResponseSchema = z
  .object({
    logins: z.array(DisplayableRawLoginSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'A raw login record response' })

export type LoginRecordSearchResponse = z.infer<typeof LoginRecordSearchResponseSchema>

export const LoginReportResponseSchema = z
  .object({
    hourlyCounts: z.array(CountSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Response for the login report.' })

export type LoginReportResponse = z.infer<typeof LoginReportResponseSchema>

export const LoginRequestSchema = z
  .object({
    loginId: z.string().exactOptional(),
    loginIdTypes: z.array(z.string()).exactOptional(),
    oneTimePassword: z.string().exactOptional(),
    password: z.string().exactOptional(),
    twoFactorTrustId: z.string().exactOptional(),
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
  })
  .meta({ description: 'Login API request object.' })

export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const LoginResponseSchema = z
  .object({
    actions: z.array(LoginPreventedResponseSchema).exactOptional(),
    changePasswordId: z.string().exactOptional(),
    changePasswordReason: ChangePasswordReasonSchema.exactOptional(),
    configurableMethods: z.array(z.string()).exactOptional(),
    emailVerificationId: z.string().exactOptional(),
    identityVerificationId: z.string().exactOptional(),
    methods: z.array(TwoFactorMethodSchema).exactOptional(),
    pendingIdPLinkId: z.string().exactOptional(),
    refreshToken: z.string().exactOptional(),
    refreshTokenId: z.uuid().exactOptional(),
    registrationVerificationId: z.string().exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
    threatsDetected: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    token: z.string().exactOptional(),
    tokenExpirationInstant: ZonedDateTimeSchema.exactOptional(),
    trustToken: z.string().exactOptional(),
    twoFactorId: z.string().exactOptional(),
    twoFactorTrustId: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: '' })

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const LogoutRequestSchema = z
  .object({
    global: z.boolean().exactOptional(),
    refreshToken: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({
    description: 'Request for the Logout API that can be used as an alternative to URL parameters.',
  })

export type LogoutRequest = z.infer<typeof LogoutRequestSchema>

export const LookupResponseSchema = z
  .object({ identityProvider: IdentityProviderDetailsSchema.exactOptional() })
  .meta({ description: '' })

export type LookupResponse = z.infer<typeof LookupResponseSchema>

export const MFATenantMetricSchema = z
  .object({
    challengeCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    failedAttemptCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    successCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
    description:
      'Reactor metric with counts of MFA challenges, successes, and failures for a tenant.',
  })

export type MFATenantMetric = z.infer<typeof MFATenantMetricSchema>

export const ManagedFieldsSchema = z
  .object({})
  .meta({
    description:
      'Contains the "managed"{@link FormField} keys. For these keys, FusionAuth controls the  field\'s control and data type.  <p>  The data type is always enforced, on both create and update.  The control is only defaulted  when omitted on create, and is otherwise left as submitted - it is not validated against  the managed definition. Once created, a mismatched control can only be fixed by deleting  and recreating the field, since updates always keep the field\'s existing control.  <p>  Internal Note: These fields are also declared in SQL in order to bootstrap the system. These need to stay in sync.  Any changes to these fields needs to also be reflected in mysql.sql and postgresql.sql',
  })

export type ManagedFields = z.infer<typeof ManagedFieldsSchema>

export const MaximumPasswordAgeSchema = z
  .object({ days: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: '' })

export type MaximumPasswordAge = z.infer<typeof MaximumPasswordAgeSchema>

export const MemberDeleteRequestSchema = z
  .object({
    memberIds: z.array(z.uuid()).exactOptional(),
    members: z.record(z.string(), z.array(z.uuid())).exactOptional(),
  })
  .meta({ description: 'Group Member Delete Request' })

export type MemberDeleteRequest = z.infer<typeof MemberDeleteRequestSchema>

export const MemberRequestSchema = z
  .object({ members: z.record(z.string(), z.array(GroupMemberSchema)).exactOptional() })
  .meta({ description: 'Group Member Request' })

export type MemberRequest = z.infer<typeof MemberRequestSchema>

export const MemberResponseSchema = z
  .object({ members: z.record(z.string(), z.array(GroupMemberSchema)).exactOptional() })
  .meta({ description: 'Group Member Response' })

export type MemberResponse = z.infer<typeof MemberResponseSchema>

export const MessageSchema = z.object({}).meta({ description: '' })

export type Message = z.infer<typeof MessageSchema>

export const MessageTypeSchema = z.enum(['SMS', 'Voice']).meta({ description: '' })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const MessageTemplateSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: MessageTypeSchema.exactOptional(),
  })
  .meta({ description: 'Stores an message template used to distribute messages;' })

export type MessageTemplate = z.infer<typeof MessageTemplateSchema>

export const MessageTemplateRequestSchema = z
  .object({ messageTemplate: MessageTemplateSchema.exactOptional() })
  .meta({ description: 'A Message Template Request to the API' })

export type MessageTemplateRequest = z.infer<typeof MessageTemplateRequestSchema>

export const MessageTemplateResponseSchema = z
  .object({
    messageTemplate: MessageTemplateSchema.exactOptional(),
    messageTemplates: z.array(MessageTemplateSchema).exactOptional(),
  })
  .meta({ description: '' })

export type MessageTemplateResponse = z.infer<typeof MessageTemplateResponseSchema>

export const MessengerRequestSchema = z
  .object({ messenger: BaseMessengerConfigurationSchema.exactOptional() })
  .meta({ description: '' })

export type MessengerRequest = z.infer<typeof MessengerRequestSchema>

export const MessengerResponseSchema = z
  .object({
    messenger: BaseMessengerConfigurationSchema.exactOptional(),
    messengers: z.array(BaseMessengerConfigurationSchema).exactOptional(),
  })
  .meta({ description: '' })

export type MessengerResponse = z.infer<typeof MessengerResponseSchema>

export const MessengerTransportSchema = z
  .object({})
  .meta({ description: '@deprecated since 1.65.0,  use {@code MessageType} instead' })

export type MessengerTransport = z.infer<typeof MessengerTransportSchema>

export const MinimumPasswordAgeSchema = z
  .object({ seconds: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: '' })

export type MinimumPasswordAge = z.infer<typeof MinimumPasswordAgeSchema>

export const MonthlyActiveUserReportResponseSchema = z
  .object({
    monthlyActiveUsers: z.array(CountSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Response for the daily active user report.' })

export type MonthlyActiveUserReportResponse = z.infer<typeof MonthlyActiveUserReportResponseSchema>

export const MultiFactorAuthenticatorMethodSchema = z.object({
  algorithm: TOTPAlgorithmSchema.exactOptional(),
  codeLength: z.int().exactOptional(),
  timeStep: z.int().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type MultiFactorAuthenticatorMethod = z.infer<typeof MultiFactorAuthenticatorMethodSchema>

export const MultiFactorEmailMethodSchema = z.object({
  templateId: z.uuid().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type MultiFactorEmailMethod = z.infer<typeof MultiFactorEmailMethodSchema>

export const MultiFactorSMSMethodSchema = z.object({
  messengerId: z.uuid().exactOptional(),
  templateId: z.uuid().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type MultiFactorSMSMethod = z.infer<typeof MultiFactorSMSMethodSchema>

export const MultiFactorVoiceMethodSchema = z.object({
  messengerId: z.uuid().exactOptional(),
  templateId: z.uuid().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type MultiFactorVoiceMethod = z.infer<typeof MultiFactorVoiceMethodSchema>

export const NonTransactionalEventSchema = z
  .object({})
  .meta({ description: 'A marker interface indicating this event cannot be made transactional.' })

export type NonTransactionalEvent = z.infer<typeof NonTransactionalEventSchema>

export const OAuthCodeAccessTokenRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    code: z.string().exactOptional(),
    grant_type: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
    tenantId: z.string().exactOptional(),
  })
  .meta({
    description:
      'The request object for exchanging an OAuth authorization code for an access token.',
  })

export type OAuthCodeAccessTokenRequest = z.infer<typeof OAuthCodeAccessTokenRequestSchema>

export const OAuthCodePKCEAccessTokenRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    code: z.string().exactOptional(),
    code_verifier: z.string().exactOptional(),
    grant_type: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'The request object to make a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a  code_verifier for an access token.',
  })

export type OAuthCodePKCEAccessTokenRequest = z.infer<typeof OAuthCodePKCEAccessTokenRequestSchema>

export const OAuthConfigurationResponseSchema = z
  .object({
    httpSessionMaxInactiveInterval: z.int().exactOptional(),
    logoutURL: z.url().exactOptional(),
    oauthConfiguration: OAuth2ConfigurationSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OAuthConfigurationResponse = z.infer<typeof OAuthConfigurationResponseSchema>

export const OAuthErrorTypeSchema = z.enum([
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
])

export type OAuthErrorType = z.infer<typeof OAuthErrorTypeSchema>

export const OAuthErrorReasonSchema = z.enum([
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
])

export type OAuthErrorReason = z.infer<typeof OAuthErrorReasonSchema>

export const OAuthErrorSchema = z
  .object({
    change_password_id: z.string().exactOptional(),
    error_description: z.string().exactOptional(),
    error: OAuthErrorTypeSchema.exactOptional(),
    error_uri: z.string().exactOptional(),
    two_factor_methods: z.array(TwoFactorMethodSchema).exactOptional(),
    error_reason: OAuthErrorReasonSchema.exactOptional(),
    two_factor_id: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type OAuthError = z.infer<typeof OAuthErrorSchema>

export const OAuthResponseSchema = z.object({}).meta({ description: '' })

export type OAuthResponse = z.infer<typeof OAuthResponseSchema>

export const ObjectIdentifiableSchema = z
  .object({})
  .meta({
    description:
      'A marker interface indicating this event is an event that can supply a linked object Id.',
  })

export type ObjectIdentifiable = z.infer<typeof ObjectIdentifiableSchema>

export const OpenIdConfigurationSchema = z
  .object({
    authorization_endpoint: z.string().exactOptional(),
    authorization_response_iss_parameter_supported: z.boolean().exactOptional(),
    backchannel_logout_supported: z.boolean().exactOptional(),
    claims_supported: z.array(z.string()).exactOptional(),
    client_id_metadata_document_supported: z.boolean().exactOptional(),
    code_challenge_methods_supported: z.array(z.string()).exactOptional(),
    device_authorization_endpoint: z.string().exactOptional(),
    dpop_signing_alg_values_supported: z.array(z.string()).exactOptional(),
    end_session_endpoint: z.string().exactOptional(),
    frontchannel_logout_supported: z.boolean().exactOptional(),
    grant_types_supported: z.array(z.string()).exactOptional(),
    id_token_signing_alg_values_supported: z.array(z.string()).exactOptional(),
    issuer: z.string().exactOptional(),
    jwks_uri: z.string().exactOptional(),
    response_modes_supported: z.array(z.string()).exactOptional(),
    response_types_supported: z.array(z.string()).exactOptional(),
    scopes_supported: z.array(z.string()).exactOptional(),
    subject_types_supported: z.array(z.string()).exactOptional(),
    token_endpoint: z.string().exactOptional(),
    token_endpoint_auth_methods_supported: z.array(z.string()).exactOptional(),
    userinfo_endpoint: z.string().exactOptional(),
    userinfo_signing_alg_values_supported: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'OpenID Connect Configuration as described by the <a href="https:openid.netspecsopenid-connect-discovery-1_0.html#ProviderMetadata">OpenID  Provider Metadata<a>.',
  })

export type OpenIdConfiguration = z.infer<typeof OpenIdConfigurationSchema>

export const PasswordBreachDetectionSchema = z
  .object({
    matchMode: BreachMatchModeSchema.exactOptional(),
    notifyUserEmailTemplateId: z.uuid().exactOptional(),
    onLogin: BreachActionSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type PasswordBreachDetection = z.infer<typeof PasswordBreachDetectionSchema>

export const PasswordEncryptionConfigurationSchema = z
  .object({
    encryptionScheme: z.string().exactOptional(),
    encryptionSchemeFactor: z.int().exactOptional(),
    modifyEncryptionSchemeOnLogin: z.boolean().exactOptional(),
  })
  .meta({ description: 'Password Encryption Scheme Configuration' })

export type PasswordEncryptionConfiguration = z.infer<typeof PasswordEncryptionConfigurationSchema>

export const PasswordTypeSchema = z
  .enum(['PLAINTEXT', 'HASHED'])
  .meta({ description: 'Indicates whether a password is plaintext or hashed' })

export type PasswordType = z.infer<typeof PasswordTypeSchema>

export const RememberPreviousPasswordsSchema = z
  .object({ count: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: '' })

export type RememberPreviousPasswords = z.infer<typeof RememberPreviousPasswordsSchema>

export const PasswordValidationRulesSchema = z
  .object({
    breachDetection: PasswordBreachDetectionSchema.exactOptional(),
    disallowUserLoginId: z.boolean().exactOptional(),
    maxLength: z.int().exactOptional(),
    minLength: z.int().exactOptional(),
    rememberPreviousPasswords: RememberPreviousPasswordsSchema.exactOptional(),
    requireMixedCase: z.boolean().exactOptional(),
    requireNonAlpha: z.boolean().exactOptional(),
    requireNumber: z.boolean().exactOptional(),
    validateOnLogin: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type PasswordValidationRules = z.infer<typeof PasswordValidationRulesSchema>

export const PasswordValidationRulesResponseSchema = z
  .object({ passwordValidationRules: PasswordValidationRulesSchema.exactOptional() })
  .meta({ description: '' })

export type PasswordValidationRulesResponse = z.infer<typeof PasswordValidationRulesResponseSchema>

export const PasswordlessIdentityProviderSchema = z
  .object({})
  .meta({
    description:
      'Interface for all identity providers that are passwordless and do not accept a password.',
  })

export type PasswordlessIdentityProvider = z.infer<typeof PasswordlessIdentityProviderSchema>

export const PasswordlessLoginRequestSchema = z
  .object({
    code: z.string().exactOptional(),
    oneTimeCode: z.string().exactOptional(),
    twoFactorTrustId: z.string().exactOptional(),
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type PasswordlessLoginRequest = z.infer<typeof PasswordlessLoginRequestSchema>

export const PasswordlessSendRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    code: z.string().exactOptional(),
    loginId: z.string().exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
  })
  .meta({ description: '' })

export type PasswordlessSendRequest = z.infer<typeof PasswordlessSendRequestSchema>

export const PasswordlessStartRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdTypes: z.array(z.string()).exactOptional(),
    loginStrategy: PasswordlessStrategySchema.exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
  })
  .meta({ description: '' })

export type PasswordlessStartRequest = z.infer<typeof PasswordlessStartRequestSchema>

export const PasswordlessStartResponseSchema = z
  .object({ code: z.string().exactOptional(), oneTimeCode: z.string().exactOptional() })
  .meta({ description: '' })

export type PasswordlessStartResponse = z.infer<typeof PasswordlessStartResponseSchema>

export const PendingResponseSchema = z
  .object({ users: z.array(UserSchema).exactOptional() })
  .meta({ description: '' })

export type PendingResponse = z.infer<typeof PendingResponseSchema>

export const PhoneUnverifiedOptionsSchema = z
  .object({
    allowPhoneNumberChangeWhenGated: z.boolean().exactOptional(),
    behavior: UnverifiedBehaviorSchema.exactOptional(),
  })
  .meta({ description: 'Configuration for unverified phone number identities.' })

export type PhoneUnverifiedOptions = z.infer<typeof PhoneUnverifiedOptionsSchema>

export const TokenExchangePolicyDecisionSchema = z
  .enum(['ALLOW', 'DENY', 'ERROR'])
  .meta({ description: 'The decision returned by the policy engine.' })

export type TokenExchangePolicyDecision = z.infer<typeof TokenExchangePolicyDecisionSchema>

export const TokenExchangePolicyEngineSchema = z
  .enum(['ENTITY', 'LAMBDA'])
  .meta({ description: 'The policy engine used to authorize an RFC 8693 token exchange request.' })

export type TokenExchangePolicyEngine = z.infer<typeof TokenExchangePolicyEngineSchema>

export const PolicyInfoSchema = z
  .object({
    decision: TokenExchangePolicyDecisionSchema.exactOptional(),
    decisionDurationMs: z.int().exactOptional(),
    engine: TokenExchangePolicyEngineSchema.exactOptional(),
  })
  .meta({
    description: 'Nested structure for policy evaluation information in the webhook payload.',
  })

export type PolicyInfo = z.infer<typeof PolicyInfoSchema>

export const PolicyLambdaContextSchema = z
  .object({ tenantId: z.uuid().exactOptional() })
  .meta({ description: 'Immutable context provided to a Token Exchange Policy Lambda.' })

export type PolicyLambdaContext = z.infer<typeof PolicyLambdaContextSchema>

export const SubjectTokenValidationStatusSchema = z
  .enum(['AUTHORITATIVE', 'BEST_EFFORT', 'FAILED'])
  .meta({
    description:
      'How much confidence we have in the validation of the subject token that was presented. These values are specified by the ARC and are  stored by name, so they may not be renamed without a migration.',
  })

export type SubjectTokenValidationStatus = z.infer<typeof SubjectTokenValidationStatusSchema>

export const PolicyLambdaExchangeSchema = z
  .object({
    clientId: z.string().exactOptional(),
    requestedAudiencesAndResources: z.array(z.string()).exactOptional(),
    requestedScopes: z.array(z.string()).exactOptional(),
    subjectTokenClaims: z.record(z.string(), z.object({})).exactOptional(),
    subjectTokenValidationStatus: SubjectTokenValidationStatusSchema.exactOptional(),
  })
  .meta({ description: 'Immutable request data provided to a Token Exchange Policy Lambda.' })

export type PolicyLambdaExchange = z.infer<typeof PolicyLambdaExchangeSchema>

export const PolicyLambdaResultSchema = z
  .object({
    decision: TokenExchangePolicyDecisionSchema.exactOptional(),
    denial: DenialSchema.exactOptional(),
    granted: GrantedSchema.exactOptional(),
  })
  .meta({ description: 'Mutable decision written by a Token Exchange Policy Lambda.' })

export type PolicyLambdaResult = z.infer<typeof PolicyLambdaResultSchema>

export const PreviewMessageTemplateRequestSchema = z
  .object({
    locale: LocaleSchema.exactOptional(),
    messageTemplate: MessageTemplateSchema.exactOptional(),
  })
  .meta({ description: '' })

export type PreviewMessageTemplateRequest = z.infer<typeof PreviewMessageTemplateRequestSchema>

export const SMSMessageSchema = z
  .object({
    code: z.string().exactOptional(),
    phoneNumber: z.string().exactOptional(),
    textMessage: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type SMSMessage = z.infer<typeof SMSMessageSchema>

export const PreviewMessageTemplateResponseSchema = z
  .object({
    errors: ErrorsSchema.exactOptional(),
    message: SMSMessageSchema.exactOptional(),
    previewMessage: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type PreviewMessageTemplateResponse = z.infer<typeof PreviewMessageTemplateResponseSchema>

export const PreviewRequestSchema = z
  .object({
    emailTemplate: EmailTemplateSchema.exactOptional(),
    locale: LocaleSchema.exactOptional(),
  })
  .meta({ description: '' })

export type PreviewRequest = z.infer<typeof PreviewRequestSchema>

export const PreviewResponseSchema = z
  .object({ email: EmailSchema.exactOptional(), errors: ErrorsSchema.exactOptional() })
  .meta({ description: '' })

export type PreviewResponse = z.infer<typeof PreviewResponseSchema>

export const PublicKeyCredentialTypeSchema = z
  .literal('publicKey')
  .meta({
    description:
      'Defines valid credential types. This is an extension point in the WebAuthn spec. The only defined value at this time is "public-key"',
  })

export type PublicKeyCredentialType = z.infer<typeof PublicKeyCredentialTypeSchema>

export const PublicKeyCredentialDescriptorSchema = z
  .object({
    id: z.string().exactOptional(),
    transports: z.array(z.string()).exactOptional(),
    type: PublicKeyCredentialTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Contains attributes for the Relying Party to refer to an existing public key credential as an input parameter.',
  })

export type PublicKeyCredentialDescriptor = z.infer<typeof PublicKeyCredentialDescriptorSchema>

export const WebAuthnRegistrationExtensionOptionsSchema = z
  .object({ credProps: z.boolean().exactOptional() })
  .meta({ description: 'Options to request extensions during credential registration' })

export type WebAuthnRegistrationExtensionOptions = z.infer<
  typeof WebAuthnRegistrationExtensionOptionsSchema
>

export const PublicKeyCredentialParametersSchema = z
  .object({
    alg: CoseAlgorithmIdentifierSchema.exactOptional(),
    type: PublicKeyCredentialTypeSchema.exactOptional(),
  })
  .meta({
    description: 'Supply information on credential type and algorithm to the <i>authenticator<i>.',
  })

export type PublicKeyCredentialParameters = z.infer<typeof PublicKeyCredentialParametersSchema>

export const PublicKeyCredentialRelyingPartyEntitySchema = z
  .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({
    description:
      'Supply additional information about the Relying Party when creating a new credential',
  })

export type PublicKeyCredentialRelyingPartyEntity = z.infer<
  typeof PublicKeyCredentialRelyingPartyEntitySchema
>

export const PublicKeyCredentialUserEntitySchema = z
  .object({
    displayName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description:
      'Supply additional information about the user account when creating a new credential',
  })

export type PublicKeyCredentialUserEntity = z.infer<typeof PublicKeyCredentialUserEntitySchema>

export const PublicKeyCredentialCreationOptionsSchema = z
  .object({
    attestation: AttestationConveyancePreferenceSchema.exactOptional(),
    authenticatorSelection: AuthenticatorSelectionCriteriaSchema.exactOptional(),
    challenge: z.string().exactOptional(),
    excludeCredentials: z.array(PublicKeyCredentialDescriptorSchema).exactOptional(),
    extensions: WebAuthnRegistrationExtensionOptionsSchema.exactOptional(),
    pubKeyCredParams: z.array(PublicKeyCredentialParametersSchema).exactOptional(),
    rp: PublicKeyCredentialRelyingPartyEntitySchema.exactOptional(),
    timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    user: PublicKeyCredentialUserEntitySchema.exactOptional(),
  })
  .meta({
    description: 'Allows the Relying Party to specify desired attributes of a new credential.',
  })

export type PublicKeyCredentialCreationOptions = z.infer<
  typeof PublicKeyCredentialCreationOptionsSchema
>

export const PublicKeyCredentialEntitySchema = z
  .object({ name: z.string().exactOptional() })
  .meta({
    description:
      'Describes a user account or WebAuthn Relying Party associated with a public key credential',
  })

export type PublicKeyCredentialEntity = z.infer<typeof PublicKeyCredentialEntitySchema>

export const PublicKeyCredentialRequestOptionsSchema = z
  .object({
    allowCredentials: z.array(PublicKeyCredentialDescriptorSchema).exactOptional(),
    challenge: z.string().exactOptional(),
    rpId: z.string().exactOptional(),
    timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    userVerification: UserVerificationRequirementSchema.exactOptional(),
  })
  .meta({
    description:
      'Provides the <i>authenticator<i> with the data it needs to generate an assertion.',
  })

export type PublicKeyCredentialRequestOptions = z.infer<
  typeof PublicKeyCredentialRequestOptionsSchema
>

export const PublicKeyResponseSchema = z
  .object({
    publicKey: z.string().exactOptional(),
    publicKeys: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ description: 'JWT Public Key Response Object' })

export type PublicKeyResponse = z.infer<typeof PublicKeyResponseSchema>

export const RateLimitedRequestConfigurationSchema = z
  .object({
    limit: z.int().exactOptional(),
    timePeriodInSeconds: z.int().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type RateLimitedRequestConfiguration = z.infer<typeof RateLimitedRequestConfigurationSchema>

export const RawLoginSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    instant: ZonedDateTimeSchema.exactOptional(),
    ipAddress: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: 'Raw login information for each time a user logs into an application.' })

export type RawLogin = z.infer<typeof RawLoginSchema>

export const ReactorFeatureStatusSchema = z
  .enum(['ACTIVE', 'DISCONNECTED', 'PENDING', 'DISABLED', 'UNKNOWN'])
  .meta({ description: '' })

export type ReactorFeatureStatus = z.infer<typeof ReactorFeatureStatusSchema>

export const ReactorMetricsSchema = z
  .object({
    breachedPasswordMetrics: z
      .record(z.string(), BreachedPasswordTenantMetricSchema)
      .exactOptional(),
    mfaMetrics: z.record(z.string(), MFATenantMetricSchema).exactOptional(),
  })
  .meta({ description: '' })

export type ReactorMetrics = z.infer<typeof ReactorMetricsSchema>

export const ReactorMetricsResponseSchema = z
  .object({ metrics: ReactorMetricsSchema.exactOptional() })
  .meta({ description: '' })

export type ReactorMetricsResponse = z.infer<typeof ReactorMetricsResponseSchema>

export const ReactorRequestSchema = z
  .object({ license: z.string().exactOptional(), licenseId: z.string().exactOptional() })
  .meta({ description: 'Request for managing FusionAuth Reactor and licenses.' })

export type ReactorRequest = z.infer<typeof ReactorRequestSchema>

export const ReactorStatusSchema = z
  .object({
    advancedIdentityProviders: ReactorFeatureStatusSchema.exactOptional(),
    advancedLambdas: ReactorFeatureStatusSchema.exactOptional(),
    advancedMultiFactorAuthentication: ReactorFeatureStatusSchema.exactOptional(),
    advancedOAuthScopes: ReactorFeatureStatusSchema.exactOptional(),
    advancedOAuthScopesCustomScopes: ReactorFeatureStatusSchema.exactOptional(),
    advancedOAuthScopesThirdPartyApplications: ReactorFeatureStatusSchema.exactOptional(),
    advancedRegistration: ReactorFeatureStatusSchema.exactOptional(),
    applicationMultiFactorAuthentication: ReactorFeatureStatusSchema.exactOptional(),
    applicationThemes: ReactorFeatureStatusSchema.exactOptional(),
    breachedPasswordDetection: ReactorFeatureStatusSchema.exactOptional(),
    cimd: ReactorFeatureStatusSchema.exactOptional(),
    clientRiskConfiguration: ReactorFeatureStatusSchema.exactOptional(),
    connectors: ReactorFeatureStatusSchema.exactOptional(),
    dPoP: ReactorFeatureStatusSchema.exactOptional(),
    entityManagement: ReactorFeatureStatusSchema.exactOptional(),
    expiration: LocalDateSchema.exactOptional(),
    imfaWebhooks: ReactorFeatureStatusSchema.exactOptional(),
    intelligentMFA: ReactorFeatureStatusSchema.exactOptional(),
    ipGeoLocation: ReactorFeatureStatusSchema.exactOptional(),
    ipReputation: ReactorFeatureStatusSchema.exactOptional(),
    legacyAdapter: ReactorFeatureStatusSchema.exactOptional(),
    licenseAttributes: z.record(z.string(), z.string()).exactOptional(),
    licensed: z.boolean().exactOptional(),
    multiFactorLambdas: ReactorFeatureStatusSchema.exactOptional(),
    scimServer: ReactorFeatureStatusSchema.exactOptional(),
    tenantManagerApplication: ReactorFeatureStatusSchema.exactOptional(),
    threatDetection: ReactorFeatureStatusSchema.exactOptional(),
    tokenExchange: ReactorFeatureStatusSchema.exactOptional(),
    universalApplication: ReactorFeatureStatusSchema.exactOptional(),
    userAgentReputation: ReactorFeatureStatusSchema.exactOptional(),
    webAuthn: ReactorFeatureStatusSchema.exactOptional(),
    webAuthnPlatformAuthenticators: ReactorFeatureStatusSchema.exactOptional(),
    webAuthnRoamingAuthenticators: ReactorFeatureStatusSchema.exactOptional(),
  })
  .meta({ description: '' })

export type ReactorStatus = z.infer<typeof ReactorStatusSchema>

export const ReactorResponseSchema = z
  .object({ status: ReactorStatusSchema.exactOptional() })
  .meta({ description: '' })

export type ReactorResponse = z.infer<typeof ReactorResponseSchema>

export const RecentLoginResponseSchema = z
  .object({ logins: z.array(DisplayableRawLoginSchema).exactOptional() })
  .meta({ description: 'Response for the user login report.' })

export type RecentLoginResponse = z.infer<typeof RecentLoginResponseSchema>

export const RefreshRequestSchema = z
  .object({
    refreshToken: z.string().exactOptional(),
    timeToLiveInSeconds: z.int().exactOptional(),
    token: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type RefreshRequest = z.infer<typeof RefreshRequestSchema>

export const RefreshResponseSchema = z.object({}).meta({ description: '' })

export type RefreshResponse = z.infer<typeof RefreshResponseSchema>

export const RefreshTokenAccessTokenRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    grant_type: z.string().exactOptional(),
    refresh_token: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    user_code: z.string().exactOptional(),
  })
  .meta({ description: 'The request object to exchange a Refresh Token for an Access Token.' })

export type RefreshTokenAccessTokenRequest = z.infer<typeof RefreshTokenAccessTokenRequestSchema>

export const RefreshTokenImportRequestSchema = z
  .object({
    refreshTokens: z.array(RefreshTokenSchema).exactOptional(),
    validateDbConstraints: z.boolean().exactOptional(),
  })
  .meta({ description: 'Refresh Token Import request.' })

export type RefreshTokenImportRequest = z.infer<typeof RefreshTokenImportRequestSchema>

export const RefreshTokenResponseSchema = z
  .object({
    refreshToken: RefreshTokenSchema.exactOptional(),
    refreshTokens: z.array(RefreshTokenSchema).exactOptional(),
  })
  .meta({ description: 'API response for retrieving Refresh Tokens' })

export type RefreshTokenResponse = z.infer<typeof RefreshTokenResponseSchema>

export const RefreshTokenRevokeRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    token: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({
    description:
      'Request for the Refresh Token API to revoke a refresh token rather than using the URL parameters.',
  })

export type RefreshTokenRevokeRequest = z.infer<typeof RefreshTokenRevokeRequestSchema>

export const RegistrationDeleteRequestSchema = z
  .object({ eventInfo: EventInfoSchema.exactOptional() })
  .meta({ description: 'Registration delete API request object.' })

export type RegistrationDeleteRequest = z.infer<typeof RegistrationDeleteRequestSchema>

export const RegistrationReportResponseSchema = z
  .object({
    hourlyCounts: z.array(CountSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Response for the registration report.' })

export type RegistrationReportResponse = z.infer<typeof RegistrationReportResponseSchema>

export const SendSetPasswordIdentityTypeSchema = z
  .enum(['email', 'phone', 'doNotSend'])
  .meta({
    description:
      'Used to indicate which identity type a password "request" might go to. It could be  used for send set passwords or send password resets.',
  })

export type SendSetPasswordIdentityType = z.infer<typeof SendSetPasswordIdentityTypeSchema>

export const RegistrationRequestSchema = z
  .object({
    disableDomainBlock: z.boolean().exactOptional(),
    generateAuthenticationToken: z.boolean().exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    sendSetPasswordEmail: z.boolean().exactOptional(),
    sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
    skipRegistrationVerification: z.boolean().exactOptional(),
    skipVerification: z.boolean().exactOptional(),
    user: UserSchema.exactOptional(),
    verificationIds: z.array(z.string()).exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'Registration API request object.' })

export type RegistrationRequest = z.infer<typeof RegistrationRequestSchema>

export const VerificationIdSchema = z.object({
  id: z.string().exactOptional(),
  oneTimeCode: z.string().exactOptional(),
  type: IdentityTypeSchema.exactOptional(),
  value: z.string().exactOptional(),
})

export type VerificationId = z.infer<typeof VerificationIdSchema>

export const RegistrationResponseSchema = z
  .object({
    refreshToken: z.string().exactOptional(),
    refreshTokenId: z.uuid().exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    registrationVerificationId: z.string().exactOptional(),
    registrationVerificationOneTimeCode: z.string().exactOptional(),
    token: z.string().exactOptional(),
    tokenExpirationInstant: ZonedDateTimeSchema.exactOptional(),
    user: UserSchema.exactOptional(),
    verificationIds: z.array(VerificationIdSchema).exactOptional(),
  })
  .meta({ description: 'Registration API request object.' })

export type RegistrationResponse = z.infer<typeof RegistrationResponseSchema>

export const ReindexRequestSchema = z
  .object({ index: z.string().exactOptional() })
  .meta({ description: 'Reindex API request' })

export type ReindexRequest = z.infer<typeof ReindexRequestSchema>

export const ReloadRequestSchema = z
  .object({ names: z.array(z.string()).exactOptional() })
  .meta({ description: '' })

export type ReloadRequest = z.infer<typeof ReloadRequestSchema>

export const RequiredLambdaResultSchema = z
  .object({
    required: z.boolean().exactOptional(),
    sendSuspiciousLoginEvent: z.boolean().exactOptional(),
  })
  .meta({
    description: "Represents the inbound lambda parameter 'result' for MFA Required lambdas.",
  })

export type RequiredLambdaResult = z.infer<typeof RequiredLambdaResultSchema>

export const RequiresCORSConfigurationSchema = z
  .object({})
  .meta({ description: 'Interface describing the need for CORS configuration.' })

export type RequiresCORSConfiguration = z.infer<typeof RequiresCORSConfigurationSchema>

export const RetrieveUserCodeRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    user_code: z.string().exactOptional(),
  })
  .meta({
    description:
      'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant.',
  })

export type RetrieveUserCodeRequest = z.infer<typeof RetrieveUserCodeRequestSchema>

export const RetrieveUserCodeUsingAPIKeyRequestSchema = z
  .object({ tenantId: z.uuid().exactOptional(), user_code: z.string().exactOptional() })
  .meta({
    description:
      'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant using an API key',
  })

export type RetrieveUserCodeUsingAPIKeyRequest = z.infer<
  typeof RetrieveUserCodeUsingAPIKeyRequestSchema
>

export const SAMLv2ApplicationConfigurationSchema = z
  .object({
    buttonImageURL: z.url().exactOptional(),
    buttonText: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type SAMLv2ApplicationConfiguration = z.infer<typeof SAMLv2ApplicationConfigurationSchema>

export const SAMLv2IdPInitiatedApplicationConfigurationSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    createRegistration: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type SAMLv2IdPInitiatedApplicationConfiguration = z.infer<
  typeof SAMLv2IdPInitiatedApplicationConfigurationSchema
>

export const SMSMessageTemplateSchema = z
  .object({
    defaultTemplate: z.string().exactOptional(),
    localizedTemplates: LocalizedStringsSchema.exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: MessageTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type SMSMessageTemplate = z.infer<typeof SMSMessageTemplateSchema>

export const UserSearchCriteriaSchema = z
  .object({
    accurateTotal: z.boolean().exactOptional(),
    ids: z.array(z.uuid()).exactOptional(),
    nextResults: z.string().exactOptional(),
    query: z.string().exactOptional(),
    queryString: z.string().exactOptional(),
    sortFields: z.array(SortFieldSchema).exactOptional(),
  })
  .meta({
    description:
      'This class is the user query. It provides a build pattern as well as public fields for use on forms and in actions.',
  })

export type UserSearchCriteria = z.infer<typeof UserSearchCriteriaSchema>

export const SearchRequestSchema = z
  .object({
    search: UserSearchCriteriaSchema.exactOptional(),
    expand: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Search API request.' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SearchResponseSchema = z
  .object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    nextResults: z.string().exactOptional(),
    users: z.array(UserSchema).exactOptional(),
    expandable: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Search API response.' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const SearchResultsSchema = z
  .object({
    nextResults: z.string().exactOptional(),
    results: z.array(z.object({})).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalEqualToActual: z.boolean().exactOptional(),
  })
  .meta({ description: 'Search results.' })

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const SecretResponseSchema = z
  .object({ secret: z.string().exactOptional(), secretBase32Encoded: z.string().exactOptional() })
  .meta({ description: '' })

export type SecretResponse = z.infer<typeof SecretResponseSchema>

export const SecureIdentitySchema = z
  .object({
    identities: z.array(UserIdentitySchema).exactOptional(),
    breachedPasswordLastCheckedInstant: ZonedDateTimeSchema.exactOptional(),
    breachedPasswordStatus: BreachedPasswordStatusSchema.exactOptional(),
    connectorId: z.uuid().exactOptional(),
    encryptionScheme: z.string().exactOptional(),
    factor: z.int().exactOptional(),
    id: z.uuid().exactOptional(),
    lastLoginInstant: ZonedDateTimeSchema.exactOptional(),
    password: z.string().exactOptional(),
    passwordChangeReason: ChangePasswordReasonSchema.exactOptional(),
    passwordChangeRequired: z.boolean().exactOptional(),
    passwordLastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    salt: z.string().exactOptional(),
    uniqueUsername: z.string().exactOptional(),
    username: z.string().exactOptional(),
    usernameStatus: ContentStatusSchema.exactOptional(),
    verified: z.boolean().exactOptional(),
    verifiedInstant: ZonedDateTimeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type SecureIdentity = z.infer<typeof SecureIdentitySchema>

export const SendRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    bccAddresses: z.array(z.string()).exactOptional(),
    ccAddresses: z.array(z.string()).exactOptional(),
    preferredLanguages: z.array(LocaleSchema).exactOptional(),
    requestData: z.record(z.string(), z.object({})).exactOptional(),
    toAddresses: z.array(EmailAddressSchema).exactOptional(),
    userIds: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: '' })

export type SendRequest = z.infer<typeof SendRequestSchema>

export const SendResponseSchema = z
  .object({
    anonymousResults: z.record(z.string(), EmailTemplateErrorsSchema).exactOptional(),
    results: z.record(z.string(), EmailTemplateErrorsSchema).exactOptional(),
  })
  .meta({ description: '' })

export type SendResponse = z.infer<typeof SendResponseSchema>

export const SimpleThemeVariablesSchema = z
  .object({
    alertBackgroundColor: z.string().exactOptional(),
    alertFontColor: z.string().exactOptional(),
    backgroundImageURL: z.url().exactOptional(),
    backgroundSize: z.string().exactOptional(),
    borderRadius: z.string().exactOptional(),
    deleteButtonColor: z.string().exactOptional(),
    deleteButtonFocusColor: z.string().exactOptional(),
    deleteButtonTextColor: z.string().exactOptional(),
    deleteButtonTextFocusColor: z.string().exactOptional(),
    errorFontColor: z.string().exactOptional(),
    errorIconColor: z.string().exactOptional(),
    favicons: z.array(FaviconSchema).exactOptional(),
    fontColor: z.string().exactOptional(),
    fontFamily: z.string().exactOptional(),
    footerDisplay: z.boolean().exactOptional(),
    iconBackgroundColor: z.string().exactOptional(),
    iconColor: z.string().exactOptional(),
    infoIconColor: z.string().exactOptional(),
    inputBackgroundColor: z.string().exactOptional(),
    inputIconColor: z.string().exactOptional(),
    inputTextColor: z.string().exactOptional(),
    linkTextColor: z.string().exactOptional(),
    linkTextFocusColor: z.string().exactOptional(),
    logoImageSize: z.string().exactOptional(),
    logoImageURL: z.url().exactOptional(),
    monoFontColor: z.string().exactOptional(),
    monoFontFamily: z.string().exactOptional(),
    pageBackgroundColor: z.string().exactOptional(),
    panelBackgroundColor: z.string().exactOptional(),
    primaryButtonColor: z.string().exactOptional(),
    primaryButtonFocusColor: z.string().exactOptional(),
    primaryButtonTextColor: z.string().exactOptional(),
    primaryButtonTextFocusColor: z.string().exactOptional(),
  })
  .meta({ description: 'Theme object for values used in the css variables for simple themes.' })

export type SimpleThemeVariables = z.infer<typeof SimpleThemeVariablesSchema>

export const StatusResponseSchema = z
  .object({})
  .meta({ description: 'The public Status API response' })

export type StatusResponse = z.infer<typeof StatusResponseSchema>

export const SubjectTokenInfoSchema = z
  .object({
    iss: z.string().exactOptional(),
    jti: z.string().exactOptional(),
    sub: z.string().exactOptional(),
    type: z.string().exactOptional(),
    validationStatus: SubjectTokenValidationStatusSchema.exactOptional(),
  })
  .meta({ description: 'Nested structure for subject token information in the webhook payload.' })

export type SubjectTokenInfo = z.infer<typeof SubjectTokenInfoSchema>

export const SupportsPostBindingsSchema = z
  .object({})
  .meta({
    description:
      'Helper interface that indicates an identity provider can be federated to using the HTTP POST method.',
  })

export type SupportsPostBindings = z.infer<typeof SupportsPostBindingsSchema>

export const TokenExchangeAuditLogConfigurationSchema = z
  .object({ numberOfDaysToRetain: z.int().exactOptional() })
  .meta({
    description:
      'The system configuration for token exchange audit log data.  <p>  Deleting these entries is mandatory, so this configuration intentionally has no enabled flag. Token exchange volume can be high enough  that retaining entries indefinitely would grow the database without bound. Longer retention is served by ingesting the token exchange  webhooks into external storage.',
  })

export type TokenExchangeAuditLogConfiguration = z.infer<
  typeof TokenExchangeAuditLogConfigurationSchema
>

export const SystemTrustedProxyConfigurationPolicySchema = z
  .enum(['All', 'OnlyConfigured'])
  .meta({ description: '' })

export type SystemTrustedProxyConfigurationPolicy = z.infer<
  typeof SystemTrustedProxyConfigurationPolicySchema
>

export const SystemTrustedProxyConfigurationSchema = z
  .object({
    trustPolicy: SystemTrustedProxyConfigurationPolicySchema.exactOptional(),
    trusted: z.array(z.string()).exactOptional(),
  })
  .meta({ description: '' })

export type SystemTrustedProxyConfiguration = z.infer<typeof SystemTrustedProxyConfigurationSchema>

export const UIConfigurationSchema = z.object({
  headerColor: z.string().exactOptional(),
  logoURL: z.string().exactOptional(),
  menuFontColor: z.string().exactOptional(),
})

export type UIConfiguration = z.infer<typeof UIConfigurationSchema>

export const UsageDataConfigurationSchema = z
  .object({ numberOfDaysToRetain: z.int().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: 'Config for Usage Data  Stats' })

export type UsageDataConfiguration = z.infer<typeof UsageDataConfigurationSchema>

export const WebhookEventLogConfigurationSchema = z
  .object({
    delete: DeleteConfigurationSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'The system configuration for Webhook Event Log data.' })

export type WebhookEventLogConfiguration = z.infer<typeof WebhookEventLogConfigurationSchema>

export const SystemConfigurationSchema = z
  .object({
    auditLogConfiguration: AuditLogConfigurationSchema.exactOptional(),
    corsConfiguration: CORSConfigurationSchema.exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    eventLogConfiguration: EventLogConfigurationSchema.exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    loginRecordConfiguration: LoginRecordConfigurationSchema.exactOptional(),
    reportTimezone: ZoneIdSchema.exactOptional(),
    tokenExchangeAuditLogConfiguration: TokenExchangeAuditLogConfigurationSchema.exactOptional(),
    trustedProxyConfiguration: SystemTrustedProxyConfigurationSchema.exactOptional(),
    uiConfiguration: UIConfigurationSchema.exactOptional(),
    usageDataConfiguration: UsageDataConfigurationSchema.exactOptional(),
    webhookEventLogConfiguration: WebhookEventLogConfigurationSchema.exactOptional(),
  })
  .meta({ description: '' })

export type SystemConfiguration = z.infer<typeof SystemConfigurationSchema>

export const SystemConfigurationRequestSchema = z
  .object({ systemConfiguration: SystemConfigurationSchema.exactOptional() })
  .meta({ description: 'Request for the system configuration API.' })

export type SystemConfigurationRequest = z.infer<typeof SystemConfigurationRequestSchema>

export const SystemConfigurationResponseSchema = z
  .object({ systemConfiguration: SystemConfigurationSchema.exactOptional() })
  .meta({ description: 'Response for the system configuration API.' })

export type SystemConfigurationResponse = z.infer<typeof SystemConfigurationResponseSchema>

export const SystemLogsExportRequestSchema = z
  .object({
    includeArchived: z.boolean().exactOptional(),
    lastNBytes: z.int().exactOptional(),
    dateTimeSecondsFormat: z.string().exactOptional(),
    zoneId: ZoneIdSchema.exactOptional(),
  })
  .meta({ description: '' })

export type SystemLogsExportRequest = z.infer<typeof SystemLogsExportRequestSchema>

export const TemplatesSchema = z.object({
  accountEdit: z.string().exactOptional(),
  accountIndex: z.string().exactOptional(),
  accountTwoFactorDisable: z.string().exactOptional(),
  accountTwoFactorEdit: z.string().exactOptional(),
  accountTwoFactorEnable: z.string().exactOptional(),
  accountTwoFactorIndex: z.string().exactOptional(),
  accountWebAuthnAdd: z.string().exactOptional(),
  accountWebAuthnDelete: z.string().exactOptional(),
  accountWebAuthnIndex: z.string().exactOptional(),
  confirmationRequired: z.string().exactOptional(),
  emailComplete: z.string().exactOptional(),
  emailSent: z.string().exactOptional(),
  emailVerificationRequired: z.string().exactOptional(),
  emailVerify: z.string().exactOptional(),
  helpers: z.string().exactOptional(),
  index: z.string().exactOptional(),
  oauth2Authorize: z.string().exactOptional(),
  oauth2AuthorizedNotRegistered: z.string().exactOptional(),
  oauth2ChildRegistrationNotAllowed: z.string().exactOptional(),
  oauth2ChildRegistrationNotAllowedComplete: z.string().exactOptional(),
  oauth2CompleteRegistration: z.string().exactOptional(),
  oauth2Consent: z.string().exactOptional(),
  oauth2Device: z.string().exactOptional(),
  oauth2DeviceComplete: z.string().exactOptional(),
  oauth2Error: z.string().exactOptional(),
  oauth2Logout: z.string().exactOptional(),
  oauth2Passwordless: z.string().exactOptional(),
  oauth2Register: z.string().exactOptional(),
  oauth2StartIdPLink: z.string().exactOptional(),
  oauth2TwoFactor: z.string().exactOptional(),
  oauth2TwoFactorEnable: z.string().exactOptional(),
  oauth2TwoFactorEnableComplete: z.string().exactOptional(),
  oauth2TwoFactorMethods: z.string().exactOptional(),
  oauth2Wait: z.string().exactOptional(),
  oauth2WebAuthn: z.string().exactOptional(),
  oauth2WebAuthnReauth: z.string().exactOptional(),
  oauth2WebAuthnReauthEnable: z.string().exactOptional(),
  passwordChange: z.string().exactOptional(),
  passwordComplete: z.string().exactOptional(),
  passwordForgot: z.string().exactOptional(),
  passwordSent: z.string().exactOptional(),
  phoneComplete: z.string().exactOptional(),
  phoneSent: z.string().exactOptional(),
  phoneVerificationRequired: z.string().exactOptional(),
  phoneVerify: z.string().exactOptional(),
  registrationComplete: z.string().exactOptional(),
  registrationSent: z.string().exactOptional(),
  registrationVerificationRequired: z.string().exactOptional(),
  registrationVerify: z.string().exactOptional(),
  samlv2Logout: z.string().exactOptional(),
  unauthorized: z.string().exactOptional(),
  emailSend: z.string().exactOptional(),
  registrationSend: z.string().exactOptional(),
})

export type Templates = z.infer<typeof TemplatesSchema>

export const TenantAccessControlConfigurationSchema = z
  .object({ uiIPAccessControlListId: z.uuid().exactOptional() })
  .meta({ description: '' })

export type TenantAccessControlConfiguration = z.infer<
  typeof TenantAccessControlConfigurationSchema
>

export const TenantCaptchaConfigurationSchema = z
  .object({
    captchaMethod: CaptchaMethodSchema.exactOptional(),
    secretKey: z.string().exactOptional(),
    siteKey: z.string().exactOptional(),
    threshold: z.number().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type TenantCaptchaConfiguration = z.infer<typeof TenantCaptchaConfigurationSchema>

export const TenantFormConfigurationSchema = z
  .object({ adminUserFormId: z.uuid().exactOptional() })
  .meta({ description: '' })

export type TenantFormConfiguration = z.infer<typeof TenantFormConfigurationSchema>

export const TenantLambdaConfigurationSchema = z
  .object({
    loginValidationId: z.uuid().exactOptional(),
    multiFactorRequirementId: z.uuid().exactOptional(),
    scimEnterpriseUserRequestConverterId: z.uuid().exactOptional(),
    scimEnterpriseUserResponseConverterId: z.uuid().exactOptional(),
    scimGroupRequestConverterId: z.uuid().exactOptional(),
    scimGroupResponseConverterId: z.uuid().exactOptional(),
    scimUserRequestConverterId: z.uuid().exactOptional(),
    scimUserResponseConverterId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type TenantLambdaConfiguration = z.infer<typeof TenantLambdaConfigurationSchema>

export const TenantLoginConfigurationSchema = z
  .object({ requireAuthentication: z.boolean().exactOptional() })
  .meta({ description: '' })

export type TenantLoginConfiguration = z.infer<typeof TenantLoginConfigurationSchema>

export const TenantMultiFactorConfigurationSchema = z
  .object({
    authenticator: MultiFactorAuthenticatorMethodSchema.exactOptional(),
    debug: z.boolean().exactOptional(),
    email: MultiFactorEmailMethodSchema.exactOptional(),
    loginPolicy: MultiFactorLoginPolicySchema.exactOptional(),
    sms: MultiFactorSMSMethodSchema.exactOptional(),
    voice: MultiFactorVoiceMethodSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TenantMultiFactorConfiguration = z.infer<typeof TenantMultiFactorConfigurationSchema>

export const TenantOAuth2ConfigurationSchema = z.object({
  clientCredentialsAccessTokenPopulateLambdaId: z.uuid().exactOptional(),
})

export type TenantOAuth2Configuration = z.infer<typeof TenantOAuth2ConfigurationSchema>

export const TenantPhoneConfigurationSchema = z
  .object({
    adminTwoFactorMethodRemoveTemplateId: z.uuid().exactOptional(),
    forgotPasswordTemplateId: z.uuid().exactOptional(),
    identityUpdateTemplateId: z.uuid().exactOptional(),
    implicitPhoneVerificationAllowed: z.boolean().exactOptional(),
    loginIdInUseOnCreateTemplateId: z.uuid().exactOptional(),
    loginIdInUseOnUpdateTemplateId: z.uuid().exactOptional(),
    loginNewDeviceTemplateId: z.uuid().exactOptional(),
    loginSuspiciousTemplateId: z.uuid().exactOptional(),
    messengerId: z.uuid().exactOptional(),
    passwordResetSuccessTemplateId: z.uuid().exactOptional(),
    passwordUpdateTemplateId: z.uuid().exactOptional(),
    passwordlessTemplateId: z.uuid().exactOptional(),
    setPasswordTemplateId: z.uuid().exactOptional(),
    twoFactorMethodAddTemplateId: z.uuid().exactOptional(),
    twoFactorMethodRemoveTemplateId: z.uuid().exactOptional(),
    unverified: PhoneUnverifiedOptionsSchema.exactOptional(),
    verificationCompleteTemplateId: z.uuid().exactOptional(),
    verificationStrategy: VerificationStrategySchema.exactOptional(),
    verificationTemplateId: z.uuid().exactOptional(),
    verifyPhoneNumber: z.boolean().exactOptional(),
  })
  .meta({ description: 'Hold tenant phone configuration for passwordless and verification cases.' })

export type TenantPhoneConfiguration = z.infer<typeof TenantPhoneConfigurationSchema>

export const TenantRateLimitConfigurationSchema = z
  .object({
    cimdClientRegistration: RateLimitedRequestConfigurationSchema.exactOptional(),
    failedLogin: RateLimitedRequestConfigurationSchema.exactOptional(),
    forgotPassword: RateLimitedRequestConfigurationSchema.exactOptional(),
    sendEmailVerification: RateLimitedRequestConfigurationSchema.exactOptional(),
    sendPasswordless: RateLimitedRequestConfigurationSchema.exactOptional(),
    sendPasswordlessPhone: RateLimitedRequestConfigurationSchema.exactOptional(),
    sendPhoneVerification: RateLimitedRequestConfigurationSchema.exactOptional(),
    sendRegistrationVerification: RateLimitedRequestConfigurationSchema.exactOptional(),
    sendTwoFactor: RateLimitedRequestConfigurationSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TenantRateLimitConfiguration = z.infer<typeof TenantRateLimitConfigurationSchema>

export const TenantRegistrationConfigurationSchema = z
  .object({
    blockedDomains: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: '' })

export type TenantRegistrationConfiguration = z.infer<typeof TenantRegistrationConfigurationSchema>

export const TenantSCIMServerConfigurationSchema = z
  .object({
    clientEntityTypeId: z.uuid().exactOptional(),
    schemas: z.record(z.string(), z.object({})).exactOptional(),
    serverEntityTypeId: z.uuid().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type TenantSCIMServerConfiguration = z.infer<typeof TenantSCIMServerConfigurationSchema>

export const TenantSSOConfigurationSchema = z
  .object({
    allowAccessTokenBootstrap: z.boolean().exactOptional(),
    deviceTrustTimeToLiveInSeconds: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type TenantSSOConfiguration = z.infer<typeof TenantSSOConfigurationSchema>

export const TenantTokenExchangeConfigurationSchema = z
  .object({
    allowedIssuers: z.array(z.string()).exactOptional(),
    debug: z.boolean().exactOptional(),
    maxClaimDepth: z.int().exactOptional(),
    policyEngine: TokenExchangePolicyEngineSchema.exactOptional(),
    policyEngineLambdaId: z.uuid().exactOptional(),
    populateLambdaId: z.uuid().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'Tenant level configuration for RFC 8693 token exchange.' })

export type TenantTokenExchangeConfiguration = z.infer<
  typeof TenantTokenExchangeConfigurationSchema
>

export const TenantUserDeletePolicySchema = z
  .object({ unverified: TimeBasedDeletePolicySchema.exactOptional() })
  .meta({ description: 'A Tenant-level policy for deleting Users.' })

export type TenantUserDeletePolicy = z.infer<typeof TenantUserDeletePolicySchema>

export const UniqueUsernameStrategySchema = z.enum(['Always', 'OnCollision'])

export type UniqueUsernameStrategy = z.infer<typeof UniqueUsernameStrategySchema>

export const UniqueUsernameConfigurationSchema = z.object({
  numberOfDigits: z.int().exactOptional(),
  separator: z.string().exactOptional(),
  strategy: UniqueUsernameStrategySchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type UniqueUsernameConfiguration = z.infer<typeof UniqueUsernameConfigurationSchema>

export const TenantUsernameConfigurationSchema = z
  .object({ unique: UniqueUsernameConfigurationSchema.exactOptional() })
  .meta({ description: '' })

export type TenantUsernameConfiguration = z.infer<typeof TenantUsernameConfigurationSchema>

export const TenantWebAuthnWorkflowConfigurationSchema = z
  .object({
    authenticatorAttachmentPreference: AuthenticatorAttachmentPreferenceSchema.exactOptional(),
    userVerificationRequirement: UserVerificationRequirementSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type TenantWebAuthnWorkflowConfiguration = z.infer<
  typeof TenantWebAuthnWorkflowConfigurationSchema
>

export const TenantWebAuthnConfigurationSchema = z
  .object({
    bootstrapWorkflow: TenantWebAuthnWorkflowConfigurationSchema.exactOptional(),
    debug: z.boolean().exactOptional(),
    reauthenticationWorkflow: TenantWebAuthnWorkflowConfigurationSchema.exactOptional(),
    relyingPartyId: z.string().exactOptional(),
    relyingPartyName: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'Tenant-level configuration for WebAuthn' })

export type TenantWebAuthnConfiguration = z.infer<typeof TenantWebAuthnConfigurationSchema>

export const TenantSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    accessControlConfiguration: TenantAccessControlConfigurationSchema.exactOptional(),
    baseURL: z.url().exactOptional(),
    captchaConfiguration: TenantCaptchaConfigurationSchema.exactOptional(),
    clientRiskConfiguration: ClientRiskConfigurationSchema.exactOptional(),
    configured: z.boolean().exactOptional(),
    connectorPolicies: z.array(ConnectorPolicySchema).exactOptional(),
    emailConfiguration: EmailConfigurationSchema.exactOptional(),
    eventConfiguration: EventConfigurationSchema.exactOptional(),
    externalIdentifierConfiguration: ExternalIdentifierConfigurationSchema.exactOptional(),
    failedAuthenticationConfiguration: FailedAuthenticationConfigurationSchema.exactOptional(),
    familyConfiguration: FamilyConfigurationSchema.exactOptional(),
    formConfiguration: TenantFormConfigurationSchema.exactOptional(),
    httpSessionMaxInactiveInterval: z.int().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    issuer: z.string().exactOptional(),
    jwtConfiguration: JWTConfigurationSchema.exactOptional(),
    lambdaConfiguration: TenantLambdaConfigurationSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    loginConfiguration: TenantLoginConfigurationSchema.exactOptional(),
    logoutURL: z.url().exactOptional(),
    maximumPasswordAge: MaximumPasswordAgeSchema.exactOptional(),
    minimumPasswordAge: MinimumPasswordAgeSchema.exactOptional(),
    multiFactorConfiguration: TenantMultiFactorConfigurationSchema.exactOptional(),
    name: z.string().exactOptional(),
    oauthConfiguration: TenantOAuth2ConfigurationSchema.exactOptional(),
    passwordEncryptionConfiguration: PasswordEncryptionConfigurationSchema.exactOptional(),
    passwordValidationRules: PasswordValidationRulesSchema.exactOptional(),
    phoneConfiguration: TenantPhoneConfigurationSchema.exactOptional(),
    rateLimitConfiguration: TenantRateLimitConfigurationSchema.exactOptional(),
    registrationConfiguration: TenantRegistrationConfigurationSchema.exactOptional(),
    scimServerConfiguration: TenantSCIMServerConfigurationSchema.exactOptional(),
    ssoConfiguration: TenantSSOConfigurationSchema.exactOptional(),
    state: ObjectStateSchema.exactOptional(),
    themeId: z.uuid().exactOptional(),
    tokenExchangeConfiguration: TenantTokenExchangeConfigurationSchema.exactOptional(),
    userDeletePolicy: TenantUserDeletePolicySchema.exactOptional(),
    usernameConfiguration: TenantUsernameConfigurationSchema.exactOptional(),
    webAuthnConfiguration: TenantWebAuthnConfigurationSchema.exactOptional(),
  })
  .meta({ description: '' })

export type Tenant = z.infer<typeof TenantSchema>

export const TenantDeleteRequestSchema = z
  .object({ async: z.boolean().exactOptional(), eventInfo: EventInfoSchema.exactOptional() })
  .meta({
    description:
      'Request for the Tenant API to delete a tenant rather than using the URL parameters.',
  })

export type TenantDeleteRequest = z.infer<typeof TenantDeleteRequestSchema>

export const TenantManagerApplicationConfigurationSchema = z
  .object({ applicationId: z.uuid().exactOptional() })
  .meta({ description: 'Tenant Manager application configuration.' })

export type TenantManagerApplicationConfiguration = z.infer<
  typeof TenantManagerApplicationConfigurationSchema
>

export const TenantManagerIdentityProviderTypeConfigurationSchema = z
  .object({
    defaultAttributeMappings: z.record(z.string(), z.string()).exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    linkingStrategy: IdentityProviderLinkingStrategySchema.exactOptional(),
    type: IdentityProviderTypeSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({
    description: 'Configuration object for identity provider types allowed in Tenant Manager',
  })

export type TenantManagerIdentityProviderTypeConfiguration = z.infer<
  typeof TenantManagerIdentityProviderTypeConfigurationSchema
>

export const TenantManagerConfigurationSchema = z
  .object({
    applicationConfigurations: z.array(TenantManagerApplicationConfigurationSchema).exactOptional(),
    attributeFormId: z.uuid().exactOptional(),
    brandName: z.string().exactOptional(),
    identityProviderTypeConfigurations: z
      .record(z.string(), TenantManagerIdentityProviderTypeConfigurationSchema)
      .exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
  })
  .meta({ description: 'Configuration object for the Tenant Manager.' })

export type TenantManagerConfiguration = z.infer<typeof TenantManagerConfigurationSchema>

export const TenantManagerConfigurationRequestSchema = z
  .object({ tenantManagerConfiguration: TenantManagerConfigurationSchema.exactOptional() })
  .meta({ description: 'The Tenant Manager configuration request object' })

export type TenantManagerConfigurationRequest = z.infer<
  typeof TenantManagerConfigurationRequestSchema
>

export const TenantManagerConfigurationResponseSchema = z
  .object({ tenantManagerConfiguration: TenantManagerConfigurationSchema.exactOptional() })
  .meta({ description: 'The Tenant Manager configuration response object' })

export type TenantManagerConfigurationResponse = z.infer<
  typeof TenantManagerConfigurationResponseSchema
>

export const TenantManagerIdentityProviderTypeConfigurationRequestSchema = z
  .object({
    typeConfiguration: TenantManagerIdentityProviderTypeConfigurationSchema.exactOptional(),
  })
  .meta({ description: 'The Tenant Manager IdP type configuration request object' })

export type TenantManagerIdentityProviderTypeConfigurationRequest = z.infer<
  typeof TenantManagerIdentityProviderTypeConfigurationRequestSchema
>

export const TenantManagerIdentityProviderTypeConfigurationResponseSchema = z
  .object({
    typeConfiguration: TenantManagerIdentityProviderTypeConfigurationSchema.exactOptional(),
  })
  .meta({ description: 'The Tenant Manager IdP type configuration response object' })

export type TenantManagerIdentityProviderTypeConfigurationResponse = z.infer<
  typeof TenantManagerIdentityProviderTypeConfigurationResponseSchema
>

export const TenantRequestSchema = z
  .object({
    sourceTenantId: z.uuid().exactOptional(),
    tenant: TenantSchema.exactOptional(),
    webhookIds: z.array(z.uuid()).exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TenantRequest = z.infer<typeof TenantRequestSchema>

export const TenantResponseSchema = z
  .object({ tenant: TenantSchema.exactOptional(), tenants: z.array(TenantSchema).exactOptional() })
  .meta({ description: '' })

export type TenantResponse = z.infer<typeof TenantResponseSchema>

export const TenantSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for Tenants' })

export type TenantSearchCriteria = z.infer<typeof TenantSearchCriteriaSchema>

export const TenantSearchRequestSchema = z
  .object({ search: TenantSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Tenants' })

export type TenantSearchRequest = z.infer<typeof TenantSearchRequestSchema>

export const TenantSearchResponseSchema = z
  .object({
    tenants: z.array(TenantSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Tenant search response' })

export type TenantSearchResponse = z.infer<typeof TenantSearchResponseSchema>

export const TenantUnverifiedConfigurationSchema = z
  .object({
    email: UnverifiedBehaviorSchema.exactOptional(),
    whenGated: RegistrationUnverifiedOptionsSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TenantUnverifiedConfiguration = z.infer<typeof TenantUnverifiedConfigurationSchema>

export const TenantableSchema = z.object({}).meta({ description: '' })

export type Tenantable = z.infer<typeof TenantableSchema>

export const TestEventSchema = z
  .object({
    message: z.string().exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TestEvent = z.infer<typeof TestEventSchema>

export const ThemeTypeSchema = z.enum(['advanced', 'simple'])

export type ThemeType = z.infer<typeof ThemeTypeSchema>

export const ThemeSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    defaultMessages: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    localizedMessages: LocalizedStringsSchema.exactOptional(),
    name: z.string().exactOptional(),
    stylesheet: z.string().exactOptional(),
    templates: TemplatesSchema.exactOptional(),
    type: ThemeTypeSchema.exactOptional(),
    variables: SimpleThemeVariablesSchema.exactOptional(),
  })
  .meta({ description: '' })

export type Theme = z.infer<typeof ThemeSchema>

export const ThemeRequestSchema = z
  .object({ sourceThemeId: z.uuid().exactOptional(), theme: ThemeSchema.exactOptional() })
  .meta({ description: 'Theme API request object.' })

export type ThemeRequest = z.infer<typeof ThemeRequestSchema>

export const ThemeResponseSchema = z
  .object({ theme: ThemeSchema.exactOptional(), themes: z.array(ThemeSchema).exactOptional() })
  .meta({ description: 'Theme API response object.' })

export type ThemeResponse = z.infer<typeof ThemeResponseSchema>

export const ThemeSearchCriteriaSchema = z
  .object({
    name: z.string().exactOptional(),
    type: ThemeTypeSchema.exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for themes' })

export type ThemeSearchCriteria = z.infer<typeof ThemeSearchCriteriaSchema>

export const ThemeSearchRequestSchema = z
  .object({ search: ThemeSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for Themes.' })

export type ThemeSearchRequest = z.infer<typeof ThemeSearchRequestSchema>

export const ThemeSearchResponseSchema = z
  .object({
    themes: z.array(ThemeSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Search response for Themes' })

export type ThemeSearchResponse = z.infer<typeof ThemeSearchResponseSchema>

export const TokenExchangeOutcomeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The terminal outcome of a token exchange attempt. Every failure stage gets a distinct value so a denial can be attributed to the stage  that rejected it.',
  })

export type TokenExchangeOutcome = z.infer<typeof TokenExchangeOutcomeSchema>

export const TokenExchangeAuditLogSchema = z
  .object({
    actChain: z.string().exactOptional(),
    delegationSemantics: TokenExchangeDelegationSemanticsSchema.exactOptional(),
    eventId: z.uuid().exactOptional(),
    exchangerClientId: z.uuid().exactOptional(),
    grantedAudience: z.string().exactOptional(),
    grantedScope: z.string().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    intent: z.string().exactOptional(),
    issuedTokenJti: z.string().exactOptional(),
    outcome: TokenExchangeOutcomeSchema.exactOptional(),
    policyDecision: TokenExchangePolicyDecisionSchema.exactOptional(),
    policyDecisionDurationMs: z.int().exactOptional(),
    policyEngine: TokenExchangePolicyEngineSchema.exactOptional(),
    requestedAudience: z.string().exactOptional(),
    subjectTokenIss: z.string().exactOptional(),
    subjectTokenJti: z.string().exactOptional(),
    subjectTokenSub: z.string().exactOptional(),
    subjectTokenType: z.string().exactOptional(),
    subjectTokenValidationStatus: SubjectTokenValidationStatusSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'An audit record for a single token exchange attempt. Exactly one of these is written for every attempt, whether it succeeded or failed,  so this is the authoritative record of who exchanged what for what.',
  })

export type TokenExchangeAuditLog = z.infer<typeof TokenExchangeAuditLogSchema>

export const TokenExchangeAuditLogChainResponseSchema = z
  .object({ tokenExchangeAuditLogs: z.array(TokenExchangeAuditLogSchema).exactOptional() })
  .meta({ description: 'Token exchange audit log chain response.' })

export type TokenExchangeAuditLogChainResponse = z.infer<
  typeof TokenExchangeAuditLogChainResponseSchema
>

export const TokenExchangeAuditLogSearchCriteriaSchema = z
  .object({
    end: ZonedDateTimeSchema.exactOptional(),
    exchangerClientId: z.uuid().exactOptional(),
    outcome: TokenExchangeOutcomeSchema.exactOptional(),
    start: ZonedDateTimeSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({
    description:
      'Search criteria for the token exchange audit log. Filterable on exactly {@code tenantId}, {@code exchangerClientId}, {@code outcome},  and an exchange instant range — no other fields, per the ARC decision to limit the index count on this table.',
  })

export type TokenExchangeAuditLogSearchCriteria = z.infer<
  typeof TokenExchangeAuditLogSearchCriteriaSchema
>

export const TokenExchangeAuditLogSearchRequestSchema = z
  .object({ search: TokenExchangeAuditLogSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Token exchange audit log search request.' })

export type TokenExchangeAuditLogSearchRequest = z.infer<
  typeof TokenExchangeAuditLogSearchRequestSchema
>

export const TokenExchangeAuditLogSearchResponseSchema = z
  .object({
    tokenExchangeAuditLogs: z.array(TokenExchangeAuditLogSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Token exchange audit log search response.' })

export type TokenExchangeAuditLogSearchResponse = z.infer<
  typeof TokenExchangeAuditLogSearchResponseSchema
>

export const TokenExchangeCompleteEventSchema = z
  .object({
    actChain: z.object({}).exactOptional(),
    exchangerClientId: z.uuid().exactOptional(),
    intent: z.string().exactOptional(),
    issuedToken: IssuedTokenInfoSchema.exactOptional(),
    outcome: TokenExchangeOutcomeSchema.exactOptional(),
    policy: PolicyInfoSchema.exactOptional(),
    requestedAudience: z.array(z.string()).exactOptional(),
    subjectToken: SubjectTokenInfoSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the Token Exchange Complete event. This is a non-transactional variant of the token.exchange event.  Delivery failure does not block or fail the token exchange request.',
  })

export type TokenExchangeCompleteEvent = z.infer<typeof TokenExchangeCompleteEventSchema>

export const TokenExchangeEventSchema = z
  .object({
    actChain: z.object({}).exactOptional(),
    exchangerClientId: z.uuid().exactOptional(),
    intent: z.string().exactOptional(),
    issuedToken: IssuedTokenInfoSchema.exactOptional(),
    outcome: TokenExchangeOutcomeSchema.exactOptional(),
    policy: PolicyInfoSchema.exactOptional(),
    requestedAudience: z.array(z.string()).exactOptional(),
    subjectToken: SubjectTokenInfoSchema.exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the Token Exchange event. This event fires for every token exchange attempt (success and failure).',
  })

export type TokenExchangeEvent = z.infer<typeof TokenExchangeEventSchema>

export const TotalsSchema = z.object({
  logins: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  registrations: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalRegistrations: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Totals = z.infer<typeof TotalsSchema>

export const TotalsReportResponseSchema = z
  .object({
    applicationTotals: z.record(z.string(), TotalsSchema).exactOptional(),
    globalRegistrations: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalGlobalRegistrations: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
    description:
      'The response from the total report. This report stores the total numbers for each application.',
  })

export type TotalsReportResponse = z.infer<typeof TotalsReportResponseSchema>

export const TwilioMessengerConfigurationSchema = z
  .object({
    accountSID: z.string().exactOptional(),
    authToken: z.string().exactOptional(),
    fromPhoneNumber: z.string().exactOptional(),
    messagingServiceSid: z.string().exactOptional(),
    url: z.url().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    debug: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    messageTypes: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    transport: z.string().exactOptional(),
    type: MessengerTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TwilioMessengerConfiguration = z.infer<typeof TwilioMessengerConfigurationSchema>

export const TwoFactorDisableRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    code: z.string().exactOptional(),
    methodId: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorDisableRequest = z.infer<typeof TwoFactorDisableRequestSchema>

export const TwoFactorEnableDisableSendRequestSchema = z
  .object({
    email: z.string().exactOptional(),
    method: z.string().exactOptional(),
    methodId: z.string().exactOptional(),
    mobilePhone: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorEnableDisableSendRequest = z.infer<
  typeof TwoFactorEnableDisableSendRequestSchema
>

export const TwoFactorLoginRequestSchema = z
  .object({
    code: z.string().exactOptional(),
    trustComputer: z.boolean().exactOptional(),
    twoFactorId: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorLoginRequest = z.infer<typeof TwoFactorLoginRequestSchema>

export const TwoFactorRecoveryCodeResponseSchema = z
  .object({ recoveryCodes: z.array(z.string()).exactOptional() })
  .meta({ description: '' })

export type TwoFactorRecoveryCodeResponse = z.infer<typeof TwoFactorRecoveryCodeResponseSchema>

export const TwoFactorRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    authenticatorId: z.string().exactOptional(),
    code: z.string().exactOptional(),
    email: z.string().exactOptional(),
    method: z.string().exactOptional(),
    mobilePhone: z.string().exactOptional(),
    name: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    secretBase32Encoded: z.string().exactOptional(),
    twoFactorId: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorRequest = z.infer<typeof TwoFactorRequestSchema>

export const TwoFactorResponseSchema = z
  .object({ code: z.string().exactOptional(), recoveryCodes: z.array(z.string()).exactOptional() })
  .meta({ description: '' })

export type TwoFactorResponse = z.infer<typeof TwoFactorResponseSchema>

export const TwoFactorSendRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    email: z.string().exactOptional(),
    messageType: MessageTypeSchema.exactOptional(),
    method: z.string().exactOptional(),
    methodId: z.string().exactOptional(),
    mobilePhone: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorSendRequest = z.infer<typeof TwoFactorSendRequestSchema>

export const TwoFactorStartRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    code: z.string().exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdTypes: z.array(z.string()).exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
    trustChallenge: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorStartRequest = z.infer<typeof TwoFactorStartRequestSchema>

export const TwoFactorStartResponseSchema = z
  .object({
    code: z.string().exactOptional(),
    methods: z.array(TwoFactorMethodSchema).exactOptional(),
    twoFactorId: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorStartResponse = z.infer<typeof TwoFactorStartResponseSchema>

export const TwoFactorStatusRequestSchema = z
  .object({
    userId: z.uuid().exactOptional(),
    accessToken: z.string().exactOptional(),
    action: MultiFactorActionSchema.exactOptional(),
    applicationId: z.uuid().exactOptional(),
    twoFactorTrustId: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({
    description:
      'Check the status of two-factor authentication for a user, with more options than on a GET request.',
  })

export type TwoFactorStatusRequest = z.infer<typeof TwoFactorStatusRequestSchema>

export const TwoFactorTrustSchema = z.object({
  applicationId: z.uuid().exactOptional(),
  expiration: ZonedDateTimeSchema.exactOptional(),
  startInstant: ZonedDateTimeSchema.exactOptional(),
})

export type TwoFactorTrust = z.infer<typeof TwoFactorTrustSchema>

export const TwoFactorStatusResponseSchema = z
  .object({
    trusts: z.array(TwoFactorTrustSchema).exactOptional(),
    twoFactorTrustId: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type TwoFactorStatusResponse = z.infer<typeof TwoFactorStatusResponseSchema>

export const TwoFactorUpdateRequestSchema = z
  .object({
    methodId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'Request to update an existing two-factor method for a user.' })

export type TwoFactorUpdateRequest = z.infer<typeof TwoFactorUpdateRequestSchema>

export const UserActionOptionSchema = z
  .object({
    localizedNames: LocalizedStringsSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'Models content user action options.' })

export type UserActionOption = z.infer<typeof UserActionOptionSchema>

export const UserActionSchema = z
  .object({
    active: z.boolean().exactOptional(),
    cancelEmailTemplateId: z.uuid().exactOptional(),
    endEmailTemplateId: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    includeEmailInEventJSON: z.boolean().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    localizedNames: LocalizedStringsSchema.exactOptional(),
    modifyEmailTemplateId: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    options: z.array(UserActionOptionSchema).exactOptional(),
    preventLogin: z.boolean().exactOptional(),
    sendEndEvent: z.boolean().exactOptional(),
    startEmailTemplateId: z.uuid().exactOptional(),
    temporal: z.boolean().exactOptional(),
    transactionType: TransactionTypeSchema.exactOptional(),
    userEmailingEnabled: z.boolean().exactOptional(),
    userNotificationsEnabled: z.boolean().exactOptional(),
  })
  .meta({
    description: 'An action that can be executed on a user (discipline or reward potentially).',
  })

export type UserAction = z.infer<typeof UserActionSchema>

export const UserActionPhaseSchema = z
  .enum(['start', 'modify', 'cancel', 'end'])
  .meta({ description: 'The phases of a time-based user action.' })

export type UserActionPhase = z.infer<typeof UserActionPhaseSchema>

export const UserActionEventSchema = z
  .object({
    applicationIds: z.array(z.uuid()).exactOptional(),
    action: z.string().exactOptional(),
    actionId: z.uuid().exactOptional(),
    actioneeUserId: z.uuid().exactOptional(),
    actionerUserId: z.uuid().exactOptional(),
    comment: z.string().exactOptional(),
    email: EmailSchema.exactOptional(),
    emailedUser: z.boolean().exactOptional(),
    expiry: ZonedDateTimeSchema.exactOptional(),
    localizedAction: z.string().exactOptional(),
    localizedDuration: z.string().exactOptional(),
    localizedOption: z.string().exactOptional(),
    localizedReason: z.string().exactOptional(),
    notifyUser: z.boolean().exactOptional(),
    option: z.string().exactOptional(),
    phase: UserActionPhaseSchema.exactOptional(),
    reason: z.string().exactOptional(),
    reasonCode: z.string().exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Models the user action Event.' })

export type UserActionEvent = z.infer<typeof UserActionEventSchema>

export const UserActionReasonSchema = z
  .object({
    code: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    localizedTexts: LocalizedStringsSchema.exactOptional(),
    text: z.string().exactOptional(),
  })
  .meta({ description: 'Models action reasons.' })

export type UserActionReason = z.infer<typeof UserActionReasonSchema>

export const UserActionReasonRequestSchema = z
  .object({ userActionReason: UserActionReasonSchema.exactOptional() })
  .meta({ description: 'User Action Reason API request object.' })

export type UserActionReasonRequest = z.infer<typeof UserActionReasonRequestSchema>

export const UserActionReasonResponseSchema = z
  .object({
    userActionReason: UserActionReasonSchema.exactOptional(),
    userActionReasons: z.array(UserActionReasonSchema).exactOptional(),
  })
  .meta({ description: 'User Action Reason API response object.' })

export type UserActionReasonResponse = z.infer<typeof UserActionReasonResponseSchema>

export const UserActionRequestSchema = z
  .object({ userAction: UserActionSchema.exactOptional() })
  .meta({ description: 'User Action API request object.' })

export type UserActionRequest = z.infer<typeof UserActionRequestSchema>

export const UserActionResponseSchema = z
  .object({
    userAction: UserActionSchema.exactOptional(),
    userActions: z.array(UserActionSchema).exactOptional(),
  })
  .meta({ description: 'User Action API response object.' })

export type UserActionResponse = z.infer<typeof UserActionResponseSchema>

export const UserBulkCreateEventSchema = z
  .object({
    users: z.array(UserSchema).exactOptional(),
    createInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    info: EventInfoSchema.exactOptional(),
    tenantId: z.uuid().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Bulk Create Event.' })

export type UserBulkCreateEvent = z.infer<typeof UserBulkCreateEventSchema>

export const UserCommentSchema = z
  .object({
    comment: z.string().exactOptional(),
    commenterId: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: 'A log for an event that happened to a User.' })

export type UserComment = z.infer<typeof UserCommentSchema>

export const UserCommentRequestSchema = z
  .object({ userComment: UserCommentSchema.exactOptional() })
  .meta({ description: '' })

export type UserCommentRequest = z.infer<typeof UserCommentRequestSchema>

export const UserCommentResponseSchema = z
  .object({
    userComment: UserCommentSchema.exactOptional(),
    userComments: z.array(UserCommentSchema).exactOptional(),
  })
  .meta({ description: 'User Comment Response' })

export type UserCommentResponse = z.infer<typeof UserCommentResponseSchema>

export const UserCommentSearchCriteriaSchema = z
  .object({
    comment: z.string().exactOptional(),
    commenterId: z.uuid().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    userId: z.uuid().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for user comments.' })

export type UserCommentSearchCriteria = z.infer<typeof UserCommentSearchCriteriaSchema>

export const UserCommentSearchRequestSchema = z
  .object({ search: UserCommentSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for user comments' })

export type UserCommentSearchRequest = z.infer<typeof UserCommentSearchRequestSchema>

export const UserCommentSearchResponseSchema = z
  .object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    userComments: z.array(UserCommentSchema).exactOptional(),
  })
  .meta({ description: 'User comment search response' })

export type UserCommentSearchResponse = z.infer<typeof UserCommentSearchResponseSchema>

export const UserConsentSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    consent: ConsentSchema.exactOptional(),
    consentId: z.uuid().exactOptional(),
    giverUserId: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    status: ConsentStatusSchema.exactOptional(),
    userId: z.uuid().exactOptional(),
    values: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Models a User consent.' })

export type UserConsent = z.infer<typeof UserConsentSchema>

export const UserConsentRequestSchema = z
  .object({ userConsent: UserConsentSchema.exactOptional() })
  .meta({ description: 'API response for User consent.' })

export type UserConsentRequest = z.infer<typeof UserConsentRequestSchema>

export const UserConsentResponseSchema = z
  .object({
    userConsent: UserConsentSchema.exactOptional(),
    userConsents: z.array(UserConsentSchema).exactOptional(),
  })
  .meta({ description: 'API response for User consent.' })

export type UserConsentResponse = z.infer<typeof UserConsentResponseSchema>

export const UserCreateCompleteEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({
    description:
      'Models the User Created Event.  <p>  This is different than the user.create event in that it will be sent after the user has been created. This event cannot be made transactional.',
  })

export type UserCreateCompleteEvent = z.infer<typeof UserCreateCompleteEventSchema>

export const UserCreateEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Create Event.' })

export type UserCreateEvent = z.infer<typeof UserCreateEventSchema>

export const UserCredentialsAccessTokenRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    grant_type: z.string().exactOptional(),
    password: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    tenantId: z.string().exactOptional(),
    user_code: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({
    description:
      'The request object for exchanging user credentials (username and password) for an access token.',
  })

export type UserCredentialsAccessTokenRequest = z.infer<
  typeof UserCredentialsAccessTokenRequestSchema
>

export const UserDeactivateEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Deactivate Event.' })

export type UserDeactivateEvent = z.infer<typeof UserDeactivateEventSchema>

export const UserDeleteCompleteEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({
    description:
      'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).  <p>  This is different than user.delete because it is sent after the tx is committed, this cannot be transactional.',
  })

export type UserDeleteCompleteEvent = z.infer<typeof UserDeleteCompleteEventSchema>

export const UserDeleteEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({
    description:
      'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).',
  })

export type UserDeleteEvent = z.infer<typeof UserDeleteEventSchema>

export const UserDeleteRequestSchema = z
  .object({
    dryRun: z.boolean().exactOptional(),
    hardDelete: z.boolean().exactOptional(),
    limit: z.int().exactOptional(),
    query: z.string().exactOptional(),
    queryString: z.string().exactOptional(),
    userIds: z.array(z.uuid()).exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'User API delete request object.' })

export type UserDeleteRequest = z.infer<typeof UserDeleteRequestSchema>

export const UserDeleteResponseSchema = z
  .object({
    dryRun: z.boolean().exactOptional(),
    hardDelete: z.boolean().exactOptional(),
    total: z.int().exactOptional(),
    userIds: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'User API bulk response object.' })

export type UserDeleteResponse = z.infer<typeof UserDeleteResponseSchema>

export const UserDeleteSingleRequestSchema = z
  .object({ hardDelete: z.boolean().exactOptional(), eventInfo: EventInfoSchema.exactOptional() })
  .meta({ description: 'User API delete request object for a single user.' })

export type UserDeleteSingleRequest = z.infer<typeof UserDeleteSingleRequestSchema>

export const UserEmailUpdateEventSchema = z
  .object({ previousEmail: z.string().exactOptional(), user: UserSchema.exactOptional() })
  .meta({
    description:
      "Models an event where a user's email is updated outside of a forgot  change password workflow.",
  })

export type UserEmailUpdateEvent = z.infer<typeof UserEmailUpdateEventSchema>

export const UserEmailVerifiedEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Email Verify Event.' })

export type UserEmailVerifiedEvent = z.infer<typeof UserEmailVerifiedEventSchema>

export const UserIdentityProviderLinkEventSchema = z
  .object({
    identityProviderLink: IdentityProviderLinkSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Identity Provider Link Event.' })

export type UserIdentityProviderLinkEvent = z.infer<typeof UserIdentityProviderLinkEventSchema>

export const UserIdentityProviderUnlinkEventSchema = z
  .object({
    identityProviderLink: IdentityProviderLinkSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Identity Provider Unlink Event.' })

export type UserIdentityProviderUnlinkEvent = z.infer<typeof UserIdentityProviderUnlinkEventSchema>

export const UserIdentityUpdateEventSchema = z
  .object({
    loginIdType: z.string().exactOptional(),
    newLoginId: z.string().exactOptional(),
    previousLoginId: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the user identity update event' })

export type UserIdentityUpdateEvent = z.infer<typeof UserIdentityUpdateEventSchema>

export const UserIdentityVerifiedEventSchema = z
  .object({
    loginId: z.string().exactOptional(),
    loginIdType: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the user identity verified event' })

export type UserIdentityVerifiedEvent = z.infer<typeof UserIdentityVerifiedEventSchema>

export const UserLoginFailedReasonSchema = z
  .object({
    code: z.string().exactOptional(),
    lambdaId: z.uuid().exactOptional(),
    lambdaResult: ErrorsSchema.exactOptional(),
  })
  .meta({ description: 'The reason for the login failure.' })

export type UserLoginFailedReason = z.infer<typeof UserLoginFailedReasonSchema>

export const UserLoginFailedEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    authenticationType: z.string().exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    ipAddress: z.string().exactOptional(),
    reason: UserLoginFailedReasonSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Login Failed Event.' })

export type UserLoginFailedEvent = z.infer<typeof UserLoginFailedEventSchema>

export const UserLoginFailedReasonCodeSchema = z
  .object({})
  .meta({ description: 'User login failed reason codes.' })

export type UserLoginFailedReasonCode = z.infer<typeof UserLoginFailedReasonCodeSchema>

export const UserLoginIdDuplicateOnCreateEventSchema = z
  .object({
    existing: UserSchema.exactOptional(),
    duplicateEmail: z.string().exactOptional(),
    duplicateIdentities: z.array(IdentityInfoSchema).exactOptional(),
    duplicatePhoneNumber: z.string().exactOptional(),
    duplicateUsername: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Models an event where a user is being created with an "in-use" login Id (email, username, or other identities).',
  })

export type UserLoginIdDuplicateOnCreateEvent = z.infer<
  typeof UserLoginIdDuplicateOnCreateEventSchema
>

export const UserLoginIdDuplicateOnUpdateEventSchema = z
  .object({
    existing: UserSchema.exactOptional(),
    duplicateEmail: z.string().exactOptional(),
    duplicateIdentities: z.array(IdentityInfoSchema).exactOptional(),
    duplicatePhoneNumber: z.string().exactOptional(),
    duplicateUsername: z.string().exactOptional(),
  })
  .meta({
    description:
      'Models an event where a user is being updated and tries to use an "in-use" login Id (email or username).',
  })

export type UserLoginIdDuplicateOnUpdateEvent = z.infer<
  typeof UserLoginIdDuplicateOnUpdateEventSchema
>

export const UserLoginNewDeviceEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    authenticationType: z.string().exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    connectorId: z.uuid().exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    identityProviderName: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
  })
  .meta({ description: 'Models the User Login event for a new device (un-recognized)' })

export type UserLoginNewDeviceEvent = z.infer<typeof UserLoginNewDeviceEventSchema>

export const UserLoginSuccessEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    authenticationType: z.string().exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    connectorId: z.uuid().exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    identityProviderName: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Login Success Event.' })

export type UserLoginSuccessEvent = z.infer<typeof UserLoginSuccessEventSchema>

export const UserLoginSuspiciousEventSchema = z
  .object({
    threatsDetected: z
      .array(z.any())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    applicationId: z.uuid().exactOptional(),
    authenticationType: z.string().exactOptional(),
    cimdDomainId: z.uuid().exactOptional(),
    connectorId: z.uuid().exactOptional(),
    identityProviderId: z.uuid().exactOptional(),
    identityProviderName: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
  })
  .meta({ description: 'Models the User Login event that is suspicious.' })

export type UserLoginSuspiciousEvent = z.infer<typeof UserLoginSuspiciousEventSchema>

export const UserPasswordBreachEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Password Breach Event.' })

export type UserPasswordBreachEvent = z.infer<typeof UserPasswordBreachEventSchema>

export const UserPasswordResetSendEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Password Reset Send Event.' })

export type UserPasswordResetSendEvent = z.infer<typeof UserPasswordResetSendEventSchema>

export const UserPasswordResetStartEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Password Reset Start Event.' })

export type UserPasswordResetStartEvent = z.infer<typeof UserPasswordResetStartEventSchema>

export const UserPasswordResetSuccessEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Password Reset Success Event.' })

export type UserPasswordResetSuccessEvent = z.infer<typeof UserPasswordResetSuccessEventSchema>

export const UserPasswordUpdateEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Password Update Event.' })

export type UserPasswordUpdateEvent = z.infer<typeof UserPasswordUpdateEventSchema>

export const UserReactivateEventSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Reactivate Event.' })

export type UserReactivateEvent = z.infer<typeof UserReactivateEventSchema>

export const UserRegistrationCreateCompleteEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the User Created Registration Event.  <p>  This is different than the user.registration.create event in that it will be sent after the user has been created. This event cannot be made  transactional.',
  })

export type UserRegistrationCreateCompleteEvent = z.infer<
  typeof UserRegistrationCreateCompleteEventSchema
>

export const UserRegistrationCreateEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Create Registration Event.' })

export type UserRegistrationCreateEvent = z.infer<typeof UserRegistrationCreateEventSchema>

export const UserRegistrationDeleteCompleteEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the User Deleted Registration Event.  <p>  This is different than user.registration.delete in that it is sent after the TX has been committed. This event cannot be transactional.',
  })

export type UserRegistrationDeleteCompleteEvent = z.infer<
  typeof UserRegistrationDeleteCompleteEventSchema
>

export const UserRegistrationDeleteEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Delete Registration Event.' })

export type UserRegistrationDeleteEvent = z.infer<typeof UserRegistrationDeleteEventSchema>

export const UserRegistrationUpdateCompleteEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    original: UserRegistrationSchema.exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the User Update Registration Event.  <p>  This is different than user.registration.update in that it is sent after this event completes, this cannot be transactional.',
  })

export type UserRegistrationUpdateCompleteEvent = z.infer<
  typeof UserRegistrationUpdateCompleteEventSchema
>

export const UserRegistrationUpdateEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    original: UserRegistrationSchema.exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Update Registration Event.' })

export type UserRegistrationUpdateEvent = z.infer<typeof UserRegistrationUpdateEventSchema>

export const UserRegistrationVerifiedEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    registration: UserRegistrationSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Models the User Registration Verified Event.' })

export type UserRegistrationVerifiedEvent = z.infer<typeof UserRegistrationVerifiedEventSchema>

export const UserRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    currentPassword: z.string().exactOptional(),
    disableDomainBlock: z.boolean().exactOptional(),
    passwordFieldType: PasswordTypeSchema.exactOptional(),
    sendSetPasswordEmail: z.boolean().exactOptional(),
    sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
    skipVerification: z.boolean().exactOptional(),
    user: UserSchema.exactOptional(),
    verificationIds: z.array(z.string()).exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'User API request object.' })

export type UserRequest = z.infer<typeof UserRequestSchema>

export const UserResponseSchema = z
  .object({
    emailVerificationId: z.string().exactOptional(),
    emailVerificationOneTimeCode: z.string().exactOptional(),
    registrationVerificationIds: z.record(z.string(), z.string()).exactOptional(),
    registrationVerificationOneTimeCodes: z.record(z.string(), z.string()).exactOptional(),
    token: z.string().exactOptional(),
    tokenExpirationInstant: ZonedDateTimeSchema.exactOptional(),
    user: UserSchema.exactOptional(),
    verificationIds: z.array(VerificationIdSchema).exactOptional(),
  })
  .meta({ description: 'User API response object.' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserStateSchema = z
  .enum([
    'Authenticated',
    'AuthenticatedNotRegistered',
    'AuthenticatedNotVerified',
    'AuthenticatedRegistrationNotVerified',
  ])
  .meta({ description: '' })

export type UserState = z.infer<typeof UserStateSchema>

export const UserTwoFactorChallengeEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    clientRisk: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the User Two Factor Challenge Event. Fired when a two-factor challenge is started (before the user submits a code).',
  })

export type UserTwoFactorChallengeEvent = z.infer<typeof UserTwoFactorChallengeEventSchema>

export const UserTwoFactorFailedAttemptEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    clientRisk: z.string().exactOptional(),
    messageType: z.string().exactOptional(),
    method: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the User Two Factor Failed Attempt Event. Fired when a user fails a two-factor challenge.',
  })

export type UserTwoFactorFailedAttemptEvent = z.infer<typeof UserTwoFactorFailedAttemptEventSchema>

export const UserTwoFactorMethodAddEventSchema = z
  .object({ method: TwoFactorMethodSchema.exactOptional(), user: UserSchema.exactOptional() })
  .meta({ description: 'Model a user event when a two-factor method has been removed.' })

export type UserTwoFactorMethodAddEvent = z.infer<typeof UserTwoFactorMethodAddEventSchema>

export const UserTwoFactorMethodRemoveEventSchema = z
  .object({ method: TwoFactorMethodSchema.exactOptional(), user: UserSchema.exactOptional() })
  .meta({ description: 'Model a user event when a two-factor method has been added.' })

export type UserTwoFactorMethodRemoveEvent = z.infer<typeof UserTwoFactorMethodRemoveEventSchema>

export const UserTwoFactorSuccessEventSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    clientRisk: z.string().exactOptional(),
    messageType: z.string().exactOptional(),
    method: z.string().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Models the User Two Factor Success Event. Fired when a user successfully completes a two-factor challenge.',
  })

export type UserTwoFactorSuccessEvent = z.infer<typeof UserTwoFactorSuccessEventSchema>

export const UserUpdateCompleteEventSchema = z
  .object({ original: UserSchema.exactOptional(), user: UserSchema.exactOptional() })
  .meta({
    description: 'Models the User Update Event once it is completed. This cannot be transactional.',
  })

export type UserUpdateCompleteEvent = z.infer<typeof UserUpdateCompleteEventSchema>

export const UserUpdateEventSchema = z
  .object({ original: UserSchema.exactOptional(), user: UserSchema.exactOptional() })
  .meta({ description: 'Models the User Update Event.' })

export type UserUpdateEvent = z.infer<typeof UserUpdateEventSchema>

export const UserinfoResponseSchema = z.object({}).meta({ description: '' })

export type UserinfoResponse = z.infer<typeof UserinfoResponseSchema>

export const ValidateDeviceRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    user_code: z.string().exactOptional(),
  })
  .meta({
    description:
      'The request object for validating an end-user provided user_code from the user-interaction of the Device Authorization Grant',
  })

export type ValidateDeviceRequest = z.infer<typeof ValidateDeviceRequestSchema>

export const ValidateResponseSchema = z
  .object({ jwt: JWTSchema.exactOptional() })
  .meta({ description: '' })

export type ValidateResponse = z.infer<typeof ValidateResponseSchema>

export const VerifyCompleteRequestSchema = z
  .object({
    oneTimeCode: z.string().exactOptional(),
    verificationId: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'Verify Complete API request object.' })

export type VerifyCompleteRequest = z.infer<typeof VerifyCompleteRequestSchema>

export const VerifyCompleteResponseSchema = z
  .object({ state: z.record(z.string(), z.object({})).exactOptional() })
  .meta({ description: 'Verify Complete API response object.' })

export type VerifyCompleteResponse = z.infer<typeof VerifyCompleteResponseSchema>

export const VerifyEmailRequestSchema = z
  .object({
    oneTimeCode: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
    verificationId: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type VerifyEmailRequest = z.infer<typeof VerifyEmailRequestSchema>

export const VerifyEmailResponseSchema = z
  .object({ oneTimeCode: z.string().exactOptional(), verificationId: z.string().exactOptional() })
  .meta({ description: '' })

export type VerifyEmailResponse = z.infer<typeof VerifyEmailResponseSchema>

export const VerifyRegistrationRequestSchema = z
  .object({
    oneTimeCode: z.string().exactOptional(),
    verificationId: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: '' })

export type VerifyRegistrationRequest = z.infer<typeof VerifyRegistrationRequestSchema>

export const VerifyRegistrationResponseSchema = z
  .object({ oneTimeCode: z.string().exactOptional(), verificationId: z.string().exactOptional() })
  .meta({ description: '' })

export type VerifyRegistrationResponse = z.infer<typeof VerifyRegistrationResponseSchema>

export const VerifyRequestSchema = z
  .object({
    loginId: z.string().exactOptional(),
    loginIdType: z.string().exactOptional(),
    eventInfo: EventInfoSchema.exactOptional(),
  })
  .meta({ description: 'Identity verify request. Used to administratively verify an identity.' })

export type VerifyRequest = z.infer<typeof VerifyRequestSchema>

export const VerifySendRequestSchema = z
  .object({ verificationId: z.string().exactOptional() })
  .meta({ description: 'Verify Send API request object.' })

export type VerifySendRequest = z.infer<typeof VerifySendRequestSchema>

export const VerifyStartRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    existingUserStrategy: ExistingUserStrategySchema.exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdType: z.string().exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
    verificationStrategy: VerificationStrategySchema.exactOptional(),
  })
  .meta({ description: '' })

export type VerifyStartRequest = z.infer<typeof VerifyStartRequestSchema>

export const VerifyStartResponseSchema = z
  .object({ oneTimeCode: z.string().exactOptional(), verificationId: z.string().exactOptional() })
  .meta({ description: '' })

export type VerifyStartResponse = z.infer<typeof VerifyStartResponseSchema>

export const VersionResponseSchema = z
  .object({ version: z.string().exactOptional() })
  .meta({ description: '' })

export type VersionResponse = z.infer<typeof VersionResponseSchema>

export const VoiceMessageSchema = z
  .object({
    code: z.string().exactOptional(),
    locale: LocaleSchema.exactOptional(),
    message: z.string().exactOptional(),
    phoneNumber: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({ description: '' })

export type VoiceMessage = z.infer<typeof VoiceMessageSchema>

export const VoiceMessageTemplateSchema = z
  .object({
    defaultTemplate: z.string().exactOptional(),
    localizedTemplates: LocalizedStringsSchema.exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: MessageTypeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type VoiceMessageTemplate = z.infer<typeof VoiceMessageTemplateSchema>

export const WebAuthnCredentialSchema = z
  .object({
    algorithm: CoseAlgorithmIdentifierSchema.exactOptional(),
    attestationType: AttestationTypeSchema.exactOptional(),
    authenticatorSupportsUserVerification: z.boolean().exactOptional(),
    credentialId: z.string().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    discoverable: z.boolean().exactOptional(),
    displayName: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUseInstant: ZonedDateTimeSchema.exactOptional(),
    name: z.string().exactOptional(),
    publicKey: z.string().exactOptional(),
    relyingPartyId: z.string().exactOptional(),
    signCount: z.int().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    transports: z.array(z.string()).exactOptional(),
    userAgent: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({
    description:
      "A User's WebAuthnCredential. Contains all data required to complete WebAuthn authentication ceremonies.",
  })

export type WebAuthnCredential = z.infer<typeof WebAuthnCredentialSchema>

export const WebAuthnAssertResponseSchema = z
  .object({ credential: WebAuthnCredentialSchema.exactOptional() })
  .meta({ description: 'API response for completing WebAuthn assertion' })

export type WebAuthnAssertResponse = z.infer<typeof WebAuthnAssertResponseSchema>

export const WebAuthnAuthenticatorAuthenticationResponseSchema = z
  .object({
    authenticatorData: z.string().exactOptional(),
    clientDataJSON: z.string().exactOptional(),
    signature: z.string().exactOptional(),
    userHandle: z.string().exactOptional(),
  })
  .meta({
    description:
      "The <i>authenticator's<i> response for the authentication ceremony in its encoded format",
  })

export type WebAuthnAuthenticatorAuthenticationResponse = z.infer<
  typeof WebAuthnAuthenticatorAuthenticationResponseSchema
>

export const WebAuthnAuthenticatorRegistrationResponseSchema = z
  .object({
    attestationObject: z.string().exactOptional(),
    clientDataJSON: z.string().exactOptional(),
  })
  .meta({
    description:
      "The <i>authenticator's<i> response for the registration ceremony in its encoded format",
  })

export type WebAuthnAuthenticatorRegistrationResponse = z.infer<
  typeof WebAuthnAuthenticatorRegistrationResponseSchema
>

export const WebAuthnCredentialImportRequestSchema = z
  .object({
    credentials: z.array(WebAuthnCredentialSchema).exactOptional(),
    validateDbConstraints: z.boolean().exactOptional(),
  })
  .meta({ description: 'API request to import an existing WebAuthn credential(s)' })

export type WebAuthnCredentialImportRequest = z.infer<typeof WebAuthnCredentialImportRequestSchema>

export const WebAuthnCredentialResponseSchema = z
  .object({
    credential: WebAuthnCredentialSchema.exactOptional(),
    credentials: z.array(WebAuthnCredentialSchema).exactOptional(),
  })
  .meta({ description: 'WebAuthn Credential API response' })

export type WebAuthnCredentialResponse = z.infer<typeof WebAuthnCredentialResponseSchema>

export const WebAuthnExtensionsClientOutputsSchema = z
  .object({ credProps: CredentialPropertiesOutputSchema.exactOptional() })
  .meta({
    description: 'Contains extension output for requested extensions during a WebAuthn ceremony',
  })

export type WebAuthnExtensionsClientOutputs = z.infer<typeof WebAuthnExtensionsClientOutputsSchema>

export const WebAuthnPublicKeyAuthenticationRequestSchema = z
  .object({
    clientExtensionResults: WebAuthnExtensionsClientOutputsSchema.exactOptional(),
    id: z.string().exactOptional(),
    rpId: z.string().exactOptional(),
    response: WebAuthnAuthenticatorAuthenticationResponseSchema.exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'Request to authenticate with WebAuthn' })

export type WebAuthnPublicKeyAuthenticationRequest = z.infer<
  typeof WebAuthnPublicKeyAuthenticationRequestSchema
>

export const WebAuthnLoginRequestSchema = z
  .object({
    credential: WebAuthnPublicKeyAuthenticationRequestSchema.exactOptional(),
    origin: z.string().exactOptional(),
    rpId: z.string().exactOptional(),
    twoFactorTrustId: z.string().exactOptional(),
    applicationId: z.uuid().exactOptional(),
    botDetectionScore: z.number().exactOptional(),
    ipAddress: z.string().exactOptional(),
    metaData: MetaDataSchema.exactOptional(),
    newDevice: z.boolean().exactOptional(),
    noJWT: z.boolean().exactOptional(),
  })
  .meta({ description: 'Request to complete the WebAuthn registration ceremony' })

export type WebAuthnLoginRequest = z.infer<typeof WebAuthnLoginRequestSchema>

export const WebAuthnPublicKeyRegistrationRequestSchema = z
  .object({
    clientExtensionResults: WebAuthnExtensionsClientOutputsSchema.exactOptional(),
    id: z.string().exactOptional(),
    rpId: z.string().exactOptional(),
    response: WebAuthnAuthenticatorRegistrationResponseSchema.exactOptional(),
    transports: z.array(z.string()).exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'Request to register a new public key with WebAuthn' })

export type WebAuthnPublicKeyRegistrationRequest = z.infer<
  typeof WebAuthnPublicKeyRegistrationRequestSchema
>

export const WebAuthnRegisterCompleteRequestSchema = z
  .object({
    credential: WebAuthnPublicKeyRegistrationRequestSchema.exactOptional(),
    origin: z.string().exactOptional(),
    rpId: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
  })
  .meta({
    description: 'Request to complete the WebAuthn registration ceremony for a new credential,.',
  })

export type WebAuthnRegisterCompleteRequest = z.infer<typeof WebAuthnRegisterCompleteRequestSchema>

export const WebAuthnRegisterCompleteResponseSchema = z
  .object({ credential: WebAuthnCredentialSchema.exactOptional() })
  .meta({
    description: 'API response for completing WebAuthn credential registration or assertion',
  })

export type WebAuthnRegisterCompleteResponse = z.infer<
  typeof WebAuthnRegisterCompleteResponseSchema
>

export const WebAuthnWorkflowSchema = z
  .enum(['bootstrap', 'general', 'reauthentication'])
  .meta({
    description:
      'Identifies the WebAuthn workflow. This will affect the parameters used for credential creation  and request based on the Tenant configuration.',
  })

export type WebAuthnWorkflow = z.infer<typeof WebAuthnWorkflowSchema>

export const WebAuthnRegisterStartRequestSchema = z
  .object({
    displayName: z.string().exactOptional(),
    name: z.string().exactOptional(),
    userAgent: z.string().exactOptional(),
    userId: z.uuid().exactOptional(),
    workflow: WebAuthnWorkflowSchema.exactOptional(),
  })
  .meta({ description: 'API request to start a WebAuthn registration ceremony' })

export type WebAuthnRegisterStartRequest = z.infer<typeof WebAuthnRegisterStartRequestSchema>

export const WebAuthnRegisterStartResponseSchema = z
  .object({ options: PublicKeyCredentialCreationOptionsSchema.exactOptional() })
  .meta({ description: 'API response for starting a WebAuthn registration ceremony' })

export type WebAuthnRegisterStartResponse = z.infer<typeof WebAuthnRegisterStartResponseSchema>

export const WebAuthnStartRequestSchema = z
  .object({
    applicationId: z.uuid().exactOptional(),
    credentialId: z.uuid().exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdTypes: z.array(z.string()).exactOptional(),
    state: z.record(z.string(), z.object({})).exactOptional(),
    userId: z.uuid().exactOptional(),
    workflow: WebAuthnWorkflowSchema.exactOptional(),
  })
  .meta({ description: 'API request to start a WebAuthn authentication ceremony' })

export type WebAuthnStartRequest = z.infer<typeof WebAuthnStartRequestSchema>

export const WebAuthnStartResponseSchema = z
  .object({ options: PublicKeyCredentialRequestOptionsSchema.exactOptional() })
  .meta({ description: 'API response for starting a WebAuthn authentication ceremony' })

export type WebAuthnStartResponse = z.infer<typeof WebAuthnStartResponseSchema>

export const WebhookSignatureConfigurationSchema = z
  .object({ signingKeyId: z.uuid().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ description: 'Configuration for signing webhooks.' })

export type WebhookSignatureConfiguration = z.infer<typeof WebhookSignatureConfigurationSchema>

export const WebhookSchema = z
  .object({
    connectTimeout: z.int().exactOptional(),
    data: z.record(z.string(), z.object({})).exactOptional(),
    description: z.string().exactOptional(),
    eventsEnabled: z.record(z.string(), z.boolean()).exactOptional(),
    global: z.boolean().exactOptional(),
    headers: HTTPHeadersSchema.exactOptional(),
    httpAuthenticationPassword: z.string().exactOptional(),
    httpAuthenticationUsername: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    insertInstant: ZonedDateTimeSchema.exactOptional(),
    lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
    readTimeout: z.int().exactOptional(),
    signatureConfiguration: WebhookSignatureConfigurationSchema.exactOptional(),
    sslCertificate: z.string().exactOptional(),
    sslCertificateKeyId: z.uuid().exactOptional(),
    tenantIds: z.array(z.uuid()).exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({
    description:
      'A server where events are sent. This includes user action events and any other events sent by FusionAuth.',
  })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookCallResponseSchema = z
  .object({
    exception: z.string().exactOptional(),
    statusCode: z.int().exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ description: 'A webhook call response.' })

export type WebhookCallResponse = z.infer<typeof WebhookCallResponseSchema>

export const WebhookAttemptResultSchema = z
  .enum(['Success', 'Failure', 'Unknown'])
  .meta({
    description: 'The possible states of an individual webhook attempt to a single endpoint.',
  })

export type WebhookAttemptResult = z.infer<typeof WebhookAttemptResultSchema>

export const WebhookAttemptLogSchema = z
  .object({
    data: z.record(z.string(), z.object({})).exactOptional(),
    endInstant: ZonedDateTimeSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    startInstant: ZonedDateTimeSchema.exactOptional(),
    webhookCallResponse: WebhookCallResponseSchema.exactOptional(),
    webhookEventLogId: z.uuid().exactOptional(),
    webhookId: z.uuid().exactOptional(),
    attemptResult: WebhookAttemptResultSchema.exactOptional(),
  })
  .meta({ description: 'A webhook call attempt log.' })

export type WebhookAttemptLog = z.infer<typeof WebhookAttemptLogSchema>

export const WebhookAttemptLogResponseSchema = z
  .object({ webhookAttemptLog: WebhookAttemptLogSchema.exactOptional() })
  .meta({ description: 'Webhook attempt log response.' })

export type WebhookAttemptLogResponse = z.infer<typeof WebhookAttemptLogResponseSchema>

export const WebhookEventResultSchema = z
  .enum(['Failed', 'Running', 'Succeeded'])
  .meta({
    description:
      'The possible result states of a webhook event. This tracks the success of the overall webhook transaction according to the {@link TransactionType}  and configured webhooks.',
  })

export type WebhookEventResult = z.infer<typeof WebhookEventResultSchema>

export const WebhookEventLogSchema = z.object({
  attempts: z.array(WebhookAttemptLogSchema).exactOptional(),
  data: z.record(z.string(), z.object({})).exactOptional(),
  event: EventRequestSchema.exactOptional(),
  eventResult: WebhookEventResultSchema.exactOptional(),
  eventType: EventTypeSchema.exactOptional(),
  id: z.uuid().exactOptional(),
  insertInstant: ZonedDateTimeSchema.exactOptional(),
  lastAttemptInstant: ZonedDateTimeSchema.exactOptional(),
  lastUpdateInstant: ZonedDateTimeSchema.exactOptional(),
  linkedObjectId: z.uuid().exactOptional(),
  sequence: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  failedAttempts: z.int().exactOptional(),
  successfulAttempts: z.int().exactOptional(),
})

export type WebhookEventLog = z.infer<typeof WebhookEventLogSchema>

export const WebhookEventLogResponseSchema = z
  .object({ webhookEventLog: WebhookEventLogSchema.exactOptional() })
  .meta({ description: 'Webhook event log response.' })

export type WebhookEventLogResponse = z.infer<typeof WebhookEventLogResponseSchema>

export const WebhookEventLogSearchCriteriaSchema = z
  .object({
    end: ZonedDateTimeSchema.exactOptional(),
    event: z.string().exactOptional(),
    eventResult: WebhookEventResultSchema.exactOptional(),
    eventType: EventTypeSchema.exactOptional(),
    start: ZonedDateTimeSchema.exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for the webhook event log.' })

export type WebhookEventLogSearchCriteria = z.infer<typeof WebhookEventLogSearchCriteriaSchema>

export const WebhookEventLogSearchRequestSchema = z
  .object({ search: WebhookEventLogSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Webhook event log search request.' })

export type WebhookEventLogSearchRequest = z.infer<typeof WebhookEventLogSearchRequestSchema>

export const WebhookEventLogSearchResponseSchema = z
  .object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    webhookEventLogs: z.array(WebhookEventLogSchema).exactOptional(),
  })
  .meta({ description: 'Webhook event log search response.' })

export type WebhookEventLogSearchResponse = z.infer<typeof WebhookEventLogSearchResponseSchema>

export const WebhookRequestSchema = z
  .object({ webhook: WebhookSchema.exactOptional() })
  .meta({ description: 'Webhook API request object.' })

export type WebhookRequest = z.infer<typeof WebhookRequestSchema>

export const WebhookResponseSchema = z
  .object({
    webhook: WebhookSchema.exactOptional(),
    webhooks: z.array(WebhookSchema).exactOptional(),
  })
  .meta({ description: 'Webhook API response object.' })

export type WebhookResponse = z.infer<typeof WebhookResponseSchema>

export const WebhookSearchCriteriaSchema = z
  .object({
    description: z.string().exactOptional(),
    tenantId: z.uuid().exactOptional(),
    url: z.string().exactOptional(),
    numberOfResults: z.int().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.int().exactOptional(),
  })
  .meta({ description: 'Search criteria for webhooks.' })

export type WebhookSearchCriteria = z.infer<typeof WebhookSearchCriteriaSchema>

export const WebhookSearchRequestSchema = z
  .object({ search: WebhookSearchCriteriaSchema.exactOptional() })
  .meta({ description: 'Search request for webhooks' })

export type WebhookSearchRequest = z.infer<typeof WebhookSearchRequestSchema>

export const WebhookSearchResponseSchema = z
  .object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    webhooks: z.array(WebhookSchema).exactOptional(),
  })
  .meta({ description: 'Webhook search response' })

export type WebhookSearchResponse = z.infer<typeof WebhookSearchResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getWellKnownJwksJsonHandler = defineHandler({ response: JWKSResponseSchema })

export const getWellKnownOpenidConfigurationHandler = defineHandler({
  response: OpenIdConfigurationSchema,
})

export const postApiApiKeyHandler = defineHandler({
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const getApiApiKeyKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  response: APIKeyResponseSchema,
})

export const putApiApiKeyKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const postApiApiKeyKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const deleteApiApiKeyKeyIdHandler = defineHandler({ param: z.object({ keyId: z.string() }) })

export const patchApiApiKeyKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const getApiApplicationHandler = defineHandler({
  query: z.object({ inactive: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: ApplicationResponseSchema,
})

export const postApiApplicationHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationSearchHandler = defineHandler({
  json: ApplicationSearchRequestSchema,
  response: ApplicationSearchResponseSchema,
})

export const getApiApplicationApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: ApplicationResponseSchema,
})

export const putApiApplicationApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  query: z.object({ reactivate: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const deleteApiApplicationApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  query: z.object({ hardDelete: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiApplicationApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const getApiApplicationApplicationIdOauthConfigurationHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: OAuthConfigurationResponseSchema,
})

export const postApiApplicationApplicationIdRoleHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const putApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), roleId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), roleId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const deleteApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), roleId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), roleId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationApplicationIdScopeHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const getApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), scopeId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: ApplicationOAuthScopeResponseSchema,
})

export const putApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), scopeId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const postApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), scopeId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const deleteApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), scopeId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), scopeId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const getApiCimdDomainHandler = defineHandler({ response: CimdDomainResponseSchema })

export const postApiCimdDomainHandler = defineHandler({
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const postApiCimdDomainSearchHandler = defineHandler({
  json: CimdDomainSearchRequestSchema,
  response: CimdDomainSearchResponseSchema,
})

export const getApiCimdDomainDomainIdHandler = defineHandler({
  param: z.object({ domainId: z.string() }),
  response: CimdDomainResponseSchema,
})

export const putApiCimdDomainDomainIdHandler = defineHandler({
  param: z.object({ domainId: z.string() }),
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const postApiCimdDomainDomainIdHandler = defineHandler({
  param: z.object({ domainId: z.string() }),
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const deleteApiCimdDomainDomainIdHandler = defineHandler({
  param: z.object({ domainId: z.string() }),
})

export const patchApiCimdDomainDomainIdHandler = defineHandler({
  param: z.object({ domainId: z.string() }),
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const postApiCimdDomainDomainIdScopeHandler = defineHandler({
  param: z.object({ domainId: z.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const getApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: z.object({ domainId: z.string(), scopeId: z.string() }),
  response: CimdDomainOAuthScopeResponseSchema,
})

export const putApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: z.object({ domainId: z.string(), scopeId: z.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const postApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: z.object({ domainId: z.string(), scopeId: z.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const deleteApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: z.object({ domainId: z.string(), scopeId: z.string() }),
})

export const patchApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: z.object({ domainId: z.string(), scopeId: z.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const postApiCimdRegistrationSearchHandler = defineHandler({
  json: CimdClientRegistrationSearchRequestSchema,
  response: CimdClientRegistrationSearchResponseSchema,
})

export const getApiCimdRegistrationRegistrationIdHandler = defineHandler({
  param: z.object({ registrationId: z.string() }),
  response: CimdClientRegistrationResponseSchema,
})

export const deleteApiCimdRegistrationRegistrationIdHandler = defineHandler({
  param: z.object({ registrationId: z.string() }),
})

export const getApiConnectorHandler = defineHandler({ response: ConnectorResponseSchema })

export const postApiConnectorHandler = defineHandler({
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const getApiConnectorConnectorIdHandler = defineHandler({
  param: z.object({ connectorId: z.string() }),
  response: ConnectorResponseSchema,
})

export const putApiConnectorConnectorIdHandler = defineHandler({
  param: z.object({ connectorId: z.string() }),
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const postApiConnectorConnectorIdHandler = defineHandler({
  param: z.object({ connectorId: z.string() }),
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const deleteApiConnectorConnectorIdHandler = defineHandler({
  param: z.object({ connectorId: z.string() }),
})

export const patchApiConnectorConnectorIdHandler = defineHandler({
  param: z.object({ connectorId: z.string() }),
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const getApiConsentHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: ConsentResponseSchema,
})

export const postApiConsentHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const getApiConsentSearchHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    numberOfResults: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.string().exactOptional(),
  }),
  response: ConsentSearchResponseSchema,
})

export const postApiConsentSearchHandler = defineHandler({
  json: ConsentSearchRequestSchema,
  response: ConsentSearchResponseSchema,
})

export const getApiConsentConsentIdHandler = defineHandler({
  param: z.object({ consentId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: ConsentResponseSchema,
})

export const putApiConsentConsentIdHandler = defineHandler({
  param: z.object({ consentId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const postApiConsentConsentIdHandler = defineHandler({
  param: z.object({ consentId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const deleteApiConsentConsentIdHandler = defineHandler({
  param: z.object({ consentId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiConsentConsentIdHandler = defineHandler({
  param: z.object({ consentId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const postApiEmailSendEmailTemplateIdHandler = defineHandler({
  param: z.object({ emailTemplateId: z.string() }),
  json: SendRequestSchema,
  response: SendResponseSchema,
})

export const getApiEmailTemplateHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: EmailTemplateResponseSchema,
})

export const postApiEmailTemplateHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const postApiEmailTemplatePreviewHandler = defineHandler({
  json: PreviewRequestSchema,
  response: PreviewResponseSchema,
})

export const postApiEmailTemplateSearchHandler = defineHandler({
  json: EmailTemplateSearchRequestSchema,
  response: EmailTemplateSearchResponseSchema,
})

export const getApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: z.object({ emailTemplateId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: EmailTemplateResponseSchema,
})

export const putApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: z.object({ emailTemplateId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const postApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: z.object({ emailTemplateId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const deleteApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: z.object({ emailTemplateId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: z.object({ emailTemplateId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const postApiEntityHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const getApiEntityGrantSearchHandler = defineHandler({
  query: z.object({
    entityId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    numberOfResults: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.string().exactOptional(),
  }),
  response: EntityGrantSearchResponseSchema,
})

export const postApiEntityGrantSearchHandler = defineHandler({
  json: EntityGrantSearchRequestSchema,
  response: EntityGrantSearchResponseSchema,
})

export const getApiEntitySearchHandler = defineHandler({
  query: z.object({ ids: z.string().exactOptional() }),
  response: EntitySearchResponseSchema,
})

export const putApiEntitySearchHandler = defineHandler({})

export const postApiEntitySearchHandler = defineHandler({
  json: EntitySearchRequestSchema,
  response: EntitySearchResponseSchema,
})

export const getApiEntityTypeHandler = defineHandler({ response: EntityTypeResponseSchema })

export const postApiEntityTypeHandler = defineHandler({
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const getApiEntityTypeSearchHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    numberOfResults: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.string().exactOptional(),
  }),
  response: EntityTypeSearchResponseSchema,
})

export const postApiEntityTypeSearchHandler = defineHandler({
  json: EntityTypeSearchRequestSchema,
  response: EntityTypeSearchResponseSchema,
})

export const getApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string() }),
  response: EntityTypeResponseSchema,
})

export const putApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const postApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const deleteApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string() }),
})

export const patchApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const postApiEntityTypeEntityTypeIdPermissionHandler = defineHandler({
  param: z.object({ entityTypeId: z.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const putApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string(), permissionId: z.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const postApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string(), permissionId: z.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const deleteApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string(), permissionId: z.string() }),
})

export const patchApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({ entityTypeId: z.string(), permissionId: z.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const getApiEntityEntityIdHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: EntityResponseSchema,
})

export const putApiEntityEntityIdHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const postApiEntityEntityIdHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const deleteApiEntityEntityIdHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiEntityEntityIdHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const getApiEntityEntityIdGrantHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  query: z.object({
    recipientEntityId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: EntityGrantResponseSchema,
})

export const postApiEntityEntityIdGrantHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: EntityGrantRequestSchema,
})

export const deleteApiEntityEntityIdGrantHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
  query: z.object({
    recipientEntityId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const getApiFormHandler = defineHandler({ response: FormResponseSchema })

export const postApiFormHandler = defineHandler({
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const getApiFormFieldHandler = defineHandler({ response: FormFieldResponseSchema })

export const postApiFormFieldHandler = defineHandler({
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const getApiFormFieldFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  response: FormFieldResponseSchema,
})

export const putApiFormFieldFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const postApiFormFieldFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const deleteApiFormFieldFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
})

export const patchApiFormFieldFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const getApiFormFormIdHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  response: FormResponseSchema,
})

export const putApiFormFormIdHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const postApiFormFormIdHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const deleteApiFormFormIdHandler = defineHandler({ param: z.object({ formId: z.string() }) })

export const patchApiFormFormIdHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const getApiGroupHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: GroupResponseSchema,
})

export const postApiGroupHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const putApiGroupMemberHandler = defineHandler({
  json: MemberRequestSchema,
  response: MemberResponseSchema,
})

export const postApiGroupMemberHandler = defineHandler({
  json: MemberRequestSchema,
  response: MemberResponseSchema,
})

export const deleteApiGroupMemberHandler = defineHandler({ json: MemberDeleteRequestSchema })

export const postApiGroupMemberSearchHandler = defineHandler({
  json: GroupMemberSearchRequestSchema,
  response: GroupMemberSearchResponseSchema,
})

export const postApiGroupSearchHandler = defineHandler({
  json: GroupSearchRequestSchema,
  response: GroupSearchResponseSchema,
})

export const getApiGroupGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: GroupResponseSchema,
})

export const putApiGroupGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const postApiGroupGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const deleteApiGroupGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiGroupGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const getApiHealthHandler = defineHandler({})

export const getApiIdentityProviderHandler = defineHandler({
  query: z.object({ type: z.string().exactOptional() }),
  response: IdentityProviderResponseSchema,
})

export const postApiIdentityProviderHandler = defineHandler({
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const getApiIdentityProviderLinkHandler = defineHandler({
  query: z.object({
    identityProviderId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    identityProviderUserId: z.string().exactOptional(),
  }),
  response: IdentityProviderLinkResponseSchema,
})

export const postApiIdentityProviderLinkHandler = defineHandler({
  json: IdentityProviderLinkRequestSchema,
  response: IdentityProviderLinkResponseSchema,
})

export const deleteApiIdentityProviderLinkHandler = defineHandler({
  query: z.object({
    identityProviderId: z.string().exactOptional(),
    identityProviderUserId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  }),
  response: IdentityProviderLinkResponseSchema,
})

export const getApiIdentityProviderLinkPendingPendingLinkIdHandler = defineHandler({
  param: z.object({ pendingLinkId: z.string() }),
  query: z.object({ userId: z.string().exactOptional() }),
  response: IdentityProviderPendingLinkResponseSchema,
})

export const postApiIdentityProviderLoginHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: IdentityProviderLoginRequestSchema,
  response: LoginResponseSchema,
})

export const getApiIdentityProviderLookupHandler = defineHandler({
  query: z.object({ domain: z.string().exactOptional(), tenantId: z.string().exactOptional() }),
  response: LookupResponseSchema,
})

export const getApiIdentityProviderSearchHandler = defineHandler({
  query: z.object({
    applicationId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    numberOfResults: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.string().exactOptional(),
    tenantId: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: IdentityProviderSearchResponseSchema,
})

export const postApiIdentityProviderSearchHandler = defineHandler({
  json: IdentityProviderSearchRequestSchema,
  response: IdentityProviderSearchResponseSchema,
})

export const postApiIdentityProviderStartHandler = defineHandler({
  json: IdentityProviderStartLoginRequestSchema,
  response: IdentityProviderStartLoginResponseSchema,
})

export const getApiIdentityProviderTestHandler = defineHandler({
  query: z.object({ connectionTestId: z.string().exactOptional() }),
  response: IdentityProviderConnectionTestResponseSchema,
})

export const postApiIdentityProviderTestHandler = defineHandler({
  json: IdentityProviderConnectionTestRequestSchema,
  response: IdentityProviderConnectionTestResponseSchema,
})

export const getApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: z.object({ identityProviderId: z.string() }),
  response: IdentityProviderResponseSchema,
})

export const putApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: z.object({ identityProviderId: z.string() }),
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const postApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: z.object({ identityProviderId: z.string() }),
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const deleteApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: z.object({ identityProviderId: z.string() }),
})

export const patchApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: z.object({ identityProviderId: z.string() }),
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const postApiIdentityVerifyHandler = defineHandler({ json: VerifyRequestSchema })

export const postApiIdentityVerifyCompleteHandler = defineHandler({
  json: VerifyCompleteRequestSchema,
  response: VerifyCompleteResponseSchema,
})

export const postApiIdentityVerifySendHandler = defineHandler({ json: VerifySendRequestSchema })

export const postApiIdentityVerifyStartHandler = defineHandler({
  json: VerifyStartRequestSchema,
  response: VerifyStartResponseSchema,
})

export const getApiIntegrationHandler = defineHandler({ response: IntegrationResponseSchema })

export const putApiIntegrationHandler = defineHandler({
  json: IntegrationRequestSchema,
  response: IntegrationResponseSchema,
})

export const patchApiIntegrationHandler = defineHandler({
  json: IntegrationRequestSchema,
  response: IntegrationResponseSchema,
})

export const postApiIpAclHandler = defineHandler({
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const getApiIpAclSearchHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    numberOfResults: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.string().exactOptional(),
  }),
  response: IPAccessControlListSearchResponseSchema,
})

export const postApiIpAclSearchHandler = defineHandler({
  json: IPAccessControlListSearchRequestSchema,
  response: IPAccessControlListSearchResponseSchema,
})

export const putApiIpAclAccessControlListIdHandler = defineHandler({
  param: z.object({ accessControlListId: z.string() }),
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const postApiIpAclAccessControlListIdHandler = defineHandler({
  param: z.object({ accessControlListId: z.string() }),
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const patchApiIpAclAccessControlListIdHandler = defineHandler({
  param: z.object({ accessControlListId: z.string() }),
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const getApiIpAclIpAccessControlListIdHandler = defineHandler({
  param: z.object({ ipAccessControlListId: z.string() }),
  response: IPAccessControlListResponseSchema,
})

export const deleteApiIpAclIpAccessControlListIdHandler = defineHandler({
  param: z.object({ ipAccessControlListId: z.string() }),
})

export const getApiJwtIssueHandler = defineHandler({
  query: z.object({
    applicationId: z.string().exactOptional(),
    refreshToken: z.string().exactOptional(),
  }),
  response: IssueResponseSchema,
})

export const getApiJwtPublicKeyHandler = defineHandler({
  query: z.object({ applicationId: z.string().exactOptional(), kid: z.string().exactOptional() }),
  response: PublicKeyResponseSchema,
})

export const postApiJwtReconcileHandler = defineHandler({
  json: IdentityProviderLoginRequestSchema,
  response: LoginResponseSchema,
})

export const getApiJwtRefreshHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  response: RefreshTokenResponseSchema,
})

export const postApiJwtRefreshHandler = defineHandler({
  json: RefreshRequestSchema,
  response: JWTRefreshResponseSchema,
})

export const deleteApiJwtRefreshHandler = defineHandler({
  query: z.object({
    userId: z.string().exactOptional(),
    applicationId: z.string().exactOptional(),
    token: z.string().exactOptional(),
  }),
  json: RefreshTokenRevokeRequestSchema,
})

export const getApiJwtRefreshTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
  response: RefreshTokenResponseSchema,
})

export const deleteApiJwtRefreshTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
})

export const getApiJwtValidateHandler = defineHandler({ response: ValidateResponseSchema })

export const postApiJwtVendHandler = defineHandler({
  json: JWTVendRequestSchema,
  response: JWTVendResponseSchema,
})

export const getApiKeyHandler = defineHandler({ response: KeyResponseSchema })

export const postApiKeyGenerateHandler = defineHandler({
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const postApiKeyGenerateKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const postApiKeyImportHandler = defineHandler({
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const postApiKeyImportKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const getApiKeySearchHandler = defineHandler({
  query: z.object({
    algorithm: z.string().exactOptional(),
    name: z.string().exactOptional(),
    numberOfResults: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: KeySearchResponseSchema,
})

export const postApiKeySearchHandler = defineHandler({
  json: KeySearchRequestSchema,
  response: KeySearchResponseSchema,
})

export const getApiKeyKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  response: KeyResponseSchema,
})

export const putApiKeyKeyIdHandler = defineHandler({
  param: z.object({ keyId: z.string() }),
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const deleteApiKeyKeyIdHandler = defineHandler({ param: z.object({ keyId: z.string() }) })

export const getApiLambdaHandler = defineHandler({
  query: z.object({ type: z.string().exactOptional() }),
  response: LambdaResponseSchema,
})

export const postApiLambdaHandler = defineHandler({
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const postApiLambdaSearchHandler = defineHandler({
  json: LambdaSearchRequestSchema,
  response: LambdaSearchResponseSchema,
})

export const getApiLambdaLambdaIdHandler = defineHandler({
  param: z.object({ lambdaId: z.string() }),
  response: LambdaResponseSchema,
})

export const putApiLambdaLambdaIdHandler = defineHandler({
  param: z.object({ lambdaId: z.string() }),
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const postApiLambdaLambdaIdHandler = defineHandler({
  param: z.object({ lambdaId: z.string() }),
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const deleteApiLambdaLambdaIdHandler = defineHandler({
  param: z.object({ lambdaId: z.string() }),
})

export const patchApiLambdaLambdaIdHandler = defineHandler({
  param: z.object({ lambdaId: z.string() }),
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const putApiLoginHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: LoginPingRequestSchema,
  response: LoginResponseSchema,
})

export const postApiLoginHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: LoginRequestSchema,
  response: LoginResponseSchema,
})

export const putApiLoginUserIdApplicationIdHandler = defineHandler({
  param: z.object({ userId: z.string(), applicationId: z.string() }),
  query: z.object({ ipAddress: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: LoginResponseSchema,
})

export const postApiLogoutHandler = defineHandler({
  query: z.object({ global: z.string().exactOptional(), refreshToken: z.string().exactOptional() }),
  json: LogoutRequestSchema,
})

export const getApiMessageTemplateHandler = defineHandler({
  response: MessageTemplateResponseSchema,
})

export const postApiMessageTemplateHandler = defineHandler({
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const postApiMessageTemplatePreviewHandler = defineHandler({
  json: PreviewMessageTemplateRequestSchema,
  response: PreviewMessageTemplateResponseSchema,
})

export const getApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: z.object({ messageTemplateId: z.string() }),
  response: MessageTemplateResponseSchema,
})

export const putApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: z.object({ messageTemplateId: z.string() }),
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const postApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: z.object({ messageTemplateId: z.string() }),
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const deleteApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: z.object({ messageTemplateId: z.string() }),
})

export const patchApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: z.object({ messageTemplateId: z.string() }),
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const getApiMessengerHandler = defineHandler({ response: MessengerResponseSchema })

export const postApiMessengerHandler = defineHandler({
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const getApiMessengerMessengerIdHandler = defineHandler({
  param: z.object({ messengerId: z.string() }),
  response: MessengerResponseSchema,
})

export const putApiMessengerMessengerIdHandler = defineHandler({
  param: z.object({ messengerId: z.string() }),
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const postApiMessengerMessengerIdHandler = defineHandler({
  param: z.object({ messengerId: z.string() }),
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const deleteApiMessengerMessengerIdHandler = defineHandler({
  param: z.object({ messengerId: z.string() }),
})

export const patchApiMessengerMessengerIdHandler = defineHandler({
  param: z.object({ messengerId: z.string() }),
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const postApiPasswordlessLoginHandler = defineHandler({
  json: PasswordlessLoginRequestSchema,
  response: LoginResponseSchema,
})

export const postApiPasswordlessSendHandler = defineHandler({ json: PasswordlessSendRequestSchema })

export const postApiPasswordlessStartHandler = defineHandler({
  json: PasswordlessStartRequestSchema,
  response: PasswordlessStartResponseSchema,
})

export const getApiReactorHandler = defineHandler({ response: ReactorResponseSchema })

export const putApiReactorHandler = defineHandler({})

export const postApiReactorHandler = defineHandler({ json: ReactorRequestSchema })

export const deleteApiReactorHandler = defineHandler({})

export const getApiReactorMetricsHandler = defineHandler({ response: ReactorMetricsResponseSchema })

export const getApiReportDailyActiveUserHandler = defineHandler({
  query: z.object({
    applicationId: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
  }),
  response: DailyActiveUserReportResponseSchema,
})

export const getApiReportLoginHandler = defineHandler({
  query: z.object({
    applicationId: z.string().exactOptional(),
    loginId: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
    loginIdTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    userId: z.string().exactOptional(),
  }),
  response: LoginReportResponseSchema,
})

export const getApiReportMonthlyActiveUserHandler = defineHandler({
  query: z.object({
    applicationId: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
  }),
  response: MonthlyActiveUserReportResponseSchema,
})

export const getApiReportRegistrationHandler = defineHandler({
  query: z.object({
    applicationId: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
  }),
  response: RegistrationReportResponseSchema,
})

export const getApiReportTotalsHandler = defineHandler({
  query: z.object({
    excludes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: TotalsReportResponseSchema,
})

export const getApiStatusHandler = defineHandler({ response: StatusResponseSchema })

export const getApiSystemConfigurationHandler = defineHandler({
  response: SystemConfigurationResponseSchema,
})

export const putApiSystemConfigurationHandler = defineHandler({
  json: SystemConfigurationRequestSchema,
  response: SystemConfigurationResponseSchema,
})

export const patchApiSystemConfigurationHandler = defineHandler({
  json: SystemConfigurationRequestSchema,
  response: SystemConfigurationResponseSchema,
})

export const postApiSystemAuditLogHandler = defineHandler({
  json: AuditLogRequestSchema,
  response: AuditLogResponseSchema,
})

export const postApiSystemAuditLogSearchHandler = defineHandler({
  json: AuditLogSearchRequestSchema,
  response: AuditLogSearchResponseSchema,
})

export const getApiSystemAuditLogAuditLogIdHandler = defineHandler({
  param: z.object({ auditLogId: z.string() }),
  response: AuditLogResponseSchema,
})

export const postApiSystemEventLogSearchHandler = defineHandler({
  json: EventLogSearchRequestSchema,
  response: EventLogSearchResponseSchema,
})

export const getApiSystemEventLogEventLogIdHandler = defineHandler({
  param: z.object({ eventLogId: z.string() }),
  response: EventLogResponseSchema,
})

export const postApiSystemLoginRecordSearchHandler = defineHandler({
  json: LoginRecordSearchRequestSchema,
  response: LoginRecordSearchResponseSchema,
})

export const getApiSystemReindexHandler = defineHandler({})

export const postApiSystemReindexHandler = defineHandler({ json: ReindexRequestSchema })

export const getApiSystemVersionHandler = defineHandler({ response: VersionResponseSchema })

export const getApiSystemWebhookAttemptLogWebhookAttemptLogIdHandler = defineHandler({
  param: z.object({ webhookAttemptLogId: z.string() }),
  response: WebhookAttemptLogResponseSchema,
})

export const postApiSystemWebhookEventLogSearchHandler = defineHandler({
  json: WebhookEventLogSearchRequestSchema,
  response: WebhookEventLogSearchResponseSchema,
})

export const getApiSystemWebhookEventLogWebhookEventLogIdHandler = defineHandler({
  param: z.object({ webhookEventLogId: z.string() }),
  response: WebhookEventLogResponseSchema,
})

export const getApiTenantHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: TenantResponseSchema,
})

export const postApiTenantHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const getApiTenantManagerHandler = defineHandler({
  response: TenantManagerConfigurationResponseSchema,
})

export const putApiTenantManagerHandler = defineHandler({
  json: TenantManagerConfigurationRequestSchema,
  response: TenantManagerConfigurationResponseSchema,
})

export const patchApiTenantManagerHandler = defineHandler({
  json: TenantManagerConfigurationRequestSchema,
  response: TenantManagerConfigurationResponseSchema,
})

export const putApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  json: TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  response: TenantManagerIdentityProviderTypeConfigurationResponseSchema,
})

export const postApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  json: TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  response: TenantManagerIdentityProviderTypeConfigurationResponseSchema,
})

export const deleteApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
})

export const patchApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  json: TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  response: TenantManagerIdentityProviderTypeConfigurationResponseSchema,
})

export const getApiTenantPasswordValidationRulesHandler = defineHandler({
  response: PasswordValidationRulesResponseSchema,
})

export const getApiTenantPasswordValidationRulesTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.string() }),
  response: PasswordValidationRulesResponseSchema,
})

export const postApiTenantSearchHandler = defineHandler({
  json: TenantSearchRequestSchema,
  response: TenantSearchResponseSchema,
})

export const getApiTenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: TenantResponseSchema,
})

export const putApiTenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const postApiTenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const deleteApiTenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.string() }),
  query: z.object({ async: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: TenantDeleteRequestSchema,
})

export const patchApiTenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const getApiThemeHandler = defineHandler({ response: ThemeResponseSchema })

export const postApiThemeHandler = defineHandler({
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const postApiThemeSearchHandler = defineHandler({
  json: ThemeSearchRequestSchema,
  response: ThemeSearchResponseSchema,
})

export const getApiThemeThemeIdHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
  response: ThemeResponseSchema,
})

export const putApiThemeThemeIdHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const postApiThemeThemeIdHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const deleteApiThemeThemeIdHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
})

export const patchApiThemeThemeIdHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const postApiTwoFactorLoginHandler = defineHandler({
  json: TwoFactorLoginRequestSchema,
  response: LoginResponseSchema,
})

export const getApiTwoFactorSecretHandler = defineHandler({ response: SecretResponseSchema })

export const postApiTwoFactorSendHandler = defineHandler({ json: TwoFactorSendRequestSchema })

export const postApiTwoFactorSendTwoFactorIdHandler = defineHandler({
  param: z.object({ twoFactorId: z.string() }),
  json: TwoFactorSendRequestSchema,
})

export const postApiTwoFactorStartHandler = defineHandler({
  json: TwoFactorStartRequestSchema,
  response: TwoFactorStartResponseSchema,
})

export const postApiTwoFactorStatusHandler = defineHandler({
  json: TwoFactorStatusRequestSchema,
  response: TwoFactorStatusResponseSchema,
})

export const getApiTwoFactorStatusTwoFactorTrustIdHandler = defineHandler({
  param: z.object({ twoFactorTrustId: z.string() }),
  query: z.object({
    userId: z.string().exactOptional(),
    applicationId: z.string().exactOptional(),
  }),
  response: TwoFactorStatusResponseSchema,
})

export const getApiUserHandler = defineHandler({
  query: z.object({
    verificationId: z.string().exactOptional(),
    username: z.string().exactOptional(),
    loginId: z.string().exactOptional(),
    loginIdTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    email: z.string().exactOptional(),
    changePasswordId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: UserResponseSchema,
})

export const postApiUserHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const getApiUserActionHandler = defineHandler({
  query: z.object({ inactive: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: UserActionResponseSchema,
})

export const postApiUserActionHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const getApiUserActionReasonHandler = defineHandler({
  response: UserActionReasonResponseSchema,
})

export const postApiUserActionReasonHandler = defineHandler({
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const getApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: z.object({ userActionReasonId: z.string() }),
  response: UserActionReasonResponseSchema,
})

export const putApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: z.object({ userActionReasonId: z.string() }),
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const postApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: z.object({ userActionReasonId: z.string() }),
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const deleteApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: z.object({ userActionReasonId: z.string() }),
})

export const patchApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: z.object({ userActionReasonId: z.string() }),
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const getApiUserActionUserActionIdHandler = defineHandler({
  param: z.object({ userActionId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: UserActionResponseSchema,
})

export const putApiUserActionUserActionIdHandler = defineHandler({
  param: z.object({ userActionId: z.string() }),
  query: z.object({ reactivate: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const postApiUserActionUserActionIdHandler = defineHandler({
  param: z.object({ userActionId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const deleteApiUserActionUserActionIdHandler = defineHandler({
  param: z.object({ userActionId: z.string() }),
  query: z.object({ hardDelete: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const patchApiUserActionUserActionIdHandler = defineHandler({
  param: z.object({ userActionId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const getApiUserActionHandler2 = defineHandler({
  query: z.object({
    userId: z.string().exactOptional(),
    active: z.string().exactOptional(),
    preventingLogin: z.string().exactOptional(),
  }),
  response: ActionResponseSchema,
})

export const postApiUserActionHandler2 = defineHandler({
  json: ActionRequestSchema,
  response: ActionResponseSchema,
})

export const getApiUserActionActionIdHandler = defineHandler({
  param: z.object({ actionId: z.string() }),
  response: ActionResponseSchema,
})

export const putApiUserActionActionIdHandler = defineHandler({
  param: z.object({ actionId: z.string() }),
  json: ActionRequestSchema,
  response: ActionResponseSchema,
})

export const deleteApiUserActionActionIdHandler = defineHandler({
  param: z.object({ actionId: z.string() }),
  json: ActionRequestSchema,
  response: ActionResponseSchema,
})

export const deleteApiUserBulkHandler = defineHandler({
  query: z.object({
    userId: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    hardDelete: z.string().exactOptional(),
  }),
  json: UserDeleteRequestSchema,
  response: UserDeleteResponseSchema,
})

export const getApiUserChangePasswordHandler = defineHandler({
  query: z.object({
    loginId: z.string().exactOptional(),
    loginIdTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ipAddress: z.string().exactOptional(),
  }),
})

export const postApiUserChangePasswordHandler = defineHandler({
  json: ChangePasswordRequestSchema,
  response: ChangePasswordResponseSchema,
})

export const getApiUserChangePasswordChangePasswordIdHandler = defineHandler({
  param: z.object({ changePasswordId: z.string() }),
  query: z.object({ ipAddress: z.string().exactOptional() }),
})

export const postApiUserChangePasswordChangePasswordIdHandler = defineHandler({
  param: z.object({ changePasswordId: z.string() }),
  json: ChangePasswordRequestSchema,
  response: ChangePasswordResponseSchema,
})

export const postApiUserCommentHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserCommentRequestSchema,
  response: UserCommentResponseSchema,
})

export const postApiUserCommentSearchHandler = defineHandler({
  json: UserCommentSearchRequestSchema,
  response: UserCommentSearchResponseSchema,
})

export const getApiUserCommentUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: UserCommentResponseSchema,
})

export const getApiUserConsentHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  response: UserConsentResponseSchema,
})

export const postApiUserConsentHandler = defineHandler({
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const getApiUserConsentUserConsentIdHandler = defineHandler({
  param: z.object({ userConsentId: z.string() }),
  response: UserConsentResponseSchema,
})

export const putApiUserConsentUserConsentIdHandler = defineHandler({
  param: z.object({ userConsentId: z.string() }),
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const postApiUserConsentUserConsentIdHandler = defineHandler({
  param: z.object({ userConsentId: z.string() }),
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const deleteApiUserConsentUserConsentIdHandler = defineHandler({
  param: z.object({ userConsentId: z.string() }),
})

export const patchApiUserConsentUserConsentIdHandler = defineHandler({
  param: z.object({ userConsentId: z.string() }),
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const getApiUserFamilyHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: FamilyResponseSchema,
})

export const postApiUserFamilyHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: FamilyRequestSchema,
  response: FamilyResponseSchema,
})

export const getApiUserFamilyPendingHandler = defineHandler({
  query: z.object({ parentEmail: z.string().exactOptional() }),
  response: PendingResponseSchema,
})

export const postApiUserFamilyRequestHandler = defineHandler({ json: FamilyEmailRequestSchema })

export const getApiUserFamilyFamilyIdHandler = defineHandler({
  param: z.object({ familyId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: FamilyResponseSchema,
})

export const putApiUserFamilyFamilyIdHandler = defineHandler({
  param: z.object({ familyId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: FamilyRequestSchema,
  response: FamilyResponseSchema,
})

export const postApiUserFamilyFamilyIdHandler = defineHandler({
  param: z.object({ familyId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: FamilyRequestSchema,
  response: FamilyResponseSchema,
})

export const deleteApiUserFamilyFamilyIdUserIdHandler = defineHandler({
  param: z.object({ familyId: z.string(), userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
})

export const postApiUserForgotPasswordHandler = defineHandler({
  json: ForgotPasswordRequestSchema,
  response: ForgotPasswordResponseSchema,
})

export const postApiUserImportHandler = defineHandler({ json: ImportRequestSchema })

export const getApiUserRecentLoginHandler = defineHandler({
  query: z.object({
    userId: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    limit: z.string().exactOptional(),
  }),
  response: RecentLoginResponseSchema,
})

export const postApiUserRefreshTokenImportHandler = defineHandler({
  json: RefreshTokenImportRequestSchema,
})

export const postApiUserRegistrationHandler = defineHandler({
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const putApiUserRegistrationUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const postApiUserRegistrationUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const patchApiUserRegistrationUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const getApiUserRegistrationUserIdApplicationIdHandler = defineHandler({
  param: z.object({ userId: z.string(), applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: RegistrationResponseSchema,
})

export const deleteApiUserRegistrationUserIdApplicationIdHandler = defineHandler({
  param: z.object({ userId: z.string(), applicationId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: RegistrationDeleteRequestSchema,
})

export const getApiUserSearchHandler = defineHandler({
  query: z.object({ ids: z.string().exactOptional() }),
  response: SearchResponseSchema,
})

export const putApiUserSearchHandler = defineHandler({})

export const postApiUserSearchHandler = defineHandler({
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const getApiUserTwoFactorRecoveryCodeUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: TwoFactorRecoveryCodeResponseSchema,
})

export const postApiUserTwoFactorRecoveryCodeUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: TwoFactorRecoveryCodeResponseSchema,
})

export const putApiUserTwoFactorUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: TwoFactorUpdateRequestSchema,
})

export const postApiUserTwoFactorUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: TwoFactorRequestSchema,
  response: TwoFactorResponseSchema,
})

export const deleteApiUserTwoFactorUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({ methodId: z.string().exactOptional(), code: z.string().exactOptional() }),
  json: TwoFactorDisableRequestSchema,
})

export const putApiUserVerifyEmailHandler = defineHandler({
  query: z.object({
    applicationId: z.string().exactOptional(),
    email: z.string().exactOptional(),
    sendVerifyEmail: z.string().exactOptional(),
  }),
  response: VerifyEmailResponseSchema,
})

export const postApiUserVerifyEmailHandler = defineHandler({ json: VerifyEmailRequestSchema })

export const putApiUserVerifyRegistrationHandler = defineHandler({
  query: z.object({
    email: z.string().exactOptional(),
    applicationId: z.string().exactOptional(),
    sendVerifyPasswordEmail: z.string().exactOptional(),
  }),
  response: VerifyRegistrationResponseSchema,
})

export const postApiUserVerifyRegistrationHandler = defineHandler({
  json: VerifyRegistrationRequestSchema,
})

export const getApiUserUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  response: UserResponseSchema,
})

export const putApiUserUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({ reactivate: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const postApiUserUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const deleteApiUserUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({ hardDelete: z.string().exactOptional() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserDeleteSingleRequestSchema,
})

export const patchApiUserUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'x-fusionauth-tenantid': z.uuid().exactOptional() }),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const getApiWebauthnHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
  response: WebAuthnCredentialResponseSchema,
})

export const deleteApiWebauthnHandler = defineHandler({
  query: z.object({ userId: z.string().exactOptional() }),
})

export const postApiWebauthnAssertHandler = defineHandler({
  json: WebAuthnLoginRequestSchema,
  response: WebAuthnAssertResponseSchema,
})

export const postApiWebauthnImportHandler = defineHandler({
  json: WebAuthnCredentialImportRequestSchema,
})

export const postApiWebauthnLoginHandler = defineHandler({
  json: WebAuthnLoginRequestSchema,
  response: LoginResponseSchema,
})

export const postApiWebauthnRegisterCompleteHandler = defineHandler({
  json: WebAuthnRegisterCompleteRequestSchema,
  response: WebAuthnRegisterCompleteResponseSchema,
})

export const postApiWebauthnRegisterStartHandler = defineHandler({
  json: WebAuthnRegisterStartRequestSchema,
  response: WebAuthnRegisterStartResponseSchema,
})

export const postApiWebauthnStartHandler = defineHandler({
  json: WebAuthnStartRequestSchema,
  response: WebAuthnStartResponseSchema,
})

export const getApiWebauthnIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: WebAuthnCredentialResponseSchema,
})

export const deleteApiWebauthnIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiWebhookHandler = defineHandler({ response: WebhookResponseSchema })

export const postApiWebhookHandler = defineHandler({
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const getApiWebhookSearchHandler = defineHandler({
  query: z.object({
    description: z.string().exactOptional(),
    numberOfResults: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    startRow: z.string().exactOptional(),
    tenantId: z.string().exactOptional(),
    url: z.string().exactOptional(),
  }),
  response: WebhookSearchResponseSchema,
})

export const postApiWebhookSearchHandler = defineHandler({
  json: WebhookSearchRequestSchema,
  response: WebhookSearchResponseSchema,
})

export const getApiWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  response: WebhookResponseSchema,
})

export const putApiWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const postApiWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const deleteApiWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
})

export const patchApiWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const postOauth2DeviceApproveHandler = defineHandler({
  form: z.object({
    client_id: z
      .string()
      .meta({
        description:
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'The client secret. This value will be required if client authentication is enabled.',
      })
      .exactOptional(),
    user_code: z.string().meta({ description: 'The end-user verification code.' }).exactOptional(),
  }),
  response: DeviceApprovalResponseSchema,
})

export const postOauth2DeviceUserCodeHandler = defineHandler({})

export const getOauth2DeviceValidateHandler = defineHandler({
  query: z.object({ user_code: z.string().exactOptional(), client_id: z.string().exactOptional() }),
})

export const postOauth2DeviceAuthorizeHandler = defineHandler({
  form: z.object({
    client_id: z
      .string()
      .meta({
        description:
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
      })
      .exactOptional(),
  }),
  response: DeviceResponseSchema,
})

export const postOauth2IntrospectHandler = defineHandler({
  form: z.object({
    token: z
      .string()
      .meta({
        description:
          'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
      })
      .exactOptional(),
  }),
  response: IntrospectResponseSchema,
})

export const postOauth2TokenHandler = defineHandler({
  form: z.object({
    username: z
      .string()
      .meta({
        description:
          'The login identifier of the user. The login identifier can be either the email or the username.',
      })
      .exactOptional(),
    password: z.string().meta({ description: 'The user’s password.' }).exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
      })
      .exactOptional(),
    grant_type: z
      .string()
      .meta({ description: 'The grant type to be used. This value must be set to password' })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
      })
      .exactOptional(),
    user_code: z
      .string()
      .meta({
        description:
          'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
      })
      .exactOptional(),
  }),
  response: AccessTokenSchema,
})

export const getOauth2UserinfoHandler = defineHandler({ response: UserinfoResponseSchema })
