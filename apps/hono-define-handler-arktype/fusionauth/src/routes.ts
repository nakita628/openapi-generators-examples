import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ZonedDateTimeSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe(
    'The number of milliseconds since the unix epoch: January 1, 1970 00:00:00 UTC. This value is always in UTC.',
  )

export type ZonedDateTime = typeof ZonedDateTimeSchema.infer

export const APIKeyMetaDataSchema = type({ 'attributes?': type({ '[string]': 'string' }) })

export type APIKeyMetaData = typeof APIKeyMetaDataSchema.infer

export const APIKeyPermissionsSchema = type({
  'endpoints?': type({
    '[string]': type('unknown[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  }),
})

export type APIKeyPermissions = typeof APIKeyPermissionsSchema.infer

export const APIKeySchema = type({
  'expirationInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'ipAccessControlListId?': 'string.uuid',
  'key?': 'string',
  'keyManager?': 'boolean',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'metaData?': APIKeyMetaDataSchema,
  'name?': 'string',
  'permissions?': APIKeyPermissionsSchema,
  'retrievable?': 'boolean',
  'tenantId?': 'string.uuid',
}).describe('domain POJO to represent AuthenticationKey')

export type APIKey = typeof APIKeySchema.infer

export const APIKeyRequestSchema = type({
  'apiKey?': APIKeySchema,
  'sourceKeyId?': 'string.uuid',
}).describe('Authentication key request object.')

export type APIKeyRequest = typeof APIKeyRequestSchema.infer

export const APIKeyResponseSchema = type({ 'apiKey?': APIKeySchema }).describe(
  'Authentication key response object.',
)

export type APIKeyResponse = typeof APIKeyResponseSchema.infer

export const TokenTypeSchema = type("'Bearer' | 'MAC' | 'DPoP'").describe(
  '<ul>  <li>Bearer Token type as defined by <a href="https:tools.ietf.orghtmlrfc6750">RFC 6750<a>.<li>  <li>MAC Token type as referenced by <a href="https:tools.ietf.orghtmlrfc6749">RFC 6749<a> and  <a href="https:tools.ietf.orghtmldraft-ietf-oauth-v2-http-mac-05">  Draft RFC on OAuth 2.0 Message Authentication Code (MAC) Tokens<a>  <li>  <li>DPoP Token type as defined by <a href="https:datatracker.ietf.orgdochtmlrfc9449">RFC 9449<a><li>  <ul>',
)

export type TokenType = typeof TokenTypeSchema.infer

export const AccessTokenSchema = type({
  'expires_in?': 'number.integer',
  'id_token?': 'string',
  'issued_token_type?': 'string',
  'refresh_token?': 'string',
  'refresh_token_id?': 'string.uuid',
  'scope?': 'string',
  'access_token?': 'string',
  'token_type?': TokenTypeSchema,
  'userId?': 'string.uuid',
}).describe('')

export type AccessToken = typeof AccessTokenSchema.infer

export const AccessTokenIntrospectRequestSchema = type({
  'client_id?': 'string',
  'tenantId?': 'string',
  'token?': 'string',
  'token_type_hint?': 'string',
}).describe('The request object for introspecting an access token.')

export type AccessTokenIntrospectRequest = typeof AccessTokenIntrospectRequestSchema.infer

export const ActionDataSchema = type({
  'actioneeUserId?': 'string.uuid',
  'actionerUserId?': 'string.uuid',
  'applicationIds?': 'string.uuid[]',
  'comment?': 'string',
  'emailUser?': 'boolean',
  'expiry?': ZonedDateTimeSchema,
  'notifyUser?': 'boolean',
  'option?': 'string',
  'reasonId?': 'string.uuid',
  'userActionId?': 'string.uuid',
})

export type ActionData = typeof ActionDataSchema.infer

export const LocationSchema = type({
  'city?': 'string',
  'country?': 'string',
  'latitude?': 'number',
  'longitude?': 'number',
  'region?': 'string',
  'zipcode?': 'string',
  'displayString?': 'string',
}).describe('Location information. Useful for IP addresses and other displayable data objects.')

export type Location = typeof LocationSchema.infer

export const EventInfoSchema = type({
  'data?': type({ '[string]': type({}) }),
  'deviceDescription?': 'string',
  'deviceName?': 'string',
  'deviceType?': 'string',
  'ipAddress?': 'string',
  'location?': LocationSchema,
  'os?': 'string',
  'userAgent?': 'string',
}).describe(
  'Information about a user event (login, register, etc) that helps identify the source of the event (location, device type, OS, etc).',
)

export type EventInfo = typeof EventInfoSchema.infer

export const ActionRequestSchema = type({
  'action?': ActionDataSchema,
  'broadcast?': 'boolean',
  'eventInfo?': EventInfoSchema,
}).describe('The user action request object.')

export type ActionRequest = typeof ActionRequestSchema.infer

export const HistoryItemSchema = type({
  'actionerUserId?': 'string.uuid',
  'comment?': 'string',
  'createInstant?': ZonedDateTimeSchema,
  'expiry?': ZonedDateTimeSchema,
})

export type HistoryItem = typeof HistoryItemSchema.infer

export const LogHistorySchema = type({ 'historyItems?': type(HistoryItemSchema).array() }).describe(
  'A historical state of a user log event. Since events can be modified, this stores the historical state.',
)

export type LogHistory = typeof LogHistorySchema.infer

export const UserActionLogSchema = type({
  'actioneeUserId?': 'string.uuid',
  'actionerUserId?': 'string.uuid',
  'applicationIds?': 'string.uuid[]',
  'comment?': 'string',
  'emailUserOnEnd?': 'boolean',
  'endEventSent?': 'boolean',
  'expiry?': ZonedDateTimeSchema,
  'history?': LogHistorySchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'localizedName?': 'string',
  'localizedOption?': 'string',
  'localizedReason?': 'string',
  'name?': 'string',
  'notifyUserOnEnd?': 'boolean',
  'option?': 'string',
  'reason?': 'string',
  'reasonCode?': 'string',
  'userActionId?': 'string.uuid',
}).describe('A log for an action that was taken on a User.')

export type UserActionLog = typeof UserActionLogSchema.infer

export const ActionResponseSchema = type({
  'action?': UserActionLogSchema,
  'actions?': type(UserActionLogSchema).array(),
}).describe('The user action response object.')

export type ActionResponse = typeof ActionResponseSchema.infer

export const AlgorithmSchema = type(
  "'ES256' | 'ES384' | 'ES512' | 'HS256' | 'HS384' | 'HS512' | 'PS256' | 'PS384' | 'PS512' | 'RS256' | 'RS384' | 'RS512' | 'none'",
).describe(
  'Available JSON Web Algorithms (JWA) as described in RFC 7518 available for this JWT implementation.',
)

export type Algorithm = typeof AlgorithmSchema.infer

export const AppleApplicationConfigurationSchema = type({
  'bundleId?': 'string',
  'buttonText?': 'string',
  'keyId?': 'string.uuid',
  'scope?': 'string',
  'servicesId?': 'string',
  'teamId?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type AppleApplicationConfiguration = typeof AppleApplicationConfigurationSchema.infer

export const ProviderLambdaConfigurationSchema = type({ 'reconcileId?': 'string.uuid' })

export type ProviderLambdaConfiguration = typeof ProviderLambdaConfigurationSchema.infer

export const IdentityProviderLinkingStrategySchema = type(
  "'CreatePendingLink' | 'Disabled' | 'LinkAnonymously' | 'LinkByEmail' | 'LinkByEmailForExistingUser' | 'LinkByUsername' | 'LinkByUsernameForExistingUser' | 'Unsupported'",
).describe('The IdP behavior when no user link has been made yet.')

export type IdentityProviderLinkingStrategy = typeof IdentityProviderLinkingStrategySchema.infer

export const IdentityProviderLimitUserLinkingPolicySchema = type({
  'maximumLinks?': 'number.integer',
  'enabled?': 'boolean',
}).describe('')

export type IdentityProviderLimitUserLinkingPolicy =
  typeof IdentityProviderLimitUserLinkingPolicySchema.infer

export const IdentityProviderTenantConfigurationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'limitUserLinkCount?': IdentityProviderLimitUserLinkingPolicySchema,
}).describe('')

export type IdentityProviderTenantConfiguration =
  typeof IdentityProviderTenantConfigurationSchema.infer

export const IdentityProviderTypeSchema = type(
  "'Apple' | 'EpicGames' | 'ExternalJWT' | 'Facebook' | 'Google' | 'HYPR' | 'LinkedIn' | 'Nintendo' | 'OpenIDConnect' | 'SAMLv2' | 'SAMLv2IdPInitiated' | 'SonyPSN' | 'Steam' | 'Twitch' | 'Twitter' | 'Xbox'",
).describe('')

export type IdentityProviderType = typeof IdentityProviderTypeSchema.infer

export const AppleIdentityProviderSchema = type({
  'bundleId?': 'string',
  'buttonText?': 'string',
  'keyId?': 'string.uuid',
  'scope?': 'string',
  'servicesId?': 'string',
  'teamId?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': AppleApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('')

export type AppleIdentityProvider = typeof AppleIdentityProviderSchema.infer

export const ApplicationAccessControlConfigurationSchema = type({
  'uiIPAccessControlListId?': 'string.uuid',
}).describe('')

export type ApplicationAccessControlConfiguration =
  typeof ApplicationAccessControlConfigurationSchema.infer

export const AuthenticationTokenConfigurationSchema = type({ 'enabled?': 'boolean' })

export type AuthenticationTokenConfiguration = typeof AuthenticationTokenConfigurationSchema.infer

export const UsernameModerationSchema = type({
  'applicationId?': 'string.uuid',
  'enabled?': 'boolean',
})

export type UsernameModeration = typeof UsernameModerationSchema.infer

export const CleanSpeakConfigurationSchema = type({
  'apiKey?': 'string',
  'applicationIds?': 'string.uuid[]',
  'url?': 'string.url',
  'usernameModeration?': UsernameModerationSchema,
  'enabled?': 'boolean',
}).describe('CleanSpeak configuration at the system and application level.')

export type CleanSpeakConfiguration = typeof CleanSpeakConfigurationSchema.infer

export const ApplicationEmailConfigurationSchema = type({
  'emailUpdateEmailTemplateId?': 'string.uuid',
  'emailVerificationEmailTemplateId?': 'string.uuid',
  'emailVerifiedEmailTemplateId?': 'string.uuid',
  'forgotPasswordEmailTemplateId?': 'string.uuid',
  'loginIdInUseOnCreateEmailTemplateId?': 'string.uuid',
  'loginIdInUseOnUpdateEmailTemplateId?': 'string.uuid',
  'loginNewDeviceEmailTemplateId?': 'string.uuid',
  'loginSuspiciousEmailTemplateId?': 'string.uuid',
  'passwordResetSuccessEmailTemplateId?': 'string.uuid',
  'passwordUpdateEmailTemplateId?': 'string.uuid',
  'passwordlessEmailTemplateId?': 'string.uuid',
  'setPasswordEmailTemplateId?': 'string.uuid',
  'twoFactorMethodAddEmailTemplateId?': 'string.uuid',
  'twoFactorMethodRemoveEmailTemplateId?': 'string.uuid',
})

export type ApplicationEmailConfiguration = typeof ApplicationEmailConfigurationSchema.infer

export const ApplicationExternalIdentifierConfigurationSchema = type({
  'twoFactorTrustIdTimeToLiveInSeconds?': 'number.integer',
}).describe('')

export type ApplicationExternalIdentifierConfiguration =
  typeof ApplicationExternalIdentifierConfigurationSchema.infer

export const SelfServiceFormConfigurationSchema = type({
  'requireCurrentPasswordOnPasswordChange?': 'boolean',
}).describe('')

export type SelfServiceFormConfiguration = typeof SelfServiceFormConfigurationSchema.infer

export const ApplicationFormConfigurationSchema = type({
  'adminRegistrationFormId?': 'string.uuid',
  'selfServiceFormConfiguration?': SelfServiceFormConfigurationSchema,
  'selfServiceFormId?': 'string.uuid',
}).describe('')

export type ApplicationFormConfiguration = typeof ApplicationFormConfigurationSchema.infer

export const RefreshTokenExpirationPolicySchema = type(
  "'Fixed' | 'SlidingWindow' | 'SlidingWindowWithMaximumLifetime'",
).describe('')

export type RefreshTokenExpirationPolicy = typeof RefreshTokenExpirationPolicySchema.infer

export const RefreshTokenOneTimeUseConfigurationSchema = type({
  'gracePeriodInSeconds?': 'number.integer',
}).describe(
  'Refresh token one-time use configuration. This configuration is utilized when the usage policy is  configured for one-time use.',
)

export type RefreshTokenOneTimeUseConfiguration =
  typeof RefreshTokenOneTimeUseConfigurationSchema.infer

export const RefreshTokenRevocationPolicySchema = type({
  'onLoginPrevented?': 'boolean',
  'onMultiFactorEnable?': 'boolean',
  'onOneTimeTokenReuse?': 'boolean',
  'onPasswordChanged?': 'boolean',
}).describe('')

export type RefreshTokenRevocationPolicy = typeof RefreshTokenRevocationPolicySchema.infer

export const RefreshTokenSlidingWindowConfigurationSchema = type({
  'maximumTimeToLiveInMinutes?': 'number.integer',
}).describe('')

export type RefreshTokenSlidingWindowConfiguration =
  typeof RefreshTokenSlidingWindowConfigurationSchema.infer

export const RefreshTokenUsagePolicySchema = type("'Reusable' | 'OneTimeUse'").describe('')

export type RefreshTokenUsagePolicy = typeof RefreshTokenUsagePolicySchema.infer

export const JWTConfigurationSchema = type({
  'accessTokenKeyId?': 'string.uuid',
  'accessTokenVerificationKeyIds?': 'string.uuid[]',
  'idTokenKeyId?': 'string.uuid',
  'idTokenVerificationKeyIds?': 'string.uuid[]',
  'refreshTokenExpirationPolicy?': RefreshTokenExpirationPolicySchema,
  'refreshTokenOneTimeUseConfiguration?': RefreshTokenOneTimeUseConfigurationSchema,
  'refreshTokenRevocationPolicy?': RefreshTokenRevocationPolicySchema,
  'refreshTokenSlidingWindowConfiguration?': RefreshTokenSlidingWindowConfigurationSchema,
  'refreshTokenTimeToLiveInMinutes?': 'number.integer',
  'refreshTokenUsagePolicy?': RefreshTokenUsagePolicySchema,
  'timeToLiveInSeconds?': 'number.integer',
  'enabled?': 'boolean',
}).describe(
  'JWT Configuration. A JWT Configuration for an Application may not be active if it is using the global configuration, the configuration  may be <code>enabled = false<code>.',
)

export type JWTConfiguration = typeof JWTConfigurationSchema.infer

export const LambdaConfigurationSchema = type({
  'accessTokenPopulateId?': 'string.uuid',
  'idTokenPopulateId?': 'string.uuid',
  'multiFactorRequirementId?': 'string.uuid',
  'samlv2PopulateId?': 'string.uuid',
  'selfServiceRegistrationValidationId?': 'string.uuid',
  'userinfoPopulateId?': 'string.uuid',
})

export type LambdaConfiguration = typeof LambdaConfigurationSchema.infer

export const LoginConfigurationSchema = type({
  'allowTokenRefresh?': 'boolean',
  'generateRefreshTokens?': 'boolean',
  'requireAuthentication?': 'boolean',
})

export type LoginConfiguration = typeof LoginConfigurationSchema.infer

export const MultiFactorEmailTemplateSchema = type({ 'templateId?': 'string.uuid' })

export type MultiFactorEmailTemplate = typeof MultiFactorEmailTemplateSchema.infer

export const MultiFactorLoginPolicySchema = type(
  "'ChallengeOnHighRisk' | 'ChallengeOnMediumRisk' | 'Disabled' | 'Enabled' | 'Required'",
).describe('')

export type MultiFactorLoginPolicy = typeof MultiFactorLoginPolicySchema.infer

export const MultiFactorSMSTemplateSchema = type({ 'templateId?': 'string.uuid' })

export type MultiFactorSMSTemplate = typeof MultiFactorSMSTemplateSchema.infer

export const ApplicationMultiFactorTrustPolicySchema = type("'Any' | 'This' | 'None'").describe('')

export type ApplicationMultiFactorTrustPolicy = typeof ApplicationMultiFactorTrustPolicySchema.infer

export const MultiFactorVoiceTemplateSchema = type({ 'templateId?': 'string.uuid' })

export type MultiFactorVoiceTemplate = typeof MultiFactorVoiceTemplateSchema.infer

export const ApplicationMultiFactorConfigurationSchema = type({
  'email?': MultiFactorEmailTemplateSchema,
  'loginPolicy?': MultiFactorLoginPolicySchema,
  'sms?': MultiFactorSMSTemplateSchema,
  'trustPolicy?': ApplicationMultiFactorTrustPolicySchema,
  'voice?': MultiFactorVoiceTemplateSchema,
}).describe('')

export type ApplicationMultiFactorConfiguration =
  typeof ApplicationMultiFactorConfigurationSchema.infer

export const Oauth2AuthorizedURLValidationPolicySchema = type(
  "'AllowWildcards' | 'ExactMatch'",
).describe('')

export type Oauth2AuthorizedURLValidationPolicy =
  typeof Oauth2AuthorizedURLValidationPolicySchema.infer

export const ClientAuthenticationPolicySchema = type(
  "'Required' | 'NotRequired' | 'NotRequiredWhenUsingPKCE'",
).describe('')

export type ClientAuthenticationPolicy = typeof ClientAuthenticationPolicySchema.infer

export const OAuthScopeConsentModeSchema = type(
  "'AlwaysPrompt' | 'RememberDecision' | 'NeverPrompt'",
).describe(
  'Controls the policy for requesting user permission to grant access to requested scopes during an OAuth workflow  for a third-party application.',
)

export type OAuthScopeConsentMode = typeof OAuthScopeConsentModeSchema.infer

export const LogoutBehaviorSchema = type("'RedirectOnly' | 'AllApplications'").describe('')

export type LogoutBehavior = typeof LogoutBehaviorSchema.infer

export const ProofKeyForCodeExchangePolicySchema = type(
  "'Required' | 'NotRequired' | 'NotRequiredWhenUsingClientAuthentication'",
).describe('')

export type ProofKeyForCodeExchangePolicy = typeof ProofKeyForCodeExchangePolicySchema.infer

export const RequirableSchema = type({ 'required?': 'boolean', 'enabled?': 'boolean' }).describe(
  'Something that can be required and thus also optional. This currently extends Enableable because anything that is  requiredoptional is almost always enableable as well.',
)

export type Requirable = typeof RequirableSchema.infer

export const ProvidedScopePolicySchema = type({
  'address?': RequirableSchema,
  'email?': RequirableSchema,
  'phone?': RequirableSchema,
  'profile?': RequirableSchema,
}).describe('The handling policy for scopes provided by FusionAuth')

export type ProvidedScopePolicy = typeof ProvidedScopePolicySchema.infer

export const OAuthApplicationRelationshipSchema = type("'FirstParty' | 'ThirdParty'").describe(
  "The application's relationship to the authorization server. First-party applications will be granted implicit permission for requested scopes.  Third-party applications will use the {@link OAuthScopeConsentMode} policy.",
)

export type OAuthApplicationRelationship = typeof OAuthApplicationRelationshipSchema.infer

export const OAuthScopeHandlingPolicySchema = type("'Compatibility' | 'Strict'").describe(
  'Controls the policy for whether OAuth workflows will more strictly adhere to the OAuth and OIDC specification  or run in backwards compatibility mode.',
)

export type OAuthScopeHandlingPolicy = typeof OAuthScopeHandlingPolicySchema.infer

export const UnknownScopePolicySchema = type("'Allow' | 'Remove' | 'Reject'").describe(
  'Policy for handling unknown OAuth scopes in the request',
)

export type UnknownScopePolicy = typeof UnknownScopePolicySchema.infer

export const OAuth2ConfigurationSchema = type({
  'authorizedOriginURLs?': 'string.url[]',
  'authorizedRedirectURLs?': 'string.url[]',
  'authorizedResourceUris?': 'string.url[]',
  'authorizedURLValidationPolicy?': Oauth2AuthorizedURLValidationPolicySchema,
  'clientAuthenticationPolicy?': ClientAuthenticationPolicySchema,
  'clientId?': 'string',
  'clientSecret?': 'string',
  'consentMode?': OAuthScopeConsentModeSchema,
  'debug?': 'boolean',
  'deviceVerificationURL?': 'string.url',
  'enabledGrants?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'generateRefreshTokens?': 'boolean',
  'logoutBehavior?': LogoutBehaviorSchema,
  'logoutURL?': 'string.url',
  'proofKeyForCodeExchangePolicy?': ProofKeyForCodeExchangePolicySchema,
  'providedScopePolicy?': ProvidedScopePolicySchema,
  'relationship?': OAuthApplicationRelationshipSchema,
  'requireClientAuthentication?': 'boolean',
  'requireRegistration?': 'boolean',
  'scopeHandlingPolicy?': OAuthScopeHandlingPolicySchema,
  'unknownScopePolicy?': UnknownScopePolicySchema,
}).describe('')

export type OAuth2Configuration = typeof OAuth2ConfigurationSchema.infer

export const PasswordlessStrategySchema = type("'ClickableLink' | 'FormField'").describe('')

export type PasswordlessStrategy = typeof PasswordlessStrategySchema.infer

export const PasswordlessConfigurationSchema = type({
  'emailLoginStrategy?': PasswordlessStrategySchema,
  'phoneLoginStrategy?': PasswordlessStrategySchema,
  'enabled?': 'boolean',
})

export type PasswordlessConfiguration = typeof PasswordlessConfigurationSchema.infer

export const ApplicationPhoneConfigurationSchema = type({
  'forgotPasswordTemplateId?': 'string.uuid',
  'identityUpdateTemplateId?': 'string.uuid',
  'loginIdInUseOnCreateTemplateId?': 'string.uuid',
  'loginIdInUseOnUpdateTemplateId?': 'string.uuid',
  'loginNewDeviceTemplateId?': 'string.uuid',
  'loginSuspiciousTemplateId?': 'string.uuid',
  'passwordResetSuccessTemplateId?': 'string.uuid',
  'passwordUpdateTemplateId?': 'string.uuid',
  'passwordlessTemplateId?': 'string.uuid',
  'setPasswordTemplateId?': 'string.uuid',
  'twoFactorMethodAddTemplateId?': 'string.uuid',
  'twoFactorMethodRemoveTemplateId?': 'string.uuid',
  'verificationCompleteTemplateId?': 'string.uuid',
  'verificationTemplateId?': 'string.uuid',
}).describe('Hold application phone configuration for template overrides.')

export type ApplicationPhoneConfiguration = typeof ApplicationPhoneConfigurationSchema.infer

export const LoginIdTypeSchema = type("'email' | 'phoneNumber' | 'username'").describe(
  'This is separate from IdentityType.',
)

export type LoginIdType = typeof LoginIdTypeSchema.infer

export const RegistrationTypeSchema = type("'basic' | 'advanced'")

export type RegistrationType = typeof RegistrationTypeSchema.infer

export const RegistrationConfigurationSchema = type({
  'birthDate?': RequirableSchema,
  'completeRegistration?': 'boolean',
  'confirmPassword?': 'boolean',
  'firstName?': RequirableSchema,
  'formId?': 'string.uuid',
  'fullName?': RequirableSchema,
  'lastName?': RequirableSchema,
  'loginIdType?': LoginIdTypeSchema,
  'middleName?': RequirableSchema,
  'mobilePhone?': RequirableSchema,
  'preferredLanguages?': RequirableSchema,
  'type?': RegistrationTypeSchema,
  'enabled?': 'boolean',
})

export type RegistrationConfiguration = typeof RegistrationConfigurationSchema.infer

export const TimeBasedDeletePolicySchema = type({
  'enabledInstant?': ZonedDateTimeSchema,
  'numberOfDaysToRetain?': 'number.integer',
  'enabled?': 'boolean',
}).describe('A policy for deleting Users based upon some external criteria.')

export type TimeBasedDeletePolicy = typeof TimeBasedDeletePolicySchema.infer

export const ApplicationRegistrationDeletePolicySchema = type({
  'unverified?': TimeBasedDeletePolicySchema,
}).describe('A Application-level policy for deleting Users.')

export type ApplicationRegistrationDeletePolicy =
  typeof ApplicationRegistrationDeletePolicySchema.infer

export const ApplicationRoleSchema = type({
  'description?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'isDefault?': 'boolean',
  'isSuperRole?': 'boolean',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
}).describe('A role given to a user for a specific application.')

export type ApplicationRole = typeof ApplicationRoleSchema.infer

export const SAMLv2AssertionEncryptionConfigurationSchema = type({
  'digestAlgorithm?': 'string',
  'encryptionAlgorithm?': 'string',
  'keyLocation?': 'string',
  'keyTransportAlgorithm?': 'string',
  'keyTransportEncryptionKeyId?': 'string.uuid',
  'maskGenerationFunction?': 'string',
  'enabled?': 'boolean',
})

export type SAMLv2AssertionEncryptionConfiguration =
  typeof SAMLv2AssertionEncryptionConfigurationSchema.infer

export const SAMLv2IdPInitiatedLoginConfigurationSchema = type({
  'nameIdFormat?': 'string',
  'enabled?': 'boolean',
}).describe('IdP Initiated login configuration')

export type SAMLv2IdPInitiatedLoginConfiguration =
  typeof SAMLv2IdPInitiatedLoginConfigurationSchema.infer

export const LoginHintConfigurationSchema = type({
  'parameterName?': 'string',
  'enabled?': 'boolean',
}).describe('')

export type LoginHintConfiguration = typeof LoginHintConfigurationSchema.infer

export const SAMLLogoutBehaviorSchema = type("'AllParticipants' | 'OnlyOriginator'")

export type SAMLLogoutBehavior = typeof SAMLLogoutBehaviorSchema.infer

export const CanonicalizationMethodSchema = type(
  "'exclusive' | 'exclusive_with_comments' | 'inclusive' | 'inclusive_with_comments'",
).describe(
  'XML canonicalization method enumeration. This is used for the IdP and SP side of FusionAuth SAML.',
)

export type CanonicalizationMethod = typeof CanonicalizationMethodSchema.infer

export const SAMLv2SingleLogoutSchema = type({
  'keyId?': 'string.uuid',
  'url?': 'string.url',
  'xmlSignatureC14nMethod?': CanonicalizationMethodSchema,
  'enabled?': 'boolean',
})

export type SAMLv2SingleLogout = typeof SAMLv2SingleLogoutSchema.infer

export const SAMLv2LogoutSchema = type({
  'behavior?': SAMLLogoutBehaviorSchema,
  'defaultVerificationKeyId?': 'string.uuid',
  'keyId?': 'string.uuid',
  'requireSignedRequests?': 'boolean',
  'singleLogout?': SAMLv2SingleLogoutSchema,
  'verificationKeyIds?': 'string.uuid[]',
  'xmlSignatureC14nMethod?': CanonicalizationMethodSchema,
})

export type SAMLv2Logout = typeof SAMLv2LogoutSchema.infer

export const XMLSignatureLocationSchema = type("'Assertion' | 'Response'")

export type XMLSignatureLocation = typeof XMLSignatureLocationSchema.infer

export const SAMLv2ConfigurationSchema = type({
  'assertionEncryptionConfiguration?': SAMLv2AssertionEncryptionConfigurationSchema,
  'audience?': 'string',
  'authorizedRedirectURLs?': 'string.url[]',
  'debug?': 'boolean',
  'defaultVerificationKeyId?': 'string.uuid',
  'initiatedLogin?': SAMLv2IdPInitiatedLoginConfigurationSchema,
  'issuer?': 'string',
  'keyId?': 'string.uuid',
  'loginHintConfiguration?': LoginHintConfigurationSchema,
  'logout?': SAMLv2LogoutSchema,
  'logoutURL?': 'string.url',
  'requireSignedRequests?': 'boolean',
  'verificationKeyIds?': 'string.uuid[]',
  'xmlSignatureC14nMethod?': CanonicalizationMethodSchema,
  'xmlSignatureLocation?': XMLSignatureLocationSchema,
  'callbackURL?': 'string.url',
  'enabled?': 'boolean',
})

export type SAMLv2Configuration = typeof SAMLv2ConfigurationSchema.infer

export const ApplicationOAuthScopeSchema = type({
  'applicationId?': 'string.uuid',
  'data?': type({ '[string]': type({}) }),
  'defaultConsentDetail?': 'string',
  'defaultConsentMessage?': 'string',
  'description?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'required?': 'boolean',
}).describe('A custom OAuth scope for a specific application.')

export type ApplicationOAuthScope = typeof ApplicationOAuthScopeSchema.infer

export const ObjectStateSchema = type("'Active' | 'Inactive' | 'PendingDelete'").describe('')

export type ObjectState = typeof ObjectStateSchema.infer

export const UniversalApplicationConfigurationSchema = type({ 'universal?': 'boolean' }).describe(
  '',
)

export type UniversalApplicationConfiguration = typeof UniversalApplicationConfigurationSchema.infer

export const UnverifiedBehaviorSchema = type("'Allow' | 'Gated'").describe('')

export type UnverifiedBehavior = typeof UnverifiedBehaviorSchema.infer

export const RegistrationUnverifiedOptionsSchema = type({
  'behavior?': UnverifiedBehaviorSchema,
}).describe('')

export type RegistrationUnverifiedOptions = typeof RegistrationUnverifiedOptionsSchema.infer

export const VerificationStrategySchema = type("'ClickableLink' | 'FormField'").describe('')

export type VerificationStrategy = typeof VerificationStrategySchema.infer

export const ApplicationWebAuthnWorkflowConfigurationSchema = type({
  'enabled?': 'boolean',
}).describe('')

export type ApplicationWebAuthnWorkflowConfiguration =
  typeof ApplicationWebAuthnWorkflowConfigurationSchema.infer

export const ApplicationWebAuthnConfigurationSchema = type({
  'bootstrapWorkflow?': ApplicationWebAuthnWorkflowConfigurationSchema,
  'reauthenticationWorkflow?': ApplicationWebAuthnWorkflowConfigurationSchema,
  'enabled?': 'boolean',
}).describe('Application-level configuration for WebAuthn')

export type ApplicationWebAuthnConfiguration = typeof ApplicationWebAuthnConfigurationSchema.infer

export const ApplicationSchema = type({
  'accessControlConfiguration?': ApplicationAccessControlConfigurationSchema,
  'active?': 'boolean',
  'authenticationTokenConfiguration?': AuthenticationTokenConfigurationSchema,
  'baseURL?': 'string.url',
  'cleanSpeakConfiguration?': CleanSpeakConfigurationSchema,
  'data?': type({ '[string]': type({}) }),
  'emailConfiguration?': ApplicationEmailConfigurationSchema,
  'externalIdentifierConfiguration?': ApplicationExternalIdentifierConfigurationSchema,
  'formConfiguration?': ApplicationFormConfigurationSchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'jwtConfiguration?': JWTConfigurationSchema,
  'lambdaConfiguration?': LambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'loginConfiguration?': LoginConfigurationSchema,
  'multiFactorConfiguration?': ApplicationMultiFactorConfigurationSchema,
  'name?': 'string',
  'oauthConfiguration?': OAuth2ConfigurationSchema,
  'passwordlessConfiguration?': PasswordlessConfigurationSchema,
  'phoneConfiguration?': ApplicationPhoneConfigurationSchema,
  'registrationConfiguration?': RegistrationConfigurationSchema,
  'registrationDeletePolicy?': ApplicationRegistrationDeletePolicySchema,
  'roles?': type(ApplicationRoleSchema).array(),
  'samlv2Configuration?': SAMLv2ConfigurationSchema,
  'scopes?': type(ApplicationOAuthScopeSchema).array(),
  'state?': ObjectStateSchema,
  'tenantId?': 'string.uuid',
  'themeId?': 'string.uuid',
  'universalConfiguration?': UniversalApplicationConfigurationSchema,
  'unverified?': RegistrationUnverifiedOptionsSchema,
  'verificationEmailTemplateId?': 'string.uuid',
  'verificationStrategy?': VerificationStrategySchema,
  'verifyRegistration?': 'boolean',
  'webAuthnConfiguration?': ApplicationWebAuthnConfigurationSchema,
}).describe('')

export type Application = typeof ApplicationSchema.infer

export const ApplicationEventSchema = type({}).describe('Events that are bound to applications.')

export type ApplicationEvent = typeof ApplicationEventSchema.infer

export const ApplicationOAuthScopeRequestSchema = type({
  'scope?': ApplicationOAuthScopeSchema,
}).describe('The Application Scope API request object.')

export type ApplicationOAuthScopeRequest = typeof ApplicationOAuthScopeRequestSchema.infer

export const ApplicationOAuthScopeResponseSchema = type({
  'scope?': ApplicationOAuthScopeSchema,
}).describe('The Application Scope API response.')

export type ApplicationOAuthScopeResponse = typeof ApplicationOAuthScopeResponseSchema.infer

export const ApplicationRequestSchema = type({
  'application?': ApplicationSchema,
  'role?': ApplicationRoleSchema,
  'sourceApplicationId?': 'string.uuid',
  'eventInfo?': EventInfoSchema,
}).describe('The Application API request object.')

export type ApplicationRequest = typeof ApplicationRequestSchema.infer

export const ApplicationResponseSchema = type({
  'application?': ApplicationSchema,
  'applications?': type(ApplicationSchema).array(),
  'role?': ApplicationRoleSchema,
}).describe('The Application API response.')

export type ApplicationResponse = typeof ApplicationResponseSchema.infer

export const ApplicationSearchCriteriaSchema = type({
  'name?': 'string',
  'state?': ObjectStateSchema,
  'tenantId?': 'string.uuid',
  'universal?': 'boolean',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Applications')

export type ApplicationSearchCriteria = typeof ApplicationSearchCriteriaSchema.infer

export const ApplicationSearchRequestSchema = type({
  'search?': ApplicationSearchCriteriaSchema,
  'expand?': 'string[]',
}).describe('Search request for Applications')

export type ApplicationSearchRequest = typeof ApplicationSearchRequestSchema.infer

export const ApplicationSearchResponseSchema = type({
  'applications?': type(ApplicationSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expandable?': 'string[]',
}).describe('Application search response')

export type ApplicationSearchResponse = typeof ApplicationSearchResponseSchema.infer

export const AttachmentSchema = type({
  'attachment?': 'File',
  'mime?': 'string',
  'name?': 'string',
}).describe('This class is a simple attachment with a byte array, name and MIME type.')

export type Attachment = typeof AttachmentSchema.infer

export const AttestationConveyancePreferenceSchema = type(
  "'none' | 'indirect' | 'direct' | 'enterprise'",
).describe(
  'Used to communicate whether and how authenticator attestation should be delivered to the Relying Party',
)

export type AttestationConveyancePreference = typeof AttestationConveyancePreferenceSchema.infer

export const AttestationTypeSchema = type(
  "'basic' | 'self' | 'attestationCa' | 'anonymizationCa' | 'none'",
).describe(
  'Used to indicate what type of attestation was included in the authenticator response for a given WebAuthn credential at the time it was created',
)

export type AttestationType = typeof AttestationTypeSchema.infer

export const AuditLogSchema = type({
  'data?': type({ '[string]': type({}) }),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'insertInstant?': ZonedDateTimeSchema,
  'insertUser?': 'string',
  'message?': 'string',
  'newValue?': type({}),
  'oldValue?': type({}),
  'reason?': 'string',
  'tenantId?': 'string.uuid',
}).describe('An audit log.')

export type AuditLog = typeof AuditLogSchema.infer

export const DeleteConfigurationSchema = type({
  'numberOfDaysToRetain?': 'number.integer',
  'enabled?': 'boolean',
})

export type DeleteConfiguration = typeof DeleteConfigurationSchema.infer

export const AuditLogConfigurationSchema = type({ 'delete?': DeleteConfigurationSchema })

export type AuditLogConfiguration = typeof AuditLogConfigurationSchema.infer

export const EventTypeSchema = type
  .enumerated(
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
  )
  .describe('Models the event types that FusionAuth produces.')

export type EventType = typeof EventTypeSchema.infer

export const AuditLogCreateEventSchema = type({
  'auditLog?': AuditLogSchema,
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Event to indicate an audit log was created.')

export type AuditLogCreateEvent = typeof AuditLogCreateEventSchema.infer

export const AuditLogSearchCriteriaSchema = type({
  'end?': ZonedDateTimeSchema,
  'message?': 'string',
  'newValue?': 'string',
  'oldValue?': 'string',
  'reason?': 'string',
  'start?': ZonedDateTimeSchema,
  'tenantId?': 'string.uuid',
  'user?': 'string',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('')

export type AuditLogSearchCriteria = typeof AuditLogSearchCriteriaSchema.infer

export const ZoneIdSchema = type('string')
  .and(/^w+\/w+$/)
  .describe('Timezone Identifier')

export type ZoneId = typeof ZoneIdSchema.infer

export const AuditLogExportRequestSchema = type({
  'criteria?': AuditLogSearchCriteriaSchema,
  'dateTimeSecondsFormat?': 'string',
  'zoneId?': ZoneIdSchema,
}).describe('')

export type AuditLogExportRequest = typeof AuditLogExportRequestSchema.infer

export const AuditLogRequestSchema = type({
  'auditLog?': AuditLogSchema,
  'eventInfo?': EventInfoSchema,
}).describe('')

export type AuditLogRequest = typeof AuditLogRequestSchema.infer

export const AuditLogResponseSchema = type({ 'auditLog?': AuditLogSchema }).describe(
  'Audit log response.',
)

export type AuditLogResponse = typeof AuditLogResponseSchema.infer

export const AuditLogSearchRequestSchema = type({
  'search?': AuditLogSearchCriteriaSchema,
}).describe('')

export type AuditLogSearchRequest = typeof AuditLogSearchRequestSchema.infer

export const AuditLogSearchResponseSchema = type({
  'auditLogs?': type(AuditLogSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Audit log response.')

export type AuditLogSearchResponse = typeof AuditLogSearchResponseSchema.infer

export const AuthenticationThreatsSchema = type(
  "'BotDetected' | 'BlocklistedIp' | 'DormantAccount' | 'DormantPassword' | 'ImpossibleTravel' | 'RecentIdentityChange' | 'RecentPasswordChange' | 'SuspiciousUserAgent' | 'UnrecognizedDevice' | 'UntrustedDevice'",
).describe('')

export type AuthenticationThreats = typeof AuthenticationThreatsSchema.infer

export const AuthenticatorAttachmentSchema = type("'platform' | 'crossPlatform'").describe(
  'Describes the <a href="https:www.w3.orgTRwebauthn-2#authenticator-attachment-modality">authenticator attachment modality<a>.',
)

export type AuthenticatorAttachment = typeof AuthenticatorAttachmentSchema.infer

export const AuthenticatorAttachmentPreferenceSchema = type(
  "'any' | 'platform' | 'crossPlatform'",
).describe(
  'Describes the authenticator attachment modality preference for a WebAuthn workflow. See {@link AuthenticatorAttachment}',
)

export type AuthenticatorAttachmentPreference = typeof AuthenticatorAttachmentPreferenceSchema.infer

export const TOTPAlgorithmSchema = type("'HmacSHA1' | 'HmacSHA256' | 'HmacSHA512'")

export type TOTPAlgorithm = typeof TOTPAlgorithmSchema.infer

export const AuthenticatorConfigurationSchema = type({
  'algorithm?': TOTPAlgorithmSchema,
  'codeLength?': 'number.integer',
  'timeStep?': 'number.integer',
}).describe('')

export type AuthenticatorConfiguration = typeof AuthenticatorConfigurationSchema.infer

export const ResidentKeyRequirementSchema = type(
  "'discouraged' | 'preferred' | 'required'",
).describe(
  'Describes the Relying Party\'s requirements for <a href="https:www.w3.orgTRwebauthn-2#client-side-discoverable-credential">client-side  discoverable credentials<a> (formerly known as "resident keys")',
)

export type ResidentKeyRequirement = typeof ResidentKeyRequirementSchema.infer

export const UserVerificationRequirementSchema = type(
  "'required' | 'preferred' | 'discouraged'",
).describe(
  'Used to express whether the Relying Party requires <a href="https:www.w3.orgTRwebauthn-2#user-verification">user verification<a> for the  current operation.',
)

export type UserVerificationRequirement = typeof UserVerificationRequirementSchema.infer

export const AuthenticatorSelectionCriteriaSchema = type({
  'authenticatorAttachment?': AuthenticatorAttachmentSchema,
  'requireResidentKey?': 'boolean',
  'residentKey?': ResidentKeyRequirementSchema,
  'userVerification?': UserVerificationRequirementSchema,
}).describe(
  'Used by the Relying Party to specify their requirements for authenticator attributes. Fields use the deprecated "resident key" terminology to refer  to client-side discoverable credentials to maintain backwards compatibility with WebAuthn Level 1.',
)

export type AuthenticatorSelectionCriteria = typeof AuthenticatorSelectionCriteriaSchema.infer

export const ConnectorTypeSchema = type("'FusionAuth' | 'Generic' | 'LDAP'").describe(
  'The types of connectors. This enum is stored as an ordinal on the <code>identities<code> table, order must be maintained.',
)

export type ConnectorType = typeof ConnectorTypeSchema.infer

export const BaseConnectorConfigurationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': ConnectorTypeSchema,
}).describe(
  "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
)

export type BaseConnectorConfiguration = typeof BaseConnectorConfigurationSchema.infer

export const SortSchema = type("'asc' | 'desc'").describe('')

export type Sort = typeof SortSchema.infer

export const SortFieldSchema = type({
  'missing?': 'string',
  'name?': 'string',
  'order?': SortSchema,
}).describe('')

export type SortField = typeof SortFieldSchema.infer

export const BaseElasticSearchCriteriaSchema = type({
  'accurateTotal?': 'boolean',
  'ids?': 'string.uuid[]',
  'nextResults?': 'string',
  'query?': 'string',
  'queryString?': 'string',
  'sortFields?': type(SortFieldSchema).array(),
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('')

export type BaseElasticSearchCriteria = typeof BaseElasticSearchCriteriaSchema.infer

export const EntityJWTConfigurationSchema = type({
  'accessTokenKeyId?': 'string.uuid',
  'accessTokenVerificationKeyIds?': 'string.uuid[]',
  'timeToLiveInSeconds?': 'number.integer',
  'enabled?': 'boolean',
}).describe('JWT Configuration for entities.')

export type EntityJWTConfiguration = typeof EntityJWTConfigurationSchema.infer

export const EntityTypePermissionSchema = type({
  'data?': type({ '[string]': type({}) }),
  'description?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'isDefault?': 'boolean',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
}).describe(
  'Models a specific entity type permission. This permission can be granted to users or other entities.',
)

export type EntityTypePermission = typeof EntityTypePermissionSchema.infer

export const EntityTypeSchema = type({
  'data?': type({ '[string]': type({}) }),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'jwtConfiguration?': EntityJWTConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'permissions?': type(EntityTypePermissionSchema).array(),
}).describe(
  'Models an entity type that has a specific set of permissions. These are global objects and can be used across tenants.',
)

export type EntityType = typeof EntityTypeSchema.infer

export const EntitySchema = type({
  'actAsTokenExchangeClient?': 'boolean',
  'data?': type({ '[string]': type({}) }),
  'clientId?': 'string',
  'clientSecret?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'parentId?': 'string.uuid',
  'tenantId?': 'string.uuid',
  'type?': EntityTypeSchema,
}).describe(
  'Models an entity that a user can be granted permissions to. Or an entity that can be granted permissions to another entity.',
)

export type Entity = typeof EntitySchema.infer

export const BaseEntityEventSchema = type({
  'entity?': EntitySchema,
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Base class for all {@link Entity}-related events.')

export type BaseEntityEvent = typeof BaseEntityEventSchema.infer

export const BaseEventSchema = type({
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Base class for all FusionAuth events.')

export type BaseEvent = typeof BaseEventSchema.infer

export const BaseEventRequestSchema = type({ 'eventInfo?': EventInfoSchema }).describe(
  'Base class for requests that can contain event information. This event information is used when sending Webhooks or emails  during the transaction. The caller is responsible for ensuring that the event information is correct.',
)

export type BaseEventRequest = typeof BaseEventRequestSchema.infer

export const BaseExportRequestSchema = type({
  'dateTimeSecondsFormat?': 'string',
  'zoneId?': ZoneIdSchema,
}).describe('')

export type BaseExportRequest = typeof BaseExportRequestSchema.infer

export const GroupSchema = type({
  'data?': type({ '[string]': type({}) }),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'roles?': type({ '[string]': type(ApplicationRoleSchema).array() }),
  'tenantId?': 'string.uuid',
}).describe('')

export type Group = typeof GroupSchema.infer

export const BaseGroupEventSchema = type({
  'group?': GroupSchema,
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Base class for all {@link Group} and {@link GroupMember} events.')

export type BaseGroupEvent = typeof BaseGroupEventSchema.infer

export const BaseIdentityProviderApplicationConfigurationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
  'enabled?': 'boolean',
}).describe('')

export type BaseIdentityProviderApplicationConfiguration =
  typeof BaseIdentityProviderApplicationConfigurationSchema.infer

export const DeviceInfoSchema = type({
  'description?': 'string',
  'lastAccessedAddress?': 'string',
  'lastAccessedInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': 'string',
}).describe('')

export type DeviceInfo = typeof DeviceInfoSchema.infer

export const MetaDataSchema = type({
  'data?': type({ '[string]': type({}) }),
  'device?': DeviceInfoSchema,
  'resources?': 'string.url[]',
  'scopes?': type('unknown[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type MetaData = typeof MetaDataSchema.infer

export const BaseLoginRequestSchema = type({
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type BaseLoginRequest = typeof BaseLoginRequestSchema.infer

export const MessengerTypeSchema = type("'Generic' | 'Kafka' | 'Twilio'").describe('')

export type MessengerType = typeof MessengerTypeSchema.infer

export const BaseMessengerConfigurationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'messageTypes?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'name?': 'string',
  'transport?': 'string',
  'type?': MessengerTypeSchema,
}).describe(
  "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
)

export type BaseMessengerConfiguration = typeof BaseMessengerConfigurationSchema.infer

export const BaseSearchCriteriaSchema = type({
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('')

export type BaseSearchCriteria = typeof BaseSearchCriteriaSchema.infer

export const LocaleSchema = type('string').describe(
  'A Locale object represents a specific geographical, political, or cultural region.',
)

export type Locale = typeof LocaleSchema.infer

export const LocalDateSchema = type('string')
  .and(/^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$/)
  .describe('A date without a time-zone in the ISO-8601 calendar system, such as 2007-12-03.')

export type LocalDate = typeof LocalDateSchema.infer

export const TwoFactorMethodSchema = type({
  'authenticator?': AuthenticatorConfigurationSchema,
  'email?': 'string',
  'id?': 'string',
  'lastUsed?': 'boolean',
  'method?': 'string',
  'mobilePhone?': 'string',
  'name?': 'string',
  'secret?': 'string',
}).describe('')

export type TwoFactorMethod = typeof TwoFactorMethodSchema.infer

export const UserTwoFactorConfigurationSchema = type({
  'methods?': type(TwoFactorMethodSchema).array(),
  'recoveryCodes?': 'string[]',
}).describe('')

export type UserTwoFactorConfiguration = typeof UserTwoFactorConfigurationSchema.infer

export const GroupMemberSchema = type({
  'data?': type({ '[string]': type({}) }),
  'groupId?': 'string.uuid',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'userId?': 'string.uuid',
}).describe("A User's membership into a Group")

export type GroupMember = typeof GroupMemberSchema.infer

export const ContentStatusSchema = type("'ACTIVE' | 'PENDING' | 'REJECTED'").describe(
  'Status for content like usernames, profile attributes, etc.',
)

export type ContentStatus = typeof ContentStatusSchema.infer

export const UserRegistrationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'preferredLanguages?': type(LocaleSchema).array(),
  'tokens?': type({ '[string]': 'string' }),
  'applicationId?': 'string.uuid',
  'authenticationToken?': 'string',
  'cleanSpeakId?': 'string.uuid',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastLoginInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'roles?': type('unknown[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'timezone?': ZoneIdSchema,
  'username?': 'string',
  'usernameStatus?': ContentStatusSchema,
  'verified?': 'boolean',
  'verifiedInstant?': ZonedDateTimeSchema,
}).describe('User registration information for a single application.')

export type UserRegistration = typeof UserRegistrationSchema.infer

export const IdentityTypeSchema = type({ 'name?': 'string' }).describe(
  'Model identity types provided by FusionAuth.',
)

export type IdentityType = typeof IdentityTypeSchema.infer

export const IdentityVerifiedReasonSchema = type(
  "'Skipped' | 'Trusted' | 'Unverifiable' | 'Implicit' | 'Pending' | 'Completed' | 'Disabled' | 'Administrative' | 'Import'",
).describe('Models the reason that {@link UserIdentity#verified} was set to true or false.')

export type IdentityVerifiedReason = typeof IdentityVerifiedReasonSchema.infer

export const UserIdentitySchema = type({
  'displayValue?': 'string',
  'insertInstant?': ZonedDateTimeSchema,
  'lastLoginInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'moderationStatus?': ContentStatusSchema,
  'primary?': 'boolean',
  'type?': IdentityTypeSchema,
  'value?': 'string',
  'verified?': 'boolean',
  'verifiedInstant?': ZonedDateTimeSchema,
  'verifiedReason?': IdentityVerifiedReasonSchema,
}).describe('')

export type UserIdentity = typeof UserIdentitySchema.infer

export const BreachedPasswordStatusSchema = type(
  "'None' | 'ExactMatch' | 'SubAddressMatch' | 'PasswordOnly' | 'CommonPassword'",
).describe('')

export type BreachedPasswordStatus = typeof BreachedPasswordStatusSchema.infer

export const ChangePasswordReasonSchema = type(
  "'Administrative' | 'Breached' | 'Expired' | 'Validation'",
).describe('')

export type ChangePasswordReason = typeof ChangePasswordReasonSchema.infer

export const UserSchema = type({
  'preferredLanguages?': type(LocaleSchema).array(),
  'active?': 'boolean',
  'birthDate?': LocalDateSchema,
  'cleanSpeakId?': 'string.uuid',
  'data?': type({ '[string]': type({}) }),
  'email?': 'string',
  'expiry?': ZonedDateTimeSchema,
  'firstName?': 'string',
  'fullName?': 'string',
  'imageUrl?': 'string.url',
  'insertInstant?': ZonedDateTimeSchema,
  'lastName?': 'string',
  'legacyIdentifier?': 'string',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'middleName?': 'string',
  'mobilePhone?': 'string',
  'parentEmail?': 'string',
  'phoneNumber?': 'string',
  'tenantId?': 'string.uuid',
  'timezone?': ZoneIdSchema,
  'twoFactor?': UserTwoFactorConfigurationSchema,
  'memberships?': type(GroupMemberSchema).array(),
  'registrations?': type(UserRegistrationSchema).array(),
  'identities?': type(UserIdentitySchema).array(),
  'breachedPasswordLastCheckedInstant?': ZonedDateTimeSchema,
  'breachedPasswordStatus?': BreachedPasswordStatusSchema,
  'connectorId?': 'string.uuid',
  'encryptionScheme?': 'string',
  'factor?': 'number.integer',
  'id?': 'string.uuid',
  'lastLoginInstant?': ZonedDateTimeSchema,
  'password?': 'string',
  'passwordChangeReason?': ChangePasswordReasonSchema,
  'passwordChangeRequired?': 'boolean',
  'passwordLastUpdateInstant?': ZonedDateTimeSchema,
  'salt?': 'string',
  'uniqueUsername?': 'string',
  'username?': 'string',
  'usernameStatus?': ContentStatusSchema,
  'verified?': 'boolean',
  'verifiedInstant?': ZonedDateTimeSchema,
}).describe(
  'The public, global view of a User. This object contains all global information about the user including birthdate, registration information  preferred languages, global attributes, etc.',
)

export type User = typeof UserSchema.infer

export const BaseUserEventSchema = type({
  'user?': UserSchema,
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Base class for all {@link User}-related events.')

export type BaseUserEvent = typeof BaseUserEventSchema.infer

export const BreachActionSchema = type("'Off' | 'RecordOnly' | 'NotifyUser' | 'RequireChange'")

export type BreachAction = typeof BreachActionSchema.infer

export const BreachMatchModeSchema = type("'Low' | 'Medium' | 'High'")

export type BreachMatchMode = typeof BreachMatchModeSchema.infer

export const BreachedPasswordTenantMetricSchema = type({
  'actionRequired?': 'number.integer',
  'matchedCommonPasswordCount?': 'number.integer',
  'matchedExactCount?': 'number.integer',
  'matchedPasswordCount?': 'number.integer',
  'matchedSubAddressCount?': 'number.integer',
  'passwordsCheckedCount?': 'number.integer',
}).describe('')

export type BreachedPasswordTenantMetric = typeof BreachedPasswordTenantMetricSchema.infer

export const HTTPMethodSchema = type(
  "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'OPTIONS' | 'PATCH'",
).describe('')

export type HTTPMethod = typeof HTTPMethodSchema.infer

export const CORSConfigurationSchema = type({
  'allowCredentials?': 'boolean',
  'allowedHeaders?': 'string[]',
  'allowedMethods?': type(HTTPMethodSchema).array(),
  'allowedOrigins?': 'string.url[]',
  'debug?': 'boolean',
  'exposedHeaders?': 'string[]',
  'preflightMaxAgeInSeconds?': 'number.integer',
  'enabled?': 'boolean',
}).describe('')

export type CORSConfiguration = typeof CORSConfigurationSchema.infer

export const CaptchaMethodSchema = type(
  "'GoogleRecaptchaV2' | 'GoogleRecaptchaV3' | 'HCaptcha' | 'HCaptchaEnterprise'",
).describe('')

export type CaptchaMethod = typeof CaptchaMethodSchema.infer

export const CertificateInformationSchema = type({
  'issuer?': 'string',
  'md5Fingerprint?': 'string',
  'serialNumber?': 'string',
  'sha1Fingerprint?': 'string',
  'sha1Thumbprint?': 'string',
  'sha256Fingerprint?': 'string',
  'sha256Thumbprint?': 'string',
  'subject?': 'string',
  'validFrom?': ZonedDateTimeSchema,
  'validTo?': ZonedDateTimeSchema,
})

export type CertificateInformation = typeof CertificateInformationSchema.infer

export const ChangePasswordRequestSchema = type({
  'applicationId?': 'string.uuid',
  'changePasswordId?': 'string',
  'currentPassword?': 'string',
  'loginId?': 'string',
  'loginIdTypes?': 'string[]',
  'password?': 'string',
  'refreshToken?': 'string',
  'trustChallenge?': 'string',
  'trustToken?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('Change password request object.')

export type ChangePasswordRequest = typeof ChangePasswordRequestSchema.infer

export const ChangePasswordResponseSchema = type({
  'oneTimePassword?': 'string',
  'state?': type({ '[string]': type({}) }),
}).describe('Change password response object.')

export type ChangePasswordResponse = typeof ChangePasswordResponseSchema.infer

export const CimdClientRegistrationResourceOverrideSchema = type({
  'providedScopePolicy?': ProvidedScopePolicySchema,
  'scopes?': type(ApplicationOAuthScopeSchema).array(),
}).describe(
  'Application configuration overrides for one OAuth resource requested by a CIMD client registration.',
)

export type CimdClientRegistrationResourceOverride =
  typeof CimdClientRegistrationResourceOverrideSchema.infer

export const CimdClientRegistrationStateSchema = type("'Active' | 'Grace' | 'Expired'").describe(
  'The computed lifecycle state of a {@link CimdClientRegistration}. Never persisted; derived at read time from  {@code cacheExpirationInstant} and {@code graceExpirationInstant}.',
)

export type CimdClientRegistrationState = typeof CimdClientRegistrationStateSchema.infer

export const CimdClientRegistrationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'cacheExpirationInstant?': ZonedDateTimeSchema,
  'cimdDomainId?': 'string.uuid',
  'clientIdUrl?': 'string',
  'clientName?': 'string',
  'clientUri?': 'string',
  'graceExpirationInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'jwtPopulateLambdaId?': 'string.uuid',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'overridesByResource?': type({ '[string]': CimdClientRegistrationResourceOverrideSchema }),
  'redirectUris?': 'string[]',
  'tenantId?': 'string.uuid',
  'state?': CimdClientRegistrationStateSchema,
}).describe(
  'A CIMD (Client ID Metadata Document) client registration. Represents one concrete, fetched {@code client_id} URL registered against  a {@link CimdDomain}.',
)

export type CimdClientRegistration = typeof CimdClientRegistrationSchema.infer

export const CimdClientRegistrationDecisionSchema = type("'ALLOW' | 'DENY' | 'REVOKE'").describe(
  'The decision returned by a CIMD Client Registration lambda.',
)

export type CimdClientRegistrationDecision = typeof CimdClientRegistrationDecisionSchema.infer

export const CimdClientRegistrationResponseSchema = type({
  'registration?': CimdClientRegistrationSchema,
}).describe('CIMD client registration API response object.')

export type CimdClientRegistrationResponse = typeof CimdClientRegistrationResponseSchema.infer

export const CimdClientRegistrationSearchCriteriaSchema = type({
  'cimdDomainId?': 'string.uuid',
  'clientId?': 'string',
  'tenantId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for CIMD client registrations.')

export type CimdClientRegistrationSearchCriteria =
  typeof CimdClientRegistrationSearchCriteriaSchema.infer

export const CimdClientRegistrationSearchRequestSchema = type({
  'search?': CimdClientRegistrationSearchCriteriaSchema,
}).describe('Search request for CIMD client registrations.')

export type CimdClientRegistrationSearchRequest =
  typeof CimdClientRegistrationSearchRequestSchema.infer

export const CimdClientRegistrationSearchResponseSchema = type({
  'registrations?': type(CimdClientRegistrationSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('CIMD client registration search response.')

export type CimdClientRegistrationSearchResponse =
  typeof CimdClientRegistrationSearchResponseSchema.infer

export const CimdDomainOAuthScopeSchema = type({
  'data?': type({ '[string]': type({}) }),
  'defaultConsentDetail?': 'string',
  'defaultConsentMessage?': 'string',
  'description?': 'string',
  'domainId?': 'string.uuid',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'required?': 'boolean',
}).describe('A custom OAuth scope for a CIMD domain.')

export type CimdDomainOAuthScope = typeof CimdDomainOAuthScopeSchema.infer

export const CimdDomainSchema = type({
  'data?': type({ '[string]': type({}) }),
  'allowLocalhostRedirectUris?': 'boolean',
  'authorizedResourceUris?': 'string.url[]',
  'consentMode?': OAuthScopeConsentModeSchema,
  'debug?': 'boolean',
  'domain?': 'string',
  'gracePeriodInSeconds?': 'number.integer',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'jwtPopulateLambdaId?': 'string.uuid',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'maxCacheTtlInSeconds?': 'number.integer',
  'name?': 'string',
  'providedScopePolicy?': ProvidedScopePolicySchema,
  'registrationLambdaId?': 'string.uuid',
  'scopes?': type(CimdDomainOAuthScopeSchema).array(),
  'tenantId?': 'string.uuid',
}).describe(
  'A CIMD (Client ID Metadata Document) domain. Represents one trusted {@code client_id} domain (or the wildcard {@code } for open mode)  within a tenant.',
)

export type CimdDomain = typeof CimdDomainSchema.infer

export const CimdDomainOAuthScopeRequestSchema = type({
  'scope?': CimdDomainOAuthScopeSchema,
}).describe('The CIMD domain OAuth scope API request object.')

export type CimdDomainOAuthScopeRequest = typeof CimdDomainOAuthScopeRequestSchema.infer

export const CimdDomainOAuthScopeResponseSchema = type({
  'scope?': CimdDomainOAuthScopeSchema,
}).describe('The CIMD domain OAuth scope API response object.')

export type CimdDomainOAuthScopeResponse = typeof CimdDomainOAuthScopeResponseSchema.infer

export const CimdDomainRequestSchema = type({ 'domain?': CimdDomainSchema }).describe(
  'CIMD domain API request object.',
)

export type CimdDomainRequest = typeof CimdDomainRequestSchema.infer

export const CimdDomainResponseSchema = type({
  'domain?': CimdDomainSchema,
  'domains?': type(CimdDomainSchema).array(),
}).describe('CIMD domain API response object.')

export type CimdDomainResponse = typeof CimdDomainResponseSchema.infer

export const CimdDomainSearchCriteriaSchema = type({
  'domain?': 'string',
  'name?': 'string',
  'tenantId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for CIMD domains.')

export type CimdDomainSearchCriteria = typeof CimdDomainSearchCriteriaSchema.infer

export const CimdDomainSearchRequestSchema = type({
  'search?': CimdDomainSearchCriteriaSchema,
}).describe('Search request for CIMD domains.')

export type CimdDomainSearchRequest = typeof CimdDomainSearchRequestSchema.infer

export const CimdDomainSearchResponseSchema = type({
  'domains?': type(CimdDomainSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('CIMD domain search response.')

export type CimdDomainSearchResponse = typeof CimdDomainSearchResponseSchema.infer

export const CimdRegistrationFailedReasonSchema = type({ 'code?': 'string' }).describe(
  'Information about why a CIMD client registration failed.',
)

export type CimdRegistrationFailedReason = typeof CimdRegistrationFailedReasonSchema.infer

export const CimdRegistrationFailedEventSchema = type({
  'cimdDomainId?': 'string.uuid',
  'clientId?': 'string',
  'reason?': CimdRegistrationFailedReasonSchema,
  'resource?': 'string',
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe(
  'Models the CIMD Registration Failed Event.  <p>  This event is fired when a CIMD client registration fails. This event cannot be made transactional.',
)

export type CimdRegistrationFailedEvent = typeof CimdRegistrationFailedEventSchema.infer

export const CimdRegistrationFailedReasonCodeSchema = type({}).describe(
  'Reasons why a CIMD client registration failed.',
)

export type CimdRegistrationFailedReasonCode = typeof CimdRegistrationFailedReasonCodeSchema.infer

export const CimdRegistrationSuccessEventSchema = type({
  'cimdClientRegistrationId?': 'string.uuid',
  'cimdDomainId?': 'string.uuid',
  'clientId?': 'string',
  'clientName?': 'string',
  'resource?': 'string',
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe(
  'Models the CIMD Registration Success Event.  <p>  This event is fired when a CIMD client registration succeeds. This event cannot be made transactional.',
)

export type CimdRegistrationSuccessEvent = typeof CimdRegistrationSuccessEventSchema.infer

export const ClientAuthenticationMethodSchema = type(
  "'none' | 'client_secret_basic' | 'client_secret_post'",
)

export type ClientAuthenticationMethod = typeof ClientAuthenticationMethodSchema.infer

export const ClientCredentialsAccessTokenIntrospectRequestSchema = type({
  'tenantId?': 'string',
  'token?': 'string',
}).describe(
  'Contains the parameters used to introspect an access token that was obtained via the client credentials grant.',
)

export type ClientCredentialsAccessTokenIntrospectRequest =
  typeof ClientCredentialsAccessTokenIntrospectRequestSchema.infer

export const ClientCredentialsGrantRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'grant_type?': 'string',
  'scope?': 'string',
  'tenantId?': 'string',
}).describe(
  'The request object to make a Client Credentials grant request to obtain an access token.',
)

export type ClientCredentialsGrantRequest = typeof ClientCredentialsGrantRequestSchema.infer

export const ClientMetadataSchema = type({
  'clientId?': 'string',
  'clientIdHost?': 'string',
  'clientIdPath?': 'string',
  'clientName?': 'string',
  'clientUri?': 'string',
  'clientUriHost?': 'string',
  'clientUriPath?': 'string',
  'redirectUris?': 'string[]',
}).describe(
  "Represents the inbound lambda parameter 'clientMetadata' for CIMD Client Registration lambdas.",
)

export type ClientMetadata = typeof ClientMetadataSchema.infer

export const ClientRegistrationContextSchema = type({
  'authenticationThreats?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'eventInfo?': EventInfoSchema,
  'resource?': 'string',
}).describe(
  "Represents the inbound lambda parameter 'context' for CIMD Client Registration lambdas.",
)

export type ClientRegistrationContext = typeof ClientRegistrationContextSchema.infer

export const ClientRegistrationLambdaResultSchema = type({
  'decision?': CimdClientRegistrationDecisionSchema,
  'jwtPopulateLambdaId?': 'string.uuid',
  'providedScopePolicy?': ProvidedScopePolicySchema,
  'scopes?': type(CimdDomainOAuthScopeSchema).array(),
  'ttlInSeconds?': 'number.integer',
}).describe(
  "Represents the outbound parameter 'result' for CIMD Client Registration lambdas. The parameter is pre-populated with defaults from the CIMD Domain  configuration",
)

export type ClientRegistrationLambdaResult = typeof ClientRegistrationLambdaResultSchema.infer

export const ClientRiskSchema = type({ 'status?': 'string' }).describe(
  "Represents the inbound lambda parameter 'clientRisk' inside the 'context' parameter for MFA Required lambdas.",
)

export type ClientRisk = typeof ClientRiskSchema.infer

export const ClientRiskConfigurationSchema = type({
  'blocklistedIp?': 'boolean',
  'botDetected?': 'boolean',
  'dormantAccount?': 'boolean',
  'dormantPassword?': 'boolean',
  'impossibleTravel?': 'boolean',
  'recentIdentityChange?': 'boolean',
  'recentPasswordChange?': 'boolean',
  'suspiciousUserAgent?': 'boolean',
  'unrecognizedDevice?': 'boolean',
  'untrustedDevice?': 'boolean',
  'enabled?': 'boolean',
}).describe(
  'Flags to enable or disable specific risk signals that contribute to the composite client risk calculation.',
)

export type ClientRiskConfiguration = typeof ClientRiskConfigurationSchema.infer

export const ConnectorLambdaConfigurationSchema = type({ 'reconcileId?': 'string.uuid' })

export type ConnectorLambdaConfiguration = typeof ConnectorLambdaConfigurationSchema.infer

export const ConnectorPolicySchema = type({
  'connectorId?': 'string.uuid',
  'data?': type({ '[string]': type({}) }),
  'domains?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'migrate?': 'boolean',
}).describe('')

export type ConnectorPolicy = typeof ConnectorPolicySchema.infer

export const ConnectorRequestSchema = type({
  'connector?': BaseConnectorConfigurationSchema,
}).describe('')

export type ConnectorRequest = typeof ConnectorRequestSchema.infer

export const ConnectorResponseSchema = type({
  'connector?': BaseConnectorConfigurationSchema,
  'connectors?': type(BaseConnectorConfigurationSchema).array(),
}).describe('')

export type ConnectorResponse = typeof ConnectorResponseSchema.infer

export const LocalizedIntegersSchema = type({}).describe(
  'Models a set of localized Integers that can be stored as JSON.',
)

export type LocalizedIntegers = typeof LocalizedIntegersSchema.infer

export const EmailPlusSchema = type({
  'emailTemplateId?': 'string.uuid',
  'maximumTimeToSendEmailInHours?': 'number.integer',
  'minimumTimeToSendEmailInHours?': 'number.integer',
  'enabled?': 'boolean',
})

export type EmailPlus = typeof EmailPlusSchema.infer

export const ConsentSchema = type({
  'data?': type({ '[string]': type({}) }),
  'consentEmailTemplateId?': 'string.uuid',
  'countryMinimumAgeForSelfConsent?': LocalizedIntegersSchema,
  'defaultMinimumAgeForSelfConsent?': 'number.integer',
  'emailPlus?': EmailPlusSchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'multipleValuesAllowed?': 'boolean',
  'name?': 'string',
  'values?': 'string[]',
}).describe('Models a consent.')

export type Consent = typeof ConsentSchema.infer

export const ConsentRequestSchema = type({ 'consent?': ConsentSchema }).describe(
  'API request for User consent types.',
)

export type ConsentRequest = typeof ConsentRequestSchema.infer

export const ConsentResponseSchema = type({
  'consent?': ConsentSchema,
  'consents?': type(ConsentSchema).array(),
}).describe('API response for consent.')

export type ConsentResponse = typeof ConsentResponseSchema.infer

export const ConsentSearchCriteriaSchema = type({
  'name?': 'string',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Consents')

export type ConsentSearchCriteria = typeof ConsentSearchCriteriaSchema.infer

export const ConsentSearchRequestSchema = type({ 'search?': ConsentSearchCriteriaSchema }).describe(
  'Search request for Consents',
)

export type ConsentSearchRequest = typeof ConsentSearchRequestSchema.infer

export const ConsentSearchResponseSchema = type({
  'consents?': type(ConsentSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Consent search response')

export type ConsentSearchResponse = typeof ConsentSearchResponseSchema.infer

export const ConsentStatusSchema = type("'Active' | 'Revoked'").describe('Models a consent.')

export type ConsentStatus = typeof ConsentStatusSchema.infer

export const MultiFactorActionSchema = type("'changePassword' | 'login' | 'stepUp'").describe(
  'Communicate various actionscontexts in which multi-factor authentication can be used.',
)

export type MultiFactorAction = typeof MultiFactorActionSchema.infer

export const StartInstantSchema = type({
  'applications?': type({ '[string]': ZonedDateTimeSchema }),
  'tenant?': ZonedDateTimeSchema,
})

export type StartInstant = typeof StartInstantSchema.infer

export const TrustSchema = type({
  'applicationId?': 'string.uuid',
  'attributes?': type({ '[string]': 'string' }),
  'expirationInstant?': ZonedDateTimeSchema,
  'id?': 'string',
  'insertInstant?': ZonedDateTimeSchema,
  'startInstants?': StartInstantSchema,
  'state?': type({ '[string]': type({}) }),
  'tenantId?': 'string.uuid',
  'userId?': 'string.uuid',
}).describe(
  "Represents the inbound lambda parameter 'mfaTrust' inside the 'context' parameter for MFA Required lambdas.",
)

export type Trust = typeof TrustSchema.infer

export const PoliciesSchema = type({
  'applicationLoginPolicy?': MultiFactorLoginPolicySchema,
  'applicationMultiFactorTrustPolicy?': ApplicationMultiFactorTrustPolicySchema,
  'tenantLoginPolicy?': MultiFactorLoginPolicySchema,
}).describe("Represents the inbound lambda parameter 'policies' for MFA Required lambdas.")

export type Policies = typeof PoliciesSchema.infer

export const ContextSchema = type({
  'accessToken?': 'string',
  'action?': MultiFactorActionSchema,
  'application?': ApplicationSchema,
  'authenticationThreats?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'authenticationType?': 'string',
  'clientRisk?': ClientRiskSchema,
  'eventInfo?': EventInfoSchema,
  'mfaTrust?': TrustSchema,
  'policies?': PoliciesSchema,
}).describe("Represents the inbound lambda parameter 'context' for MFA Required lambdas.")

export type Context = typeof ContextSchema.infer

export const CoseAlgorithmIdentifierSchema = type(
  "'ES256' | 'ES384' | 'ES512' | 'RS256' | 'RS384' | 'RS512' | 'PS256' | 'PS384' | 'PS512'",
).describe(
  'A number identifying a cryptographic algorithm. Values should be registered with the <a  href="https:www.iana.orgassignmentscosecose.xhtml#algorithms">IANA COSE Algorithms registry<a>',
)

export type CoseAlgorithmIdentifier = typeof CoseAlgorithmIdentifierSchema.infer

export const CoseEllipticCurveSchema = type(
  "'Reserved' | 'P256' | 'P384' | 'P521' | 'X25519' | 'X448' | 'Ed25519' | 'Ed448' | 'Secp256k1'",
).describe(
  'COSE Elliptic Curve identifier to determine which elliptic curve to use with a given key',
)

export type CoseEllipticCurve = typeof CoseEllipticCurveSchema.infer

export const CoseKeyTypeSchema = type("'Reserved' | 'OKP' | 'EC2' | 'RSA' | 'Symmetric'").describe(
  'COSE key type',
)

export type CoseKeyType = typeof CoseKeyTypeSchema.infer

export const CountSchema = type({
  'count?': 'number.integer',
  'interval?': 'number.integer',
}).describe('')

export type Count = typeof CountSchema.infer

export const CredentialPropertiesOutputSchema = type({ 'rk?': 'boolean' }).describe(
  'Contains the output for the {@code credProps} extension',
)

export type CredentialPropertiesOutput = typeof CredentialPropertiesOutputSchema.infer

export const DailyActiveUserReportResponseSchema = type({
  'dailyActiveUsers?': type(CountSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Response for the daily active user report.')

export type DailyActiveUserReportResponse = typeof DailyActiveUserReportResponseSchema.infer

export const DenialSchema = type({ 'error_code?': 'string', 'error_description?': 'string' })

export type Denial = typeof DenialSchema.infer

export const DeviceApprovalRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'tenantId?': 'string.uuid',
  'token?': 'string',
  'user_code?': 'string',
}).describe('The request object to approve a device grant.')

export type DeviceApprovalRequest = typeof DeviceApprovalRequestSchema.infer

export const IdentityProviderLinkSchema = type({
  'data?': type({ '[string]': type({}) }),
  'displayName?': 'string',
  'identityProviderId?': 'string.uuid',
  'identityProviderName?': 'string',
  'identityProviderType?': IdentityProviderTypeSchema,
  'identityProviderUserId?': 'string',
  'insertInstant?': ZonedDateTimeSchema,
  'lastLoginInstant?': ZonedDateTimeSchema,
  'tenantId?': 'string.uuid',
  'token?': 'string',
  'userId?': 'string.uuid',
}).describe('')

export type IdentityProviderLink = typeof IdentityProviderLinkSchema.infer

export const DeviceApprovalResponseSchema = type({
  'deviceGrantStatus?': 'string',
  'deviceInfo?': DeviceInfoSchema,
  'identityProviderLink?': IdentityProviderLinkSchema,
  'tenantId?': 'string.uuid',
  'userId?': 'string.uuid',
}).describe('')

export type DeviceApprovalResponse = typeof DeviceApprovalResponseSchema.infer

export const DeviceAuthorizationRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'tenantId?': 'string.uuid',
}).describe('')

export type DeviceAuthorizationRequest = typeof DeviceAuthorizationRequestSchema.infer

export const DeviceResponseSchema = type({
  'device_code?': 'string',
  'expires_in?': 'number.integer',
  'interval?': 'number.integer',
  'user_code?': 'string',
  'verification_uri?': 'string.url',
  'verification_uri_complete?': 'string.url',
}).describe('')

export type DeviceResponse = typeof DeviceResponseSchema.infer

export const DeviceTypeSchema = type(
  "'BROWSER' | 'DESKTOP' | 'LAPTOP' | 'MOBILE' | 'OTHER' | 'SERVER' | 'TABLET' | 'TV' | 'UNKNOWN'",
)

export type DeviceType = typeof DeviceTypeSchema.infer

export const PendingIdPLinkSchema = type({
  'displayName?': 'string',
  'email?': 'string',
  'identityProviderId?': 'string.uuid',
  'identityProviderLinks?': type(IdentityProviderLinkSchema).array(),
  'identityProviderName?': 'string',
  'identityProviderTenantConfiguration?': IdentityProviderTenantConfigurationSchema,
  'identityProviderType?': IdentityProviderTypeSchema,
  'identityProviderUserId?': 'string',
  'user?': UserSchema,
  'username?': 'string',
}).describe('')

export type PendingIdPLink = typeof PendingIdPLinkSchema.infer

export const DeviceUserCodeResponseSchema = type({
  'client_id?': 'string',
  'deviceInfo?': DeviceInfoSchema,
  'expires_in?': 'number.integer',
  'pendingIdPLink?': PendingIdPLinkSchema,
  'scope?': 'string',
  'tenantId?': 'string.uuid',
  'user_code?': 'string',
}).describe('')

export type DeviceUserCodeResponse = typeof DeviceUserCodeResponseSchema.infer

export const DisplayableRawLoginSchema = type({
  'applicationName?': 'string',
  'location?': LocationSchema,
  'loginId?': 'string',
  'loginIdType?': IdentityTypeSchema,
  'applicationId?': 'string.uuid',
  'instant?': ZonedDateTimeSchema,
  'ipAddress?': 'string',
  'userId?': 'string.uuid',
}).describe('A displayable raw login that includes application name and user loginId.')

export type DisplayableRawLogin = typeof DisplayableRawLoginSchema.infer

export const DomainBasedIdentityProviderSchema = type({}).describe(
  'Interface for all identity providers that can be domain based.',
)

export type DomainBasedIdentityProvider = typeof DomainBasedIdentityProviderSchema.infer

export const EmailAddressSchema = type({ 'address?': 'string', 'display?': 'string' }).describe(
  'An email address.',
)

export type EmailAddress = typeof EmailAddressSchema.infer

export const EmailSchema = type({
  'attachments?': type(AttachmentSchema).array(),
  'bcc?': type(EmailAddressSchema).array(),
  'cc?': type(EmailAddressSchema).array(),
  'from?': EmailAddressSchema,
  'html?': 'string',
  'replyTo?': EmailAddressSchema,
  'subject?': 'string',
  'text?': 'string',
  'to?': type(EmailAddressSchema).array(),
}).describe('This class is an abstraction of a simple email message.')

export type Email = typeof EmailSchema.infer

export const EmailHeaderSchema = type({ 'name?': 'string', 'value?': 'string' }).describe('')

export type EmailHeader = typeof EmailHeaderSchema.infer

export const EmailSecurityTypeSchema = type("'NONE' | 'SSL' | 'TLS'")

export type EmailSecurityType = typeof EmailSecurityTypeSchema.infer

export const EmailUnverifiedOptionsSchema = type({
  'allowEmailChangeWhenGated?': 'boolean',
  'behavior?': UnverifiedBehaviorSchema,
}).describe('')

export type EmailUnverifiedOptions = typeof EmailUnverifiedOptionsSchema.infer

export const EmailConfigurationSchema = type({
  'additionalHeaders?': type(EmailHeaderSchema).array(),
  'adminTwoFactorMethodRemoveEmailTemplateId?': 'string.uuid',
  'debug?': 'boolean',
  'defaultFromEmail?': 'string',
  'defaultFromName?': 'string',
  'emailUpdateEmailTemplateId?': 'string.uuid',
  'emailVerifiedEmailTemplateId?': 'string.uuid',
  'forgotPasswordEmailTemplateId?': 'string.uuid',
  'host?': 'string',
  'implicitEmailVerificationAllowed?': 'boolean',
  'loginIdInUseOnCreateEmailTemplateId?': 'string.uuid',
  'loginIdInUseOnUpdateEmailTemplateId?': 'string.uuid',
  'loginNewDeviceEmailTemplateId?': 'string.uuid',
  'loginSuspiciousEmailTemplateId?': 'string.uuid',
  'password?': 'string',
  'passwordResetSuccessEmailTemplateId?': 'string.uuid',
  'passwordUpdateEmailTemplateId?': 'string.uuid',
  'passwordlessEmailTemplateId?': 'string.uuid',
  'port?': 'number.integer',
  'properties?': 'string',
  'security?': EmailSecurityTypeSchema,
  'setPasswordEmailTemplateId?': 'string.uuid',
  'twoFactorMethodAddEmailTemplateId?': 'string.uuid',
  'twoFactorMethodRemoveEmailTemplateId?': 'string.uuid',
  'unverified?': EmailUnverifiedOptionsSchema,
  'username?': 'string',
  'verificationEmailTemplateId?': 'string.uuid',
  'verificationStrategy?': VerificationStrategySchema,
  'verifyEmail?': 'boolean',
  'verifyEmailWhenChanged?': 'boolean',
}).describe('')

export type EmailConfiguration = typeof EmailConfigurationSchema.infer

export const LocalizedStringsSchema = type({}).describe(
  'Models a set of localized Strings that can be stored as JSON.',
)

export type LocalizedStrings = typeof LocalizedStringsSchema.infer

export const EmailTemplateSchema = type({
  'defaultFromName?': 'string',
  'defaultHtmlTemplate?': 'string',
  'defaultSubject?': 'string',
  'defaultTextTemplate?': 'string',
  'fromEmail?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'localizedFromNames?': LocalizedStringsSchema,
  'localizedHtmlTemplates?': LocalizedStringsSchema,
  'localizedSubjects?': LocalizedStringsSchema,
  'localizedTextTemplates?': LocalizedStringsSchema,
  'name?': 'string',
}).describe('Stores an email template used to send emails to users.')

export type EmailTemplate = typeof EmailTemplateSchema.infer

export const EmailTemplateErrorsSchema = type({
  'parseErrors?': type({ '[string]': 'string' }),
  'renderErrors?': type({ '[string]': 'string' }),
})

export type EmailTemplateErrors = typeof EmailTemplateErrorsSchema.infer

export const EmailTemplateRequestSchema = type({ 'emailTemplate?': EmailTemplateSchema }).describe(
  'Email template request.',
)

export type EmailTemplateRequest = typeof EmailTemplateRequestSchema.infer

export const EmailTemplateResponseSchema = type({
  'emailTemplate?': EmailTemplateSchema,
  'emailTemplates?': type(EmailTemplateSchema).array(),
}).describe('Email template response.')

export type EmailTemplateResponse = typeof EmailTemplateResponseSchema.infer

export const EmailTemplateSearchCriteriaSchema = type({
  'name?': 'string',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Email templates')

export type EmailTemplateSearchCriteria = typeof EmailTemplateSearchCriteriaSchema.infer

export const EmailTemplateSearchRequestSchema = type({
  'search?': EmailTemplateSearchCriteriaSchema,
}).describe('Search request for email templates')

export type EmailTemplateSearchRequest = typeof EmailTemplateSearchRequestSchema.infer

export const EmailTemplateSearchResponseSchema = type({
  'emailTemplates?': type(EmailTemplateSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Email template search response')

export type EmailTemplateSearchResponse = typeof EmailTemplateSearchResponseSchema.infer

export const EnableableSchema = type({ 'enabled?': 'boolean' }).describe(
  'Something that can be enabled and thus also disabled.',
)

export type Enableable = typeof EnableableSchema.infer

export const EntityCreateCompleteEventSchema = type({ 'entity?': EntitySchema }).describe(
  'Models the Entity Create Complete Event.  <p>  This is different than the entity.create event in that it will be sent after the entity has been created. This event cannot be made  transactional.',
)

export type EntityCreateCompleteEvent = typeof EntityCreateCompleteEventSchema.infer

export const EntityCreateEventSchema = type({ 'entity?': EntitySchema }).describe(
  'Models the Entity Create Event.',
)

export type EntityCreateEvent = typeof EntityCreateEventSchema.infer

export const EntityDeleteCompleteEventSchema = type({ 'entity?': EntitySchema }).describe(
  'Models the Entity Delete Complete Event.  <p>  This is different than the entity.delete event in that it will be sent after the entity has been deleted. This event cannot be made  transactional.',
)

export type EntityDeleteCompleteEvent = typeof EntityDeleteCompleteEventSchema.infer

export const EntityDeleteEventSchema = type({ 'entity?': EntitySchema }).describe(
  'Models the Entity Delete Event.',
)

export type EntityDeleteEvent = typeof EntityDeleteEventSchema.infer

export const EntityGrantSchema = type({
  'data?': type({ '[string]': type({}) }),
  'entity?': EntitySchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'permissions?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'recipientEntityId?': 'string.uuid',
  'userId?': 'string.uuid',
}).describe('A grant for an entity to a user or another entity.')

export type EntityGrant = typeof EntityGrantSchema.infer

export const EntityGrantRequestSchema = type({ 'grant?': EntityGrantSchema }).describe(
  'Entity grant API request object.',
)

export type EntityGrantRequest = typeof EntityGrantRequestSchema.infer

export const EntityGrantResponseSchema = type({
  'grants?': type(EntityGrantSchema).array(),
  'grant?': EntityGrantSchema,
}).describe('Entity grant API response object.')

export type EntityGrantResponse = typeof EntityGrantResponseSchema.infer

export const EntityGrantSearchCriteriaSchema = type({
  'entityId?': 'string.uuid',
  'name?': 'string',
  'userId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for entity grants.')

export type EntityGrantSearchCriteria = typeof EntityGrantSearchCriteriaSchema.infer

export const EntityGrantSearchRequestSchema = type({
  'search?': EntityGrantSearchCriteriaSchema,
}).describe('Search request for entity grants.')

export type EntityGrantSearchRequest = typeof EntityGrantSearchRequestSchema.infer

export const EntityGrantSearchResponseSchema = type({
  'grants?': type(EntityGrantSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Search request for entity grants.')

export type EntityGrantSearchResponse = typeof EntityGrantSearchResponseSchema.infer

export const EntityRequestSchema = type({ 'entity?': EntitySchema }).describe(
  'Entity API request object.',
)

export type EntityRequest = typeof EntityRequestSchema.infer

export const EntityResponseSchema = type({ 'entity?': EntitySchema }).describe(
  'Entity API response object.',
)

export type EntityResponse = typeof EntityResponseSchema.infer

export const EntitySearchCriteriaSchema = type({
  'accurateTotal?': 'boolean',
  'ids?': 'string.uuid[]',
  'nextResults?': 'string',
  'query?': 'string',
  'queryString?': 'string',
  'sortFields?': type(SortFieldSchema).array(),
}).describe(
  'This class is the entity query. It provides a build pattern as well as public fields for use on forms and in actions.',
)

export type EntitySearchCriteria = typeof EntitySearchCriteriaSchema.infer

export const EntitySearchRequestSchema = type({ 'search?': EntitySearchCriteriaSchema }).describe(
  'Search request for entities',
)

export type EntitySearchRequest = typeof EntitySearchRequestSchema.infer

export const EntitySearchResponseSchema = type({
  'entities?': type(EntitySchema).array(),
  'nextResults?': 'string',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Search request for entities')

export type EntitySearchResponse = typeof EntitySearchResponseSchema.infer

export const EntityTypeRequestSchema = type({
  'entityType?': EntityTypeSchema,
  'permission?': EntityTypePermissionSchema,
}).describe('Entity Type API request object.')

export type EntityTypeRequest = typeof EntityTypeRequestSchema.infer

export const EntityTypeResponseSchema = type({
  'entityType?': EntityTypeSchema,
  'entityTypes?': type(EntityTypeSchema).array(),
  'permission?': EntityTypePermissionSchema,
}).describe('Entity Type API response object.')

export type EntityTypeResponse = typeof EntityTypeResponseSchema.infer

export const EntityTypeSearchCriteriaSchema = type({
  'name?': 'string',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for entity types.')

export type EntityTypeSearchCriteria = typeof EntityTypeSearchCriteriaSchema.infer

export const EntityTypeSearchRequestSchema = type({
  'search?': EntityTypeSearchCriteriaSchema,
}).describe('Search request for entity types.')

export type EntityTypeSearchRequest = typeof EntityTypeSearchRequestSchema.infer

export const EntityTypeSearchResponseSchema = type({
  'entityTypes?': type(EntityTypeSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Search response for entity types.')

export type EntityTypeSearchResponse = typeof EntityTypeSearchResponseSchema.infer

export const EntityUpdateCompleteEventSchema = type({
  'original?': EntitySchema,
  'entity?': EntitySchema,
}).describe(
  'Models the Entity Update Complete Event.  <p>  This is different than the entity.update event in that it will be sent after the entity has been updated. This event cannot be made  transactional.',
)

export type EntityUpdateCompleteEvent = typeof EntityUpdateCompleteEventSchema.infer

export const EntityUpdateEventSchema = type({
  'original?': EntitySchema,
  'entity?': EntitySchema,
}).describe('Models the Entity Update Event.')

export type EntityUpdateEvent = typeof EntityUpdateEventSchema.infer

export const EpicGamesApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type EpicGamesApplicationConfiguration = typeof EpicGamesApplicationConfigurationSchema.infer

export const EpicGamesIdentityProviderSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': EpicGamesApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Epic gaming login provider.')

export type EpicGamesIdentityProvider = typeof EpicGamesIdentityProviderSchema.infer

export const ErrorSchema = type({
  'code?': 'string',
  'data?': type({ '[string]': type({}) }),
  'message?': 'string',
}).describe('Defines an error.')

export type Error = typeof ErrorSchema.infer

export const ErrorsSchema = type({
  'fieldErrors?': type({ '[string]': type(ErrorSchema).array() }),
  'generalErrors?': type(ErrorSchema).array(),
}).describe('Standard error domain object that can also be used as the response from an API call.')

export type Errors = typeof ErrorsSchema.infer

export const TransactionTypeSchema = type(
  "'None' | 'Any' | 'SimpleMajority' | 'SuperMajority' | 'AbsoluteMajority'",
).describe('The transaction types for Webhooks and other event systems within FusionAuth.')

export type TransactionType = typeof TransactionTypeSchema.infer

export const EventConfigurationDataSchema = type({
  'transactionType?': TransactionTypeSchema,
  'enabled?': 'boolean',
})

export type EventConfigurationData = typeof EventConfigurationDataSchema.infer

export const EventConfigurationSchema = type({
  'events?': type({ '[string]': EventConfigurationDataSchema }),
}).describe('')

export type EventConfiguration = typeof EventConfigurationSchema.infer

export const EventLogTypeSchema = type("'Information' | 'Debug' | 'Error'").describe(
  'Event Log Type',
)

export type EventLogType = typeof EventLogTypeSchema.infer

export const EventLogSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'insertInstant?': ZonedDateTimeSchema,
  'message?': 'string',
  'type?': EventLogTypeSchema,
}).describe(
  'Event log used internally by FusionAuth to help developers debug hooks, Webhooks, email templates, etc.',
)

export type EventLog = typeof EventLogSchema.infer

export const EventLogConfigurationSchema = type({ 'numberToRetain?': 'number.integer' })

export type EventLogConfiguration = typeof EventLogConfigurationSchema.infer

export const EventLogCreateEventSchema = type({
  'eventLog?': EventLogSchema,
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('An Event "event" to indicate an event log was created.')

export type EventLogCreateEvent = typeof EventLogCreateEventSchema.infer

export const EventLogResponseSchema = type({ 'eventLog?': EventLogSchema }).describe(
  'Event log response.',
)

export type EventLogResponse = typeof EventLogResponseSchema.infer

export const EventLogSearchCriteriaSchema = type({
  'end?': ZonedDateTimeSchema,
  'message?': 'string',
  'start?': ZonedDateTimeSchema,
  'type?': EventLogTypeSchema,
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for the event log.')

export type EventLogSearchCriteria = typeof EventLogSearchCriteriaSchema.infer

export const EventLogSearchRequestSchema = type({
  'search?': EventLogSearchCriteriaSchema,
}).describe('')

export type EventLogSearchRequest = typeof EventLogSearchRequestSchema.infer

export const EventLogSearchResponseSchema = type({
  'eventLogs?': type(EventLogSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Event log response.')

export type EventLogSearchResponse = typeof EventLogSearchResponseSchema.infer

export const EventRequestSchema = type({ 'event?': BaseEventSchema }).describe(
  'Container for the event information. This is the JSON that is sent from FusionAuth to webhooks.',
)

export type EventRequest = typeof EventRequestSchema.infer

export const ExistingUserStrategySchema = type("'mustExist' | 'mustNotExist'").describe(
  'Represent the various statesexpectations of a user in the context of starting verification',
)

export type ExistingUserStrategy = typeof ExistingUserStrategySchema.infer

export const ExpandableRequestSchema = type({ 'expand?': 'string[]' }).describe(
  'An expandable API request.',
)

export type ExpandableRequest = typeof ExpandableRequestSchema.infer

export const ExpandableResponseSchema = type({ 'expandable?': 'string[]' }).describe(
  'An expandable API response.',
)

export type ExpandableResponse = typeof ExpandableResponseSchema.infer

export const ExpiryUnitSchema = type(
  "'MINUTES' | 'HOURS' | 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS'",
).describe('')

export type ExpiryUnit = typeof ExpiryUnitSchema.infer

export const SecureGeneratorTypeSchema = type(
  "'randomDigits' | 'randomBytes' | 'randomAlpha' | 'randomAlphaNumeric'",
).describe('')

export type SecureGeneratorType = typeof SecureGeneratorTypeSchema.infer

export const SecureGeneratorConfigurationSchema = type({
  'length?': 'number.integer',
  'type?': SecureGeneratorTypeSchema,
}).describe('')

export type SecureGeneratorConfiguration = typeof SecureGeneratorConfigurationSchema.infer

export const ExternalIdentifierConfigurationSchema = type({
  'authorizationGrantIdTimeToLiveInSeconds?': 'number.integer',
  'changePasswordIdGenerator?': SecureGeneratorConfigurationSchema,
  'changePasswordIdTimeToLiveInSeconds?': 'number.integer',
  'deviceCodeTimeToLiveInSeconds?': 'number.integer',
  'deviceUserCodeIdGenerator?': SecureGeneratorConfigurationSchema,
  'emailVerificationIdGenerator?': SecureGeneratorConfigurationSchema,
  'emailVerificationIdTimeToLiveInSeconds?': 'number.integer',
  'emailVerificationOneTimeCodeGenerator?': SecureGeneratorConfigurationSchema,
  'externalAuthenticationIdTimeToLiveInSeconds?': 'number.integer',
  'identityProviderConnectionTestTimeToLiveInSeconds?': 'number.integer',
  'loginIntentTimeToLiveInSeconds?': 'number.integer',
  'oneTimePasswordTimeToLiveInSeconds?': 'number.integer',
  'passwordlessLoginGenerator?': SecureGeneratorConfigurationSchema,
  'passwordlessLoginOneTimeCodeGenerator?': SecureGeneratorConfigurationSchema,
  'passwordlessLoginTimeToLiveInSeconds?': 'number.integer',
  'pendingAccountLinkTimeToLiveInSeconds?': 'number.integer',
  'phoneVerificationIdGenerator?': SecureGeneratorConfigurationSchema,
  'phoneVerificationIdTimeToLiveInSeconds?': 'number.integer',
  'phoneVerificationOneTimeCodeGenerator?': SecureGeneratorConfigurationSchema,
  'registrationVerificationIdGenerator?': SecureGeneratorConfigurationSchema,
  'registrationVerificationIdTimeToLiveInSeconds?': 'number.integer',
  'registrationVerificationOneTimeCodeGenerator?': SecureGeneratorConfigurationSchema,
  'rememberOAuthScopeConsentChoiceTimeToLiveInSeconds?': 'number.integer',
  'samlv2AuthNRequestIdTimeToLiveInSeconds?': 'number.integer',
  'setupPasswordIdGenerator?': SecureGeneratorConfigurationSchema,
  'setupPasswordIdTimeToLiveInSeconds?': 'number.integer',
  'trustTokenTimeToLiveInSeconds?': 'number.integer',
  'twoFactorIdTimeToLiveInSeconds?': 'number.integer',
  'twoFactorOneTimeCodeIdGenerator?': SecureGeneratorConfigurationSchema,
  'twoFactorOneTimeCodeIdTimeToLiveInSeconds?': 'number.integer',
  'twoFactorTrustIdTimeToLiveInSeconds?': 'number.integer',
  'webAuthnAuthenticationChallengeTimeToLiveInSeconds?': 'number.integer',
  'webAuthnRegistrationChallengeTimeToLiveInSeconds?': 'number.integer',
}).describe('')

export type ExternalIdentifierConfiguration = typeof ExternalIdentifierConfigurationSchema.infer

export const ExternalJWTApplicationConfigurationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type ExternalJWTApplicationConfiguration =
  typeof ExternalJWTApplicationConfigurationSchema.infer

export const IdentityProviderOauth2ConfigurationSchema = type({
  'authorization_endpoint?': 'string.url',
  'clientAuthenticationMethod?': ClientAuthenticationMethodSchema,
  'client_id?': 'string',
  'client_secret?': 'string',
  'emailClaim?': 'string',
  'emailVerifiedClaim?': 'string',
  'issuer?': 'string.url',
  'scope?': 'string',
  'token_endpoint?': 'string.url',
  'uniqueIdClaim?': 'string',
  'userinfo_endpoint?': 'string.url',
  'usernameClaim?': 'string',
}).describe('')

export type IdentityProviderOauth2Configuration =
  typeof IdentityProviderOauth2ConfigurationSchema.infer

export const ExternalJWTIdentityProviderSchema = type({
  'claimMap?': type({ '[string]': 'string' }),
  'domains?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'defaultKeyId?': 'string.uuid',
  'verificationKeyIds?': 'string.uuid[]',
  'headerKeyParameter?': 'string',
  'oauth2?': IdentityProviderOauth2ConfigurationSchema,
  'uniqueIdentityClaim?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': ExternalJWTApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('External JWT-only identity provider.')

export type ExternalJWTIdentityProvider = typeof ExternalJWTIdentityProviderSchema.infer

export const FIPSSchema = type({}).describe(
  'Determines if FusionAuth is in FIPS mode based on the system property <code>fusionauth.fips.enabled<code>. This can only be enabled once and  should be enabled when the VM starts or as close to that point as possible.  <p>  Once this has been enabled, it cannot be disabled.  <p>  This also provides some helpers for FIPS things such as password length requirements.',
)

export type FIPS = typeof FIPSSchema.infer

export const IdentityProviderLoginMethodSchema = type(
  "'UsePopup' | 'UseRedirect' | 'UseVendorJavaScript'",
).describe('')

export type IdentityProviderLoginMethod = typeof IdentityProviderLoginMethodSchema.infer

export const FacebookApplicationConfigurationSchema = type({
  'appId?': 'string',
  'buttonText?': 'string',
  'client_secret?': 'string',
  'fields?': 'string',
  'loginMethod?': IdentityProviderLoginMethodSchema,
  'permissions?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type FacebookApplicationConfiguration = typeof FacebookApplicationConfigurationSchema.infer

export const FacebookIdentityProviderSchema = type({
  'appId?': 'string',
  'buttonText?': 'string',
  'client_secret?': 'string',
  'fields?': 'string',
  'loginMethod?': IdentityProviderLoginMethodSchema,
  'permissions?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': FacebookApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Facebook social login provider.')

export type FacebookIdentityProvider = typeof FacebookIdentityProviderSchema.infer

export const FailedAuthenticationActionCancelPolicySchema = type({
  'onPasswordReset?': 'boolean',
}).describe(
  'A policy to configure if and when the user-action is canceled prior to the expiration of the action.',
)

export type FailedAuthenticationActionCancelPolicy =
  typeof FailedAuthenticationActionCancelPolicySchema.infer

export const FailedAuthenticationConfigurationSchema = type({
  'actionCancelPolicy?': FailedAuthenticationActionCancelPolicySchema,
  'actionDuration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'actionDurationUnit?': ExpiryUnitSchema,
  'emailUser?': 'boolean',
  'resetCountInSeconds?': 'number.integer',
  'tooManyAttempts?': 'number.integer',
  'userActionId?': 'string.uuid',
}).describe(
  'Configuration for the behavior of failed login attempts. This helps us protect against brute force password attacks.',
)

export type FailedAuthenticationConfiguration = typeof FailedAuthenticationConfigurationSchema.infer

export const FamilyRoleSchema = type("'Child' | 'Teen' | 'Adult'")

export type FamilyRole = typeof FamilyRoleSchema.infer

export const FamilyMemberSchema = type({
  'data?': type({ '[string]': type({}) }),
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'owner?': 'boolean',
  'role?': FamilyRoleSchema,
  'userId?': 'string.uuid',
}).describe('Models a single family member.')

export type FamilyMember = typeof FamilyMemberSchema.infer

export const FamilySchema = type({
  'members?': type(FamilyMemberSchema).array(),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
}).describe('Models a family grouping of users.')

export type Family = typeof FamilySchema.infer

export const FamilyConfigurationSchema = type({
  'allowChildRegistrations?': 'boolean',
  'confirmChildEmailTemplateId?': 'string.uuid',
  'deleteOrphanedAccounts?': 'boolean',
  'deleteOrphanedAccountsDays?': 'number.integer',
  'familyRequestEmailTemplateId?': 'string.uuid',
  'maximumChildAge?': 'number.integer',
  'minimumOwnerAge?': 'number.integer',
  'parentEmailRequired?': 'boolean',
  'parentRegistrationEmailTemplateId?': 'string.uuid',
  'enabled?': 'boolean',
}).describe('')

export type FamilyConfiguration = typeof FamilyConfigurationSchema.infer

export const FamilyEmailRequestSchema = type({ 'parentEmail?': 'string' }).describe(
  "API request for sending out family requests to parent's.",
)

export type FamilyEmailRequest = typeof FamilyEmailRequestSchema.infer

export const FamilyRequestSchema = type({ 'familyMember?': FamilyMemberSchema }).describe(
  'API request for managing families and members.',
)

export type FamilyRequest = typeof FamilyRequestSchema.infer

export const FamilyResponseSchema = type({
  'families?': type(FamilySchema).array(),
  'family?': FamilySchema,
}).describe('API response for managing families and members.')

export type FamilyResponse = typeof FamilyResponseSchema.infer

export const FaviconSchema = type({
  'href?': 'string.url',
  'rel?': 'string',
  'sizes?': 'string',
  'type?': 'string',
}).describe('Components of a Favicon in an HTML {@code <head>} element.')

export type Favicon = typeof FaviconSchema.infer

export const ForgotPasswordRequestSchema = type({
  'applicationId?': 'string.uuid',
  'changePasswordId?': 'string',
  'loginId?': 'string',
  'loginIdTypes?': 'string[]',
  'sendForgotPasswordEmail?': 'boolean',
  'sendForgotPasswordMessage?': 'boolean',
  'state?': type({ '[string]': type({}) }),
  'email?': 'string',
  'username?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('Forgot password request object.')

export type ForgotPasswordRequest = typeof ForgotPasswordRequestSchema.infer

export const ForgotPasswordResponseSchema = type({ 'changePasswordId?': 'string' }).describe(
  'Forgot password response object.',
)

export type ForgotPasswordResponse = typeof ForgotPasswordResponseSchema.infer

export const FormStepTypeSchema = type(
  "'collectData' | 'verifyEmail' | 'verifyPhoneNumber'",
).describe(
  'Denotes the type of form step. This is used to configure different behavior on form steps in the registration flow.',
)

export type FormStepType = typeof FormStepTypeSchema.infer

export const FormStepSchema = type({
  'fields?': 'string.uuid[]',
  'type?': FormStepTypeSchema,
}).describe('')

export type FormStep = typeof FormStepSchema.infer

export const FormTypeSchema = type(
  "'registration' | 'adminRegistration' | 'adminUser' | 'selfServiceUser'",
).describe('')

export type FormType = typeof FormTypeSchema.infer

export const FormSchema = type({
  'data?': type({ '[string]': type({}) }),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'steps?': type(FormStepSchema).array(),
  'type?': FormTypeSchema,
}).describe('')

export type Form = typeof FormSchema.infer

export const FormControlSchema = type(
  "'checkbox' | 'number' | 'password' | 'radio' | 'select' | 'textarea' | 'text'",
).describe('')

export type FormControl = typeof FormControlSchema.infer

export const FormDataTypeSchema = type(
  "'bool' | 'consent' | 'date' | 'email' | 'number' | 'phoneNumber' | 'string'",
).describe('')

export type FormDataType = typeof FormDataTypeSchema.infer

export const FormFieldValidatorSchema = type({
  'expression?': 'string',
  'enabled?': 'boolean',
}).describe('')

export type FormFieldValidator = typeof FormFieldValidatorSchema.infer

export const FormFieldSchema = type({
  'confirm?': 'boolean',
  'consentId?': 'string.uuid',
  'control?': FormControlSchema,
  'data?': type({ '[string]': type({}) }),
  'description?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'key?': 'string',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'options?': 'string[]',
  'required?': 'boolean',
  'type?': FormDataTypeSchema,
  'validator?': FormFieldValidatorSchema,
}).describe('')

export type FormField = typeof FormFieldSchema.infer

export const FormFieldAdminPolicySchema = type("'Edit' | 'View'").describe('')

export type FormFieldAdminPolicy = typeof FormFieldAdminPolicySchema.infer

export const FormFieldRequestSchema = type({
  'field?': FormFieldSchema,
  'fields?': type(FormFieldSchema).array(),
}).describe('The FormField API request object.')

export type FormFieldRequest = typeof FormFieldRequestSchema.infer

export const FormFieldResponseSchema = type({
  'field?': FormFieldSchema,
  'fields?': type(FormFieldSchema).array(),
}).describe('Form field response.')

export type FormFieldResponse = typeof FormFieldResponseSchema.infer

export const FormRequestSchema = type({ 'form?': FormSchema }).describe('Form response.')

export type FormRequest = typeof FormRequestSchema.infer

export const FormResponseSchema = type({
  'form?': FormSchema,
  'forms?': type(FormSchema).array(),
}).describe('Form response.')

export type FormResponse = typeof FormResponseSchema.infer

export const FusionAuthConnectorConfigurationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': ConnectorTypeSchema,
}).describe('Models the FusionAuth connector.')

export type FusionAuthConnectorConfiguration = typeof FusionAuthConnectorConfigurationSchema.infer

export const HTTPHeadersSchema = type({}).describe('Type for webhook headers.')

export type HTTPHeaders = typeof HTTPHeadersSchema.infer

export const GenericConnectorConfigurationSchema = type({
  'authenticationURL?': 'string.url',
  'connectTimeout?': 'number.integer',
  'headers?': HTTPHeadersSchema,
  'httpAuthenticationPassword?': 'string',
  'httpAuthenticationUsername?': 'string',
  'readTimeout?': 'number.integer',
  'sslCertificateKeyId?': 'string.uuid',
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': ConnectorTypeSchema,
}).describe('Models a generic connector.')

export type GenericConnectorConfiguration = typeof GenericConnectorConfigurationSchema.infer

export const GenericMessengerConfigurationSchema = type({
  'connectTimeout?': 'number.integer',
  'headers?': HTTPHeadersSchema,
  'httpAuthenticationPassword?': 'string',
  'httpAuthenticationUsername?': 'string',
  'readTimeout?': 'number.integer',
  'sslCertificate?': 'string',
  'url?': 'string.url',
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'messageTypes?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'name?': 'string',
  'transport?': 'string',
  'type?': MessengerTypeSchema,
}).describe('')

export type GenericMessengerConfiguration = typeof GenericMessengerConfigurationSchema.infer

export const GoogleIdentityProviderPropertiesSchema = type({
  'api?': 'string',
  'button?': 'string',
}).describe('Google social login provider parameters.')

export type GoogleIdentityProviderProperties = typeof GoogleIdentityProviderPropertiesSchema.infer

export const GoogleApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'loginMethod?': IdentityProviderLoginMethodSchema,
  'properties?': GoogleIdentityProviderPropertiesSchema,
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type GoogleApplicationConfiguration = typeof GoogleApplicationConfigurationSchema.infer

export const GoogleIdentityProviderSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'loginMethod?': IdentityProviderLoginMethodSchema,
  'properties?': GoogleIdentityProviderPropertiesSchema,
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': GoogleApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Google social login provider.')

export type GoogleIdentityProvider = typeof GoogleIdentityProviderSchema.infer

export const GrantTypeSchema = type(
  "'authorization_code' | 'implicit' | 'password' | 'client_credentials' | 'token_exchange' | 'refresh_token' | 'unknown' | 'device_code'",
).describe(
  'Authorization Grant types as defined by the <a href="https:tools.ietf.orghtmlrfc6749">OAuth 2.0 Authorization  Framework - RFC 6749<a>.  <p>  Specific names as defined by <a href="https:tools.ietf.orghtmlrfc7591#section-4.1">  OAuth 2.0 Dynamic Client Registration Protocol - RFC 7591 Section 4.1<a>',
)

export type GrantType = typeof GrantTypeSchema.infer

export const GrantedSchema = type({
  'aud?': 'string[]',
  'expires_in?': 'number.integer',
  'scope?': 'string[]',
})

export type Granted = typeof GrantedSchema.infer

export const GroupCreateCompleteEventSchema = type({ 'group?': GroupSchema }).describe(
  'Models the Group Created Event.',
)

export type GroupCreateCompleteEvent = typeof GroupCreateCompleteEventSchema.infer

export const GroupCreateEventSchema = type({ 'group?': GroupSchema }).describe(
  'Models the Group Create Event.',
)

export type GroupCreateEvent = typeof GroupCreateEventSchema.infer

export const GroupDeleteCompleteEventSchema = type({ 'group?': GroupSchema }).describe(
  'Models the Group Create Complete Event.',
)

export type GroupDeleteCompleteEvent = typeof GroupDeleteCompleteEventSchema.infer

export const GroupDeleteEventSchema = type({ 'group?': GroupSchema }).describe(
  'Models the Group Delete Event.',
)

export type GroupDeleteEvent = typeof GroupDeleteEventSchema.infer

export const GroupMemberAddCompleteEventSchema = type({
  'members?': type(GroupMemberSchema).array(),
  'group?': GroupSchema,
}).describe('Models the Group Member Add Complete Event.')

export type GroupMemberAddCompleteEvent = typeof GroupMemberAddCompleteEventSchema.infer

export const GroupMemberAddEventSchema = type({
  'members?': type(GroupMemberSchema).array(),
  'group?': GroupSchema,
}).describe('Models the Group Member Add Event.')

export type GroupMemberAddEvent = typeof GroupMemberAddEventSchema.infer

export const GroupMemberRemoveCompleteEventSchema = type({
  'members?': type(GroupMemberSchema).array(),
  'group?': GroupSchema,
}).describe('Models the Group Member Remove Complete Event.')

export type GroupMemberRemoveCompleteEvent = typeof GroupMemberRemoveCompleteEventSchema.infer

export const GroupMemberRemoveEventSchema = type({
  'members?': type(GroupMemberSchema).array(),
  'group?': GroupSchema,
}).describe('Models the Group Member Remove Event.')

export type GroupMemberRemoveEvent = typeof GroupMemberRemoveEventSchema.infer

export const GroupMemberSearchCriteriaSchema = type({
  'groupId?': 'string.uuid',
  'tenantId?': 'string.uuid',
  'userId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Group Members')

export type GroupMemberSearchCriteria = typeof GroupMemberSearchCriteriaSchema.infer

export const GroupMemberSearchRequestSchema = type({
  'search?': GroupMemberSearchCriteriaSchema,
}).describe('Search request for Group Members.')

export type GroupMemberSearchRequest = typeof GroupMemberSearchRequestSchema.infer

export const GroupMemberSearchResponseSchema = type({
  'members?': type(GroupMemberSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Search response for Group Members')

export type GroupMemberSearchResponse = typeof GroupMemberSearchResponseSchema.infer

export const GroupMemberUpdateCompleteEventSchema = type({
  'members?': type(GroupMemberSchema).array(),
  'group?': GroupSchema,
}).describe('Models the Group Member Update Complete Event.')

export type GroupMemberUpdateCompleteEvent = typeof GroupMemberUpdateCompleteEventSchema.infer

export const GroupMemberUpdateEventSchema = type({
  'members?': type(GroupMemberSchema).array(),
  'group?': GroupSchema,
}).describe('Models the Group Member Update Event.')

export type GroupMemberUpdateEvent = typeof GroupMemberUpdateEventSchema.infer

export const GroupRequestSchema = type({
  'group?': GroupSchema,
  'roleIds?': 'string.uuid[]',
}).describe('Group API request object.')

export type GroupRequest = typeof GroupRequestSchema.infer

export const GroupResponseSchema = type({
  'group?': GroupSchema,
  'groups?': type(GroupSchema).array(),
}).describe('Group API response object.')

export type GroupResponse = typeof GroupResponseSchema.infer

export const GroupSearchCriteriaSchema = type({
  'name?': 'string',
  'tenantId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Groups')

export type GroupSearchCriteria = typeof GroupSearchCriteriaSchema.infer

export const GroupSearchRequestSchema = type({ 'search?': GroupSearchCriteriaSchema }).describe(
  'Search request for Groups.',
)

export type GroupSearchRequest = typeof GroupSearchRequestSchema.infer

export const GroupSearchResponseSchema = type({
  'groups?': type(GroupSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Search response for Groups')

export type GroupSearchResponse = typeof GroupSearchResponseSchema.infer

export const GroupUpdateCompleteEventSchema = type({
  'original?': GroupSchema,
  'group?': GroupSchema,
}).describe('Models the Group Update Complete Event.')

export type GroupUpdateCompleteEvent = typeof GroupUpdateCompleteEventSchema.infer

export const GroupUpdateEventSchema = type({
  'original?': GroupSchema,
  'group?': GroupSchema,
}).describe('Models the Group Update Event.')

export type GroupUpdateEvent = typeof GroupUpdateEventSchema.infer

export const HYPRApplicationConfigurationSchema = type({
  'relyingPartyApplicationId?': 'string',
  'relyingPartyURL?': 'string.url',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type HYPRApplicationConfiguration = typeof HYPRApplicationConfigurationSchema.infer

export const HYPRIdentityProviderSchema = type({
  'relyingPartyApplicationId?': 'string',
  'relyingPartyURL?': 'string.url',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': HYPRApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('')

export type HYPRIdentityProvider = typeof HYPRIdentityProviderSchema.infer

export const IPAccessControlEntryActionSchema = type("'Allow' | 'Block'").describe('')

export type IPAccessControlEntryAction = typeof IPAccessControlEntryActionSchema.infer

export const IPAccessControlEntrySchema = type({
  'action?': IPAccessControlEntryActionSchema,
  'endIPAddress?': 'string',
  'startIPAddress?': 'string',
}).describe('')

export type IPAccessControlEntry = typeof IPAccessControlEntrySchema.infer

export const IPAccessControlListSchema = type({
  'data?': type({ '[string]': type({}) }),
  'entries?': type(IPAccessControlEntrySchema).array(),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
}).describe('')

export type IPAccessControlList = typeof IPAccessControlListSchema.infer

export const IPAccessControlListRequestSchema = type({
  'ipAccessControlList?': IPAccessControlListSchema,
}).describe('')

export type IPAccessControlListRequest = typeof IPAccessControlListRequestSchema.infer

export const IPAccessControlListResponseSchema = type({
  'ipAccessControlList?': IPAccessControlListSchema,
  'ipAccessControlLists?': type(IPAccessControlListSchema).array(),
}).describe('')

export type IPAccessControlListResponse = typeof IPAccessControlListResponseSchema.infer

export const IPAccessControlListSearchCriteriaSchema = type({
  'name?': 'string',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('')

export type IPAccessControlListSearchCriteria = typeof IPAccessControlListSearchCriteriaSchema.infer

export const IPAccessControlListSearchRequestSchema = type({
  'search?': IPAccessControlListSearchCriteriaSchema,
}).describe('Search request for IP ACLs .')

export type IPAccessControlListSearchRequest = typeof IPAccessControlListSearchRequestSchema.infer

export const IPAccessControlListSearchResponseSchema = type({
  'ipAccessControlLists?': type(IPAccessControlListSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('')

export type IPAccessControlListSearchResponse = typeof IPAccessControlListSearchResponseSchema.infer

export const IdentityInfoSchema = type({ 'type?': 'string', 'value?': 'string' })

export type IdentityInfo = typeof IdentityInfoSchema.infer

export const IdentityProviderConnectionTestRequestSchema = type({
  'identityProviderId?': 'string.uuid',
  'tenantId?': 'string.uuid',
}).describe('A request for interacting with the identity provider connection test API')

export type IdentityProviderConnectionTestRequest =
  typeof IdentityProviderConnectionTestRequestSchema.infer

export const IdentityProviderLoginStepSchema = type({
  'detail?': 'string',
  'success?': 'boolean',
  'title?': 'string',
})

export type IdentityProviderLoginStep = typeof IdentityProviderLoginStepSchema.infer

export const IdentityProviderConnectionTestResultSchema = type({
  'email?': 'string',
  'identityProviderId?': 'string.uuid',
  'identityProviderUserId?': 'string',
  'startInstant?': ZonedDateTimeSchema,
  'steps?': type(IdentityProviderLoginStepSchema).array(),
  'success?': 'boolean',
  'username?': 'string',
}).describe('The results of an identity provider connection test.')

export type IdentityProviderConnectionTestResult =
  typeof IdentityProviderConnectionTestResultSchema.infer

export const IdentityProviderConnectionTestResponseSchema = type({
  'connectionTestId?': 'string',
  'result?': IdentityProviderConnectionTestResultSchema,
}).describe('A response for the identity provider connection test API')

export type IdentityProviderConnectionTestResponse =
  typeof IdentityProviderConnectionTestResponseSchema.infer

export const IdentityProviderDetailsSchema = type({
  'applicationIds?': 'string.uuid[]',
  'id?': 'string.uuid',
  'idpEndpoint?': 'string.url',
  'name?': 'string',
  'oauth2?': IdentityProviderOauth2ConfigurationSchema,
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
})

export type IdentityProviderDetails = typeof IdentityProviderDetailsSchema.infer

export const LinkedInApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type LinkedInApplicationConfiguration = typeof LinkedInApplicationConfigurationSchema.infer

export const LinkedInIdentityProviderSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': LinkedInApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('')

export type LinkedInIdentityProvider = typeof LinkedInIdentityProviderSchema.infer

export const NintendoApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'emailClaim?': 'string',
  'scope?': 'string',
  'uniqueIdClaim?': 'string',
  'usernameClaim?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type NintendoApplicationConfiguration = typeof NintendoApplicationConfigurationSchema.infer

export const NintendoIdentityProviderSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'emailClaim?': 'string',
  'scope?': 'string',
  'uniqueIdClaim?': 'string',
  'usernameClaim?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': NintendoApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Nintendo gaming login provider.')

export type NintendoIdentityProvider = typeof NintendoIdentityProviderSchema.infer

export const OpenIdConnectApplicationConfigurationSchema = type({
  'buttonImageURL?': 'string.url',
  'buttonText?': 'string',
  'oauth2?': IdentityProviderOauth2ConfigurationSchema,
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type OpenIdConnectApplicationConfiguration =
  typeof OpenIdConnectApplicationConfigurationSchema.infer

export const OpenIdConnectIdentityProviderSchema = type({
  'domains?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'buttonImageURL?': 'string.url',
  'buttonText?': 'string',
  'oauth2?': IdentityProviderOauth2ConfigurationSchema,
  'postRequest?': 'boolean',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': OpenIdConnectApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('')

export type OpenIdConnectIdentityProvider = typeof OpenIdConnectIdentityProviderSchema.infer

export const SAMLv2AssertionDecryptionConfigurationSchema = type({
  'keyTransportDecryptionKeyId?': 'string.uuid',
  'enabled?': 'boolean',
}).describe('Configuration for encrypted assertions when acting as SAML Service Provider')

export type SAMLv2AssertionDecryptionConfiguration =
  typeof SAMLv2AssertionDecryptionConfigurationSchema.infer

export const SAMLv2IdPInitiatedIdentityProviderSchema = type({
  'issuer?': 'string',
  'assertionDecryptionConfiguration?': SAMLv2AssertionDecryptionConfigurationSchema,
  'emailClaim?': 'string',
  'keyId?': 'string.uuid',
  'verificationKeyIds?': 'string.uuid[]',
  'uniqueIdClaim?': 'string',
  'useNameIdForEmail?': 'boolean',
  'usernameClaim?': 'string',
}).describe('SAML v2 IdP Initiated identity provider configuration.')

export type SAMLv2IdPInitiatedIdentityProvider =
  typeof SAMLv2IdPInitiatedIdentityProviderSchema.infer

export const SAMLv2DestinationAssertionPolicySchema = type(
  "'Enabled' | 'Disabled' | 'AllowAlternates'",
).describe('')

export type SAMLv2DestinationAssertionPolicy = typeof SAMLv2DestinationAssertionPolicySchema.infer

export const SAMLv2DestinationAssertionConfigurationSchema = type({
  'alternates?': 'string[]',
  'policy?': SAMLv2DestinationAssertionPolicySchema,
}).describe('')

export type SAMLv2DestinationAssertionConfiguration =
  typeof SAMLv2DestinationAssertionConfigurationSchema.infer

export const SAMLv2AssertionConfigurationSchema = type({
  'destination?': SAMLv2DestinationAssertionConfigurationSchema,
}).describe('')

export type SAMLv2AssertionConfiguration = typeof SAMLv2AssertionConfigurationSchema.infer

export const SAMLv2IdpInitiatedConfigurationSchema = type({
  'issuer?': 'string',
  'enabled?': 'boolean',
}).describe('Config for regular SAML IDP configurations that support IdP initiated requests')

export type SAMLv2IdpInitiatedConfiguration = typeof SAMLv2IdpInitiatedConfigurationSchema.infer

export const SAMLv2IdentityProviderSchema = type({
  'domains?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'assertionConfiguration?': SAMLv2AssertionConfigurationSchema,
  'buttonImageURL?': 'string.url',
  'buttonText?': 'string',
  'idpEndpoint?': 'string.url',
  'idpInitiatedConfiguration?': SAMLv2IdpInitiatedConfigurationSchema,
  'issuer?': 'string',
  'loginHintConfiguration?': LoginHintConfigurationSchema,
  'nameIdFormat?': 'string',
  'postRequest?': 'boolean',
  'requestSigningKeyId?': 'string.uuid',
  'signRequest?': 'boolean',
  'xmlSignatureC14nMethod?': CanonicalizationMethodSchema,
  'assertionDecryptionConfiguration?': SAMLv2AssertionDecryptionConfigurationSchema,
  'emailClaim?': 'string',
  'keyId?': 'string.uuid',
  'verificationKeyIds?': 'string.uuid[]',
  'uniqueIdClaim?': 'string',
  'useNameIdForEmail?': 'boolean',
  'usernameClaim?': 'string',
}).describe('SAML v2 identity provider configuration.')

export type SAMLv2IdentityProvider = typeof SAMLv2IdentityProviderSchema.infer

export const SonyPSNApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type SonyPSNApplicationConfiguration = typeof SonyPSNApplicationConfigurationSchema.infer

export const SonyPSNIdentityProviderSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': SonyPSNApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('SonyPSN gaming login provider.')

export type SonyPSNIdentityProvider = typeof SonyPSNIdentityProviderSchema.infer

export const SteamAPIModeSchema = type("'Public' | 'Partner'").describe('Steam API modes.')

export type SteamAPIMode = typeof SteamAPIModeSchema.infer

export const SteamApplicationConfigurationSchema = type({
  'apiMode?': SteamAPIModeSchema,
  'buttonText?': 'string',
  'client_id?': 'string',
  'scope?': 'string',
  'webAPIKey?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type SteamApplicationConfiguration = typeof SteamApplicationConfigurationSchema.infer

export const SteamIdentityProviderSchema = type({
  'apiMode?': SteamAPIModeSchema,
  'buttonText?': 'string',
  'client_id?': 'string',
  'scope?': 'string',
  'webAPIKey?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': SteamApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Steam gaming login provider.')

export type SteamIdentityProvider = typeof SteamIdentityProviderSchema.infer

export const TwitchApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type TwitchApplicationConfiguration = typeof TwitchApplicationConfigurationSchema.infer

export const TwitchIdentityProviderSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': TwitchApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Twitch gaming login provider.')

export type TwitchIdentityProvider = typeof TwitchIdentityProviderSchema.infer

export const TwitterApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'consumerKey?': 'string',
  'consumerSecret?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type TwitterApplicationConfiguration = typeof TwitterApplicationConfigurationSchema.infer

export const TwitterIdentityProviderSchema = type({
  'buttonText?': 'string',
  'consumerKey?': 'string',
  'consumerSecret?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': TwitterApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Twitter social login provider.')

export type TwitterIdentityProvider = typeof TwitterIdentityProviderSchema.infer

export const XboxApplicationConfigurationSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type XboxApplicationConfiguration = typeof XboxApplicationConfigurationSchema.infer

export const XboxIdentityProviderSchema = type({
  'buttonText?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scope?': 'string',
  'data?': type({ '[string]': type({}) }),
  'applicationConfiguration?': type({ '[string]': XboxApplicationConfigurationSchema }),
  'attributeMappings?': type({ '[string]': 'string' }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lambdaConfiguration?': ProviderLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'name?': 'string',
  'source?': 'string',
  'tenantConfiguration?': type({ '[string]': IdentityProviderTenantConfigurationSchema }),
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
}).describe('Xbox gaming login provider.')

export type XboxIdentityProvider = typeof XboxIdentityProviderSchema.infer

export const IdentityProviderFieldSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(type(AppleIdentityProviderSchema).and({ type: "'Apple'" })).or(
                              type(EpicGamesIdentityProviderSchema).and({ type: "'EpicGames'" }),
                            ),
                          ).or(
                            type(ExternalJWTIdentityProviderSchema).and({ type: "'ExternalJWT'" }),
                          ),
                        ).or(type(FacebookIdentityProviderSchema).and({ type: "'Facebook'" })),
                      ).or(type(GoogleIdentityProviderSchema).and({ type: "'Google'" })),
                    ).or(type(HYPRIdentityProviderSchema).and({ type: "'HYPR'" })),
                  ).or(type(LinkedInIdentityProviderSchema).and({ type: "'LinkedIn'" })),
                ).or(type(NintendoIdentityProviderSchema).and({ type: "'Nintendo'" })),
              ).or(type(OpenIdConnectIdentityProviderSchema).and({ type: "'OpenIdConnect'" })),
            ).or(
              type(SAMLv2IdPInitiatedIdentityProviderSchema).and({ type: "'SAMLv2IdPInitiated'" }),
            ),
          ).or(type(SAMLv2IdentityProviderSchema).and({ type: "'SAMLv2'" })),
        ).or(type(SonyPSNIdentityProviderSchema).and({ type: "'SonyPSN'" })),
      ).or(type(SteamIdentityProviderSchema).and({ type: "'Steam'" })),
    ).or(type(TwitchIdentityProviderSchema).and({ type: "'Twitch'" })),
  ).or(type(TwitterIdentityProviderSchema).and({ type: "'Twitter'" })),
).or(type(XboxIdentityProviderSchema).and({ type: "'Xbox'" }))

export type IdentityProviderField = typeof IdentityProviderFieldSchema.infer

export const IdentityProviderLinkRequestSchema = type({
  'identityProviderLink?': IdentityProviderLinkSchema,
  'pendingIdPLinkId?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type IdentityProviderLinkRequest = typeof IdentityProviderLinkRequestSchema.infer

export const IdentityProviderLinkResponseSchema = type({
  'identityProviderLink?': IdentityProviderLinkSchema,
  'identityProviderLinks?': type(IdentityProviderLinkSchema).array(),
}).describe('')

export type IdentityProviderLinkResponse = typeof IdentityProviderLinkResponseSchema.infer

export const IdentityProviderLoginRequestSchema = type({
  'connectionTestId?': 'string',
  'data?': type({ '[string]': 'string' }),
  'identityProviderId?': 'string.uuid',
  'noLink?': 'boolean',
  'encodedJWT?': 'string',
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
}).describe(
  'Login API request object used for login to third-party systems (i.e. Login with Facebook).',
)

export type IdentityProviderLoginRequest = typeof IdentityProviderLoginRequestSchema.infer

export const IdentityProviderPendingLinkResponseSchema = type({
  'identityProviderTenantConfiguration?': IdentityProviderTenantConfigurationSchema,
  'linkCount?': 'number.integer',
  'pendingIdPLink?': PendingIdPLinkSchema,
}).describe('')

export type IdentityProviderPendingLinkResponse =
  typeof IdentityProviderPendingLinkResponseSchema.infer

export const IdentityProviderRequestSchema = type({
  'identityProvider?': IdentityProviderFieldSchema,
}).describe('')

export type IdentityProviderRequest = typeof IdentityProviderRequestSchema.infer

export const IdentityProviderResponseSchema = type({
  'identityProvider?': IdentityProviderFieldSchema,
  'identityProviders?': type(IdentityProviderFieldSchema).array(),
}).describe('')

export type IdentityProviderResponse = typeof IdentityProviderResponseSchema.infer

export const IdentityProviderSearchCriteriaSchema = type({
  'applicationId?': 'string.uuid',
  'name?': 'string',
  'source?': 'string',
  'tenantId?': 'string.uuid',
  'type?': IdentityProviderTypeSchema,
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Identity Providers.')

export type IdentityProviderSearchCriteria = typeof IdentityProviderSearchCriteriaSchema.infer

export const IdentityProviderSearchRequestSchema = type({
  'search?': IdentityProviderSearchCriteriaSchema,
}).describe('Search request for Identity Providers')

export type IdentityProviderSearchRequest = typeof IdentityProviderSearchRequestSchema.infer

export const IdentityProviderSearchResponseSchema = type({
  'identityProviders?': type(IdentityProviderFieldSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Identity Provider response.')

export type IdentityProviderSearchResponse = typeof IdentityProviderSearchResponseSchema.infer

export const IdentityProviderStartLoginRequestSchema = type({
  'connectionTestId?': 'string',
  'data?': type({ '[string]': 'string' }),
  'identityProviderId?': 'string.uuid',
  'loginId?': 'string',
  'loginIdTypes?': 'string[]',
  'state?': type({ '[string]': type({}) }),
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
}).describe('')

export type IdentityProviderStartLoginRequest = typeof IdentityProviderStartLoginRequestSchema.infer

export const IdentityProviderStartLoginResponseSchema = type({ 'code?': 'string' }).describe('')

export type IdentityProviderStartLoginResponse =
  typeof IdentityProviderStartLoginResponseSchema.infer

export const ImportRequestSchema = type({
  'encryptionScheme?': 'string',
  'factor?': 'number.integer',
  'users?': type(UserSchema).array(),
  'validateDbConstraints?': 'boolean',
  'eventInfo?': EventInfoSchema,
}).describe('Import request.')

export type ImportRequest = typeof ImportRequestSchema.infer

export const InstanceEventSchema = type({}).describe(
  'A marker interface indicating this event is not scoped to a tenant and will be sent to all webhooks.',
)

export type InstanceEvent = typeof InstanceEventSchema.infer

export const KafkaConfigurationSchema = type({
  'defaultTopic?': 'string',
  'producer?': type({ '[string]': 'string' }),
  'enabled?': 'boolean',
}).describe('')

export type KafkaConfiguration = typeof KafkaConfigurationSchema.infer

export const IntegrationsSchema = type({
  'cleanspeak?': CleanSpeakConfigurationSchema,
  'kafka?': KafkaConfigurationSchema,
}).describe('Available Integrations')

export type Integrations = typeof IntegrationsSchema.infer

export const IntegrationRequestSchema = type({ 'integrations?': IntegrationsSchema }).describe(
  'The Integration Request',
)

export type IntegrationRequest = typeof IntegrationRequestSchema.infer

export const IntegrationResponseSchema = type({ 'integrations?': IntegrationsSchema }).describe(
  'The Integration Response',
)

export type IntegrationResponse = typeof IntegrationResponseSchema.infer

export const IntrospectResponseSchema = type({}).describe('')

export type IntrospectResponse = typeof IntrospectResponseSchema.infer

export const IssueResponseSchema = type({ 'refreshToken?': 'string', 'token?': 'string' }).describe(
  '',
)

export type IssueResponse = typeof IssueResponseSchema.infer

export const TokenExchangeDelegationSemanticsSchema = type(
  "'DELEGATION' | 'IMPERSONATION'",
).describe(
  'The delegation semantics applied to the issued token. These are RFC 8693 terms.  FusionAuth does not support token exchange impersonation.',
)

export type TokenExchangeDelegationSemantics = typeof TokenExchangeDelegationSemanticsSchema.infer

export const IssuedTokenInfoSchema = type({
  'delegationSemantics?': TokenExchangeDelegationSemanticsSchema,
  'grantedAudience?': 'string[]',
  'grantedScope?': 'string',
  'jti?': 'string',
}).describe('Nested structure for issued token information in the webhook payload.')

export type IssuedTokenInfo = typeof IssuedTokenInfoSchema.infer

export const KeyTypeSchema = type("'EC' | 'RSA' | 'HMAC' | 'OKP' | 'Secret'")

export type KeyType = typeof KeyTypeSchema.infer

export const JSONWebKeySchema = type({
  'alg?': AlgorithmSchema,
  'crv?': 'string',
  'd?': 'string',
  'dp?': 'string',
  'dq?': 'string',
  'e?': 'string',
  'kid?': 'string',
  'kty?': KeyTypeSchema,
  'n?': 'string',
  'other?': type({ '[string]': type({}) }),
  'p?': 'string',
  'q?': 'string',
  'qi?': 'string',
  'use?': 'string',
  'x?': 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'y?': 'string',
}).describe(
  'A JSON Web Key as defined by <a href="https:tools.ietf.orghtmlrfc7517#section-4">RFC 7517 JSON Web Key (JWK)  Section 4<a> and <a href="https:tools.ietf.orghtmlrfc7518">RFC 7518 JSON Web Algorithms (JWA)<a>.',
)

export type JSONWebKey = typeof JSONWebKeySchema.infer

export const JSONWebKeyInfoProviderSchema = type({}).describe(
  'Interface for any object that can provide JSON Web key Information.',
)

export type JSONWebKeyInfoProvider = typeof JSONWebKeyInfoProviderSchema.infer

export const JWKSResponseSchema = type({ 'keys?': type(JSONWebKeySchema).array() }).describe('')

export type JWKSResponse = typeof JWKSResponseSchema.infer

export const JWTSchema = type({
  'aud?': type({}),
  'exp?': ZonedDateTimeSchema,
  'iat?': ZonedDateTimeSchema,
  'iss?': 'string',
  'nbf?': ZonedDateTimeSchema,
  'otherClaims?': type({ '[string]': type({}) }),
  'sub?': 'string',
  'jti?': 'string',
}).describe(
  'JSON Web Token (JWT) as defined by RFC 7519.  <pre>  From RFC 7519 Section 1. Introduction:     The suggested pronunciation of JWT is the same as the English word "jot".  <pre>  The JWT is not Thread-Safe and should not be re-used.',
)

export type JWT = typeof JWTSchema.infer

export const JWTPublicKeyUpdateEventSchema = type({
  'applicationIds?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe(
  'Models the JWT public key Refresh Token Revoke Event. This event might be for a single  token, a user or an entire application.',
)

export type JWTPublicKeyUpdateEvent = typeof JWTPublicKeyUpdateEventSchema.infer

export const JWTRefreshEventSchema = type({
  'applicationId?': 'string.uuid',
  'cimdDomainId?': 'string.uuid',
  'original?': 'string',
  'refreshToken?': 'string',
  'resources?': 'string[]',
  'token?': 'string',
  'userId?': 'string.uuid',
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe(
  'Models the JWT Refresh Event. This event will be fired when a JWT is "refreshed" (generated) using a Refresh Token.',
)

export type JWTRefreshEvent = typeof JWTRefreshEventSchema.infer

export const JWTRefreshResponseSchema = type({
  'refreshToken?': 'string',
  'refreshTokenId?': 'string.uuid',
  'token?': 'string',
}).describe(
  'API response for refreshing a JWT with a Refresh Token.  <p>  Using a different response object from RefreshTokenResponse because the retrieve response will return an object for refreshToken, and this is a  string.',
)

export type JWTRefreshResponse = typeof JWTRefreshResponseSchema.infer

export const RefreshTokenSchema = type({
  'applicationId?': 'string.uuid',
  'cimdClientRegistrationId?': 'string.uuid',
  'data?': type({ '[string]': type({}) }),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'metaData?': MetaDataSchema,
  'startInstant?': ZonedDateTimeSchema,
  'tenantId?': 'string.uuid',
  'token?': 'string',
  'userId?': 'string.uuid',
}).describe('Models a JWT Refresh Token.')

export type RefreshToken = typeof RefreshTokenSchema.infer

export const JWTRefreshTokenRevokeEventSchema = type({
  'user?': UserSchema,
  'applicationId?': 'string.uuid',
  'applicationTimeToLiveInSeconds?': type({ '[string]': 'number.integer' }),
  'cimdDomainId?': 'string.uuid',
  'refreshToken?': RefreshTokenSchema,
  'resources?': 'string[]',
  'userId?': 'string.uuid',
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe(
  'Models the Refresh Token Revoke Event. This event might be for a single token, a user  or an entire application.',
)

export type JWTRefreshTokenRevokeEvent = typeof JWTRefreshTokenRevokeEventSchema.infer

export const JWTVendRequestSchema = type({
  'claims?': type({ '[string]': type({}) }),
  'keyId?': 'string.uuid',
  'timeToLiveInSeconds?': 'number.integer',
}).describe('')

export type JWTVendRequest = typeof JWTVendRequestSchema.infer

export const JWTVendResponseSchema = type({ 'token?': 'string' }).describe('')

export type JWTVendResponse = typeof JWTVendResponseSchema.infer

export const KafkaMessengerConfigurationSchema = type({
  'defaultTopic?': 'string',
  'producer?': type({ '[string]': 'string' }),
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'messageTypes?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'name?': 'string',
  'transport?': 'string',
  'type?': MessengerTypeSchema,
}).describe('')

export type KafkaMessengerConfiguration = typeof KafkaMessengerConfigurationSchema.infer

export const KeyAlgorithmSchema = type(
  "'ES256' | 'ES384' | 'ES512' | 'HS256' | 'HS384' | 'HS512' | 'RS256' | 'RS384' | 'RS512' | 'Ed25519' | 'None'",
)

export type KeyAlgorithm = typeof KeyAlgorithmSchema.infer

export const KeySchema = type({
  'algorithm?': KeyAlgorithmSchema,
  'certificate?': 'string',
  'certificateInformation?': CertificateInformationSchema,
  'expirationInstant?': ZonedDateTimeSchema,
  'hasPrivateKey?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'issuer?': 'string',
  'kid?': 'string',
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'length?': 'number.integer',
  'name?': 'string',
  'privateKey?': 'string',
  'publicKey?': 'string',
  'secret?': 'string',
  'type?': KeyTypeSchema,
}).describe(
  'Domain for a public key, key pair or an HMAC secret. This is used by KeyMaster to manage keys for JWTs, SAML, etc.',
)

export type Key = typeof KeySchema.infer

export const KeyRequestSchema = type({ 'key?': KeySchema }).describe('Key API request object.')

export type KeyRequest = typeof KeyRequestSchema.infer

export const KeyResponseSchema = type({
  'key?': KeySchema,
  'keys?': type(KeySchema).array(),
}).describe('Key API response object.')

export type KeyResponse = typeof KeyResponseSchema.infer

export const KeySearchCriteriaSchema = type({
  'algorithm?': KeyAlgorithmSchema,
  'name?': 'string',
  'type?': KeyTypeSchema,
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Keys')

export type KeySearchCriteria = typeof KeySearchCriteriaSchema.infer

export const KeySearchRequestSchema = type({ 'search?': KeySearchCriteriaSchema }).describe(
  'Search request for Keys',
)

export type KeySearchRequest = typeof KeySearchRequestSchema.infer

export const KeySearchResponseSchema = type({
  'keys?': type(KeySchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Key search response')

export type KeySearchResponse = typeof KeySearchResponseSchema.infer

export const KeyUseSchema = type("'SignOnly' | 'SignAndVerify' | 'VerifyOnly' | 'None'").describe(
  'The use type of a key.',
)

export type KeyUse = typeof KeyUseSchema.infer

export const KickstartSuccessEventSchema = type({
  'instanceId?': 'string.uuid',
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Event to indicate kickstart has been successfully completed.')

export type KickstartSuccessEvent = typeof KickstartSuccessEventSchema.infer

export const LDAPSecurityMethodSchema = type("'None' | 'LDAPS' | 'StartTLS'")

export type LDAPSecurityMethod = typeof LDAPSecurityMethodSchema.infer

export const LDAPConnectorConfigurationSchema = type({
  'authenticationURL?': 'string.url',
  'baseStructure?': 'string',
  'connectTimeout?': 'number.integer',
  'identifyingAttribute?': 'string',
  'lambdaConfiguration?': ConnectorLambdaConfigurationSchema,
  'loginIdAttribute?': 'string',
  'readTimeout?': 'number.integer',
  'requestedAttributes?': 'string[]',
  'securityMethod?': LDAPSecurityMethodSchema,
  'systemAccountDN?': 'string',
  'systemAccountPassword?': 'string',
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': ConnectorTypeSchema,
}).describe('Models an LDAP connector.')

export type LDAPConnectorConfiguration = typeof LDAPConnectorConfigurationSchema.infer

export const LambdaEngineTypeSchema = type("'GraalJS' | 'Nashorn'").describe('')

export type LambdaEngineType = typeof LambdaEngineTypeSchema.infer

export const LambdaTypeSchema = type
  .enumerated(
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
  )
  .describe('The types of lambdas that indicate how they are invoked by FusionAuth.')

export type LambdaType = typeof LambdaTypeSchema.infer

export const LambdaSchema = type({
  'body?': 'string',
  'debug?': 'boolean',
  'engineType?': LambdaEngineTypeSchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': LambdaTypeSchema,
}).describe(
  'A JavaScript lambda function that is executed during certain events inside FusionAuth.',
)

export type Lambda = typeof LambdaSchema.infer

export const LambdaRequestSchema = type({ 'lambda?': LambdaSchema }).describe(
  'Lambda API request object.',
)

export type LambdaRequest = typeof LambdaRequestSchema.infer

export const LambdaResponseSchema = type({
  'lambda?': LambdaSchema,
  'lambdas?': type(LambdaSchema).array(),
}).describe('Lambda API response object.')

export type LambdaResponse = typeof LambdaResponseSchema.infer

export const LambdaSearchCriteriaSchema = type({
  'body?': 'string',
  'name?': 'string',
  'type?': LambdaTypeSchema,
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Lambdas')

export type LambdaSearchCriteria = typeof LambdaSearchCriteriaSchema.infer

export const LambdaSearchRequestSchema = type({ 'search?': LambdaSearchCriteriaSchema }).describe(
  'Search request for Lambdas',
)

export type LambdaSearchRequest = typeof LambdaSearchRequestSchema.infer

export const LambdaSearchResponseSchema = type({
  'lambdas?': type(LambdaSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Lambda search response')

export type LambdaSearchResponse = typeof LambdaSearchResponseSchema.infer

export const LoginPingRequestSchema = type({
  'userId?': 'string.uuid',
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
}).describe('Login Ping API request object.')

export type LoginPingRequest = typeof LoginPingRequestSchema.infer

export const LoginPreventedResponseSchema = type({
  'actionId?': 'string.uuid',
  'actionerUserId?': 'string.uuid',
  'expiry?': ZonedDateTimeSchema,
  'localizedName?': 'string',
  'localizedOption?': 'string',
  'localizedReason?': 'string',
  'name?': 'string',
  'option?': 'string',
  'reason?': 'string',
  'reasonCode?': 'string',
}).describe(
  'The summary of the action that is preventing login to be returned on the login response.',
)

export type LoginPreventedResponse = typeof LoginPreventedResponseSchema.infer

export const LoginRecordConfigurationSchema = type({ 'delete?': DeleteConfigurationSchema })

export type LoginRecordConfiguration = typeof LoginRecordConfigurationSchema.infer

export const LoginRecordSearchCriteriaSchema = type({
  'applicationId?': 'string.uuid',
  'end?': ZonedDateTimeSchema,
  'start?': ZonedDateTimeSchema,
  'userId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('')

export type LoginRecordSearchCriteria = typeof LoginRecordSearchCriteriaSchema.infer

export const LoginRecordExportRequestSchema = type({
  'criteria?': LoginRecordSearchCriteriaSchema,
  'dateTimeSecondsFormat?': 'string',
  'zoneId?': ZoneIdSchema,
}).describe('')

export type LoginRecordExportRequest = typeof LoginRecordExportRequestSchema.infer

export const LoginRecordSearchRequestSchema = type({
  'retrieveTotal?': 'boolean',
  'search?': LoginRecordSearchCriteriaSchema,
}).describe('')

export type LoginRecordSearchRequest = typeof LoginRecordSearchRequestSchema.infer

export const LoginRecordSearchResponseSchema = type({
  'logins?': type(DisplayableRawLoginSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('A raw login record response')

export type LoginRecordSearchResponse = typeof LoginRecordSearchResponseSchema.infer

export const LoginReportResponseSchema = type({
  'hourlyCounts?': type(CountSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Response for the login report.')

export type LoginReportResponse = typeof LoginReportResponseSchema.infer

export const LoginRequestSchema = type({
  'loginId?': 'string',
  'loginIdTypes?': 'string[]',
  'oneTimePassword?': 'string',
  'password?': 'string',
  'twoFactorTrustId?': 'string',
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
}).describe('Login API request object.')

export type LoginRequest = typeof LoginRequestSchema.infer

export const LoginResponseSchema = type({
  'actions?': type(LoginPreventedResponseSchema).array(),
  'changePasswordId?': 'string',
  'changePasswordReason?': ChangePasswordReasonSchema,
  'configurableMethods?': 'string[]',
  'emailVerificationId?': 'string',
  'identityVerificationId?': 'string',
  'methods?': type(TwoFactorMethodSchema).array(),
  'pendingIdPLinkId?': 'string',
  'refreshToken?': 'string',
  'refreshTokenId?': 'string.uuid',
  'registrationVerificationId?': 'string',
  'state?': type({ '[string]': type({}) }),
  'threatsDetected?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'token?': 'string',
  'tokenExpirationInstant?': ZonedDateTimeSchema,
  'trustToken?': 'string',
  'twoFactorId?': 'string',
  'twoFactorTrustId?': 'string',
  'user?': UserSchema,
}).describe('')

export type LoginResponse = typeof LoginResponseSchema.infer

export const LogoutRequestSchema = type({
  'global?': 'boolean',
  'refreshToken?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('Request for the Logout API that can be used as an alternative to URL parameters.')

export type LogoutRequest = typeof LogoutRequestSchema.infer

export const LookupResponseSchema = type({
  'identityProvider?': IdentityProviderDetailsSchema,
}).describe('')

export type LookupResponse = typeof LookupResponseSchema.infer

export const MFATenantMetricSchema = type({
  'challengeCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'failedAttemptCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'successCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Reactor metric with counts of MFA challenges, successes, and failures for a tenant.')

export type MFATenantMetric = typeof MFATenantMetricSchema.infer

export const ManagedFieldsSchema = type({}).describe(
  'Contains the "managed"{@link FormField} keys. For these keys, FusionAuth controls the  field\'s control and data type.  <p>  The data type is always enforced, on both create and update.  The control is only defaulted  when omitted on create, and is otherwise left as submitted - it is not validated against  the managed definition. Once created, a mismatched control can only be fixed by deleting  and recreating the field, since updates always keep the field\'s existing control.  <p>  Internal Note: These fields are also declared in SQL in order to bootstrap the system. These need to stay in sync.  Any changes to these fields needs to also be reflected in mysql.sql and postgresql.sql',
)

export type ManagedFields = typeof ManagedFieldsSchema.infer

export const MaximumPasswordAgeSchema = type({
  'days?': 'number.integer',
  'enabled?': 'boolean',
}).describe('')

export type MaximumPasswordAge = typeof MaximumPasswordAgeSchema.infer

export const MemberDeleteRequestSchema = type({
  'memberIds?': 'string.uuid[]',
  'members?': type({ '[string]': 'string.uuid[]' }),
}).describe('Group Member Delete Request')

export type MemberDeleteRequest = typeof MemberDeleteRequestSchema.infer

export const MemberRequestSchema = type({
  'members?': type({ '[string]': type(GroupMemberSchema).array() }),
}).describe('Group Member Request')

export type MemberRequest = typeof MemberRequestSchema.infer

export const MemberResponseSchema = type({
  'members?': type({ '[string]': type(GroupMemberSchema).array() }),
}).describe('Group Member Response')

export type MemberResponse = typeof MemberResponseSchema.infer

export const MessageSchema = type({}).describe('')

export type Message = typeof MessageSchema.infer

export const MessageTypeSchema = type("'SMS' | 'Voice'").describe('')

export type MessageType = typeof MessageTypeSchema.infer

export const MessageTemplateSchema = type({
  'data?': type({ '[string]': type({}) }),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': MessageTypeSchema,
}).describe('Stores an message template used to distribute messages;')

export type MessageTemplate = typeof MessageTemplateSchema.infer

export const MessageTemplateRequestSchema = type({
  'messageTemplate?': MessageTemplateSchema,
}).describe('A Message Template Request to the API')

export type MessageTemplateRequest = typeof MessageTemplateRequestSchema.infer

export const MessageTemplateResponseSchema = type({
  'messageTemplate?': MessageTemplateSchema,
  'messageTemplates?': type(MessageTemplateSchema).array(),
}).describe('')

export type MessageTemplateResponse = typeof MessageTemplateResponseSchema.infer

export const MessengerRequestSchema = type({
  'messenger?': BaseMessengerConfigurationSchema,
}).describe('')

export type MessengerRequest = typeof MessengerRequestSchema.infer

export const MessengerResponseSchema = type({
  'messenger?': BaseMessengerConfigurationSchema,
  'messengers?': type(BaseMessengerConfigurationSchema).array(),
}).describe('')

export type MessengerResponse = typeof MessengerResponseSchema.infer

export const MessengerTransportSchema = type({}).describe(
  '@deprecated since 1.65.0,  use {@code MessageType} instead',
)

export type MessengerTransport = typeof MessengerTransportSchema.infer

export const MinimumPasswordAgeSchema = type({
  'seconds?': 'number.integer',
  'enabled?': 'boolean',
}).describe('')

export type MinimumPasswordAge = typeof MinimumPasswordAgeSchema.infer

export const MonthlyActiveUserReportResponseSchema = type({
  'monthlyActiveUsers?': type(CountSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Response for the daily active user report.')

export type MonthlyActiveUserReportResponse = typeof MonthlyActiveUserReportResponseSchema.infer

export const MultiFactorAuthenticatorMethodSchema = type({
  'algorithm?': TOTPAlgorithmSchema,
  'codeLength?': 'number.integer',
  'timeStep?': 'number.integer',
  'enabled?': 'boolean',
})

export type MultiFactorAuthenticatorMethod = typeof MultiFactorAuthenticatorMethodSchema.infer

export const MultiFactorEmailMethodSchema = type({
  'templateId?': 'string.uuid',
  'enabled?': 'boolean',
})

export type MultiFactorEmailMethod = typeof MultiFactorEmailMethodSchema.infer

export const MultiFactorSMSMethodSchema = type({
  'messengerId?': 'string.uuid',
  'templateId?': 'string.uuid',
  'enabled?': 'boolean',
})

export type MultiFactorSMSMethod = typeof MultiFactorSMSMethodSchema.infer

export const MultiFactorVoiceMethodSchema = type({
  'messengerId?': 'string.uuid',
  'templateId?': 'string.uuid',
  'enabled?': 'boolean',
})

export type MultiFactorVoiceMethod = typeof MultiFactorVoiceMethodSchema.infer

export const NonTransactionalEventSchema = type({}).describe(
  'A marker interface indicating this event cannot be made transactional.',
)

export type NonTransactionalEvent = typeof NonTransactionalEventSchema.infer

export const OAuthCodeAccessTokenRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'code?': 'string',
  'grant_type?': 'string',
  'redirect_uri?': 'string',
  'tenantId?': 'string',
}).describe('The request object for exchanging an OAuth authorization code for an access token.')

export type OAuthCodeAccessTokenRequest = typeof OAuthCodeAccessTokenRequestSchema.infer

export const OAuthCodePKCEAccessTokenRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'code?': 'string',
  'code_verifier?': 'string',
  'grant_type?': 'string',
  'redirect_uri?': 'string',
  'tenantId?': 'string.uuid',
}).describe(
  'The request object to make a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a  code_verifier for an access token.',
)

export type OAuthCodePKCEAccessTokenRequest = typeof OAuthCodePKCEAccessTokenRequestSchema.infer

export const OAuthConfigurationResponseSchema = type({
  'httpSessionMaxInactiveInterval?': 'number.integer',
  'logoutURL?': 'string.url',
  'oauthConfiguration?': OAuth2ConfigurationSchema,
}).describe('')

export type OAuthConfigurationResponse = typeof OAuthConfigurationResponseSchema.infer

export const OAuthErrorTypeSchema = type.enumerated(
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
)

export type OAuthErrorType = typeof OAuthErrorTypeSchema.infer

export const OAuthErrorReasonSchema = type.enumerated(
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
)

export type OAuthErrorReason = typeof OAuthErrorReasonSchema.infer

export const OAuthErrorSchema = type({
  'change_password_id?': 'string',
  'error_description?': 'string',
  'error?': OAuthErrorTypeSchema,
  'error_uri?': 'string',
  'two_factor_methods?': type(TwoFactorMethodSchema).array(),
  'error_reason?': OAuthErrorReasonSchema,
  'two_factor_id?': 'string',
}).describe('')

export type OAuthError = typeof OAuthErrorSchema.infer

export const OAuthResponseSchema = type({}).describe('')

export type OAuthResponse = typeof OAuthResponseSchema.infer

export const ObjectIdentifiableSchema = type({}).describe(
  'A marker interface indicating this event is an event that can supply a linked object Id.',
)

export type ObjectIdentifiable = typeof ObjectIdentifiableSchema.infer

export const OpenIdConfigurationSchema = type({
  'authorization_endpoint?': 'string',
  'authorization_response_iss_parameter_supported?': 'boolean',
  'backchannel_logout_supported?': 'boolean',
  'claims_supported?': 'string[]',
  'client_id_metadata_document_supported?': 'boolean',
  'code_challenge_methods_supported?': 'string[]',
  'device_authorization_endpoint?': 'string',
  'dpop_signing_alg_values_supported?': 'string[]',
  'end_session_endpoint?': 'string',
  'frontchannel_logout_supported?': 'boolean',
  'grant_types_supported?': 'string[]',
  'id_token_signing_alg_values_supported?': 'string[]',
  'issuer?': 'string',
  'jwks_uri?': 'string',
  'response_modes_supported?': 'string[]',
  'response_types_supported?': 'string[]',
  'scopes_supported?': 'string[]',
  'subject_types_supported?': 'string[]',
  'token_endpoint?': 'string',
  'token_endpoint_auth_methods_supported?': 'string[]',
  'userinfo_endpoint?': 'string',
  'userinfo_signing_alg_values_supported?': 'string[]',
}).describe(
  'OpenID Connect Configuration as described by the <a href="https:openid.netspecsopenid-connect-discovery-1_0.html#ProviderMetadata">OpenID  Provider Metadata<a>.',
)

export type OpenIdConfiguration = typeof OpenIdConfigurationSchema.infer

export const PasswordBreachDetectionSchema = type({
  'matchMode?': BreachMatchModeSchema,
  'notifyUserEmailTemplateId?': 'string.uuid',
  'onLogin?': BreachActionSchema,
  'enabled?': 'boolean',
}).describe('')

export type PasswordBreachDetection = typeof PasswordBreachDetectionSchema.infer

export const PasswordEncryptionConfigurationSchema = type({
  'encryptionScheme?': 'string',
  'encryptionSchemeFactor?': 'number.integer',
  'modifyEncryptionSchemeOnLogin?': 'boolean',
}).describe('Password Encryption Scheme Configuration')

export type PasswordEncryptionConfiguration = typeof PasswordEncryptionConfigurationSchema.infer

export const PasswordTypeSchema = type("'PLAINTEXT' | 'HASHED'").describe(
  'Indicates whether a password is plaintext or hashed',
)

export type PasswordType = typeof PasswordTypeSchema.infer

export const RememberPreviousPasswordsSchema = type({
  'count?': 'number.integer',
  'enabled?': 'boolean',
}).describe('')

export type RememberPreviousPasswords = typeof RememberPreviousPasswordsSchema.infer

export const PasswordValidationRulesSchema = type({
  'breachDetection?': PasswordBreachDetectionSchema,
  'disallowUserLoginId?': 'boolean',
  'maxLength?': 'number.integer',
  'minLength?': 'number.integer',
  'rememberPreviousPasswords?': RememberPreviousPasswordsSchema,
  'requireMixedCase?': 'boolean',
  'requireNonAlpha?': 'boolean',
  'requireNumber?': 'boolean',
  'validateOnLogin?': 'boolean',
}).describe('')

export type PasswordValidationRules = typeof PasswordValidationRulesSchema.infer

export const PasswordValidationRulesResponseSchema = type({
  'passwordValidationRules?': PasswordValidationRulesSchema,
}).describe('')

export type PasswordValidationRulesResponse = typeof PasswordValidationRulesResponseSchema.infer

export const PasswordlessIdentityProviderSchema = type({}).describe(
  'Interface for all identity providers that are passwordless and do not accept a password.',
)

export type PasswordlessIdentityProvider = typeof PasswordlessIdentityProviderSchema.infer

export const PasswordlessLoginRequestSchema = type({
  'code?': 'string',
  'oneTimeCode?': 'string',
  'twoFactorTrustId?': 'string',
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
}).describe('')

export type PasswordlessLoginRequest = typeof PasswordlessLoginRequestSchema.infer

export const PasswordlessSendRequestSchema = type({
  'applicationId?': 'string.uuid',
  'code?': 'string',
  'loginId?': 'string',
  'state?': type({ '[string]': type({}) }),
}).describe('')

export type PasswordlessSendRequest = typeof PasswordlessSendRequestSchema.infer

export const PasswordlessStartRequestSchema = type({
  'applicationId?': 'string.uuid',
  'loginId?': 'string',
  'loginIdTypes?': 'string[]',
  'loginStrategy?': PasswordlessStrategySchema,
  'state?': type({ '[string]': type({}) }),
}).describe('')

export type PasswordlessStartRequest = typeof PasswordlessStartRequestSchema.infer

export const PasswordlessStartResponseSchema = type({
  'code?': 'string',
  'oneTimeCode?': 'string',
}).describe('')

export type PasswordlessStartResponse = typeof PasswordlessStartResponseSchema.infer

export const PendingResponseSchema = type({ 'users?': type(UserSchema).array() }).describe('')

export type PendingResponse = typeof PendingResponseSchema.infer

export const PhoneUnverifiedOptionsSchema = type({
  'allowPhoneNumberChangeWhenGated?': 'boolean',
  'behavior?': UnverifiedBehaviorSchema,
}).describe('Configuration for unverified phone number identities.')

export type PhoneUnverifiedOptions = typeof PhoneUnverifiedOptionsSchema.infer

export const TokenExchangePolicyDecisionSchema = type("'ALLOW' | 'DENY' | 'ERROR'").describe(
  'The decision returned by the policy engine.',
)

export type TokenExchangePolicyDecision = typeof TokenExchangePolicyDecisionSchema.infer

export const TokenExchangePolicyEngineSchema = type("'ENTITY' | 'LAMBDA'").describe(
  'The policy engine used to authorize an RFC 8693 token exchange request.',
)

export type TokenExchangePolicyEngine = typeof TokenExchangePolicyEngineSchema.infer

export const PolicyInfoSchema = type({
  'decision?': TokenExchangePolicyDecisionSchema,
  'decisionDurationMs?': 'number.integer',
  'engine?': TokenExchangePolicyEngineSchema,
}).describe('Nested structure for policy evaluation information in the webhook payload.')

export type PolicyInfo = typeof PolicyInfoSchema.infer

export const PolicyLambdaContextSchema = type({ 'tenantId?': 'string.uuid' }).describe(
  'Immutable context provided to a Token Exchange Policy Lambda.',
)

export type PolicyLambdaContext = typeof PolicyLambdaContextSchema.infer

export const SubjectTokenValidationStatusSchema = type(
  "'AUTHORITATIVE' | 'BEST_EFFORT' | 'FAILED'",
).describe(
  'How much confidence we have in the validation of the subject token that was presented. These values are specified by the ARC and are  stored by name, so they may not be renamed without a migration.',
)

export type SubjectTokenValidationStatus = typeof SubjectTokenValidationStatusSchema.infer

export const PolicyLambdaExchangeSchema = type({
  'clientId?': 'string',
  'requestedAudiencesAndResources?': 'string[]',
  'requestedScopes?': 'string[]',
  'subjectTokenClaims?': type({ '[string]': type({}) }),
  'subjectTokenValidationStatus?': SubjectTokenValidationStatusSchema,
}).describe('Immutable request data provided to a Token Exchange Policy Lambda.')

export type PolicyLambdaExchange = typeof PolicyLambdaExchangeSchema.infer

export const PolicyLambdaResultSchema = type({
  'decision?': TokenExchangePolicyDecisionSchema,
  'denial?': DenialSchema,
  'granted?': GrantedSchema,
}).describe('Mutable decision written by a Token Exchange Policy Lambda.')

export type PolicyLambdaResult = typeof PolicyLambdaResultSchema.infer

export const PreviewMessageTemplateRequestSchema = type({
  'locale?': LocaleSchema,
  'messageTemplate?': MessageTemplateSchema,
}).describe('')

export type PreviewMessageTemplateRequest = typeof PreviewMessageTemplateRequestSchema.infer

export const SMSMessageSchema = type({
  'code?': 'string',
  'phoneNumber?': 'string',
  'textMessage?': 'string',
  'userId?': 'string.uuid',
}).describe('')

export type SMSMessage = typeof SMSMessageSchema.infer

export const PreviewMessageTemplateResponseSchema = type({
  'errors?': ErrorsSchema,
  'message?': SMSMessageSchema,
  'previewMessage?': 'string',
}).describe('')

export type PreviewMessageTemplateResponse = typeof PreviewMessageTemplateResponseSchema.infer

export const PreviewRequestSchema = type({
  'emailTemplate?': EmailTemplateSchema,
  'locale?': LocaleSchema,
}).describe('')

export type PreviewRequest = typeof PreviewRequestSchema.infer

export const PreviewResponseSchema = type({
  'email?': EmailSchema,
  'errors?': ErrorsSchema,
}).describe('')

export type PreviewResponse = typeof PreviewResponseSchema.infer

export const PublicKeyCredentialTypeSchema = type("'publicKey'").describe(
  'Defines valid credential types. This is an extension point in the WebAuthn spec. The only defined value at this time is "public-key"',
)

export type PublicKeyCredentialType = typeof PublicKeyCredentialTypeSchema.infer

export const PublicKeyCredentialDescriptorSchema = type({
  'id?': 'string',
  'transports?': 'string[]',
  'type?': PublicKeyCredentialTypeSchema,
}).describe(
  'Contains attributes for the Relying Party to refer to an existing public key credential as an input parameter.',
)

export type PublicKeyCredentialDescriptor = typeof PublicKeyCredentialDescriptorSchema.infer

export const WebAuthnRegistrationExtensionOptionsSchema = type({
  'credProps?': 'boolean',
}).describe('Options to request extensions during credential registration')

export type WebAuthnRegistrationExtensionOptions =
  typeof WebAuthnRegistrationExtensionOptionsSchema.infer

export const PublicKeyCredentialParametersSchema = type({
  'alg?': CoseAlgorithmIdentifierSchema,
  'type?': PublicKeyCredentialTypeSchema,
}).describe('Supply information on credential type and algorithm to the <i>authenticator<i>.')

export type PublicKeyCredentialParameters = typeof PublicKeyCredentialParametersSchema.infer

export const PublicKeyCredentialRelyingPartyEntitySchema = type({
  'id?': 'string',
  'name?': 'string',
}).describe('Supply additional information about the Relying Party when creating a new credential')

export type PublicKeyCredentialRelyingPartyEntity =
  typeof PublicKeyCredentialRelyingPartyEntitySchema.infer

export const PublicKeyCredentialUserEntitySchema = type({
  'displayName?': 'string',
  'id?': 'string',
  'name?': 'string',
}).describe('Supply additional information about the user account when creating a new credential')

export type PublicKeyCredentialUserEntity = typeof PublicKeyCredentialUserEntitySchema.infer

export const PublicKeyCredentialCreationOptionsSchema = type({
  'attestation?': AttestationConveyancePreferenceSchema,
  'authenticatorSelection?': AuthenticatorSelectionCriteriaSchema,
  'challenge?': 'string',
  'excludeCredentials?': type(PublicKeyCredentialDescriptorSchema).array(),
  'extensions?': WebAuthnRegistrationExtensionOptionsSchema,
  'pubKeyCredParams?': type(PublicKeyCredentialParametersSchema).array(),
  'rp?': PublicKeyCredentialRelyingPartyEntitySchema,
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': PublicKeyCredentialUserEntitySchema,
}).describe('Allows the Relying Party to specify desired attributes of a new credential.')

export type PublicKeyCredentialCreationOptions =
  typeof PublicKeyCredentialCreationOptionsSchema.infer

export const PublicKeyCredentialEntitySchema = type({ 'name?': 'string' }).describe(
  'Describes a user account or WebAuthn Relying Party associated with a public key credential',
)

export type PublicKeyCredentialEntity = typeof PublicKeyCredentialEntitySchema.infer

export const PublicKeyCredentialRequestOptionsSchema = type({
  'allowCredentials?': type(PublicKeyCredentialDescriptorSchema).array(),
  'challenge?': 'string',
  'rpId?': 'string',
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userVerification?': UserVerificationRequirementSchema,
}).describe('Provides the <i>authenticator<i> with the data it needs to generate an assertion.')

export type PublicKeyCredentialRequestOptions = typeof PublicKeyCredentialRequestOptionsSchema.infer

export const PublicKeyResponseSchema = type({
  'publicKey?': 'string',
  'publicKeys?': type({ '[string]': 'string' }),
}).describe('JWT Public Key Response Object')

export type PublicKeyResponse = typeof PublicKeyResponseSchema.infer

export const RateLimitedRequestConfigurationSchema = type({
  'limit?': 'number.integer',
  'timePeriodInSeconds?': 'number.integer',
  'enabled?': 'boolean',
}).describe('')

export type RateLimitedRequestConfiguration = typeof RateLimitedRequestConfigurationSchema.infer

export const RawLoginSchema = type({
  'applicationId?': 'string.uuid',
  'instant?': ZonedDateTimeSchema,
  'ipAddress?': 'string',
  'userId?': 'string.uuid',
}).describe('Raw login information for each time a user logs into an application.')

export type RawLogin = typeof RawLoginSchema.infer

export const ReactorFeatureStatusSchema = type(
  "'ACTIVE' | 'DISCONNECTED' | 'PENDING' | 'DISABLED' | 'UNKNOWN'",
).describe('')

export type ReactorFeatureStatus = typeof ReactorFeatureStatusSchema.infer

export const ReactorMetricsSchema = type({
  'breachedPasswordMetrics?': type({ '[string]': BreachedPasswordTenantMetricSchema }),
  'mfaMetrics?': type({ '[string]': MFATenantMetricSchema }),
}).describe('')

export type ReactorMetrics = typeof ReactorMetricsSchema.infer

export const ReactorMetricsResponseSchema = type({ 'metrics?': ReactorMetricsSchema }).describe('')

export type ReactorMetricsResponse = typeof ReactorMetricsResponseSchema.infer

export const ReactorRequestSchema = type({ 'license?': 'string', 'licenseId?': 'string' }).describe(
  'Request for managing FusionAuth Reactor and licenses.',
)

export type ReactorRequest = typeof ReactorRequestSchema.infer

export const ReactorStatusSchema = type({
  'advancedIdentityProviders?': ReactorFeatureStatusSchema,
  'advancedLambdas?': ReactorFeatureStatusSchema,
  'advancedMultiFactorAuthentication?': ReactorFeatureStatusSchema,
  'advancedOAuthScopes?': ReactorFeatureStatusSchema,
  'advancedOAuthScopesCustomScopes?': ReactorFeatureStatusSchema,
  'advancedOAuthScopesThirdPartyApplications?': ReactorFeatureStatusSchema,
  'advancedRegistration?': ReactorFeatureStatusSchema,
  'applicationMultiFactorAuthentication?': ReactorFeatureStatusSchema,
  'applicationThemes?': ReactorFeatureStatusSchema,
  'breachedPasswordDetection?': ReactorFeatureStatusSchema,
  'cimd?': ReactorFeatureStatusSchema,
  'clientRiskConfiguration?': ReactorFeatureStatusSchema,
  'connectors?': ReactorFeatureStatusSchema,
  'dPoP?': ReactorFeatureStatusSchema,
  'entityManagement?': ReactorFeatureStatusSchema,
  'expiration?': LocalDateSchema,
  'imfaWebhooks?': ReactorFeatureStatusSchema,
  'intelligentMFA?': ReactorFeatureStatusSchema,
  'ipGeoLocation?': ReactorFeatureStatusSchema,
  'ipReputation?': ReactorFeatureStatusSchema,
  'legacyAdapter?': ReactorFeatureStatusSchema,
  'licenseAttributes?': type({ '[string]': 'string' }),
  'licensed?': 'boolean',
  'multiFactorLambdas?': ReactorFeatureStatusSchema,
  'scimServer?': ReactorFeatureStatusSchema,
  'tenantManagerApplication?': ReactorFeatureStatusSchema,
  'threatDetection?': ReactorFeatureStatusSchema,
  'tokenExchange?': ReactorFeatureStatusSchema,
  'universalApplication?': ReactorFeatureStatusSchema,
  'userAgentReputation?': ReactorFeatureStatusSchema,
  'webAuthn?': ReactorFeatureStatusSchema,
  'webAuthnPlatformAuthenticators?': ReactorFeatureStatusSchema,
  'webAuthnRoamingAuthenticators?': ReactorFeatureStatusSchema,
}).describe('')

export type ReactorStatus = typeof ReactorStatusSchema.infer

export const ReactorResponseSchema = type({ 'status?': ReactorStatusSchema }).describe('')

export type ReactorResponse = typeof ReactorResponseSchema.infer

export const RecentLoginResponseSchema = type({
  'logins?': type(DisplayableRawLoginSchema).array(),
}).describe('Response for the user login report.')

export type RecentLoginResponse = typeof RecentLoginResponseSchema.infer

export const RefreshRequestSchema = type({
  'refreshToken?': 'string',
  'timeToLiveInSeconds?': 'number.integer',
  'token?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type RefreshRequest = typeof RefreshRequestSchema.infer

export const RefreshResponseSchema = type({}).describe('')

export type RefreshResponse = typeof RefreshResponseSchema.infer

export const RefreshTokenAccessTokenRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'grant_type?': 'string',
  'refresh_token?': 'string',
  'scope?': 'string',
  'tenantId?': 'string.uuid',
  'user_code?': 'string',
}).describe('The request object to exchange a Refresh Token for an Access Token.')

export type RefreshTokenAccessTokenRequest = typeof RefreshTokenAccessTokenRequestSchema.infer

export const RefreshTokenImportRequestSchema = type({
  'refreshTokens?': type(RefreshTokenSchema).array(),
  'validateDbConstraints?': 'boolean',
}).describe('Refresh Token Import request.')

export type RefreshTokenImportRequest = typeof RefreshTokenImportRequestSchema.infer

export const RefreshTokenResponseSchema = type({
  'refreshToken?': RefreshTokenSchema,
  'refreshTokens?': type(RefreshTokenSchema).array(),
}).describe('API response for retrieving Refresh Tokens')

export type RefreshTokenResponse = typeof RefreshTokenResponseSchema.infer

export const RefreshTokenRevokeRequestSchema = type({
  'applicationId?': 'string.uuid',
  'token?': 'string',
  'userId?': 'string.uuid',
  'eventInfo?': EventInfoSchema,
}).describe(
  'Request for the Refresh Token API to revoke a refresh token rather than using the URL parameters.',
)

export type RefreshTokenRevokeRequest = typeof RefreshTokenRevokeRequestSchema.infer

export const RegistrationDeleteRequestSchema = type({ 'eventInfo?': EventInfoSchema }).describe(
  'Registration delete API request object.',
)

export type RegistrationDeleteRequest = typeof RegistrationDeleteRequestSchema.infer

export const RegistrationReportResponseSchema = type({
  'hourlyCounts?': type(CountSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Response for the registration report.')

export type RegistrationReportResponse = typeof RegistrationReportResponseSchema.infer

export const SendSetPasswordIdentityTypeSchema = type("'email' | 'phone' | 'doNotSend'").describe(
  'Used to indicate which identity type a password "request" might go to. It could be  used for send set passwords or send password resets.',
)

export type SendSetPasswordIdentityType = typeof SendSetPasswordIdentityTypeSchema.infer

export const RegistrationRequestSchema = type({
  'disableDomainBlock?': 'boolean',
  'generateAuthenticationToken?': 'boolean',
  'registration?': UserRegistrationSchema,
  'sendSetPasswordEmail?': 'boolean',
  'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
  'skipRegistrationVerification?': 'boolean',
  'skipVerification?': 'boolean',
  'user?': UserSchema,
  'verificationIds?': 'string[]',
  'eventInfo?': EventInfoSchema,
}).describe('Registration API request object.')

export type RegistrationRequest = typeof RegistrationRequestSchema.infer

export const VerificationIdSchema = type({
  'id?': 'string',
  'oneTimeCode?': 'string',
  'type?': IdentityTypeSchema,
  'value?': 'string',
})

export type VerificationId = typeof VerificationIdSchema.infer

export const RegistrationResponseSchema = type({
  'refreshToken?': 'string',
  'refreshTokenId?': 'string.uuid',
  'registration?': UserRegistrationSchema,
  'registrationVerificationId?': 'string',
  'registrationVerificationOneTimeCode?': 'string',
  'token?': 'string',
  'tokenExpirationInstant?': ZonedDateTimeSchema,
  'user?': UserSchema,
  'verificationIds?': type(VerificationIdSchema).array(),
}).describe('Registration API request object.')

export type RegistrationResponse = typeof RegistrationResponseSchema.infer

export const ReindexRequestSchema = type({ 'index?': 'string' }).describe('Reindex API request')

export type ReindexRequest = typeof ReindexRequestSchema.infer

export const ReloadRequestSchema = type({ 'names?': 'string[]' }).describe('')

export type ReloadRequest = typeof ReloadRequestSchema.infer

export const RequiredLambdaResultSchema = type({
  'required?': 'boolean',
  'sendSuspiciousLoginEvent?': 'boolean',
}).describe("Represents the inbound lambda parameter 'result' for MFA Required lambdas.")

export type RequiredLambdaResult = typeof RequiredLambdaResultSchema.infer

export const RequiresCORSConfigurationSchema = type({}).describe(
  'Interface describing the need for CORS configuration.',
)

export type RequiresCORSConfiguration = typeof RequiresCORSConfigurationSchema.infer

export const RetrieveUserCodeRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'tenantId?': 'string.uuid',
  'user_code?': 'string',
}).describe(
  'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant.',
)

export type RetrieveUserCodeRequest = typeof RetrieveUserCodeRequestSchema.infer

export const RetrieveUserCodeUsingAPIKeyRequestSchema = type({
  'tenantId?': 'string.uuid',
  'user_code?': 'string',
}).describe(
  'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant using an API key',
)

export type RetrieveUserCodeUsingAPIKeyRequest =
  typeof RetrieveUserCodeUsingAPIKeyRequestSchema.infer

export const SAMLv2ApplicationConfigurationSchema = type({
  'buttonImageURL?': 'string.url',
  'buttonText?': 'string',
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type SAMLv2ApplicationConfiguration = typeof SAMLv2ApplicationConfigurationSchema.infer

export const SAMLv2IdPInitiatedApplicationConfigurationSchema = type({
  'data?': type({ '[string]': type({}) }),
  'createRegistration?': 'boolean',
}).describe('')

export type SAMLv2IdPInitiatedApplicationConfiguration =
  typeof SAMLv2IdPInitiatedApplicationConfigurationSchema.infer

export const SMSMessageTemplateSchema = type({
  'defaultTemplate?': 'string',
  'localizedTemplates?': LocalizedStringsSchema,
  'data?': type({ '[string]': type({}) }),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': MessageTypeSchema,
}).describe('')

export type SMSMessageTemplate = typeof SMSMessageTemplateSchema.infer

export const UserSearchCriteriaSchema = type({
  'accurateTotal?': 'boolean',
  'ids?': 'string.uuid[]',
  'nextResults?': 'string',
  'query?': 'string',
  'queryString?': 'string',
  'sortFields?': type(SortFieldSchema).array(),
}).describe(
  'This class is the user query. It provides a build pattern as well as public fields for use on forms and in actions.',
)

export type UserSearchCriteria = typeof UserSearchCriteriaSchema.infer

export const SearchRequestSchema = type({
  'search?': UserSearchCriteriaSchema,
  'expand?': 'string[]',
}).describe('Search API request.')

export type SearchRequest = typeof SearchRequestSchema.infer

export const SearchResponseSchema = type({
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nextResults?': 'string',
  'users?': type(UserSchema).array(),
  'expandable?': 'string[]',
}).describe('Search API response.')

export type SearchResponse = typeof SearchResponseSchema.infer

export const SearchResultsSchema = type({
  'nextResults?': 'string',
  'results?': type(type({})).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalEqualToActual?': 'boolean',
}).describe('Search results.')

export type SearchResults = typeof SearchResultsSchema.infer

export const SecretResponseSchema = type({
  'secret?': 'string',
  'secretBase32Encoded?': 'string',
}).describe('')

export type SecretResponse = typeof SecretResponseSchema.infer

export const SecureIdentitySchema = type({
  'identities?': type(UserIdentitySchema).array(),
  'breachedPasswordLastCheckedInstant?': ZonedDateTimeSchema,
  'breachedPasswordStatus?': BreachedPasswordStatusSchema,
  'connectorId?': 'string.uuid',
  'encryptionScheme?': 'string',
  'factor?': 'number.integer',
  'id?': 'string.uuid',
  'lastLoginInstant?': ZonedDateTimeSchema,
  'password?': 'string',
  'passwordChangeReason?': ChangePasswordReasonSchema,
  'passwordChangeRequired?': 'boolean',
  'passwordLastUpdateInstant?': ZonedDateTimeSchema,
  'salt?': 'string',
  'uniqueUsername?': 'string',
  'username?': 'string',
  'usernameStatus?': ContentStatusSchema,
  'verified?': 'boolean',
  'verifiedInstant?': ZonedDateTimeSchema,
}).describe('')

export type SecureIdentity = typeof SecureIdentitySchema.infer

export const SendRequestSchema = type({
  'applicationId?': 'string.uuid',
  'bccAddresses?': 'string[]',
  'ccAddresses?': 'string[]',
  'preferredLanguages?': type(LocaleSchema).array(),
  'requestData?': type({ '[string]': type({}) }),
  'toAddresses?': type(EmailAddressSchema).array(),
  'userIds?': 'string.uuid[]',
}).describe('')

export type SendRequest = typeof SendRequestSchema.infer

export const SendResponseSchema = type({
  'anonymousResults?': type({ '[string]': EmailTemplateErrorsSchema }),
  'results?': type({ '[string]': EmailTemplateErrorsSchema }),
}).describe('')

export type SendResponse = typeof SendResponseSchema.infer

export const SimpleThemeVariablesSchema = type({
  'alertBackgroundColor?': 'string',
  'alertFontColor?': 'string',
  'backgroundImageURL?': 'string.url',
  'backgroundSize?': 'string',
  'borderRadius?': 'string',
  'deleteButtonColor?': 'string',
  'deleteButtonFocusColor?': 'string',
  'deleteButtonTextColor?': 'string',
  'deleteButtonTextFocusColor?': 'string',
  'errorFontColor?': 'string',
  'errorIconColor?': 'string',
  'favicons?': type(FaviconSchema).array(),
  'fontColor?': 'string',
  'fontFamily?': 'string',
  'footerDisplay?': 'boolean',
  'iconBackgroundColor?': 'string',
  'iconColor?': 'string',
  'infoIconColor?': 'string',
  'inputBackgroundColor?': 'string',
  'inputIconColor?': 'string',
  'inputTextColor?': 'string',
  'linkTextColor?': 'string',
  'linkTextFocusColor?': 'string',
  'logoImageSize?': 'string',
  'logoImageURL?': 'string.url',
  'monoFontColor?': 'string',
  'monoFontFamily?': 'string',
  'pageBackgroundColor?': 'string',
  'panelBackgroundColor?': 'string',
  'primaryButtonColor?': 'string',
  'primaryButtonFocusColor?': 'string',
  'primaryButtonTextColor?': 'string',
  'primaryButtonTextFocusColor?': 'string',
}).describe('Theme object for values used in the css variables for simple themes.')

export type SimpleThemeVariables = typeof SimpleThemeVariablesSchema.infer

export const StatusResponseSchema = type({}).describe('The public Status API response')

export type StatusResponse = typeof StatusResponseSchema.infer

export const SubjectTokenInfoSchema = type({
  'iss?': 'string',
  'jti?': 'string',
  'sub?': 'string',
  'type?': 'string',
  'validationStatus?': SubjectTokenValidationStatusSchema,
}).describe('Nested structure for subject token information in the webhook payload.')

export type SubjectTokenInfo = typeof SubjectTokenInfoSchema.infer

export const SupportsPostBindingsSchema = type({}).describe(
  'Helper interface that indicates an identity provider can be federated to using the HTTP POST method.',
)

export type SupportsPostBindings = typeof SupportsPostBindingsSchema.infer

export const TokenExchangeAuditLogConfigurationSchema = type({
  'numberOfDaysToRetain?': 'number.integer',
}).describe(
  'The system configuration for token exchange audit log data.  <p>  Deleting these entries is mandatory, so this configuration intentionally has no enabled flag. Token exchange volume can be high enough  that retaining entries indefinitely would grow the database without bound. Longer retention is served by ingesting the token exchange  webhooks into external storage.',
)

export type TokenExchangeAuditLogConfiguration =
  typeof TokenExchangeAuditLogConfigurationSchema.infer

export const SystemTrustedProxyConfigurationPolicySchema = type(
  "'All' | 'OnlyConfigured'",
).describe('')

export type SystemTrustedProxyConfigurationPolicy =
  typeof SystemTrustedProxyConfigurationPolicySchema.infer

export const SystemTrustedProxyConfigurationSchema = type({
  'trustPolicy?': SystemTrustedProxyConfigurationPolicySchema,
  'trusted?': 'string[]',
}).describe('')

export type SystemTrustedProxyConfiguration = typeof SystemTrustedProxyConfigurationSchema.infer

export const UIConfigurationSchema = type({
  'headerColor?': 'string',
  'logoURL?': 'string',
  'menuFontColor?': 'string',
})

export type UIConfiguration = typeof UIConfigurationSchema.infer

export const UsageDataConfigurationSchema = type({
  'numberOfDaysToRetain?': 'number.integer',
  'enabled?': 'boolean',
}).describe('Config for Usage Data  Stats')

export type UsageDataConfiguration = typeof UsageDataConfigurationSchema.infer

export const WebhookEventLogConfigurationSchema = type({
  'delete?': DeleteConfigurationSchema,
  'enabled?': 'boolean',
}).describe('The system configuration for Webhook Event Log data.')

export type WebhookEventLogConfiguration = typeof WebhookEventLogConfigurationSchema.infer

export const SystemConfigurationSchema = type({
  'auditLogConfiguration?': AuditLogConfigurationSchema,
  'corsConfiguration?': CORSConfigurationSchema,
  'data?': type({ '[string]': type({}) }),
  'eventLogConfiguration?': EventLogConfigurationSchema,
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'loginRecordConfiguration?': LoginRecordConfigurationSchema,
  'reportTimezone?': ZoneIdSchema,
  'tokenExchangeAuditLogConfiguration?': TokenExchangeAuditLogConfigurationSchema,
  'trustedProxyConfiguration?': SystemTrustedProxyConfigurationSchema,
  'uiConfiguration?': UIConfigurationSchema,
  'usageDataConfiguration?': UsageDataConfigurationSchema,
  'webhookEventLogConfiguration?': WebhookEventLogConfigurationSchema,
}).describe('')

export type SystemConfiguration = typeof SystemConfigurationSchema.infer

export const SystemConfigurationRequestSchema = type({
  'systemConfiguration?': SystemConfigurationSchema,
}).describe('Request for the system configuration API.')

export type SystemConfigurationRequest = typeof SystemConfigurationRequestSchema.infer

export const SystemConfigurationResponseSchema = type({
  'systemConfiguration?': SystemConfigurationSchema,
}).describe('Response for the system configuration API.')

export type SystemConfigurationResponse = typeof SystemConfigurationResponseSchema.infer

export const SystemLogsExportRequestSchema = type({
  'includeArchived?': 'boolean',
  'lastNBytes?': 'number.integer',
  'dateTimeSecondsFormat?': 'string',
  'zoneId?': ZoneIdSchema,
}).describe('')

export type SystemLogsExportRequest = typeof SystemLogsExportRequestSchema.infer

export const TemplatesSchema = type({
  'accountEdit?': 'string',
  'accountIndex?': 'string',
  'accountTwoFactorDisable?': 'string',
  'accountTwoFactorEdit?': 'string',
  'accountTwoFactorEnable?': 'string',
  'accountTwoFactorIndex?': 'string',
  'accountWebAuthnAdd?': 'string',
  'accountWebAuthnDelete?': 'string',
  'accountWebAuthnIndex?': 'string',
  'confirmationRequired?': 'string',
  'emailComplete?': 'string',
  'emailSent?': 'string',
  'emailVerificationRequired?': 'string',
  'emailVerify?': 'string',
  'helpers?': 'string',
  'index?': 'string',
  'oauth2Authorize?': 'string',
  'oauth2AuthorizedNotRegistered?': 'string',
  'oauth2ChildRegistrationNotAllowed?': 'string',
  'oauth2ChildRegistrationNotAllowedComplete?': 'string',
  'oauth2CompleteRegistration?': 'string',
  'oauth2Consent?': 'string',
  'oauth2Device?': 'string',
  'oauth2DeviceComplete?': 'string',
  'oauth2Error?': 'string',
  'oauth2Logout?': 'string',
  'oauth2Passwordless?': 'string',
  'oauth2Register?': 'string',
  'oauth2StartIdPLink?': 'string',
  'oauth2TwoFactor?': 'string',
  'oauth2TwoFactorEnable?': 'string',
  'oauth2TwoFactorEnableComplete?': 'string',
  'oauth2TwoFactorMethods?': 'string',
  'oauth2Wait?': 'string',
  'oauth2WebAuthn?': 'string',
  'oauth2WebAuthnReauth?': 'string',
  'oauth2WebAuthnReauthEnable?': 'string',
  'passwordChange?': 'string',
  'passwordComplete?': 'string',
  'passwordForgot?': 'string',
  'passwordSent?': 'string',
  'phoneComplete?': 'string',
  'phoneSent?': 'string',
  'phoneVerificationRequired?': 'string',
  'phoneVerify?': 'string',
  'registrationComplete?': 'string',
  'registrationSent?': 'string',
  'registrationVerificationRequired?': 'string',
  'registrationVerify?': 'string',
  'samlv2Logout?': 'string',
  'unauthorized?': 'string',
  'emailSend?': 'string',
  'registrationSend?': 'string',
})

export type Templates = typeof TemplatesSchema.infer

export const TenantAccessControlConfigurationSchema = type({
  'uiIPAccessControlListId?': 'string.uuid',
}).describe('')

export type TenantAccessControlConfiguration = typeof TenantAccessControlConfigurationSchema.infer

export const TenantCaptchaConfigurationSchema = type({
  'captchaMethod?': CaptchaMethodSchema,
  'secretKey?': 'string',
  'siteKey?': 'string',
  'threshold?': 'number',
  'enabled?': 'boolean',
}).describe('')

export type TenantCaptchaConfiguration = typeof TenantCaptchaConfigurationSchema.infer

export const TenantFormConfigurationSchema = type({ 'adminUserFormId?': 'string.uuid' }).describe(
  '',
)

export type TenantFormConfiguration = typeof TenantFormConfigurationSchema.infer

export const TenantLambdaConfigurationSchema = type({
  'loginValidationId?': 'string.uuid',
  'multiFactorRequirementId?': 'string.uuid',
  'scimEnterpriseUserRequestConverterId?': 'string.uuid',
  'scimEnterpriseUserResponseConverterId?': 'string.uuid',
  'scimGroupRequestConverterId?': 'string.uuid',
  'scimGroupResponseConverterId?': 'string.uuid',
  'scimUserRequestConverterId?': 'string.uuid',
  'scimUserResponseConverterId?': 'string.uuid',
}).describe('')

export type TenantLambdaConfiguration = typeof TenantLambdaConfigurationSchema.infer

export const TenantLoginConfigurationSchema = type({
  'requireAuthentication?': 'boolean',
}).describe('')

export type TenantLoginConfiguration = typeof TenantLoginConfigurationSchema.infer

export const TenantMultiFactorConfigurationSchema = type({
  'authenticator?': MultiFactorAuthenticatorMethodSchema,
  'debug?': 'boolean',
  'email?': MultiFactorEmailMethodSchema,
  'loginPolicy?': MultiFactorLoginPolicySchema,
  'sms?': MultiFactorSMSMethodSchema,
  'voice?': MultiFactorVoiceMethodSchema,
}).describe('')

export type TenantMultiFactorConfiguration = typeof TenantMultiFactorConfigurationSchema.infer

export const TenantOAuth2ConfigurationSchema = type({
  'clientCredentialsAccessTokenPopulateLambdaId?': 'string.uuid',
})

export type TenantOAuth2Configuration = typeof TenantOAuth2ConfigurationSchema.infer

export const TenantPhoneConfigurationSchema = type({
  'adminTwoFactorMethodRemoveTemplateId?': 'string.uuid',
  'forgotPasswordTemplateId?': 'string.uuid',
  'identityUpdateTemplateId?': 'string.uuid',
  'implicitPhoneVerificationAllowed?': 'boolean',
  'loginIdInUseOnCreateTemplateId?': 'string.uuid',
  'loginIdInUseOnUpdateTemplateId?': 'string.uuid',
  'loginNewDeviceTemplateId?': 'string.uuid',
  'loginSuspiciousTemplateId?': 'string.uuid',
  'messengerId?': 'string.uuid',
  'passwordResetSuccessTemplateId?': 'string.uuid',
  'passwordUpdateTemplateId?': 'string.uuid',
  'passwordlessTemplateId?': 'string.uuid',
  'setPasswordTemplateId?': 'string.uuid',
  'twoFactorMethodAddTemplateId?': 'string.uuid',
  'twoFactorMethodRemoveTemplateId?': 'string.uuid',
  'unverified?': PhoneUnverifiedOptionsSchema,
  'verificationCompleteTemplateId?': 'string.uuid',
  'verificationStrategy?': VerificationStrategySchema,
  'verificationTemplateId?': 'string.uuid',
  'verifyPhoneNumber?': 'boolean',
}).describe('Hold tenant phone configuration for passwordless and verification cases.')

export type TenantPhoneConfiguration = typeof TenantPhoneConfigurationSchema.infer

export const TenantRateLimitConfigurationSchema = type({
  'cimdClientRegistration?': RateLimitedRequestConfigurationSchema,
  'failedLogin?': RateLimitedRequestConfigurationSchema,
  'forgotPassword?': RateLimitedRequestConfigurationSchema,
  'sendEmailVerification?': RateLimitedRequestConfigurationSchema,
  'sendPasswordless?': RateLimitedRequestConfigurationSchema,
  'sendPasswordlessPhone?': RateLimitedRequestConfigurationSchema,
  'sendPhoneVerification?': RateLimitedRequestConfigurationSchema,
  'sendRegistrationVerification?': RateLimitedRequestConfigurationSchema,
  'sendTwoFactor?': RateLimitedRequestConfigurationSchema,
}).describe('')

export type TenantRateLimitConfiguration = typeof TenantRateLimitConfigurationSchema.infer

export const TenantRegistrationConfigurationSchema = type({
  'blockedDomains?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
}).describe('')

export type TenantRegistrationConfiguration = typeof TenantRegistrationConfigurationSchema.infer

export const TenantSCIMServerConfigurationSchema = type({
  'clientEntityTypeId?': 'string.uuid',
  'schemas?': type({ '[string]': type({}) }),
  'serverEntityTypeId?': 'string.uuid',
  'enabled?': 'boolean',
}).describe('')

export type TenantSCIMServerConfiguration = typeof TenantSCIMServerConfigurationSchema.infer

export const TenantSSOConfigurationSchema = type({
  'allowAccessTokenBootstrap?': 'boolean',
  'deviceTrustTimeToLiveInSeconds?': 'number.integer',
}).describe('')

export type TenantSSOConfiguration = typeof TenantSSOConfigurationSchema.infer

export const TenantTokenExchangeConfigurationSchema = type({
  'allowedIssuers?': 'string[]',
  'debug?': 'boolean',
  'maxClaimDepth?': 'number.integer',
  'policyEngine?': TokenExchangePolicyEngineSchema,
  'policyEngineLambdaId?': 'string.uuid',
  'populateLambdaId?': 'string.uuid',
  'enabled?': 'boolean',
}).describe('Tenant level configuration for RFC 8693 token exchange.')

export type TenantTokenExchangeConfiguration = typeof TenantTokenExchangeConfigurationSchema.infer

export const TenantUserDeletePolicySchema = type({
  'unverified?': TimeBasedDeletePolicySchema,
}).describe('A Tenant-level policy for deleting Users.')

export type TenantUserDeletePolicy = typeof TenantUserDeletePolicySchema.infer

export const UniqueUsernameStrategySchema = type("'Always' | 'OnCollision'")

export type UniqueUsernameStrategy = typeof UniqueUsernameStrategySchema.infer

export const UniqueUsernameConfigurationSchema = type({
  'numberOfDigits?': 'number.integer',
  'separator?': 'string',
  'strategy?': UniqueUsernameStrategySchema,
  'enabled?': 'boolean',
})

export type UniqueUsernameConfiguration = typeof UniqueUsernameConfigurationSchema.infer

export const TenantUsernameConfigurationSchema = type({
  'unique?': UniqueUsernameConfigurationSchema,
}).describe('')

export type TenantUsernameConfiguration = typeof TenantUsernameConfigurationSchema.infer

export const TenantWebAuthnWorkflowConfigurationSchema = type({
  'authenticatorAttachmentPreference?': AuthenticatorAttachmentPreferenceSchema,
  'userVerificationRequirement?': UserVerificationRequirementSchema,
  'enabled?': 'boolean',
}).describe('')

export type TenantWebAuthnWorkflowConfiguration =
  typeof TenantWebAuthnWorkflowConfigurationSchema.infer

export const TenantWebAuthnConfigurationSchema = type({
  'bootstrapWorkflow?': TenantWebAuthnWorkflowConfigurationSchema,
  'debug?': 'boolean',
  'reauthenticationWorkflow?': TenantWebAuthnWorkflowConfigurationSchema,
  'relyingPartyId?': 'string',
  'relyingPartyName?': 'string',
  'enabled?': 'boolean',
}).describe('Tenant-level configuration for WebAuthn')

export type TenantWebAuthnConfiguration = typeof TenantWebAuthnConfigurationSchema.infer

export const TenantSchema = type({
  'data?': type({ '[string]': type({}) }),
  'accessControlConfiguration?': TenantAccessControlConfigurationSchema,
  'baseURL?': 'string.url',
  'captchaConfiguration?': TenantCaptchaConfigurationSchema,
  'clientRiskConfiguration?': ClientRiskConfigurationSchema,
  'configured?': 'boolean',
  'connectorPolicies?': type(ConnectorPolicySchema).array(),
  'emailConfiguration?': EmailConfigurationSchema,
  'eventConfiguration?': EventConfigurationSchema,
  'externalIdentifierConfiguration?': ExternalIdentifierConfigurationSchema,
  'failedAuthenticationConfiguration?': FailedAuthenticationConfigurationSchema,
  'familyConfiguration?': FamilyConfigurationSchema,
  'formConfiguration?': TenantFormConfigurationSchema,
  'httpSessionMaxInactiveInterval?': 'number.integer',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'issuer?': 'string',
  'jwtConfiguration?': JWTConfigurationSchema,
  'lambdaConfiguration?': TenantLambdaConfigurationSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'loginConfiguration?': TenantLoginConfigurationSchema,
  'logoutURL?': 'string.url',
  'maximumPasswordAge?': MaximumPasswordAgeSchema,
  'minimumPasswordAge?': MinimumPasswordAgeSchema,
  'multiFactorConfiguration?': TenantMultiFactorConfigurationSchema,
  'name?': 'string',
  'oauthConfiguration?': TenantOAuth2ConfigurationSchema,
  'passwordEncryptionConfiguration?': PasswordEncryptionConfigurationSchema,
  'passwordValidationRules?': PasswordValidationRulesSchema,
  'phoneConfiguration?': TenantPhoneConfigurationSchema,
  'rateLimitConfiguration?': TenantRateLimitConfigurationSchema,
  'registrationConfiguration?': TenantRegistrationConfigurationSchema,
  'scimServerConfiguration?': TenantSCIMServerConfigurationSchema,
  'ssoConfiguration?': TenantSSOConfigurationSchema,
  'state?': ObjectStateSchema,
  'themeId?': 'string.uuid',
  'tokenExchangeConfiguration?': TenantTokenExchangeConfigurationSchema,
  'userDeletePolicy?': TenantUserDeletePolicySchema,
  'usernameConfiguration?': TenantUsernameConfigurationSchema,
  'webAuthnConfiguration?': TenantWebAuthnConfigurationSchema,
}).describe('')

export type Tenant = typeof TenantSchema.infer

export const TenantDeleteRequestSchema = type({
  'async?': 'boolean',
  'eventInfo?': EventInfoSchema,
}).describe('Request for the Tenant API to delete a tenant rather than using the URL parameters.')

export type TenantDeleteRequest = typeof TenantDeleteRequestSchema.infer

export const TenantManagerApplicationConfigurationSchema = type({
  'applicationId?': 'string.uuid',
}).describe('Tenant Manager application configuration.')

export type TenantManagerApplicationConfiguration =
  typeof TenantManagerApplicationConfigurationSchema.infer

export const TenantManagerIdentityProviderTypeConfigurationSchema = type({
  'defaultAttributeMappings?': type({ '[string]': 'string' }),
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkingStrategy?': IdentityProviderLinkingStrategySchema,
  'type?': IdentityProviderTypeSchema,
  'enabled?': 'boolean',
}).describe('Configuration object for identity provider types allowed in Tenant Manager')

export type TenantManagerIdentityProviderTypeConfiguration =
  typeof TenantManagerIdentityProviderTypeConfigurationSchema.infer

export const TenantManagerConfigurationSchema = type({
  'applicationConfigurations?': type(TenantManagerApplicationConfigurationSchema).array(),
  'attributeFormId?': 'string.uuid',
  'brandName?': 'string',
  'identityProviderTypeConfigurations?': type({
    '[string]': TenantManagerIdentityProviderTypeConfigurationSchema,
  }),
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
}).describe('Configuration object for the Tenant Manager.')

export type TenantManagerConfiguration = typeof TenantManagerConfigurationSchema.infer

export const TenantManagerConfigurationRequestSchema = type({
  'tenantManagerConfiguration?': TenantManagerConfigurationSchema,
}).describe('The Tenant Manager configuration request object')

export type TenantManagerConfigurationRequest = typeof TenantManagerConfigurationRequestSchema.infer

export const TenantManagerConfigurationResponseSchema = type({
  'tenantManagerConfiguration?': TenantManagerConfigurationSchema,
}).describe('The Tenant Manager configuration response object')

export type TenantManagerConfigurationResponse =
  typeof TenantManagerConfigurationResponseSchema.infer

export const TenantManagerIdentityProviderTypeConfigurationRequestSchema = type({
  'typeConfiguration?': TenantManagerIdentityProviderTypeConfigurationSchema,
}).describe('The Tenant Manager IdP type configuration request object')

export type TenantManagerIdentityProviderTypeConfigurationRequest =
  typeof TenantManagerIdentityProviderTypeConfigurationRequestSchema.infer

export const TenantManagerIdentityProviderTypeConfigurationResponseSchema = type({
  'typeConfiguration?': TenantManagerIdentityProviderTypeConfigurationSchema,
}).describe('The Tenant Manager IdP type configuration response object')

export type TenantManagerIdentityProviderTypeConfigurationResponse =
  typeof TenantManagerIdentityProviderTypeConfigurationResponseSchema.infer

export const TenantRequestSchema = type({
  'sourceTenantId?': 'string.uuid',
  'tenant?': TenantSchema,
  'webhookIds?': 'string.uuid[]',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type TenantRequest = typeof TenantRequestSchema.infer

export const TenantResponseSchema = type({
  'tenant?': TenantSchema,
  'tenants?': type(TenantSchema).array(),
}).describe('')

export type TenantResponse = typeof TenantResponseSchema.infer

export const TenantSearchCriteriaSchema = type({
  'name?': 'string',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for Tenants')

export type TenantSearchCriteria = typeof TenantSearchCriteriaSchema.infer

export const TenantSearchRequestSchema = type({ 'search?': TenantSearchCriteriaSchema }).describe(
  'Search request for Tenants',
)

export type TenantSearchRequest = typeof TenantSearchRequestSchema.infer

export const TenantSearchResponseSchema = type({
  'tenants?': type(TenantSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Tenant search response')

export type TenantSearchResponse = typeof TenantSearchResponseSchema.infer

export const TenantUnverifiedConfigurationSchema = type({
  'email?': UnverifiedBehaviorSchema,
  'whenGated?': RegistrationUnverifiedOptionsSchema,
}).describe('')

export type TenantUnverifiedConfiguration = typeof TenantUnverifiedConfigurationSchema.infer

export const TenantableSchema = type({}).describe('')

export type Tenantable = typeof TenantableSchema.infer

export const TestEventSchema = type({
  'message?': 'string',
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('')

export type TestEvent = typeof TestEventSchema.infer

export const ThemeTypeSchema = type("'advanced' | 'simple'")

export type ThemeType = typeof ThemeTypeSchema.infer

export const ThemeSchema = type({
  'data?': type({ '[string]': type({}) }),
  'defaultMessages?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'localizedMessages?': LocalizedStringsSchema,
  'name?': 'string',
  'stylesheet?': 'string',
  'templates?': TemplatesSchema,
  'type?': ThemeTypeSchema,
  'variables?': SimpleThemeVariablesSchema,
}).describe('')

export type Theme = typeof ThemeSchema.infer

export const ThemeRequestSchema = type({
  'sourceThemeId?': 'string.uuid',
  'theme?': ThemeSchema,
}).describe('Theme API request object.')

export type ThemeRequest = typeof ThemeRequestSchema.infer

export const ThemeResponseSchema = type({
  'theme?': ThemeSchema,
  'themes?': type(ThemeSchema).array(),
}).describe('Theme API response object.')

export type ThemeResponse = typeof ThemeResponseSchema.infer

export const ThemeSearchCriteriaSchema = type({
  'name?': 'string',
  'type?': ThemeTypeSchema,
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for themes')

export type ThemeSearchCriteria = typeof ThemeSearchCriteriaSchema.infer

export const ThemeSearchRequestSchema = type({ 'search?': ThemeSearchCriteriaSchema }).describe(
  'Search request for Themes.',
)

export type ThemeSearchRequest = typeof ThemeSearchRequestSchema.infer

export const ThemeSearchResponseSchema = type({
  'themes?': type(ThemeSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Search response for Themes')

export type ThemeSearchResponse = typeof ThemeSearchResponseSchema.infer

export const TokenExchangeOutcomeSchema = type(
  "'CLIENT_AUTHENTICATION_FAILED' | 'CLIENT_DISALLOWED' | 'CLIENT_REQUEST_FAILURE' | 'DEPTH_EXCEEDED' | 'POLICY_DENIED' | 'POLICY_LAMBDA_ERROR' | 'POPULATE_LAMBDA_ERROR' | 'SUBJECT_TOKEN_INVALID' | 'SUCCESS' | 'TENANT_DISALLOWED' | 'WEBHOOK_FAILURE'",
).describe(
  'The terminal outcome of a token exchange attempt. Every failure stage gets a distinct value so a denial can be attributed to the stage  that rejected it.',
)

export type TokenExchangeOutcome = typeof TokenExchangeOutcomeSchema.infer

export const TokenExchangeAuditLogSchema = type({
  'actChain?': 'string',
  'delegationSemantics?': TokenExchangeDelegationSemanticsSchema,
  'eventId?': 'string.uuid',
  'exchangerClientId?': 'string.uuid',
  'grantedAudience?': 'string',
  'grantedScope?': 'string',
  'insertInstant?': ZonedDateTimeSchema,
  'intent?': 'string',
  'issuedTokenJti?': 'string',
  'outcome?': TokenExchangeOutcomeSchema,
  'policyDecision?': TokenExchangePolicyDecisionSchema,
  'policyDecisionDurationMs?': 'number.integer',
  'policyEngine?': TokenExchangePolicyEngineSchema,
  'requestedAudience?': 'string',
  'subjectTokenIss?': 'string',
  'subjectTokenJti?': 'string',
  'subjectTokenSub?': 'string',
  'subjectTokenType?': 'string',
  'subjectTokenValidationStatus?': SubjectTokenValidationStatusSchema,
  'tenantId?': 'string.uuid',
}).describe(
  'An audit record for a single token exchange attempt. Exactly one of these is written for every attempt, whether it succeeded or failed,  so this is the authoritative record of who exchanged what for what.',
)

export type TokenExchangeAuditLog = typeof TokenExchangeAuditLogSchema.infer

export const TokenExchangeAuditLogChainResponseSchema = type({
  'tokenExchangeAuditLogs?': type(TokenExchangeAuditLogSchema).array(),
}).describe('Token exchange audit log chain response.')

export type TokenExchangeAuditLogChainResponse =
  typeof TokenExchangeAuditLogChainResponseSchema.infer

export const TokenExchangeAuditLogSearchCriteriaSchema = type({
  'end?': ZonedDateTimeSchema,
  'exchangerClientId?': 'string.uuid',
  'outcome?': TokenExchangeOutcomeSchema,
  'start?': ZonedDateTimeSchema,
  'tenantId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe(
  'Search criteria for the token exchange audit log. Filterable on exactly {@code tenantId}, {@code exchangerClientId}, {@code outcome},  and an exchange instant range — no other fields, per the ARC decision to limit the index count on this table.',
)

export type TokenExchangeAuditLogSearchCriteria =
  typeof TokenExchangeAuditLogSearchCriteriaSchema.infer

export const TokenExchangeAuditLogSearchRequestSchema = type({
  'search?': TokenExchangeAuditLogSearchCriteriaSchema,
}).describe('Token exchange audit log search request.')

export type TokenExchangeAuditLogSearchRequest =
  typeof TokenExchangeAuditLogSearchRequestSchema.infer

export const TokenExchangeAuditLogSearchResponseSchema = type({
  'tokenExchangeAuditLogs?': type(TokenExchangeAuditLogSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Token exchange audit log search response.')

export type TokenExchangeAuditLogSearchResponse =
  typeof TokenExchangeAuditLogSearchResponseSchema.infer

export const TokenExchangeCompleteEventSchema = type({
  'actChain?': type({}),
  'exchangerClientId?': 'string.uuid',
  'intent?': 'string',
  'issuedToken?': IssuedTokenInfoSchema,
  'outcome?': TokenExchangeOutcomeSchema,
  'policy?': PolicyInfoSchema,
  'requestedAudience?': 'string[]',
  'subjectToken?': SubjectTokenInfoSchema,
}).describe(
  'Models the Token Exchange Complete event. This is a non-transactional variant of the token.exchange event.  Delivery failure does not block or fail the token exchange request.',
)

export type TokenExchangeCompleteEvent = typeof TokenExchangeCompleteEventSchema.infer

export const TokenExchangeEventSchema = type({
  'actChain?': type({}),
  'exchangerClientId?': 'string.uuid',
  'intent?': 'string',
  'issuedToken?': IssuedTokenInfoSchema,
  'outcome?': TokenExchangeOutcomeSchema,
  'policy?': PolicyInfoSchema,
  'requestedAudience?': 'string[]',
  'subjectToken?': SubjectTokenInfoSchema,
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe(
  'Models the Token Exchange event. This event fires for every token exchange attempt (success and failure).',
)

export type TokenExchangeEvent = typeof TokenExchangeEventSchema.infer

export const TotalsSchema = type({
  'logins?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'registrations?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalRegistrations?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Totals = typeof TotalsSchema.infer

export const TotalsReportResponseSchema = type({
  'applicationTotals?': type({ '[string]': TotalsSchema }),
  'globalRegistrations?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalGlobalRegistrations?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe(
  'The response from the total report. This report stores the total numbers for each application.',
)

export type TotalsReportResponse = typeof TotalsReportResponseSchema.infer

export const TwilioMessengerConfigurationSchema = type({
  'accountSID?': 'string',
  'authToken?': 'string',
  'fromPhoneNumber?': 'string',
  'messagingServiceSid?': 'string',
  'url?': 'string.url',
  'data?': type({ '[string]': type({}) }),
  'debug?': 'boolean',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'messageTypes?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'name?': 'string',
  'transport?': 'string',
  'type?': MessengerTypeSchema,
}).describe('')

export type TwilioMessengerConfiguration = typeof TwilioMessengerConfigurationSchema.infer

export const TwoFactorDisableRequestSchema = type({
  'applicationId?': 'string.uuid',
  'code?': 'string',
  'methodId?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type TwoFactorDisableRequest = typeof TwoFactorDisableRequestSchema.infer

export const TwoFactorEnableDisableSendRequestSchema = type({
  'email?': 'string',
  'method?': 'string',
  'methodId?': 'string',
  'mobilePhone?': 'string',
}).describe('')

export type TwoFactorEnableDisableSendRequest = typeof TwoFactorEnableDisableSendRequestSchema.infer

export const TwoFactorLoginRequestSchema = type({
  'code?': 'string',
  'trustComputer?': 'boolean',
  'twoFactorId?': 'string',
  'userId?': 'string.uuid',
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
}).describe('')

export type TwoFactorLoginRequest = typeof TwoFactorLoginRequestSchema.infer

export const TwoFactorRecoveryCodeResponseSchema = type({ 'recoveryCodes?': 'string[]' }).describe(
  '',
)

export type TwoFactorRecoveryCodeResponse = typeof TwoFactorRecoveryCodeResponseSchema.infer

export const TwoFactorRequestSchema = type({
  'applicationId?': 'string.uuid',
  'authenticatorId?': 'string',
  'code?': 'string',
  'email?': 'string',
  'method?': 'string',
  'mobilePhone?': 'string',
  'name?': 'string',
  'secret?': 'string',
  'secretBase32Encoded?': 'string',
  'twoFactorId?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type TwoFactorRequest = typeof TwoFactorRequestSchema.infer

export const TwoFactorResponseSchema = type({
  'code?': 'string',
  'recoveryCodes?': 'string[]',
}).describe('')

export type TwoFactorResponse = typeof TwoFactorResponseSchema.infer

export const TwoFactorSendRequestSchema = type({
  'applicationId?': 'string.uuid',
  'email?': 'string',
  'messageType?': MessageTypeSchema,
  'method?': 'string',
  'methodId?': 'string',
  'mobilePhone?': 'string',
  'userId?': 'string.uuid',
}).describe('')

export type TwoFactorSendRequest = typeof TwoFactorSendRequestSchema.infer

export const TwoFactorStartRequestSchema = type({
  'applicationId?': 'string.uuid',
  'code?': 'string',
  'loginId?': 'string',
  'loginIdTypes?': 'string[]',
  'state?': type({ '[string]': type({}) }),
  'trustChallenge?': 'string',
  'userId?': 'string.uuid',
}).describe('')

export type TwoFactorStartRequest = typeof TwoFactorStartRequestSchema.infer

export const TwoFactorStartResponseSchema = type({
  'code?': 'string',
  'methods?': type(TwoFactorMethodSchema).array(),
  'twoFactorId?': 'string',
}).describe('')

export type TwoFactorStartResponse = typeof TwoFactorStartResponseSchema.infer

export const TwoFactorStatusRequestSchema = type({
  'userId?': 'string.uuid',
  'accessToken?': 'string',
  'action?': MultiFactorActionSchema,
  'applicationId?': 'string.uuid',
  'twoFactorTrustId?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe(
  'Check the status of two-factor authentication for a user, with more options than on a GET request.',
)

export type TwoFactorStatusRequest = typeof TwoFactorStatusRequestSchema.infer

export const TwoFactorTrustSchema = type({
  'applicationId?': 'string.uuid',
  'expiration?': ZonedDateTimeSchema,
  'startInstant?': ZonedDateTimeSchema,
})

export type TwoFactorTrust = typeof TwoFactorTrustSchema.infer

export const TwoFactorStatusResponseSchema = type({
  'trusts?': type(TwoFactorTrustSchema).array(),
  'twoFactorTrustId?': 'string',
}).describe('')

export type TwoFactorStatusResponse = typeof TwoFactorStatusResponseSchema.infer

export const TwoFactorUpdateRequestSchema = type({
  'methodId?': 'string',
  'name?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('Request to update an existing two-factor method for a user.')

export type TwoFactorUpdateRequest = typeof TwoFactorUpdateRequestSchema.infer

export const UserActionOptionSchema = type({
  'localizedNames?': LocalizedStringsSchema,
  'name?': 'string',
}).describe('Models content user action options.')

export type UserActionOption = typeof UserActionOptionSchema.infer

export const UserActionSchema = type({
  'active?': 'boolean',
  'cancelEmailTemplateId?': 'string.uuid',
  'endEmailTemplateId?': 'string.uuid',
  'id?': 'string.uuid',
  'includeEmailInEventJSON?': 'boolean',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'localizedNames?': LocalizedStringsSchema,
  'modifyEmailTemplateId?': 'string.uuid',
  'name?': 'string',
  'options?': type(UserActionOptionSchema).array(),
  'preventLogin?': 'boolean',
  'sendEndEvent?': 'boolean',
  'startEmailTemplateId?': 'string.uuid',
  'temporal?': 'boolean',
  'transactionType?': TransactionTypeSchema,
  'userEmailingEnabled?': 'boolean',
  'userNotificationsEnabled?': 'boolean',
}).describe('An action that can be executed on a user (discipline or reward potentially).')

export type UserAction = typeof UserActionSchema.infer

export const UserActionPhaseSchema = type("'start' | 'modify' | 'cancel' | 'end'").describe(
  'The phases of a time-based user action.',
)

export type UserActionPhase = typeof UserActionPhaseSchema.infer

export const UserActionEventSchema = type({
  'applicationIds?': 'string.uuid[]',
  'action?': 'string',
  'actionId?': 'string.uuid',
  'actioneeUserId?': 'string.uuid',
  'actionerUserId?': 'string.uuid',
  'comment?': 'string',
  'email?': EmailSchema,
  'emailedUser?': 'boolean',
  'expiry?': ZonedDateTimeSchema,
  'localizedAction?': 'string',
  'localizedDuration?': 'string',
  'localizedOption?': 'string',
  'localizedReason?': 'string',
  'notifyUser?': 'boolean',
  'option?': 'string',
  'phase?': UserActionPhaseSchema,
  'reason?': 'string',
  'reasonCode?': 'string',
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Models the user action Event.')

export type UserActionEvent = typeof UserActionEventSchema.infer

export const UserActionReasonSchema = type({
  'code?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'localizedTexts?': LocalizedStringsSchema,
  'text?': 'string',
}).describe('Models action reasons.')

export type UserActionReason = typeof UserActionReasonSchema.infer

export const UserActionReasonRequestSchema = type({
  'userActionReason?': UserActionReasonSchema,
}).describe('User Action Reason API request object.')

export type UserActionReasonRequest = typeof UserActionReasonRequestSchema.infer

export const UserActionReasonResponseSchema = type({
  'userActionReason?': UserActionReasonSchema,
  'userActionReasons?': type(UserActionReasonSchema).array(),
}).describe('User Action Reason API response object.')

export type UserActionReasonResponse = typeof UserActionReasonResponseSchema.infer

export const UserActionRequestSchema = type({ 'userAction?': UserActionSchema }).describe(
  'User Action API request object.',
)

export type UserActionRequest = typeof UserActionRequestSchema.infer

export const UserActionResponseSchema = type({
  'userAction?': UserActionSchema,
  'userActions?': type(UserActionSchema).array(),
}).describe('User Action API response object.')

export type UserActionResponse = typeof UserActionResponseSchema.infer

export const UserBulkCreateEventSchema = type({
  'users?': type(UserSchema).array(),
  'createInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'info?': EventInfoSchema,
  'tenantId?': 'string.uuid',
  'type?': EventTypeSchema,
}).describe('Models the User Bulk Create Event.')

export type UserBulkCreateEvent = typeof UserBulkCreateEventSchema.infer

export const UserCommentSchema = type({
  'comment?': 'string',
  'commenterId?': 'string.uuid',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'userId?': 'string.uuid',
}).describe('A log for an event that happened to a User.')

export type UserComment = typeof UserCommentSchema.infer

export const UserCommentRequestSchema = type({ 'userComment?': UserCommentSchema }).describe('')

export type UserCommentRequest = typeof UserCommentRequestSchema.infer

export const UserCommentResponseSchema = type({
  'userComment?': UserCommentSchema,
  'userComments?': type(UserCommentSchema).array(),
}).describe('User Comment Response')

export type UserCommentResponse = typeof UserCommentResponseSchema.infer

export const UserCommentSearchCriteriaSchema = type({
  'comment?': 'string',
  'commenterId?': 'string.uuid',
  'tenantId?': 'string.uuid',
  'userId?': 'string.uuid',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for user comments.')

export type UserCommentSearchCriteria = typeof UserCommentSearchCriteriaSchema.infer

export const UserCommentSearchRequestSchema = type({
  'search?': UserCommentSearchCriteriaSchema,
}).describe('Search request for user comments')

export type UserCommentSearchRequest = typeof UserCommentSearchRequestSchema.infer

export const UserCommentSearchResponseSchema = type({
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userComments?': type(UserCommentSchema).array(),
}).describe('User comment search response')

export type UserCommentSearchResponse = typeof UserCommentSearchResponseSchema.infer

export const UserConsentSchema = type({
  'data?': type({ '[string]': type({}) }),
  'consent?': ConsentSchema,
  'consentId?': 'string.uuid',
  'giverUserId?': 'string.uuid',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'status?': ConsentStatusSchema,
  'userId?': 'string.uuid',
  'values?': 'string[]',
}).describe('Models a User consent.')

export type UserConsent = typeof UserConsentSchema.infer

export const UserConsentRequestSchema = type({ 'userConsent?': UserConsentSchema }).describe(
  'API response for User consent.',
)

export type UserConsentRequest = typeof UserConsentRequestSchema.infer

export const UserConsentResponseSchema = type({
  'userConsent?': UserConsentSchema,
  'userConsents?': type(UserConsentSchema).array(),
}).describe('API response for User consent.')

export type UserConsentResponse = typeof UserConsentResponseSchema.infer

export const UserCreateCompleteEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Created Event.  <p>  This is different than the user.create event in that it will be sent after the user has been created. This event cannot be made transactional.',
)

export type UserCreateCompleteEvent = typeof UserCreateCompleteEventSchema.infer

export const UserCreateEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Create Event.',
)

export type UserCreateEvent = typeof UserCreateEventSchema.infer

export const UserCredentialsAccessTokenRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'grant_type?': 'string',
  'password?': 'string',
  'scope?': 'string',
  'tenantId?': 'string',
  'user_code?': 'string',
  'username?': 'string',
}).describe(
  'The request object for exchanging user credentials (username and password) for an access token.',
)

export type UserCredentialsAccessTokenRequest = typeof UserCredentialsAccessTokenRequestSchema.infer

export const UserDeactivateEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Deactivate Event.',
)

export type UserDeactivateEvent = typeof UserDeactivateEventSchema.infer

export const UserDeleteCompleteEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).  <p>  This is different than user.delete because it is sent after the tx is committed, this cannot be transactional.',
)

export type UserDeleteCompleteEvent = typeof UserDeleteCompleteEventSchema.infer

export const UserDeleteEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).',
)

export type UserDeleteEvent = typeof UserDeleteEventSchema.infer

export const UserDeleteRequestSchema = type({
  'dryRun?': 'boolean',
  'hardDelete?': 'boolean',
  'limit?': 'number.integer',
  'query?': 'string',
  'queryString?': 'string',
  'userIds?': 'string.uuid[]',
  'eventInfo?': EventInfoSchema,
}).describe('User API delete request object.')

export type UserDeleteRequest = typeof UserDeleteRequestSchema.infer

export const UserDeleteResponseSchema = type({
  'dryRun?': 'boolean',
  'hardDelete?': 'boolean',
  'total?': 'number.integer',
  'userIds?': 'string.uuid[]',
}).describe('User API bulk response object.')

export type UserDeleteResponse = typeof UserDeleteResponseSchema.infer

export const UserDeleteSingleRequestSchema = type({
  'hardDelete?': 'boolean',
  'eventInfo?': EventInfoSchema,
}).describe('User API delete request object for a single user.')

export type UserDeleteSingleRequest = typeof UserDeleteSingleRequestSchema.infer

export const UserEmailUpdateEventSchema = type({
  'previousEmail?': 'string',
  'user?': UserSchema,
}).describe(
  "Models an event where a user's email is updated outside of a forgot  change password workflow.",
)

export type UserEmailUpdateEvent = typeof UserEmailUpdateEventSchema.infer

export const UserEmailVerifiedEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Email Verify Event.',
)

export type UserEmailVerifiedEvent = typeof UserEmailVerifiedEventSchema.infer

export const UserIdentityProviderLinkEventSchema = type({
  'identityProviderLink?': IdentityProviderLinkSchema,
  'user?': UserSchema,
}).describe('Models the User Identity Provider Link Event.')

export type UserIdentityProviderLinkEvent = typeof UserIdentityProviderLinkEventSchema.infer

export const UserIdentityProviderUnlinkEventSchema = type({
  'identityProviderLink?': IdentityProviderLinkSchema,
  'user?': UserSchema,
}).describe('Models the User Identity Provider Unlink Event.')

export type UserIdentityProviderUnlinkEvent = typeof UserIdentityProviderUnlinkEventSchema.infer

export const UserIdentityUpdateEventSchema = type({
  'loginIdType?': 'string',
  'newLoginId?': 'string',
  'previousLoginId?': 'string',
  'user?': UserSchema,
}).describe('Models the user identity update event')

export type UserIdentityUpdateEvent = typeof UserIdentityUpdateEventSchema.infer

export const UserIdentityVerifiedEventSchema = type({
  'loginId?': 'string',
  'loginIdType?': 'string',
  'user?': UserSchema,
}).describe('Models the user identity verified event')

export type UserIdentityVerifiedEvent = typeof UserIdentityVerifiedEventSchema.infer

export const UserLoginFailedReasonSchema = type({
  'code?': 'string',
  'lambdaId?': 'string.uuid',
  'lambdaResult?': ErrorsSchema,
}).describe('The reason for the login failure.')

export type UserLoginFailedReason = typeof UserLoginFailedReasonSchema.infer

export const UserLoginFailedEventSchema = type({
  'applicationId?': 'string.uuid',
  'authenticationType?': 'string',
  'cimdDomainId?': 'string.uuid',
  'ipAddress?': 'string',
  'reason?': UserLoginFailedReasonSchema,
  'user?': UserSchema,
}).describe('Models the User Login Failed Event.')

export type UserLoginFailedEvent = typeof UserLoginFailedEventSchema.infer

export const UserLoginFailedReasonCodeSchema = type({}).describe('User login failed reason codes.')

export type UserLoginFailedReasonCode = typeof UserLoginFailedReasonCodeSchema.infer

export const UserLoginIdDuplicateOnCreateEventSchema = type({
  'existing?': UserSchema,
  'duplicateEmail?': 'string',
  'duplicateIdentities?': type(IdentityInfoSchema).array(),
  'duplicatePhoneNumber?': 'string',
  'duplicateUsername?': 'string',
  'user?': UserSchema,
}).describe(
  'Models an event where a user is being created with an "in-use" login Id (email, username, or other identities).',
)

export type UserLoginIdDuplicateOnCreateEvent = typeof UserLoginIdDuplicateOnCreateEventSchema.infer

export const UserLoginIdDuplicateOnUpdateEventSchema = type({
  'existing?': UserSchema,
  'duplicateEmail?': 'string',
  'duplicateIdentities?': type(IdentityInfoSchema).array(),
  'duplicatePhoneNumber?': 'string',
  'duplicateUsername?': 'string',
}).describe(
  'Models an event where a user is being updated and tries to use an "in-use" login Id (email or username).',
)

export type UserLoginIdDuplicateOnUpdateEvent = typeof UserLoginIdDuplicateOnUpdateEventSchema.infer

export const UserLoginNewDeviceEventSchema = type({
  'applicationId?': 'string.uuid',
  'authenticationType?': 'string',
  'cimdDomainId?': 'string.uuid',
  'connectorId?': 'string.uuid',
  'identityProviderId?': 'string.uuid',
  'identityProviderName?': 'string',
  'ipAddress?': 'string',
}).describe('Models the User Login event for a new device (un-recognized)')

export type UserLoginNewDeviceEvent = typeof UserLoginNewDeviceEventSchema.infer

export const UserLoginSuccessEventSchema = type({
  'applicationId?': 'string.uuid',
  'authenticationType?': 'string',
  'cimdDomainId?': 'string.uuid',
  'connectorId?': 'string.uuid',
  'identityProviderId?': 'string.uuid',
  'identityProviderName?': 'string',
  'ipAddress?': 'string',
  'user?': UserSchema,
}).describe('Models the User Login Success Event.')

export type UserLoginSuccessEvent = typeof UserLoginSuccessEventSchema.infer

export const UserLoginSuspiciousEventSchema = type({
  'threatsDetected?': type('unknown[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'applicationId?': 'string.uuid',
  'authenticationType?': 'string',
  'cimdDomainId?': 'string.uuid',
  'connectorId?': 'string.uuid',
  'identityProviderId?': 'string.uuid',
  'identityProviderName?': 'string',
  'ipAddress?': 'string',
}).describe('Models the User Login event that is suspicious.')

export type UserLoginSuspiciousEvent = typeof UserLoginSuspiciousEventSchema.infer

export const UserPasswordBreachEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Password Breach Event.',
)

export type UserPasswordBreachEvent = typeof UserPasswordBreachEventSchema.infer

export const UserPasswordResetSendEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Password Reset Send Event.',
)

export type UserPasswordResetSendEvent = typeof UserPasswordResetSendEventSchema.infer

export const UserPasswordResetStartEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Password Reset Start Event.',
)

export type UserPasswordResetStartEvent = typeof UserPasswordResetStartEventSchema.infer

export const UserPasswordResetSuccessEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Password Reset Success Event.',
)

export type UserPasswordResetSuccessEvent = typeof UserPasswordResetSuccessEventSchema.infer

export const UserPasswordUpdateEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Password Update Event.',
)

export type UserPasswordUpdateEvent = typeof UserPasswordUpdateEventSchema.infer

export const UserReactivateEventSchema = type({ 'user?': UserSchema }).describe(
  'Models the User Reactivate Event.',
)

export type UserReactivateEvent = typeof UserReactivateEventSchema.infer

export const UserRegistrationCreateCompleteEventSchema = type({
  'applicationId?': 'string.uuid',
  'registration?': UserRegistrationSchema,
  'user?': UserSchema,
}).describe(
  'Models the User Created Registration Event.  <p>  This is different than the user.registration.create event in that it will be sent after the user has been created. This event cannot be made  transactional.',
)

export type UserRegistrationCreateCompleteEvent =
  typeof UserRegistrationCreateCompleteEventSchema.infer

export const UserRegistrationCreateEventSchema = type({
  'applicationId?': 'string.uuid',
  'registration?': UserRegistrationSchema,
  'user?': UserSchema,
}).describe('Models the User Create Registration Event.')

export type UserRegistrationCreateEvent = typeof UserRegistrationCreateEventSchema.infer

export const UserRegistrationDeleteCompleteEventSchema = type({
  'applicationId?': 'string.uuid',
  'registration?': UserRegistrationSchema,
  'user?': UserSchema,
}).describe(
  'Models the User Deleted Registration Event.  <p>  This is different than user.registration.delete in that it is sent after the TX has been committed. This event cannot be transactional.',
)

export type UserRegistrationDeleteCompleteEvent =
  typeof UserRegistrationDeleteCompleteEventSchema.infer

export const UserRegistrationDeleteEventSchema = type({
  'applicationId?': 'string.uuid',
  'registration?': UserRegistrationSchema,
  'user?': UserSchema,
}).describe('Models the User Delete Registration Event.')

export type UserRegistrationDeleteEvent = typeof UserRegistrationDeleteEventSchema.infer

export const UserRegistrationUpdateCompleteEventSchema = type({
  'applicationId?': 'string.uuid',
  'original?': UserRegistrationSchema,
  'registration?': UserRegistrationSchema,
  'user?': UserSchema,
}).describe(
  'Models the User Update Registration Event.  <p>  This is different than user.registration.update in that it is sent after this event completes, this cannot be transactional.',
)

export type UserRegistrationUpdateCompleteEvent =
  typeof UserRegistrationUpdateCompleteEventSchema.infer

export const UserRegistrationUpdateEventSchema = type({
  'applicationId?': 'string.uuid',
  'original?': UserRegistrationSchema,
  'registration?': UserRegistrationSchema,
  'user?': UserSchema,
}).describe('Models the User Update Registration Event.')

export type UserRegistrationUpdateEvent = typeof UserRegistrationUpdateEventSchema.infer

export const UserRegistrationVerifiedEventSchema = type({
  'applicationId?': 'string.uuid',
  'registration?': UserRegistrationSchema,
  'user?': UserSchema,
}).describe('Models the User Registration Verified Event.')

export type UserRegistrationVerifiedEvent = typeof UserRegistrationVerifiedEventSchema.infer

export const UserRequestSchema = type({
  'applicationId?': 'string.uuid',
  'currentPassword?': 'string',
  'disableDomainBlock?': 'boolean',
  'passwordFieldType?': PasswordTypeSchema,
  'sendSetPasswordEmail?': 'boolean',
  'sendSetPasswordIdentityType?': SendSetPasswordIdentityTypeSchema,
  'skipVerification?': 'boolean',
  'user?': UserSchema,
  'verificationIds?': 'string[]',
  'eventInfo?': EventInfoSchema,
}).describe('User API request object.')

export type UserRequest = typeof UserRequestSchema.infer

export const UserResponseSchema = type({
  'emailVerificationId?': 'string',
  'emailVerificationOneTimeCode?': 'string',
  'registrationVerificationIds?': type({ '[string]': 'string' }),
  'registrationVerificationOneTimeCodes?': type({ '[string]': 'string' }),
  'token?': 'string',
  'tokenExpirationInstant?': ZonedDateTimeSchema,
  'user?': UserSchema,
  'verificationIds?': type(VerificationIdSchema).array(),
}).describe('User API response object.')

export type UserResponse = typeof UserResponseSchema.infer

export const UserStateSchema = type(
  "'Authenticated' | 'AuthenticatedNotRegistered' | 'AuthenticatedNotVerified' | 'AuthenticatedRegistrationNotVerified'",
).describe('')

export type UserState = typeof UserStateSchema.infer

export const UserTwoFactorChallengeEventSchema = type({
  'applicationId?': 'string.uuid',
  'clientRisk?': 'string',
  'user?': UserSchema,
}).describe(
  'Models the User Two Factor Challenge Event. Fired when a two-factor challenge is started (before the user submits a code).',
)

export type UserTwoFactorChallengeEvent = typeof UserTwoFactorChallengeEventSchema.infer

export const UserTwoFactorFailedAttemptEventSchema = type({
  'applicationId?': 'string.uuid',
  'clientRisk?': 'string',
  'messageType?': 'string',
  'method?': 'string',
  'user?': UserSchema,
}).describe(
  'Models the User Two Factor Failed Attempt Event. Fired when a user fails a two-factor challenge.',
)

export type UserTwoFactorFailedAttemptEvent = typeof UserTwoFactorFailedAttemptEventSchema.infer

export const UserTwoFactorMethodAddEventSchema = type({
  'method?': TwoFactorMethodSchema,
  'user?': UserSchema,
}).describe('Model a user event when a two-factor method has been removed.')

export type UserTwoFactorMethodAddEvent = typeof UserTwoFactorMethodAddEventSchema.infer

export const UserTwoFactorMethodRemoveEventSchema = type({
  'method?': TwoFactorMethodSchema,
  'user?': UserSchema,
}).describe('Model a user event when a two-factor method has been added.')

export type UserTwoFactorMethodRemoveEvent = typeof UserTwoFactorMethodRemoveEventSchema.infer

export const UserTwoFactorSuccessEventSchema = type({
  'applicationId?': 'string.uuid',
  'clientRisk?': 'string',
  'messageType?': 'string',
  'method?': 'string',
  'user?': UserSchema,
}).describe(
  'Models the User Two Factor Success Event. Fired when a user successfully completes a two-factor challenge.',
)

export type UserTwoFactorSuccessEvent = typeof UserTwoFactorSuccessEventSchema.infer

export const UserUpdateCompleteEventSchema = type({
  'original?': UserSchema,
  'user?': UserSchema,
}).describe('Models the User Update Event once it is completed. This cannot be transactional.')

export type UserUpdateCompleteEvent = typeof UserUpdateCompleteEventSchema.infer

export const UserUpdateEventSchema = type({
  'original?': UserSchema,
  'user?': UserSchema,
}).describe('Models the User Update Event.')

export type UserUpdateEvent = typeof UserUpdateEventSchema.infer

export const UserinfoResponseSchema = type({}).describe('')

export type UserinfoResponse = typeof UserinfoResponseSchema.infer

export const ValidateDeviceRequestSchema = type({
  'client_id?': 'string',
  'tenantId?': 'string.uuid',
  'user_code?': 'string',
}).describe(
  'The request object for validating an end-user provided user_code from the user-interaction of the Device Authorization Grant',
)

export type ValidateDeviceRequest = typeof ValidateDeviceRequestSchema.infer

export const ValidateResponseSchema = type({ 'jwt?': JWTSchema }).describe('')

export type ValidateResponse = typeof ValidateResponseSchema.infer

export const VerifyCompleteRequestSchema = type({
  'oneTimeCode?': 'string',
  'verificationId?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('Verify Complete API request object.')

export type VerifyCompleteRequest = typeof VerifyCompleteRequestSchema.infer

export const VerifyCompleteResponseSchema = type({
  'state?': type({ '[string]': type({}) }),
}).describe('Verify Complete API response object.')

export type VerifyCompleteResponse = typeof VerifyCompleteResponseSchema.infer

export const VerifyEmailRequestSchema = type({
  'oneTimeCode?': 'string',
  'userId?': 'string.uuid',
  'verificationId?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type VerifyEmailRequest = typeof VerifyEmailRequestSchema.infer

export const VerifyEmailResponseSchema = type({
  'oneTimeCode?': 'string',
  'verificationId?': 'string',
}).describe('')

export type VerifyEmailResponse = typeof VerifyEmailResponseSchema.infer

export const VerifyRegistrationRequestSchema = type({
  'oneTimeCode?': 'string',
  'verificationId?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('')

export type VerifyRegistrationRequest = typeof VerifyRegistrationRequestSchema.infer

export const VerifyRegistrationResponseSchema = type({
  'oneTimeCode?': 'string',
  'verificationId?': 'string',
}).describe('')

export type VerifyRegistrationResponse = typeof VerifyRegistrationResponseSchema.infer

export const VerifyRequestSchema = type({
  'loginId?': 'string',
  'loginIdType?': 'string',
  'eventInfo?': EventInfoSchema,
}).describe('Identity verify request. Used to administratively verify an identity.')

export type VerifyRequest = typeof VerifyRequestSchema.infer

export const VerifySendRequestSchema = type({ 'verificationId?': 'string' }).describe(
  'Verify Send API request object.',
)

export type VerifySendRequest = typeof VerifySendRequestSchema.infer

export const VerifyStartRequestSchema = type({
  'applicationId?': 'string.uuid',
  'existingUserStrategy?': ExistingUserStrategySchema,
  'loginId?': 'string',
  'loginIdType?': 'string',
  'state?': type({ '[string]': type({}) }),
  'verificationStrategy?': VerificationStrategySchema,
}).describe('')

export type VerifyStartRequest = typeof VerifyStartRequestSchema.infer

export const VerifyStartResponseSchema = type({
  'oneTimeCode?': 'string',
  'verificationId?': 'string',
}).describe('')

export type VerifyStartResponse = typeof VerifyStartResponseSchema.infer

export const VersionResponseSchema = type({ 'version?': 'string' }).describe('')

export type VersionResponse = typeof VersionResponseSchema.infer

export const VoiceMessageSchema = type({
  'code?': 'string',
  'locale?': LocaleSchema,
  'message?': 'string',
  'phoneNumber?': 'string',
  'userId?': 'string.uuid',
}).describe('')

export type VoiceMessage = typeof VoiceMessageSchema.infer

export const VoiceMessageTemplateSchema = type({
  'defaultTemplate?': 'string',
  'localizedTemplates?': LocalizedStringsSchema,
  'data?': type({ '[string]': type({}) }),
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'type?': MessageTypeSchema,
}).describe('')

export type VoiceMessageTemplate = typeof VoiceMessageTemplateSchema.infer

export const WebAuthnCredentialSchema = type({
  'algorithm?': CoseAlgorithmIdentifierSchema,
  'attestationType?': AttestationTypeSchema,
  'authenticatorSupportsUserVerification?': 'boolean',
  'credentialId?': 'string',
  'data?': type({ '[string]': type({}) }),
  'discoverable?': 'boolean',
  'displayName?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUseInstant?': ZonedDateTimeSchema,
  'name?': 'string',
  'publicKey?': 'string',
  'relyingPartyId?': 'string',
  'signCount?': 'number.integer',
  'tenantId?': 'string.uuid',
  'transports?': 'string[]',
  'userAgent?': 'string',
  'userId?': 'string.uuid',
}).describe(
  "A User's WebAuthnCredential. Contains all data required to complete WebAuthn authentication ceremonies.",
)

export type WebAuthnCredential = typeof WebAuthnCredentialSchema.infer

export const WebAuthnAssertResponseSchema = type({
  'credential?': WebAuthnCredentialSchema,
}).describe('API response for completing WebAuthn assertion')

export type WebAuthnAssertResponse = typeof WebAuthnAssertResponseSchema.infer

export const WebAuthnAuthenticatorAuthenticationResponseSchema = type({
  'authenticatorData?': 'string',
  'clientDataJSON?': 'string',
  'signature?': 'string',
  'userHandle?': 'string',
}).describe(
  "The <i>authenticator's<i> response for the authentication ceremony in its encoded format",
)

export type WebAuthnAuthenticatorAuthenticationResponse =
  typeof WebAuthnAuthenticatorAuthenticationResponseSchema.infer

export const WebAuthnAuthenticatorRegistrationResponseSchema = type({
  'attestationObject?': 'string',
  'clientDataJSON?': 'string',
}).describe(
  "The <i>authenticator's<i> response for the registration ceremony in its encoded format",
)

export type WebAuthnAuthenticatorRegistrationResponse =
  typeof WebAuthnAuthenticatorRegistrationResponseSchema.infer

export const WebAuthnCredentialImportRequestSchema = type({
  'credentials?': type(WebAuthnCredentialSchema).array(),
  'validateDbConstraints?': 'boolean',
}).describe('API request to import an existing WebAuthn credential(s)')

export type WebAuthnCredentialImportRequest = typeof WebAuthnCredentialImportRequestSchema.infer

export const WebAuthnCredentialResponseSchema = type({
  'credential?': WebAuthnCredentialSchema,
  'credentials?': type(WebAuthnCredentialSchema).array(),
}).describe('WebAuthn Credential API response')

export type WebAuthnCredentialResponse = typeof WebAuthnCredentialResponseSchema.infer

export const WebAuthnExtensionsClientOutputsSchema = type({
  'credProps?': CredentialPropertiesOutputSchema,
}).describe('Contains extension output for requested extensions during a WebAuthn ceremony')

export type WebAuthnExtensionsClientOutputs = typeof WebAuthnExtensionsClientOutputsSchema.infer

export const WebAuthnPublicKeyAuthenticationRequestSchema = type({
  'clientExtensionResults?': WebAuthnExtensionsClientOutputsSchema,
  'id?': 'string',
  'rpId?': 'string',
  'response?': WebAuthnAuthenticatorAuthenticationResponseSchema,
  'type?': 'string',
}).describe('Request to authenticate with WebAuthn')

export type WebAuthnPublicKeyAuthenticationRequest =
  typeof WebAuthnPublicKeyAuthenticationRequestSchema.infer

export const WebAuthnLoginRequestSchema = type({
  'credential?': WebAuthnPublicKeyAuthenticationRequestSchema,
  'origin?': 'string',
  'rpId?': 'string',
  'twoFactorTrustId?': 'string',
  'applicationId?': 'string.uuid',
  'botDetectionScore?': 'number',
  'ipAddress?': 'string',
  'metaData?': MetaDataSchema,
  'newDevice?': 'boolean',
  'noJWT?': 'boolean',
}).describe('Request to complete the WebAuthn registration ceremony')

export type WebAuthnLoginRequest = typeof WebAuthnLoginRequestSchema.infer

export const WebAuthnPublicKeyRegistrationRequestSchema = type({
  'clientExtensionResults?': WebAuthnExtensionsClientOutputsSchema,
  'id?': 'string',
  'rpId?': 'string',
  'response?': WebAuthnAuthenticatorRegistrationResponseSchema,
  'transports?': 'string[]',
  'type?': 'string',
}).describe('Request to register a new public key with WebAuthn')

export type WebAuthnPublicKeyRegistrationRequest =
  typeof WebAuthnPublicKeyRegistrationRequestSchema.infer

export const WebAuthnRegisterCompleteRequestSchema = type({
  'credential?': WebAuthnPublicKeyRegistrationRequestSchema,
  'origin?': 'string',
  'rpId?': 'string',
  'userId?': 'string.uuid',
}).describe('Request to complete the WebAuthn registration ceremony for a new credential,.')

export type WebAuthnRegisterCompleteRequest = typeof WebAuthnRegisterCompleteRequestSchema.infer

export const WebAuthnRegisterCompleteResponseSchema = type({
  'credential?': WebAuthnCredentialSchema,
}).describe('API response for completing WebAuthn credential registration or assertion')

export type WebAuthnRegisterCompleteResponse = typeof WebAuthnRegisterCompleteResponseSchema.infer

export const WebAuthnWorkflowSchema = type("'bootstrap' | 'general' | 'reauthentication'").describe(
  'Identifies the WebAuthn workflow. This will affect the parameters used for credential creation  and request based on the Tenant configuration.',
)

export type WebAuthnWorkflow = typeof WebAuthnWorkflowSchema.infer

export const WebAuthnRegisterStartRequestSchema = type({
  'displayName?': 'string',
  'name?': 'string',
  'userAgent?': 'string',
  'userId?': 'string.uuid',
  'workflow?': WebAuthnWorkflowSchema,
}).describe('API request to start a WebAuthn registration ceremony')

export type WebAuthnRegisterStartRequest = typeof WebAuthnRegisterStartRequestSchema.infer

export const WebAuthnRegisterStartResponseSchema = type({
  'options?': PublicKeyCredentialCreationOptionsSchema,
}).describe('API response for starting a WebAuthn registration ceremony')

export type WebAuthnRegisterStartResponse = typeof WebAuthnRegisterStartResponseSchema.infer

export const WebAuthnStartRequestSchema = type({
  'applicationId?': 'string.uuid',
  'credentialId?': 'string.uuid',
  'loginId?': 'string',
  'loginIdTypes?': 'string[]',
  'state?': type({ '[string]': type({}) }),
  'userId?': 'string.uuid',
  'workflow?': WebAuthnWorkflowSchema,
}).describe('API request to start a WebAuthn authentication ceremony')

export type WebAuthnStartRequest = typeof WebAuthnStartRequestSchema.infer

export const WebAuthnStartResponseSchema = type({
  'options?': PublicKeyCredentialRequestOptionsSchema,
}).describe('API response for starting a WebAuthn authentication ceremony')

export type WebAuthnStartResponse = typeof WebAuthnStartResponseSchema.infer

export const WebhookSignatureConfigurationSchema = type({
  'signingKeyId?': 'string.uuid',
  'enabled?': 'boolean',
}).describe('Configuration for signing webhooks.')

export type WebhookSignatureConfiguration = typeof WebhookSignatureConfigurationSchema.infer

export const WebhookSchema = type({
  'connectTimeout?': 'number.integer',
  'data?': type({ '[string]': type({}) }),
  'description?': 'string',
  'eventsEnabled?': type({ '[string]': 'boolean' }),
  'global?': 'boolean',
  'headers?': HTTPHeadersSchema,
  'httpAuthenticationPassword?': 'string',
  'httpAuthenticationUsername?': 'string',
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'readTimeout?': 'number.integer',
  'signatureConfiguration?': WebhookSignatureConfigurationSchema,
  'sslCertificate?': 'string',
  'sslCertificateKeyId?': 'string.uuid',
  'tenantIds?': 'string.uuid[]',
  'url?': 'string.url',
}).describe(
  'A server where events are sent. This includes user action events and any other events sent by FusionAuth.',
)

export type Webhook = typeof WebhookSchema.infer

export const WebhookCallResponseSchema = type({
  'exception?': 'string',
  'statusCode?': 'number.integer',
  'url?': 'string.url',
}).describe('A webhook call response.')

export type WebhookCallResponse = typeof WebhookCallResponseSchema.infer

export const WebhookAttemptResultSchema = type("'Success' | 'Failure' | 'Unknown'").describe(
  'The possible states of an individual webhook attempt to a single endpoint.',
)

export type WebhookAttemptResult = typeof WebhookAttemptResultSchema.infer

export const WebhookAttemptLogSchema = type({
  'data?': type({ '[string]': type({}) }),
  'endInstant?': ZonedDateTimeSchema,
  'id?': 'string.uuid',
  'startInstant?': ZonedDateTimeSchema,
  'webhookCallResponse?': WebhookCallResponseSchema,
  'webhookEventLogId?': 'string.uuid',
  'webhookId?': 'string.uuid',
  'attemptResult?': WebhookAttemptResultSchema,
}).describe('A webhook call attempt log.')

export type WebhookAttemptLog = typeof WebhookAttemptLogSchema.infer

export const WebhookAttemptLogResponseSchema = type({
  'webhookAttemptLog?': WebhookAttemptLogSchema,
}).describe('Webhook attempt log response.')

export type WebhookAttemptLogResponse = typeof WebhookAttemptLogResponseSchema.infer

export const WebhookEventResultSchema = type("'Failed' | 'Running' | 'Succeeded'").describe(
  'The possible result states of a webhook event. This tracks the success of the overall webhook transaction according to the {@link TransactionType}  and configured webhooks.',
)

export type WebhookEventResult = typeof WebhookEventResultSchema.infer

export const WebhookEventLogSchema = type({
  'attempts?': type(WebhookAttemptLogSchema).array(),
  'data?': type({ '[string]': type({}) }),
  'event?': EventRequestSchema,
  'eventResult?': WebhookEventResultSchema,
  'eventType?': EventTypeSchema,
  'id?': 'string.uuid',
  'insertInstant?': ZonedDateTimeSchema,
  'lastAttemptInstant?': ZonedDateTimeSchema,
  'lastUpdateInstant?': ZonedDateTimeSchema,
  'linkedObjectId?': 'string.uuid',
  'sequence?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'failedAttempts?': 'number.integer',
  'successfulAttempts?': 'number.integer',
})

export type WebhookEventLog = typeof WebhookEventLogSchema.infer

export const WebhookEventLogResponseSchema = type({
  'webhookEventLog?': WebhookEventLogSchema,
}).describe('Webhook event log response.')

export type WebhookEventLogResponse = typeof WebhookEventLogResponseSchema.infer

export const WebhookEventLogSearchCriteriaSchema = type({
  'end?': ZonedDateTimeSchema,
  'event?': 'string',
  'eventResult?': WebhookEventResultSchema,
  'eventType?': EventTypeSchema,
  'start?': ZonedDateTimeSchema,
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for the webhook event log.')

export type WebhookEventLogSearchCriteria = typeof WebhookEventLogSearchCriteriaSchema.infer

export const WebhookEventLogSearchRequestSchema = type({
  'search?': WebhookEventLogSearchCriteriaSchema,
}).describe('Webhook event log search request.')

export type WebhookEventLogSearchRequest = typeof WebhookEventLogSearchRequestSchema.infer

export const WebhookEventLogSearchResponseSchema = type({
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'webhookEventLogs?': type(WebhookEventLogSchema).array(),
}).describe('Webhook event log search response.')

export type WebhookEventLogSearchResponse = typeof WebhookEventLogSearchResponseSchema.infer

export const WebhookRequestSchema = type({ 'webhook?': WebhookSchema }).describe(
  'Webhook API request object.',
)

export type WebhookRequest = typeof WebhookRequestSchema.infer

export const WebhookResponseSchema = type({
  'webhook?': WebhookSchema,
  'webhooks?': type(WebhookSchema).array(),
}).describe('Webhook API response object.')

export type WebhookResponse = typeof WebhookResponseSchema.infer

export const WebhookSearchCriteriaSchema = type({
  'description?': 'string',
  'tenantId?': 'string.uuid',
  'url?': 'string',
  'numberOfResults?': 'number.integer',
  'orderBy?': 'string',
  'startRow?': 'number.integer',
}).describe('Search criteria for webhooks.')

export type WebhookSearchCriteria = typeof WebhookSearchCriteriaSchema.infer

export const WebhookSearchRequestSchema = type({ 'search?': WebhookSearchCriteriaSchema }).describe(
  'Search request for webhooks',
)

export type WebhookSearchRequest = typeof WebhookSearchRequestSchema.infer

export const WebhookSearchResponseSchema = type({
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'webhooks?': type(WebhookSchema).array(),
}).describe('Webhook search response')

export type WebhookSearchResponse = typeof WebhookSearchResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getWellKnownJwksJsonHandler = defineHandler({
  response: { '~standard': JWKSResponseSchema['~standard'] },
})

export const getWellKnownOpenidConfigurationHandler = defineHandler({
  response: { '~standard': OpenIdConfigurationSchema['~standard'] },
})

export const postApiApiKeyHandler = defineHandler({
  json: { '~standard': APIKeyRequestSchema['~standard'] },
  response: { '~standard': APIKeyResponseSchema['~standard'] },
})

export const getApiApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  response: { '~standard': APIKeyResponseSchema['~standard'] },
})

export const putApiApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  json: { '~standard': APIKeyRequestSchema['~standard'] },
  response: { '~standard': APIKeyResponseSchema['~standard'] },
})

export const postApiApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  json: { '~standard': APIKeyRequestSchema['~standard'] },
  response: { '~standard': APIKeyResponseSchema['~standard'] },
})

export const deleteApiApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
})

export const patchApiApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  json: { '~standard': APIKeyRequestSchema['~standard'] },
  response: { '~standard': APIKeyResponseSchema['~standard'] },
})

export const getApiApplicationHandler = defineHandler({
  query: { '~standard': type({ 'inactive?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const postApiApplicationHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const postApiApplicationSearchHandler = defineHandler({
  json: { '~standard': ApplicationSearchRequestSchema['~standard'] },
  response: { '~standard': ApplicationSearchResponseSchema['~standard'] },
})

export const getApiApplicationApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const putApiApplicationApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reactivate?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const postApiApplicationApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const deleteApiApplicationApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'hardDelete?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiApplicationApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const getApiApplicationApplicationIdOauthConfigurationHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': OAuthConfigurationResponseSchema['~standard'] },
})

export const postApiApplicationApplicationIdRoleHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const putApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const postApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const deleteApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationRequestSchema['~standard'] },
  response: { '~standard': ApplicationResponseSchema['~standard'] },
})

export const postApiApplicationApplicationIdScopeHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': ApplicationOAuthScopeResponseSchema['~standard'] },
})

export const getApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', scopeId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': ApplicationOAuthScopeResponseSchema['~standard'] },
})

export const putApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', scopeId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': ApplicationOAuthScopeResponseSchema['~standard'] },
})

export const postApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', scopeId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': ApplicationOAuthScopeResponseSchema['~standard'] },
})

export const deleteApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', scopeId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', scopeId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ApplicationOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': ApplicationOAuthScopeResponseSchema['~standard'] },
})

export const getApiCimdDomainHandler = defineHandler({
  response: { '~standard': CimdDomainResponseSchema['~standard'] },
})

export const postApiCimdDomainHandler = defineHandler({
  json: { '~standard': CimdDomainRequestSchema['~standard'] },
  response: { '~standard': CimdDomainResponseSchema['~standard'] },
})

export const postApiCimdDomainSearchHandler = defineHandler({
  json: { '~standard': CimdDomainSearchRequestSchema['~standard'] },
  response: { '~standard': CimdDomainSearchResponseSchema['~standard'] },
})

export const getApiCimdDomainDomainIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string' })['~standard'] },
  response: { '~standard': CimdDomainResponseSchema['~standard'] },
})

export const putApiCimdDomainDomainIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string' })['~standard'] },
  json: { '~standard': CimdDomainRequestSchema['~standard'] },
  response: { '~standard': CimdDomainResponseSchema['~standard'] },
})

export const postApiCimdDomainDomainIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string' })['~standard'] },
  json: { '~standard': CimdDomainRequestSchema['~standard'] },
  response: { '~standard': CimdDomainResponseSchema['~standard'] },
})

export const deleteApiCimdDomainDomainIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string' })['~standard'] },
})

export const patchApiCimdDomainDomainIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string' })['~standard'] },
  json: { '~standard': CimdDomainRequestSchema['~standard'] },
  response: { '~standard': CimdDomainResponseSchema['~standard'] },
})

export const postApiCimdDomainDomainIdScopeHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string' })['~standard'] },
  json: { '~standard': CimdDomainOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': CimdDomainOAuthScopeResponseSchema['~standard'] },
})

export const getApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string', scopeId: 'string' })['~standard'] },
  response: { '~standard': CimdDomainOAuthScopeResponseSchema['~standard'] },
})

export const putApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string', scopeId: 'string' })['~standard'] },
  json: { '~standard': CimdDomainOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': CimdDomainOAuthScopeResponseSchema['~standard'] },
})

export const postApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string', scopeId: 'string' })['~standard'] },
  json: { '~standard': CimdDomainOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': CimdDomainOAuthScopeResponseSchema['~standard'] },
})

export const deleteApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string', scopeId: 'string' })['~standard'] },
})

export const patchApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: { '~standard': type({ domainId: 'string', scopeId: 'string' })['~standard'] },
  json: { '~standard': CimdDomainOAuthScopeRequestSchema['~standard'] },
  response: { '~standard': CimdDomainOAuthScopeResponseSchema['~standard'] },
})

export const postApiCimdRegistrationSearchHandler = defineHandler({
  json: { '~standard': CimdClientRegistrationSearchRequestSchema['~standard'] },
  response: { '~standard': CimdClientRegistrationSearchResponseSchema['~standard'] },
})

export const getApiCimdRegistrationRegistrationIdHandler = defineHandler({
  param: { '~standard': type({ registrationId: 'string' })['~standard'] },
  response: { '~standard': CimdClientRegistrationResponseSchema['~standard'] },
})

export const deleteApiCimdRegistrationRegistrationIdHandler = defineHandler({
  param: { '~standard': type({ registrationId: 'string' })['~standard'] },
})

export const getApiConnectorHandler = defineHandler({
  response: { '~standard': ConnectorResponseSchema['~standard'] },
})

export const postApiConnectorHandler = defineHandler({
  json: { '~standard': ConnectorRequestSchema['~standard'] },
  response: { '~standard': ConnectorResponseSchema['~standard'] },
})

export const getApiConnectorConnectorIdHandler = defineHandler({
  param: { '~standard': type({ connectorId: 'string' })['~standard'] },
  response: { '~standard': ConnectorResponseSchema['~standard'] },
})

export const putApiConnectorConnectorIdHandler = defineHandler({
  param: { '~standard': type({ connectorId: 'string' })['~standard'] },
  json: { '~standard': ConnectorRequestSchema['~standard'] },
  response: { '~standard': ConnectorResponseSchema['~standard'] },
})

export const postApiConnectorConnectorIdHandler = defineHandler({
  param: { '~standard': type({ connectorId: 'string' })['~standard'] },
  json: { '~standard': ConnectorRequestSchema['~standard'] },
  response: { '~standard': ConnectorResponseSchema['~standard'] },
})

export const deleteApiConnectorConnectorIdHandler = defineHandler({
  param: { '~standard': type({ connectorId: 'string' })['~standard'] },
})

export const patchApiConnectorConnectorIdHandler = defineHandler({
  param: { '~standard': type({ connectorId: 'string' })['~standard'] },
  json: { '~standard': ConnectorRequestSchema['~standard'] },
  response: { '~standard': ConnectorResponseSchema['~standard'] },
})

export const getApiConsentHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': ConsentResponseSchema['~standard'] },
})

export const postApiConsentHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentResponseSchema['~standard'] },
})

export const getApiConsentSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'numberOfResults?': 'string',
      'orderBy?': 'string',
      'startRow?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConsentSearchResponseSchema['~standard'] },
})

export const postApiConsentSearchHandler = defineHandler({
  json: { '~standard': ConsentSearchRequestSchema['~standard'] },
  response: { '~standard': ConsentSearchResponseSchema['~standard'] },
})

export const getApiConsentConsentIdHandler = defineHandler({
  param: { '~standard': type({ consentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': ConsentResponseSchema['~standard'] },
})

export const putApiConsentConsentIdHandler = defineHandler({
  param: { '~standard': type({ consentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentResponseSchema['~standard'] },
})

export const postApiConsentConsentIdHandler = defineHandler({
  param: { '~standard': type({ consentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentResponseSchema['~standard'] },
})

export const deleteApiConsentConsentIdHandler = defineHandler({
  param: { '~standard': type({ consentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiConsentConsentIdHandler = defineHandler({
  param: { '~standard': type({ consentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': ConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentResponseSchema['~standard'] },
})

export const postApiEmailSendEmailTemplateIdHandler = defineHandler({
  param: { '~standard': type({ emailTemplateId: 'string' })['~standard'] },
  json: { '~standard': SendRequestSchema['~standard'] },
  response: { '~standard': SendResponseSchema['~standard'] },
})

export const getApiEmailTemplateHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': EmailTemplateResponseSchema['~standard'] },
})

export const postApiEmailTemplateHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EmailTemplateRequestSchema['~standard'] },
  response: { '~standard': EmailTemplateResponseSchema['~standard'] },
})

export const postApiEmailTemplatePreviewHandler = defineHandler({
  json: { '~standard': PreviewRequestSchema['~standard'] },
  response: { '~standard': PreviewResponseSchema['~standard'] },
})

export const postApiEmailTemplateSearchHandler = defineHandler({
  json: { '~standard': EmailTemplateSearchRequestSchema['~standard'] },
  response: { '~standard': EmailTemplateSearchResponseSchema['~standard'] },
})

export const getApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: { '~standard': type({ emailTemplateId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': EmailTemplateResponseSchema['~standard'] },
})

export const putApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: { '~standard': type({ emailTemplateId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EmailTemplateRequestSchema['~standard'] },
  response: { '~standard': EmailTemplateResponseSchema['~standard'] },
})

export const postApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: { '~standard': type({ emailTemplateId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EmailTemplateRequestSchema['~standard'] },
  response: { '~standard': EmailTemplateResponseSchema['~standard'] },
})

export const deleteApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: { '~standard': type({ emailTemplateId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: { '~standard': type({ emailTemplateId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EmailTemplateRequestSchema['~standard'] },
  response: { '~standard': EmailTemplateResponseSchema['~standard'] },
})

export const postApiEntityHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EntityRequestSchema['~standard'] },
  response: { '~standard': EntityResponseSchema['~standard'] },
})

export const getApiEntityGrantSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'entityId?': 'string',
      'name?': 'string',
      'userId?': 'string',
      'numberOfResults?': 'string',
      'orderBy?': 'string',
      'startRow?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityGrantSearchResponseSchema['~standard'] },
})

export const postApiEntityGrantSearchHandler = defineHandler({
  json: { '~standard': EntityGrantSearchRequestSchema['~standard'] },
  response: { '~standard': EntityGrantSearchResponseSchema['~standard'] },
})

export const getApiEntitySearchHandler = defineHandler({
  query: { '~standard': type({ 'ids?': 'string' })['~standard'] },
  response: { '~standard': EntitySearchResponseSchema['~standard'] },
})

export const putApiEntitySearchHandler = defineHandler({})

export const postApiEntitySearchHandler = defineHandler({
  json: { '~standard': EntitySearchRequestSchema['~standard'] },
  response: { '~standard': EntitySearchResponseSchema['~standard'] },
})

export const getApiEntityTypeHandler = defineHandler({
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const postApiEntityTypeHandler = defineHandler({
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const getApiEntityTypeSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'numberOfResults?': 'string',
      'orderBy?': 'string',
      'startRow?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityTypeSearchResponseSchema['~standard'] },
})

export const postApiEntityTypeSearchHandler = defineHandler({
  json: { '~standard': EntityTypeSearchRequestSchema['~standard'] },
  response: { '~standard': EntityTypeSearchResponseSchema['~standard'] },
})

export const getApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string' })['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const putApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string' })['~standard'] },
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const postApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string' })['~standard'] },
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const deleteApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string' })['~standard'] },
})

export const patchApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string' })['~standard'] },
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const postApiEntityTypeEntityTypeIdPermissionHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string' })['~standard'] },
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const putApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string', permissionId: 'string' })['~standard'] },
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const postApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string', permissionId: 'string' })['~standard'] },
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const deleteApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string', permissionId: 'string' })['~standard'] },
})

export const patchApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ entityTypeId: 'string', permissionId: 'string' })['~standard'] },
  json: { '~standard': EntityTypeRequestSchema['~standard'] },
  response: { '~standard': EntityTypeResponseSchema['~standard'] },
})

export const getApiEntityEntityIdHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': EntityResponseSchema['~standard'] },
})

export const putApiEntityEntityIdHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EntityRequestSchema['~standard'] },
  response: { '~standard': EntityResponseSchema['~standard'] },
})

export const postApiEntityEntityIdHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EntityRequestSchema['~standard'] },
  response: { '~standard': EntityResponseSchema['~standard'] },
})

export const deleteApiEntityEntityIdHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiEntityEntityIdHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EntityRequestSchema['~standard'] },
  response: { '~standard': EntityResponseSchema['~standard'] },
})

export const getApiEntityEntityIdGrantHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'recipientEntityId?': 'string', 'userId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': EntityGrantResponseSchema['~standard'] },
})

export const postApiEntityEntityIdGrantHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': EntityGrantRequestSchema['~standard'] },
})

export const deleteApiEntityEntityIdGrantHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'recipientEntityId?': 'string', 'userId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const getApiFormHandler = defineHandler({
  response: { '~standard': FormResponseSchema['~standard'] },
})

export const postApiFormHandler = defineHandler({
  json: { '~standard': FormRequestSchema['~standard'] },
  response: { '~standard': FormResponseSchema['~standard'] },
})

export const getApiFormFieldHandler = defineHandler({
  response: { '~standard': FormFieldResponseSchema['~standard'] },
})

export const postApiFormFieldHandler = defineHandler({
  json: { '~standard': FormFieldRequestSchema['~standard'] },
  response: { '~standard': FormFieldResponseSchema['~standard'] },
})

export const getApiFormFieldFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  response: { '~standard': FormFieldResponseSchema['~standard'] },
})

export const putApiFormFieldFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  json: { '~standard': FormFieldRequestSchema['~standard'] },
  response: { '~standard': FormFieldResponseSchema['~standard'] },
})

export const postApiFormFieldFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  json: { '~standard': FormFieldRequestSchema['~standard'] },
  response: { '~standard': FormFieldResponseSchema['~standard'] },
})

export const deleteApiFormFieldFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
})

export const patchApiFormFieldFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  json: { '~standard': FormFieldRequestSchema['~standard'] },
  response: { '~standard': FormFieldResponseSchema['~standard'] },
})

export const getApiFormFormIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  response: { '~standard': FormResponseSchema['~standard'] },
})

export const putApiFormFormIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  json: { '~standard': FormRequestSchema['~standard'] },
  response: { '~standard': FormResponseSchema['~standard'] },
})

export const postApiFormFormIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  json: { '~standard': FormRequestSchema['~standard'] },
  response: { '~standard': FormResponseSchema['~standard'] },
})

export const deleteApiFormFormIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
})

export const patchApiFormFormIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  json: { '~standard': FormRequestSchema['~standard'] },
  response: { '~standard': FormResponseSchema['~standard'] },
})

export const getApiGroupHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const postApiGroupHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': GroupRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const putApiGroupMemberHandler = defineHandler({
  json: { '~standard': MemberRequestSchema['~standard'] },
  response: { '~standard': MemberResponseSchema['~standard'] },
})

export const postApiGroupMemberHandler = defineHandler({
  json: { '~standard': MemberRequestSchema['~standard'] },
  response: { '~standard': MemberResponseSchema['~standard'] },
})

export const deleteApiGroupMemberHandler = defineHandler({
  json: { '~standard': MemberDeleteRequestSchema['~standard'] },
})

export const postApiGroupMemberSearchHandler = defineHandler({
  json: { '~standard': GroupMemberSearchRequestSchema['~standard'] },
  response: { '~standard': GroupMemberSearchResponseSchema['~standard'] },
})

export const postApiGroupSearchHandler = defineHandler({
  json: { '~standard': GroupSearchRequestSchema['~standard'] },
  response: { '~standard': GroupSearchResponseSchema['~standard'] },
})

export const getApiGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const putApiGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': GroupRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const postApiGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': GroupRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const deleteApiGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': GroupRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const getApiHealthHandler = defineHandler({})

export const getApiIdentityProviderHandler = defineHandler({
  query: { '~standard': type({ 'type?': 'string' })['~standard'] },
  response: { '~standard': IdentityProviderResponseSchema['~standard'] },
})

export const postApiIdentityProviderHandler = defineHandler({
  json: { '~standard': IdentityProviderRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderResponseSchema['~standard'] },
})

export const getApiIdentityProviderLinkHandler = defineHandler({
  query: {
    '~standard': type({
      'identityProviderId?': 'string',
      'userId?': 'string',
      'identityProviderUserId?': 'string',
    })['~standard'],
  },
  response: { '~standard': IdentityProviderLinkResponseSchema['~standard'] },
})

export const postApiIdentityProviderLinkHandler = defineHandler({
  json: { '~standard': IdentityProviderLinkRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderLinkResponseSchema['~standard'] },
})

export const deleteApiIdentityProviderLinkHandler = defineHandler({
  query: {
    '~standard': type({
      'identityProviderId?': 'string',
      'identityProviderUserId?': 'string',
      'userId?': 'string',
    })['~standard'],
  },
  response: { '~standard': IdentityProviderLinkResponseSchema['~standard'] },
})

export const getApiIdentityProviderLinkPendingPendingLinkIdHandler = defineHandler({
  param: { '~standard': type({ pendingLinkId: 'string' })['~standard'] },
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  response: { '~standard': IdentityProviderPendingLinkResponseSchema['~standard'] },
})

export const postApiIdentityProviderLoginHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': IdentityProviderLoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const getApiIdentityProviderLookupHandler = defineHandler({
  query: { '~standard': type({ 'domain?': 'string', 'tenantId?': 'string' })['~standard'] },
  response: { '~standard': LookupResponseSchema['~standard'] },
})

export const getApiIdentityProviderSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'applicationId?': 'string',
      'name?': 'string',
      'numberOfResults?': 'string',
      'orderBy?': 'string',
      'startRow?': 'string',
      'tenantId?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': IdentityProviderSearchResponseSchema['~standard'] },
})

export const postApiIdentityProviderSearchHandler = defineHandler({
  json: { '~standard': IdentityProviderSearchRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderSearchResponseSchema['~standard'] },
})

export const postApiIdentityProviderStartHandler = defineHandler({
  json: { '~standard': IdentityProviderStartLoginRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderStartLoginResponseSchema['~standard'] },
})

export const getApiIdentityProviderTestHandler = defineHandler({
  query: { '~standard': type({ 'connectionTestId?': 'string' })['~standard'] },
  response: { '~standard': IdentityProviderConnectionTestResponseSchema['~standard'] },
})

export const postApiIdentityProviderTestHandler = defineHandler({
  json: { '~standard': IdentityProviderConnectionTestRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderConnectionTestResponseSchema['~standard'] },
})

export const getApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: { '~standard': type({ identityProviderId: 'string' })['~standard'] },
  response: { '~standard': IdentityProviderResponseSchema['~standard'] },
})

export const putApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: { '~standard': type({ identityProviderId: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderResponseSchema['~standard'] },
})

export const postApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: { '~standard': type({ identityProviderId: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderResponseSchema['~standard'] },
})

export const deleteApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: { '~standard': type({ identityProviderId: 'string' })['~standard'] },
})

export const patchApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: { '~standard': type({ identityProviderId: 'string' })['~standard'] },
  json: { '~standard': IdentityProviderRequestSchema['~standard'] },
  response: { '~standard': IdentityProviderResponseSchema['~standard'] },
})

export const postApiIdentityVerifyHandler = defineHandler({
  json: { '~standard': VerifyRequestSchema['~standard'] },
})

export const postApiIdentityVerifyCompleteHandler = defineHandler({
  json: { '~standard': VerifyCompleteRequestSchema['~standard'] },
  response: { '~standard': VerifyCompleteResponseSchema['~standard'] },
})

export const postApiIdentityVerifySendHandler = defineHandler({
  json: { '~standard': VerifySendRequestSchema['~standard'] },
})

export const postApiIdentityVerifyStartHandler = defineHandler({
  json: { '~standard': VerifyStartRequestSchema['~standard'] },
  response: { '~standard': VerifyStartResponseSchema['~standard'] },
})

export const getApiIntegrationHandler = defineHandler({
  response: { '~standard': IntegrationResponseSchema['~standard'] },
})

export const putApiIntegrationHandler = defineHandler({
  json: { '~standard': IntegrationRequestSchema['~standard'] },
  response: { '~standard': IntegrationResponseSchema['~standard'] },
})

export const patchApiIntegrationHandler = defineHandler({
  json: { '~standard': IntegrationRequestSchema['~standard'] },
  response: { '~standard': IntegrationResponseSchema['~standard'] },
})

export const postApiIpAclHandler = defineHandler({
  json: { '~standard': IPAccessControlListRequestSchema['~standard'] },
  response: { '~standard': IPAccessControlListResponseSchema['~standard'] },
})

export const getApiIpAclSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'numberOfResults?': 'string',
      'orderBy?': 'string',
      'startRow?': 'string',
    })['~standard'],
  },
  response: { '~standard': IPAccessControlListSearchResponseSchema['~standard'] },
})

export const postApiIpAclSearchHandler = defineHandler({
  json: { '~standard': IPAccessControlListSearchRequestSchema['~standard'] },
  response: { '~standard': IPAccessControlListSearchResponseSchema['~standard'] },
})

export const putApiIpAclAccessControlListIdHandler = defineHandler({
  param: { '~standard': type({ accessControlListId: 'string' })['~standard'] },
  json: { '~standard': IPAccessControlListRequestSchema['~standard'] },
  response: { '~standard': IPAccessControlListResponseSchema['~standard'] },
})

export const postApiIpAclAccessControlListIdHandler = defineHandler({
  param: { '~standard': type({ accessControlListId: 'string' })['~standard'] },
  json: { '~standard': IPAccessControlListRequestSchema['~standard'] },
  response: { '~standard': IPAccessControlListResponseSchema['~standard'] },
})

export const patchApiIpAclAccessControlListIdHandler = defineHandler({
  param: { '~standard': type({ accessControlListId: 'string' })['~standard'] },
  json: { '~standard': IPAccessControlListRequestSchema['~standard'] },
  response: { '~standard': IPAccessControlListResponseSchema['~standard'] },
})

export const getApiIpAclIpAccessControlListIdHandler = defineHandler({
  param: { '~standard': type({ ipAccessControlListId: 'string' })['~standard'] },
  response: { '~standard': IPAccessControlListResponseSchema['~standard'] },
})

export const deleteApiIpAclIpAccessControlListIdHandler = defineHandler({
  param: { '~standard': type({ ipAccessControlListId: 'string' })['~standard'] },
})

export const getApiJwtIssueHandler = defineHandler({
  query: {
    '~standard': type({ 'applicationId?': 'string', 'refreshToken?': 'string' })['~standard'],
  },
  response: { '~standard': IssueResponseSchema['~standard'] },
})

export const getApiJwtPublicKeyHandler = defineHandler({
  query: { '~standard': type({ 'applicationId?': 'string', 'kid?': 'string' })['~standard'] },
  response: { '~standard': PublicKeyResponseSchema['~standard'] },
})

export const postApiJwtReconcileHandler = defineHandler({
  json: { '~standard': IdentityProviderLoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const getApiJwtRefreshHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  response: { '~standard': RefreshTokenResponseSchema['~standard'] },
})

export const postApiJwtRefreshHandler = defineHandler({
  json: { '~standard': RefreshRequestSchema['~standard'] },
  response: { '~standard': JWTRefreshResponseSchema['~standard'] },
})

export const deleteApiJwtRefreshHandler = defineHandler({
  query: {
    '~standard': type({ 'userId?': 'string', 'applicationId?': 'string', 'token?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': RefreshTokenRevokeRequestSchema['~standard'] },
})

export const getApiJwtRefreshTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
  response: { '~standard': RefreshTokenResponseSchema['~standard'] },
})

export const deleteApiJwtRefreshTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
})

export const getApiJwtValidateHandler = defineHandler({
  response: { '~standard': ValidateResponseSchema['~standard'] },
})

export const postApiJwtVendHandler = defineHandler({
  json: { '~standard': JWTVendRequestSchema['~standard'] },
  response: { '~standard': JWTVendResponseSchema['~standard'] },
})

export const getApiKeyHandler = defineHandler({
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const postApiKeyGenerateHandler = defineHandler({
  json: { '~standard': KeyRequestSchema['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const postApiKeyGenerateKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  json: { '~standard': KeyRequestSchema['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const postApiKeyImportHandler = defineHandler({
  json: { '~standard': KeyRequestSchema['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const postApiKeyImportKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  json: { '~standard': KeyRequestSchema['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const getApiKeySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'algorithm?': 'string',
      'name?': 'string',
      'numberOfResults?': 'string',
      'orderBy?': 'string',
      'startRow?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': KeySearchResponseSchema['~standard'] },
})

export const postApiKeySearchHandler = defineHandler({
  json: { '~standard': KeySearchRequestSchema['~standard'] },
  response: { '~standard': KeySearchResponseSchema['~standard'] },
})

export const getApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const putApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
  json: { '~standard': KeyRequestSchema['~standard'] },
  response: { '~standard': KeyResponseSchema['~standard'] },
})

export const deleteApiKeyKeyIdHandler = defineHandler({
  param: { '~standard': type({ keyId: 'string' })['~standard'] },
})

export const getApiLambdaHandler = defineHandler({
  query: { '~standard': type({ 'type?': 'string' })['~standard'] },
  response: { '~standard': LambdaResponseSchema['~standard'] },
})

export const postApiLambdaHandler = defineHandler({
  json: { '~standard': LambdaRequestSchema['~standard'] },
  response: { '~standard': LambdaResponseSchema['~standard'] },
})

export const postApiLambdaSearchHandler = defineHandler({
  json: { '~standard': LambdaSearchRequestSchema['~standard'] },
  response: { '~standard': LambdaSearchResponseSchema['~standard'] },
})

export const getApiLambdaLambdaIdHandler = defineHandler({
  param: { '~standard': type({ lambdaId: 'string' })['~standard'] },
  response: { '~standard': LambdaResponseSchema['~standard'] },
})

export const putApiLambdaLambdaIdHandler = defineHandler({
  param: { '~standard': type({ lambdaId: 'string' })['~standard'] },
  json: { '~standard': LambdaRequestSchema['~standard'] },
  response: { '~standard': LambdaResponseSchema['~standard'] },
})

export const postApiLambdaLambdaIdHandler = defineHandler({
  param: { '~standard': type({ lambdaId: 'string' })['~standard'] },
  json: { '~standard': LambdaRequestSchema['~standard'] },
  response: { '~standard': LambdaResponseSchema['~standard'] },
})

export const deleteApiLambdaLambdaIdHandler = defineHandler({
  param: { '~standard': type({ lambdaId: 'string' })['~standard'] },
})

export const patchApiLambdaLambdaIdHandler = defineHandler({
  param: { '~standard': type({ lambdaId: 'string' })['~standard'] },
  json: { '~standard': LambdaRequestSchema['~standard'] },
  response: { '~standard': LambdaResponseSchema['~standard'] },
})

export const putApiLoginHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': LoginPingRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const postApiLoginHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': LoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const putApiLoginUserIdApplicationIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', applicationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'ipAddress?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const postApiLogoutHandler = defineHandler({
  query: { '~standard': type({ 'global?': 'string', 'refreshToken?': 'string' })['~standard'] },
  json: { '~standard': LogoutRequestSchema['~standard'] },
})

export const getApiMessageTemplateHandler = defineHandler({
  response: { '~standard': MessageTemplateResponseSchema['~standard'] },
})

export const postApiMessageTemplateHandler = defineHandler({
  json: { '~standard': MessageTemplateRequestSchema['~standard'] },
  response: { '~standard': MessageTemplateResponseSchema['~standard'] },
})

export const postApiMessageTemplatePreviewHandler = defineHandler({
  json: { '~standard': PreviewMessageTemplateRequestSchema['~standard'] },
  response: { '~standard': PreviewMessageTemplateResponseSchema['~standard'] },
})

export const getApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: { '~standard': type({ messageTemplateId: 'string' })['~standard'] },
  response: { '~standard': MessageTemplateResponseSchema['~standard'] },
})

export const putApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: { '~standard': type({ messageTemplateId: 'string' })['~standard'] },
  json: { '~standard': MessageTemplateRequestSchema['~standard'] },
  response: { '~standard': MessageTemplateResponseSchema['~standard'] },
})

export const postApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: { '~standard': type({ messageTemplateId: 'string' })['~standard'] },
  json: { '~standard': MessageTemplateRequestSchema['~standard'] },
  response: { '~standard': MessageTemplateResponseSchema['~standard'] },
})

export const deleteApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: { '~standard': type({ messageTemplateId: 'string' })['~standard'] },
})

export const patchApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: { '~standard': type({ messageTemplateId: 'string' })['~standard'] },
  json: { '~standard': MessageTemplateRequestSchema['~standard'] },
  response: { '~standard': MessageTemplateResponseSchema['~standard'] },
})

export const getApiMessengerHandler = defineHandler({
  response: { '~standard': MessengerResponseSchema['~standard'] },
})

export const postApiMessengerHandler = defineHandler({
  json: { '~standard': MessengerRequestSchema['~standard'] },
  response: { '~standard': MessengerResponseSchema['~standard'] },
})

export const getApiMessengerMessengerIdHandler = defineHandler({
  param: { '~standard': type({ messengerId: 'string' })['~standard'] },
  response: { '~standard': MessengerResponseSchema['~standard'] },
})

export const putApiMessengerMessengerIdHandler = defineHandler({
  param: { '~standard': type({ messengerId: 'string' })['~standard'] },
  json: { '~standard': MessengerRequestSchema['~standard'] },
  response: { '~standard': MessengerResponseSchema['~standard'] },
})

export const postApiMessengerMessengerIdHandler = defineHandler({
  param: { '~standard': type({ messengerId: 'string' })['~standard'] },
  json: { '~standard': MessengerRequestSchema['~standard'] },
  response: { '~standard': MessengerResponseSchema['~standard'] },
})

export const deleteApiMessengerMessengerIdHandler = defineHandler({
  param: { '~standard': type({ messengerId: 'string' })['~standard'] },
})

export const patchApiMessengerMessengerIdHandler = defineHandler({
  param: { '~standard': type({ messengerId: 'string' })['~standard'] },
  json: { '~standard': MessengerRequestSchema['~standard'] },
  response: { '~standard': MessengerResponseSchema['~standard'] },
})

export const postApiPasswordlessLoginHandler = defineHandler({
  json: { '~standard': PasswordlessLoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const postApiPasswordlessSendHandler = defineHandler({
  json: { '~standard': PasswordlessSendRequestSchema['~standard'] },
})

export const postApiPasswordlessStartHandler = defineHandler({
  json: { '~standard': PasswordlessStartRequestSchema['~standard'] },
  response: { '~standard': PasswordlessStartResponseSchema['~standard'] },
})

export const getApiReactorHandler = defineHandler({
  response: { '~standard': ReactorResponseSchema['~standard'] },
})

export const putApiReactorHandler = defineHandler({})

export const postApiReactorHandler = defineHandler({
  json: { '~standard': ReactorRequestSchema['~standard'] },
})

export const deleteApiReactorHandler = defineHandler({})

export const getApiReactorMetricsHandler = defineHandler({
  response: { '~standard': ReactorMetricsResponseSchema['~standard'] },
})

export const getApiReportDailyActiveUserHandler = defineHandler({
  query: {
    '~standard': type({ 'applicationId?': 'string', 'start?': 'string', 'end?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DailyActiveUserReportResponseSchema['~standard'] },
})

export const getApiReportLoginHandler = defineHandler({
  query: {
    '~standard': type({
      'applicationId?': 'string',
      'loginId?': 'string',
      'start?': 'string',
      'end?': 'string',
      'loginIdTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'userId?': 'string',
    })['~standard'],
  },
  response: { '~standard': LoginReportResponseSchema['~standard'] },
})

export const getApiReportMonthlyActiveUserHandler = defineHandler({
  query: {
    '~standard': type({ 'applicationId?': 'string', 'start?': 'string', 'end?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': MonthlyActiveUserReportResponseSchema['~standard'] },
})

export const getApiReportRegistrationHandler = defineHandler({
  query: {
    '~standard': type({ 'applicationId?': 'string', 'start?': 'string', 'end?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': RegistrationReportResponseSchema['~standard'] },
})

export const getApiReportTotalsHandler = defineHandler({
  query: {
    '~standard': type({
      'excludes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TotalsReportResponseSchema['~standard'] },
})

export const getApiStatusHandler = defineHandler({
  response: { '~standard': StatusResponseSchema['~standard'] },
})

export const getApiSystemConfigurationHandler = defineHandler({
  response: { '~standard': SystemConfigurationResponseSchema['~standard'] },
})

export const putApiSystemConfigurationHandler = defineHandler({
  json: { '~standard': SystemConfigurationRequestSchema['~standard'] },
  response: { '~standard': SystemConfigurationResponseSchema['~standard'] },
})

export const patchApiSystemConfigurationHandler = defineHandler({
  json: { '~standard': SystemConfigurationRequestSchema['~standard'] },
  response: { '~standard': SystemConfigurationResponseSchema['~standard'] },
})

export const postApiSystemAuditLogHandler = defineHandler({
  json: { '~standard': AuditLogRequestSchema['~standard'] },
  response: { '~standard': AuditLogResponseSchema['~standard'] },
})

export const postApiSystemAuditLogSearchHandler = defineHandler({
  json: { '~standard': AuditLogSearchRequestSchema['~standard'] },
  response: { '~standard': AuditLogSearchResponseSchema['~standard'] },
})

export const getApiSystemAuditLogAuditLogIdHandler = defineHandler({
  param: { '~standard': type({ auditLogId: 'string' })['~standard'] },
  response: { '~standard': AuditLogResponseSchema['~standard'] },
})

export const postApiSystemEventLogSearchHandler = defineHandler({
  json: { '~standard': EventLogSearchRequestSchema['~standard'] },
  response: { '~standard': EventLogSearchResponseSchema['~standard'] },
})

export const getApiSystemEventLogEventLogIdHandler = defineHandler({
  param: { '~standard': type({ eventLogId: 'string' })['~standard'] },
  response: { '~standard': EventLogResponseSchema['~standard'] },
})

export const postApiSystemLoginRecordSearchHandler = defineHandler({
  json: { '~standard': LoginRecordSearchRequestSchema['~standard'] },
  response: { '~standard': LoginRecordSearchResponseSchema['~standard'] },
})

export const getApiSystemReindexHandler = defineHandler({})

export const postApiSystemReindexHandler = defineHandler({
  json: { '~standard': ReindexRequestSchema['~standard'] },
})

export const getApiSystemVersionHandler = defineHandler({
  response: { '~standard': VersionResponseSchema['~standard'] },
})

export const getApiSystemWebhookAttemptLogWebhookAttemptLogIdHandler = defineHandler({
  param: { '~standard': type({ webhookAttemptLogId: 'string' })['~standard'] },
  response: { '~standard': WebhookAttemptLogResponseSchema['~standard'] },
})

export const postApiSystemWebhookEventLogSearchHandler = defineHandler({
  json: { '~standard': WebhookEventLogSearchRequestSchema['~standard'] },
  response: { '~standard': WebhookEventLogSearchResponseSchema['~standard'] },
})

export const getApiSystemWebhookEventLogWebhookEventLogIdHandler = defineHandler({
  param: { '~standard': type({ webhookEventLogId: 'string' })['~standard'] },
  response: { '~standard': WebhookEventLogResponseSchema['~standard'] },
})

export const getApiTenantHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': TenantResponseSchema['~standard'] },
})

export const postApiTenantHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': TenantRequestSchema['~standard'] },
  response: { '~standard': TenantResponseSchema['~standard'] },
})

export const getApiTenantManagerHandler = defineHandler({
  response: { '~standard': TenantManagerConfigurationResponseSchema['~standard'] },
})

export const putApiTenantManagerHandler = defineHandler({
  json: { '~standard': TenantManagerConfigurationRequestSchema['~standard'] },
  response: { '~standard': TenantManagerConfigurationResponseSchema['~standard'] },
})

export const patchApiTenantManagerHandler = defineHandler({
  json: { '~standard': TenantManagerConfigurationRequestSchema['~standard'] },
  response: { '~standard': TenantManagerConfigurationResponseSchema['~standard'] },
})

export const putApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  json: { '~standard': TenantManagerIdentityProviderTypeConfigurationRequestSchema['~standard'] },
  response: {
    '~standard': TenantManagerIdentityProviderTypeConfigurationResponseSchema['~standard'],
  },
})

export const postApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  json: { '~standard': TenantManagerIdentityProviderTypeConfigurationRequestSchema['~standard'] },
  response: {
    '~standard': TenantManagerIdentityProviderTypeConfigurationResponseSchema['~standard'],
  },
})

export const deleteApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
})

export const patchApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  json: { '~standard': TenantManagerIdentityProviderTypeConfigurationRequestSchema['~standard'] },
  response: {
    '~standard': TenantManagerIdentityProviderTypeConfigurationResponseSchema['~standard'],
  },
})

export const getApiTenantPasswordValidationRulesHandler = defineHandler({
  response: { '~standard': PasswordValidationRulesResponseSchema['~standard'] },
})

export const getApiTenantPasswordValidationRulesTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string' })['~standard'] },
  response: { '~standard': PasswordValidationRulesResponseSchema['~standard'] },
})

export const postApiTenantSearchHandler = defineHandler({
  json: { '~standard': TenantSearchRequestSchema['~standard'] },
  response: { '~standard': TenantSearchResponseSchema['~standard'] },
})

export const getApiTenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': TenantResponseSchema['~standard'] },
})

export const putApiTenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': TenantRequestSchema['~standard'] },
  response: { '~standard': TenantResponseSchema['~standard'] },
})

export const postApiTenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': TenantRequestSchema['~standard'] },
  response: { '~standard': TenantResponseSchema['~standard'] },
})

export const deleteApiTenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string' })['~standard'] },
  query: { '~standard': type({ 'async?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': TenantDeleteRequestSchema['~standard'] },
})

export const patchApiTenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': TenantRequestSchema['~standard'] },
  response: { '~standard': TenantResponseSchema['~standard'] },
})

export const getApiThemeHandler = defineHandler({
  response: { '~standard': ThemeResponseSchema['~standard'] },
})

export const postApiThemeHandler = defineHandler({
  json: { '~standard': ThemeRequestSchema['~standard'] },
  response: { '~standard': ThemeResponseSchema['~standard'] },
})

export const postApiThemeSearchHandler = defineHandler({
  json: { '~standard': ThemeSearchRequestSchema['~standard'] },
  response: { '~standard': ThemeSearchResponseSchema['~standard'] },
})

export const getApiThemeThemeIdHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
  response: { '~standard': ThemeResponseSchema['~standard'] },
})

export const putApiThemeThemeIdHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
  json: { '~standard': ThemeRequestSchema['~standard'] },
  response: { '~standard': ThemeResponseSchema['~standard'] },
})

export const postApiThemeThemeIdHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
  json: { '~standard': ThemeRequestSchema['~standard'] },
  response: { '~standard': ThemeResponseSchema['~standard'] },
})

export const deleteApiThemeThemeIdHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
})

export const patchApiThemeThemeIdHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
  json: { '~standard': ThemeRequestSchema['~standard'] },
  response: { '~standard': ThemeResponseSchema['~standard'] },
})

export const postApiTwoFactorLoginHandler = defineHandler({
  json: { '~standard': TwoFactorLoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const getApiTwoFactorSecretHandler = defineHandler({
  response: { '~standard': SecretResponseSchema['~standard'] },
})

export const postApiTwoFactorSendHandler = defineHandler({
  json: { '~standard': TwoFactorSendRequestSchema['~standard'] },
})

export const postApiTwoFactorSendTwoFactorIdHandler = defineHandler({
  param: { '~standard': type({ twoFactorId: 'string' })['~standard'] },
  json: { '~standard': TwoFactorSendRequestSchema['~standard'] },
})

export const postApiTwoFactorStartHandler = defineHandler({
  json: { '~standard': TwoFactorStartRequestSchema['~standard'] },
  response: { '~standard': TwoFactorStartResponseSchema['~standard'] },
})

export const postApiTwoFactorStatusHandler = defineHandler({
  json: { '~standard': TwoFactorStatusRequestSchema['~standard'] },
  response: { '~standard': TwoFactorStatusResponseSchema['~standard'] },
})

export const getApiTwoFactorStatusTwoFactorTrustIdHandler = defineHandler({
  param: { '~standard': type({ twoFactorTrustId: 'string' })['~standard'] },
  query: { '~standard': type({ 'userId?': 'string', 'applicationId?': 'string' })['~standard'] },
  response: { '~standard': TwoFactorStatusResponseSchema['~standard'] },
})

export const getApiUserHandler = defineHandler({
  query: {
    '~standard': type({
      'verificationId?': 'string',
      'username?': 'string',
      'loginId?': 'string',
      'loginIdTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'email?': 'string',
      'changePasswordId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const postApiUserHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserRequestSchema['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const getApiUserActionHandler = defineHandler({
  query: { '~standard': type({ 'inactive?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': UserActionResponseSchema['~standard'] },
})

export const postApiUserActionHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserActionRequestSchema['~standard'] },
  response: { '~standard': UserActionResponseSchema['~standard'] },
})

export const getApiUserActionReasonHandler = defineHandler({
  response: { '~standard': UserActionReasonResponseSchema['~standard'] },
})

export const postApiUserActionReasonHandler = defineHandler({
  json: { '~standard': UserActionReasonRequestSchema['~standard'] },
  response: { '~standard': UserActionReasonResponseSchema['~standard'] },
})

export const getApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: { '~standard': type({ userActionReasonId: 'string' })['~standard'] },
  response: { '~standard': UserActionReasonResponseSchema['~standard'] },
})

export const putApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: { '~standard': type({ userActionReasonId: 'string' })['~standard'] },
  json: { '~standard': UserActionReasonRequestSchema['~standard'] },
  response: { '~standard': UserActionReasonResponseSchema['~standard'] },
})

export const postApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: { '~standard': type({ userActionReasonId: 'string' })['~standard'] },
  json: { '~standard': UserActionReasonRequestSchema['~standard'] },
  response: { '~standard': UserActionReasonResponseSchema['~standard'] },
})

export const deleteApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: { '~standard': type({ userActionReasonId: 'string' })['~standard'] },
})

export const patchApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: { '~standard': type({ userActionReasonId: 'string' })['~standard'] },
  json: { '~standard': UserActionReasonRequestSchema['~standard'] },
  response: { '~standard': UserActionReasonResponseSchema['~standard'] },
})

export const getApiUserActionUserActionIdHandler = defineHandler({
  param: { '~standard': type({ userActionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': UserActionResponseSchema['~standard'] },
})

export const putApiUserActionUserActionIdHandler = defineHandler({
  param: { '~standard': type({ userActionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reactivate?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserActionRequestSchema['~standard'] },
  response: { '~standard': UserActionResponseSchema['~standard'] },
})

export const postApiUserActionUserActionIdHandler = defineHandler({
  param: { '~standard': type({ userActionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserActionRequestSchema['~standard'] },
  response: { '~standard': UserActionResponseSchema['~standard'] },
})

export const deleteApiUserActionUserActionIdHandler = defineHandler({
  param: { '~standard': type({ userActionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'hardDelete?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const patchApiUserActionUserActionIdHandler = defineHandler({
  param: { '~standard': type({ userActionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserActionRequestSchema['~standard'] },
  response: { '~standard': UserActionResponseSchema['~standard'] },
})

export const getApiUserActionHandler2 = defineHandler({
  query: {
    '~standard': type({ 'userId?': 'string', 'active?': 'string', 'preventingLogin?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ActionResponseSchema['~standard'] },
})

export const postApiUserActionHandler2 = defineHandler({
  json: { '~standard': ActionRequestSchema['~standard'] },
  response: { '~standard': ActionResponseSchema['~standard'] },
})

export const getApiUserActionActionIdHandler = defineHandler({
  param: { '~standard': type({ actionId: 'string' })['~standard'] },
  response: { '~standard': ActionResponseSchema['~standard'] },
})

export const putApiUserActionActionIdHandler = defineHandler({
  param: { '~standard': type({ actionId: 'string' })['~standard'] },
  json: { '~standard': ActionRequestSchema['~standard'] },
  response: { '~standard': ActionResponseSchema['~standard'] },
})

export const deleteApiUserActionActionIdHandler = defineHandler({
  param: { '~standard': type({ actionId: 'string' })['~standard'] },
  json: { '~standard': ActionRequestSchema['~standard'] },
  response: { '~standard': ActionResponseSchema['~standard'] },
})

export const deleteApiUserBulkHandler = defineHandler({
  query: {
    '~standard': type({ 'userId?': 'string', 'dryRun?': 'string', 'hardDelete?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': UserDeleteRequestSchema['~standard'] },
  response: { '~standard': UserDeleteResponseSchema['~standard'] },
})

export const getApiUserChangePasswordHandler = defineHandler({
  query: {
    '~standard': type({
      'loginId?': 'string',
      'loginIdTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ipAddress?': 'string',
    })['~standard'],
  },
})

export const postApiUserChangePasswordHandler = defineHandler({
  json: { '~standard': ChangePasswordRequestSchema['~standard'] },
  response: { '~standard': ChangePasswordResponseSchema['~standard'] },
})

export const getApiUserChangePasswordChangePasswordIdHandler = defineHandler({
  param: { '~standard': type({ changePasswordId: 'string' })['~standard'] },
  query: { '~standard': type({ 'ipAddress?': 'string' })['~standard'] },
})

export const postApiUserChangePasswordChangePasswordIdHandler = defineHandler({
  param: { '~standard': type({ changePasswordId: 'string' })['~standard'] },
  json: { '~standard': ChangePasswordRequestSchema['~standard'] },
  response: { '~standard': ChangePasswordResponseSchema['~standard'] },
})

export const postApiUserCommentHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserCommentRequestSchema['~standard'] },
  response: { '~standard': UserCommentResponseSchema['~standard'] },
})

export const postApiUserCommentSearchHandler = defineHandler({
  json: { '~standard': UserCommentSearchRequestSchema['~standard'] },
  response: { '~standard': UserCommentSearchResponseSchema['~standard'] },
})

export const getApiUserCommentUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': UserCommentResponseSchema['~standard'] },
})

export const getApiUserConsentHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  response: { '~standard': UserConsentResponseSchema['~standard'] },
})

export const postApiUserConsentHandler = defineHandler({
  json: { '~standard': UserConsentRequestSchema['~standard'] },
  response: { '~standard': UserConsentResponseSchema['~standard'] },
})

export const getApiUserConsentUserConsentIdHandler = defineHandler({
  param: { '~standard': type({ userConsentId: 'string' })['~standard'] },
  response: { '~standard': UserConsentResponseSchema['~standard'] },
})

export const putApiUserConsentUserConsentIdHandler = defineHandler({
  param: { '~standard': type({ userConsentId: 'string' })['~standard'] },
  json: { '~standard': UserConsentRequestSchema['~standard'] },
  response: { '~standard': UserConsentResponseSchema['~standard'] },
})

export const postApiUserConsentUserConsentIdHandler = defineHandler({
  param: { '~standard': type({ userConsentId: 'string' })['~standard'] },
  json: { '~standard': UserConsentRequestSchema['~standard'] },
  response: { '~standard': UserConsentResponseSchema['~standard'] },
})

export const deleteApiUserConsentUserConsentIdHandler = defineHandler({
  param: { '~standard': type({ userConsentId: 'string' })['~standard'] },
})

export const patchApiUserConsentUserConsentIdHandler = defineHandler({
  param: { '~standard': type({ userConsentId: 'string' })['~standard'] },
  json: { '~standard': UserConsentRequestSchema['~standard'] },
  response: { '~standard': UserConsentResponseSchema['~standard'] },
})

export const getApiUserFamilyHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': FamilyResponseSchema['~standard'] },
})

export const postApiUserFamilyHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': FamilyRequestSchema['~standard'] },
  response: { '~standard': FamilyResponseSchema['~standard'] },
})

export const getApiUserFamilyPendingHandler = defineHandler({
  query: { '~standard': type({ 'parentEmail?': 'string' })['~standard'] },
  response: { '~standard': PendingResponseSchema['~standard'] },
})

export const postApiUserFamilyRequestHandler = defineHandler({
  json: { '~standard': FamilyEmailRequestSchema['~standard'] },
})

export const getApiUserFamilyFamilyIdHandler = defineHandler({
  param: { '~standard': type({ familyId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': FamilyResponseSchema['~standard'] },
})

export const putApiUserFamilyFamilyIdHandler = defineHandler({
  param: { '~standard': type({ familyId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': FamilyRequestSchema['~standard'] },
  response: { '~standard': FamilyResponseSchema['~standard'] },
})

export const postApiUserFamilyFamilyIdHandler = defineHandler({
  param: { '~standard': type({ familyId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': FamilyRequestSchema['~standard'] },
  response: { '~standard': FamilyResponseSchema['~standard'] },
})

export const deleteApiUserFamilyFamilyIdUserIdHandler = defineHandler({
  param: { '~standard': type({ familyId: 'string', userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
})

export const postApiUserForgotPasswordHandler = defineHandler({
  json: { '~standard': ForgotPasswordRequestSchema['~standard'] },
  response: { '~standard': ForgotPasswordResponseSchema['~standard'] },
})

export const postApiUserImportHandler = defineHandler({
  json: { '~standard': ImportRequestSchema['~standard'] },
})

export const getApiUserRecentLoginHandler = defineHandler({
  query: {
    '~standard': type({ 'userId?': 'string', 'offset?': 'string', 'limit?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': RecentLoginResponseSchema['~standard'] },
})

export const postApiUserRefreshTokenImportHandler = defineHandler({
  json: { '~standard': RefreshTokenImportRequestSchema['~standard'] },
})

export const postApiUserRegistrationHandler = defineHandler({
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': RegistrationRequestSchema['~standard'] },
  response: { '~standard': RegistrationResponseSchema['~standard'] },
})

export const putApiUserRegistrationUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': RegistrationRequestSchema['~standard'] },
  response: { '~standard': RegistrationResponseSchema['~standard'] },
})

export const postApiUserRegistrationUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': RegistrationRequestSchema['~standard'] },
  response: { '~standard': RegistrationResponseSchema['~standard'] },
})

export const patchApiUserRegistrationUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': RegistrationRequestSchema['~standard'] },
  response: { '~standard': RegistrationResponseSchema['~standard'] },
})

export const getApiUserRegistrationUserIdApplicationIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': RegistrationResponseSchema['~standard'] },
})

export const deleteApiUserRegistrationUserIdApplicationIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', applicationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': RegistrationDeleteRequestSchema['~standard'] },
})

export const getApiUserSearchHandler = defineHandler({
  query: { '~standard': type({ 'ids?': 'string' })['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const putApiUserSearchHandler = defineHandler({})

export const postApiUserSearchHandler = defineHandler({
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getApiUserTwoFactorRecoveryCodeUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': TwoFactorRecoveryCodeResponseSchema['~standard'] },
})

export const postApiUserTwoFactorRecoveryCodeUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': TwoFactorRecoveryCodeResponseSchema['~standard'] },
})

export const putApiUserTwoFactorUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': TwoFactorUpdateRequestSchema['~standard'] },
})

export const postApiUserTwoFactorUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': TwoFactorRequestSchema['~standard'] },
  response: { '~standard': TwoFactorResponseSchema['~standard'] },
})

export const deleteApiUserTwoFactorUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'methodId?': 'string', 'code?': 'string' })['~standard'] },
  json: { '~standard': TwoFactorDisableRequestSchema['~standard'] },
})

export const putApiUserVerifyEmailHandler = defineHandler({
  query: {
    '~standard': type({
      'applicationId?': 'string',
      'email?': 'string',
      'sendVerifyEmail?': 'string',
    })['~standard'],
  },
  response: { '~standard': VerifyEmailResponseSchema['~standard'] },
})

export const postApiUserVerifyEmailHandler = defineHandler({
  json: { '~standard': VerifyEmailRequestSchema['~standard'] },
})

export const putApiUserVerifyRegistrationHandler = defineHandler({
  query: {
    '~standard': type({
      'email?': 'string',
      'applicationId?': 'string',
      'sendVerifyPasswordEmail?': 'string',
    })['~standard'],
  },
  response: { '~standard': VerifyRegistrationResponseSchema['~standard'] },
})

export const postApiUserVerifyRegistrationHandler = defineHandler({
  json: { '~standard': VerifyRegistrationRequestSchema['~standard'] },
})

export const getApiUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const putApiUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reactivate?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserRequestSchema['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const postApiUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserRequestSchema['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const deleteApiUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'hardDelete?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserDeleteSingleRequestSchema['~standard'] },
})

export const patchApiUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-fusionauth-tenantid?': 'string.uuid' })['~standard'] },
  json: { '~standard': UserRequestSchema['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const getApiWebauthnHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  response: { '~standard': WebAuthnCredentialResponseSchema['~standard'] },
})

export const deleteApiWebauthnHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
})

export const postApiWebauthnAssertHandler = defineHandler({
  json: { '~standard': WebAuthnLoginRequestSchema['~standard'] },
  response: { '~standard': WebAuthnAssertResponseSchema['~standard'] },
})

export const postApiWebauthnImportHandler = defineHandler({
  json: { '~standard': WebAuthnCredentialImportRequestSchema['~standard'] },
})

export const postApiWebauthnLoginHandler = defineHandler({
  json: { '~standard': WebAuthnLoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const postApiWebauthnRegisterCompleteHandler = defineHandler({
  json: { '~standard': WebAuthnRegisterCompleteRequestSchema['~standard'] },
  response: { '~standard': WebAuthnRegisterCompleteResponseSchema['~standard'] },
})

export const postApiWebauthnRegisterStartHandler = defineHandler({
  json: { '~standard': WebAuthnRegisterStartRequestSchema['~standard'] },
  response: { '~standard': WebAuthnRegisterStartResponseSchema['~standard'] },
})

export const postApiWebauthnStartHandler = defineHandler({
  json: { '~standard': WebAuthnStartRequestSchema['~standard'] },
  response: { '~standard': WebAuthnStartResponseSchema['~standard'] },
})

export const getApiWebauthnIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WebAuthnCredentialResponseSchema['~standard'] },
})

export const deleteApiWebauthnIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiWebhookHandler = defineHandler({
  response: { '~standard': WebhookResponseSchema['~standard'] },
})

export const postApiWebhookHandler = defineHandler({
  json: { '~standard': WebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookResponseSchema['~standard'] },
})

export const getApiWebhookSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'description?': 'string',
      'numberOfResults?': 'string',
      'orderBy?': 'string',
      'startRow?': 'string',
      'tenantId?': 'string',
      'url?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookSearchResponseSchema['~standard'] },
})

export const postApiWebhookSearchHandler = defineHandler({
  json: { '~standard': WebhookSearchRequestSchema['~standard'] },
  response: { '~standard': WebhookSearchResponseSchema['~standard'] },
})

export const getApiWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookResponseSchema['~standard'] },
})

export const putApiWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  json: { '~standard': WebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookResponseSchema['~standard'] },
})

export const postApiWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  json: { '~standard': WebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookResponseSchema['~standard'] },
})

export const deleteApiWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
})

export const patchApiWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  json: { '~standard': WebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookResponseSchema['~standard'] },
})

export const postOauth2DeviceApproveHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': type('string').describe(
        'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
      ),
      'client_secret?': type('string').describe(
        'The client secret. This value will be required if client authentication is enabled.',
      ),
      'user_code?': type('string').describe('The end-user verification code.'),
    })['~standard'],
  },
  response: { '~standard': DeviceApprovalResponseSchema['~standard'] },
})

export const postOauth2DeviceUserCodeHandler = defineHandler({})

export const getOauth2DeviceValidateHandler = defineHandler({
  query: { '~standard': type({ 'user_code?': 'string', 'client_id?': 'string' })['~standard'] },
})

export const postOauth2DeviceAuthorizeHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': type('string').describe(
        'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
      ),
      'client_secret?': type('string').describe(
        'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
      ),
      'scope?': type('string').describe(
        "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
      ),
    })['~standard'],
  },
  response: { '~standard': DeviceResponseSchema['~standard'] },
})

export const postOauth2IntrospectHandler = defineHandler({
  form: {
    '~standard': type({
      'token?': type('string').describe(
        'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
      ),
    })['~standard'],
  },
  response: { '~standard': IntrospectResponseSchema['~standard'] },
})

export const postOauth2TokenHandler = defineHandler({
  form: {
    '~standard': type({
      'username?': type('string').describe(
        'The login identifier of the user. The login identifier can be either the email or the username.',
      ),
      'password?': type('string').describe('The user’s password.'),
      'client_id?': type('string').describe(
        'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
      ),
      'client_secret?': type('string').describe(
        'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
      ),
      'grant_type?': type('string').describe(
        'The grant type to be used. This value must be set to password',
      ),
      'scope?': type('string').describe(
        'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
      ),
      'user_code?': type('string').describe(
        'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const getOauth2UserinfoHandler = defineHandler({
  response: { '~standard': UserinfoResponseSchema['~standard'] },
})
