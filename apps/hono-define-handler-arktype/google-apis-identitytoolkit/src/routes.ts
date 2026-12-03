import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema = type({
  'disallowedRegions?': type('string[]').describe(
    'Two letter unicode region codes to disallow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
  ),
}).describe(
  'Defines a policy of allowing every region by default and adding disallowed regions to a disallow list.',
)

export type GoogleCloudIdentitytoolkitAdminV2AllowByDefault =
  typeof GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema = type({
  'allowedRegions?': type('string[]').describe(
    'Two letter unicode region codes to allow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
  ),
}).describe('Defines a policy of only allowing regions by explicitly adding them to an allowlist.')

export type GoogleCloudIdentitytoolkitAdminV2AllowlistOnly =
  typeof GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema.infer

export const GoogleCloudIdentitytoolkitAdminV2AnonymousSchema = type({
  'enabled?': type('boolean').describe(
    'Whether anonymous user auth is enabled for the project or not.',
  ),
}).describe('Configuration options related to authenticating an anonymous user.')

export type GoogleCloudIdentitytoolkitAdminV2Anonymous =
  typeof GoogleCloudIdentitytoolkitAdminV2AnonymousSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema = type({
  'keyId?': type('string').describe('Key ID for the private key.'),
  'privateKey?': type('string').describe('Private key used for signing the client secret JWT.'),
  'teamId?': type('string').describe('Apple Developer Team ID.'),
}).describe('Additional config for Apple for code flow.')

export type GoogleCloudIdentitytoolkitAdminV2CodeFlowConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema = type({
  'bundleIds?': type('string[]').describe("A list of Bundle ID's usable by this project"),
  'codeFlowConfig?': GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema,
}).describe('Additional config for SignInWithApple.')

export type GoogleCloudIdentitytoolkitAdminV2AppleSignInConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema = type({
  'accessToken?': type('boolean').describe(
    "Whether to pass the user's OAuth identity provider's access token.",
  ),
  'idToken?': type('boolean').describe(
    "Whether to pass the user's OIDC identity provider's ID token.",
  ),
  'refreshToken?': type('boolean').describe(
    "Whether to pass the user's OAuth identity provider's refresh token.",
  ),
}).describe('Indicates which credentials to pass to the registered Blocking Functions.')

export type GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentials =
  typeof GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2TriggerSchema = type({
  'functionUri?': type('string').describe('HTTP URI trigger for the Cloud Function.'),
  'updateTime?': type('string').describe('When the trigger was changed.'),
}).describe('Synchronous Cloud Function with HTTP Trigger')

export type GoogleCloudIdentitytoolkitAdminV2Trigger =
  typeof GoogleCloudIdentitytoolkitAdminV2TriggerSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema = type({
  'forwardInboundCredentials?':
    GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema.describe(
      'The user credentials to include in the JWT payload that is sent to the registered Blocking Functions.',
    ),
  'triggers?': type({ '[string]': GoogleCloudIdentitytoolkitAdminV2TriggerSchema }).describe(
    'Map of Trigger to event type. Key should be one of the supported event types: "beforeCreate", "beforeSignIn"',
  ),
}).describe('Configuration related to Blocking Functions.')

export type GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2PermissionsSchema = type({
  'disabledUserDeletion?': type('boolean').describe(
    'When true, end users cannot delete their account on the associated project through any of our API methods',
  ),
  'disabledUserSignup?': type('boolean').describe(
    'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
  ),
}).describe("Configuration related to restricting a user's ability to affect their account.")

export type GoogleCloudIdentitytoolkitAdminV2Permissions =
  typeof GoogleCloudIdentitytoolkitAdminV2PermissionsSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema = type({
  'apiKey?': type('string').describe(
    'Output only. API key that can be used when making requests for this project.',
  ),
  'firebaseSubdomain?': type('string').describe('Output only. Firebase subdomain.'),
  'permissions?': GoogleCloudIdentitytoolkitAdminV2PermissionsSchema.describe(
    "Configuration related to restricting a user's ability to affect their account.",
  ),
}).describe(
  'Options related to how clients making requests on behalf of a project should be configured.',
)

export type GoogleCloudIdentitytoolkitAdminV2ClientConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema = type({
  'disabledUserDeletion?': type('boolean').describe(
    'When true, end users cannot delete their account on the associated project through any of our API methods',
  ),
  'disabledUserSignup?': type('boolean').describe(
    'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
  ),
}).describe("Configuration related to restricting a user's ability to affect their account.")

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissions =
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema = type({
  'permissions?': GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema.describe(
    "Configuration related to restricting a user's ability to affect their account.",
  ),
}).describe(
  'Options related to how clients making requests on behalf of a tenant should be configured.',
)

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema = type({
  'enableImprovedEmailPrivacy?': type('boolean').describe(
    "Migrates the project to a state of improved email privacy. For example certain error codes are more generic to avoid giving away information on whether the account exists. In addition, this disables certain features that as a side-effect allow user enumeration. Enabling this toggle disables the fetchSignInMethodsForEmail functionality and changing the user's email to an unverified email. It is recommended to remove dependence on this functionality and enable this toggle to improve user privacy.",
  ),
}).describe(
  'Configuration for settings related to email privacy and public visibility. Settings in this config protect against email enumeration, but may make some trade-offs in user-friendliness.',
)

export type GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema = type({
  'adjacentIntervals?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The allowed number of adjacent intervals that will be used for verification to avoid clock skew.',
  ),
}).describe('TotpMFAProviderConfig represents the TOTP based MFA provider.')

export type GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema = type({
  'state?': type("'MFA_STATE_UNSPECIFIED' | 'DISABLED' | 'ENABLED' | 'MANDATORY'").describe(
    'Describes the state of the MultiFactor Authentication type.',
  ),
  'totpProviderConfig?': GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema.describe(
    'TOTP MFA provider config for this project.',
  ),
}).describe('ProviderConfig describes the supported MFA providers along with their configurations.')

export type GoogleCloudIdentitytoolkitAdminV2ProviderConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema = type({
  'enabledProviders?': type("'PROVIDER_UNSPECIFIED' | 'PHONE_SMS'")
    .array()
    .describe('A list of usable second factors for this project.'),
  'providerConfigs?': type(GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema)
    .array()
    .describe(
      "A list of usable second factors for this project along with their configurations. This field does not support phone based MFA, for that use the 'enabled_providers' field.",
    ),
  'state?': type("'STATE_UNSPECIFIED' | 'DISABLED' | 'ENABLED' | 'MANDATORY'").describe(
    'Whether MultiFactor Authentication has been enabled for this project.',
  ),
}).describe('Options related to MultiFactor Authentication for the project.')

export type GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema = type({
  'enabled?': type('boolean').describe('Whether logging is enabled for this project or not.'),
}).describe('Configuration for logging requests made to this project to Stackdriver Logging')

export type GoogleCloudIdentitytoolkitAdminV2RequestLogging =
  typeof GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema = type({
  'requestLogging?': GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema.describe(
    'Configuration for logging requests made to this project to Stackdriver Logging',
  ),
}).describe('Configuration related to monitoring project activity.')

export type GoogleCloudIdentitytoolkitAdminV2MonitoringConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema = type({
  'allowTenants?': type('boolean').describe('Whether this project can have tenants or not.'),
  'defaultTenantLocation?': type('string').describe(
    'The default cloud parent org or folder that the tenant project should be created under. The parent resource name should be in the format of "/", such as "folders/123" or "organizations/456". If the value is not set, the tenant will be created under the same organization or folder as the agent project.',
  ),
}).describe('Configuration related to multi-tenant functionality.')

export type GoogleCloudIdentitytoolkitAdminV2MultiTenantConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema = type({
  'body?': type('string').describe('Email body'),
  'bodyFormat?': type("'BODY_FORMAT_UNSPECIFIED' | 'PLAIN_TEXT' | 'HTML'").describe(
    'Email body format',
  ),
  'customized?': type('boolean').describe(
    'Output only. Whether the body or subject of the email is customized.',
  ),
  'replyTo?': type('string').describe('Reply-to address'),
  'senderDisplayName?': type('string').describe('Sender display name'),
  'senderLocalPart?': type('string').describe('Local part of From address'),
  'subject?': type('string').describe('Subject of the email'),
}).describe(
  "Email template. The subject and body fields can contain the following placeholders which will be replaced with the appropriate values: %LINK% - The link to use to redeem the send OOB code. %EMAIL% - The email where the email is being sent. %NEW_EMAIL% - The new email being set for the account (when applicable). %APP_NAME% - The GCP project's display name. %DISPLAY_NAME% - The user's display name.",
)

export type GoogleCloudIdentitytoolkitAdminV2EmailTemplate =
  typeof GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema = type({
  'customDomain?': type('string').describe('Output only. The applied verified custom domain.'),
  'customDomainState?': type(
    "'VERIFICATION_STATE_UNSPECIFIED' | 'NOT_STARTED' | 'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED'",
  ).describe(
    'Output only. The current verification state of the custom domain. The custom domain will only be used once the domain verification is successful.',
  ),
  'domainVerificationRequestTime?': type('string').describe(
    'Output only. The timestamp of initial request for the current domain verification.',
  ),
  'pendingCustomDomain?': type('string').describe(
    "Output only. The custom domain that's to be verified.",
  ),
  'useCustomDomain?': type('boolean').describe('Whether to use custom domain.'),
}).describe(
  'Information of custom domain DNS verification. By default, default_domain will be used. A custom domain can be configured using VerifyCustomDomain.',
)

export type GoogleCloudIdentitytoolkitAdminV2DnsInfo =
  typeof GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SmtpSchema = type({
  'host?': type('string').describe('SMTP relay host'),
  'password?': type('string').describe('SMTP relay password'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SMTP relay port',
  ),
  'securityMode?': type("'SECURITY_MODE_UNSPECIFIED' | 'SSL' | 'START_TLS'").describe(
    'SMTP security mode.',
  ),
  'senderEmail?': type('string').describe('Sender email for the SMTP relay'),
  'username?': type('string').describe('SMTP relay username'),
}).describe('Configuration for SMTP relay')

export type GoogleCloudIdentitytoolkitAdminV2Smtp =
  typeof GoogleCloudIdentitytoolkitAdminV2SmtpSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SendEmailSchema = type({
  'callbackUri?': type('string').describe('action url in email template.'),
  'changeEmailTemplate?': GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.describe(
    'Email template for change email',
  ),
  'dnsInfo?': GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema.describe(
    'Information of custom domain DNS verification.',
  ),
  'legacyResetPasswordTemplate?': GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.describe(
    'Reset password email template for legacy Firebase V1 app.',
  ),
  'method?': type("'METHOD_UNSPECIFIED' | 'DEFAULT' | 'CUSTOM_SMTP'").describe(
    'The method used for sending an email.',
  ),
  'resetPasswordTemplate?': GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.describe(
    'Email template for reset password',
  ),
  'revertSecondFactorAdditionTemplate?':
    GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.describe(
      'Email template for reverting second factor addition emails',
    ),
  'smtp?': GoogleCloudIdentitytoolkitAdminV2SmtpSchema.describe('Use a custom SMTP relay'),
  'verifyEmailTemplate?': GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.describe(
    'Email template for verify email',
  ),
}).describe('Options for email sending.')

export type GoogleCloudIdentitytoolkitAdminV2SendEmail =
  typeof GoogleCloudIdentitytoolkitAdminV2SendEmailSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema = type({
  'content?': type('string').describe(
    "Output only. The SMS's content. Can contain the following placeholders which will be replaced with the appropriate values: %APP_NAME% - For Android or iOS apps, the app's display name. For web apps, the domain hosting the application. %LOGIN_CODE% - The OOB code being sent in the SMS.",
  ),
}).describe('The template to use when sending an SMS.')

export type GoogleCloudIdentitytoolkitAdminV2SmsTemplate =
  typeof GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SendSmsSchema = type({
  'smsTemplate?': GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema.describe(
    'Output only. The template to use when sending an SMS.',
  ),
  'useDeviceLocale?': type('boolean').describe(
    'Whether to use the accept_language header for SMS.',
  ),
}).describe('Options for SMS sending.')

export type GoogleCloudIdentitytoolkitAdminV2SendSms =
  typeof GoogleCloudIdentitytoolkitAdminV2SendSmsSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema = type({
  'defaultLocale?': type('string').describe(
    'Default locale used for email and SMS in IETF BCP 47 format.',
  ),
  'sendEmail?': GoogleCloudIdentitytoolkitAdminV2SendEmailSchema.describe(
    'Options for email sending.',
  ),
  'sendSms?': GoogleCloudIdentitytoolkitAdminV2SendSmsSchema.describe('Options for SMS sending.'),
}).describe('Configuration related to sending notifications to users.')

export type GoogleCloudIdentitytoolkitAdminV2NotificationConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema = type({
  'quota?': type('string').describe(
    "Corresponds to the 'refill_token_count' field in QuotaServer config",
  ),
  'quotaDuration?': type('string').describe('How long this quota will be active for'),
  'startTime?': type('string').describe('When this quota will take affect'),
}).describe('Temporary quota increase / decrease')

export type GoogleCloudIdentitytoolkitAdminV2TemporaryQuota =
  typeof GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema = type({
  'signUpQuotaConfig?': GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema.describe(
    'Quota for the Signup endpoint, if overwritten. Signup quota is measured in sign ups per project per hour per IP.',
  ),
}).describe('Configuration related to quotas.')

export type GoogleCloudIdentitytoolkitAdminV2QuotaConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema = type({
  'action?': type("'RECAPTCHA_ACTION_UNSPECIFIED' | 'BLOCK'").describe(
    'The action taken if the reCAPTCHA score of a request is within the interval [start_score, end_score].',
  ),
  'endScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The end score (inclusive) of the score range for an action. Must be a value between 0.0 and 1.0, at 11 discrete values; e.g. 0, 0.1, 0.2, 0.3, ... 0.9, 1.0. A score of 0.0 indicates the riskiest request (likely a bot), whereas 1.0 indicates the safest request (likely a human). See https://cloud.google.com/recaptcha-enterprise/docs/interpret-assessment.',
    ),
}).describe(
  'The config for a reCAPTCHA managed rule. Models a single interval [start_score, end_score]. The start_score is implicit. It is either the closest smaller end_score (if one is available) or 0. Intervals in aggregate span [0, 1] without overlapping.',
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRule =
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema = type({
  'key?': type('string').describe(
    'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}"',
  ),
  'type?': type("'CLIENT_TYPE_UNSPECIFIED' | 'WEB' | 'IOS' | 'ANDROID'").describe(
    "The client's platform type.",
  ),
}).describe(
  'The reCAPTCHA key config. reCAPTCHA Enterprise offers different keys for different client platforms.',
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaKey =
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema.infer

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema = type({
  'emailPasswordEnforcementState?': type(
    "'RECAPTCHA_PROVIDER_ENFORCEMENT_STATE_UNSPECIFIED' | 'OFF' | 'AUDIT' | 'ENFORCE'",
  ).describe(
    'The reCAPTCHA config for email/password provider, containing the enforcement status. The email/password provider contains all related user flows protected by reCAPTCHA.',
  ),
  'managedRules?': type(GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema)
    .array()
    .describe(
      'The managed rules for authentication action based on reCAPTCHA scores. The rules are shared across providers for a given tenant project.',
    ),
  'recaptchaKeys?': type(GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema)
    .array()
    .describe('Output only. The reCAPTCHA keys.'),
  'useAccountDefender?': type('boolean').describe(
    'Whether to use the account defender for reCAPTCHA assessment. Defaults to `false`.',
  ),
}).describe('The reCAPTCHA Enterprise integration config.')

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2EmailSchema = type({
  'enabled?': type('boolean').describe('Whether email auth is enabled for the project or not.'),
  'passwordRequired?': type('boolean').describe(
    'Whether a password is required for email auth or not. If true, both an email and password must be provided to sign in. If false, a user may sign in via either email/password or email link.',
  ),
}).describe('Configuration options related to authenticating a user by their email address.')

export type GoogleCloudIdentitytoolkitAdminV2Email =
  typeof GoogleCloudIdentitytoolkitAdminV2EmailSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2HashConfigSchema = type({
  'algorithm?': type(
    "'HASH_ALGORITHM_UNSPECIFIED' | 'HMAC_SHA256' | 'HMAC_SHA1' | 'HMAC_MD5' | 'SCRYPT' | 'PBKDF_SHA1' | 'MD5' | 'HMAC_SHA512' | 'SHA1' | 'BCRYPT' | 'PBKDF2_SHA256' | 'SHA256' | 'SHA512' | 'STANDARD_SCRYPT'",
  ).describe('Output only. Different password hash algorithms used in Identity Toolkit.'),
  'memoryCost?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Memory cost for hash calculation. Used by scrypt and other similar password derivation algorithms. See https://tools.ietf.org/html/rfc7914 for explanation of field.',
  ),
  'rounds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. How many rounds for hash calculation. Used by scrypt and other similar password derivation algorithms.',
  ),
  'saltSeparator?': type('string').describe(
    'Output only. Non-printable character to be inserted between the salt and plain text password in base64.',
  ),
  'signerKey?': type('string').describe('Output only. Signer key in base64.'),
}).describe(
  "History information of the hash algorithm and key. Different accounts' passwords may be generated by different version.",
)

export type GoogleCloudIdentitytoolkitAdminV2HashConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema = type({
  'enabled?': type('boolean').describe(
    'Whether phone number auth is enabled for the project or not.',
  ),
  'testPhoneNumbers?': type({ '[string]': 'string' }).describe(
    'A map of that can be used for phone auth testing.',
  ),
}).describe('Configuration options related to authenticated a user by their phone number.')

export type GoogleCloudIdentitytoolkitAdminV2PhoneNumber =
  typeof GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema = type({
  'allowDuplicateEmails?': type('boolean').describe(
    'Whether to allow more than one account to have the same email.',
  ),
  'anonymous?': GoogleCloudIdentitytoolkitAdminV2AnonymousSchema.describe(
    'Configuration options related to authenticating an anonymous user.',
  ),
  'email?': GoogleCloudIdentitytoolkitAdminV2EmailSchema.describe(
    'Configuration options related to authenticating a user by their email address.',
  ),
  'hashConfig?': GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.describe(
    'Output only. Hash config information.',
  ),
  'phoneNumber?': GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema.describe(
    'Configuration options related to authenticated a user by their phone number.',
  ),
}).describe('Configuration related to local sign in methods.')

export type GoogleCloudIdentitytoolkitAdminV2SignInConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema = type({
  'allowByDefault?': GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema.describe(
    'A policy of allowing SMS to every region by default and adding disallowed regions to a disallow list.',
  ),
  'allowlistOnly?': GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema.describe(
    'A policy of only allowing regions by explicitly adding them to an allowlist.',
  ),
}).describe(
  'Configures the regions where users are allowed to send verification SMS for the project or tenant. This is based on the calling code of the destination phone number.',
)

export type GoogleCloudIdentitytoolkitAdminV2SmsRegionConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ConfigSchema = type({
  'authorizedDomains?': type('string[]').describe('List of domains authorized for OAuth redirects'),
  'autodeleteAnonymousUsers?': type('boolean').describe(
    'Whether anonymous users will be auto-deleted after a period of 30 days.',
  ),
  'blockingFunctions?': GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema.describe(
    'Configuration related to blocking functions.',
  ),
  'client?': GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema.describe(
    'Options related to how clients making requests on behalf of a project should be configured.',
  ),
  'emailPrivacyConfig?': GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.describe(
    'Configuration for settings related to email privacy and public visibility.',
  ),
  'mfa?': GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.describe(
    "Configuration for this project's multi-factor authentication, including whether it is active and what factors can be used for the second factor",
  ),
  'monitoring?': GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.describe(
    'Configuration related to monitoring project activity.',
  ),
  'multiTenant?': GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema.describe(
    'Configuration related to multi-tenant functionality.',
  ),
  'name?': type('string').describe(
    'Output only. The name of the Config resource. Example: "projects/my-awesome-project/config"',
  ),
  'notification?': GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema.describe(
    'Configuration related to sending notifications to users.',
  ),
  'quota?': GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema.describe(
    'Configuration related to quotas.',
  ),
  'recaptchaConfig?': GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.describe(
    'The project-level reCAPTCHA config.',
  ),
  'signIn?': GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema.describe(
    'Configuration related to local sign in methods.',
  ),
  'smsRegionConfig?': GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.describe(
    'Configures which regions are enabled for SMS verification code sending.',
  ),
  'subtype?': type("'SUBTYPE_UNSPECIFIED' | 'IDENTITY_PLATFORM' | 'FIREBASE_AUTH'").describe(
    'Output only. The subtype of this config.',
  ),
}).describe('Represents an Identity Toolkit project.')

export type GoogleCloudIdentitytoolkitAdminV2Config =
  typeof GoogleCloudIdentitytoolkitAdminV2ConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema = type({
  'description?': type('string').describe('Description of the Idp'),
  'idpId?': type('string').describe('Id the of Idp'),
}).describe('Standard Identity Toolkit-trusted IDPs.')

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdp =
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema = type({
  'appleSignInConfig?': GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.describe(
    'Additional config for Apple-based projects.',
  ),
  'clientId?': type('string').describe('OAuth client ID.'),
  'clientSecret?': type('string').describe('OAuth client secret.'),
  'enabled?': type('boolean').describe('True if allows the user to sign in with the provider.'),
  'name?': type('string').describe(
    'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
  ),
}).describe(
  'Configurations options for authenticating with a the standard set of Identity Toolkit-trusted IDPs.',
)

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema = type({
  'x509Certificate?': type('string').describe('The x509 certificate'),
}).describe(
  "The IDP's certificate data to verify the signature in the SAMLResponse issued by the IDP.",
)

export type GoogleCloudIdentitytoolkitAdminV2IdpCertificate =
  typeof GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema = type({
  'idpCertificates?': type(GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema)
    .array()
    .describe("IDP's public keys for verifying signature in the assertions."),
  'idpEntityId?': type('string').describe('Unique identifier for all SAML entities.'),
  'signRequest?': type('boolean').describe(
    'Indicates if outbounding SAMLRequest should be signed.',
  ),
  'ssoUrl?': type('string').describe('URL to send Authentication request to.'),
}).describe(
  'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
)

export type GoogleCloudIdentitytoolkitAdminV2IdpConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema = type({
  'expiresAt?': type('string').describe('Timestamp of the cert expiration instance.'),
  'x509Certificate?': type('string').describe('Self-signed public certificate.'),
}).describe("The SP's certificate data for IDP to verify the SAMLRequest generated by the SP.")

export type GoogleCloudIdentitytoolkitAdminV2SpCertificate =
  typeof GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2SpConfigSchema = type({
  'callbackUri?': type('string').describe('Callback URI where responses from IDP are handled.'),
  'spCertificates?': type(GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema)
    .array()
    .describe(
      'Output only. Public certificates generated by the server to verify the signature in SAMLRequest in the SP-initiated flow.',
    ),
  'spEntityId?': type('string').describe('Unique identifier for all SAML entities.'),
}).describe(
  'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
)

export type GoogleCloudIdentitytoolkitAdminV2SpConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema = type({
  'displayName?': type('string').describe("The config's display name set by developers."),
  'enabled?': type('boolean').describe('True if allows the user to sign in with the provider.'),
  'idpConfig?': GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.describe(
    'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
  ),
  'name?': type('string').describe(
    "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
  ),
  'spConfig?': GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.describe(
    'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
  ),
}).describe('A pair of SAML RP-IDP configurations when the project acts as the relying party.')

export type GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2InheritanceSchema = type({
  'emailSendingConfig?': type('boolean').describe(
    'Whether to allow the tenant to inherit custom domains, email templates, and custom SMTP settings. If true, email sent from tenant will follow the project level email sending configurations. If false (by default), emails will go with the default settings with no customizations.',
  ),
}).describe('Settings that the tenants will inherit from project level.')

export type GoogleCloudIdentitytoolkitAdminV2Inheritance =
  typeof GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema = type(
  {},
).describe('Request for InitializeIdentityPlatform.')

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest =
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema = type(
  {},
).describe('Response for InitializeIdentityPlatform. Empty for now.')

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse =
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema = type({
  'defaultSupportedIdpConfigs?': type(
    GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
  )
    .array()
    .describe('The set of configs.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('Response for DefaultSupportedIdpConfigs')

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse =
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema = type({
  'defaultSupportedIdps?': type(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema)
    .array()
    .describe('The set of configs.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('Response for ListDefaultSupportedIdps')

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse =
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema = type({
  'inboundSamlConfigs?': type(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema)
    .array()
    .describe('The set of configs.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('Response for ListInboundSamlConfigs')

export type GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse =
  typeof GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema = type({
  'code?': type('boolean').describe(
    "If true, authorization code is returned from IdP's authorization endpoint.",
  ),
  'idToken?': type('boolean').describe(
    "If true, ID token is returned from IdP's authorization endpoint.",
  ),
  'token?': type('boolean').describe(
    'Do not use. The `token` response type is not supported at the moment.',
  ),
}).describe(
  'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported. See https://openid.net/specs/openid-connect-core-1_0.html#Authentication for a mapping of response type to OAuth 2.0 flow.',
)

export type GoogleCloudIdentitytoolkitAdminV2OAuthResponseType =
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema = type({
  'clientId?': type('string').describe('The client id of an OAuth client.'),
  'clientSecret?': type('string').describe(
    'The client secret of the OAuth client, to enable OIDC code flow.',
  ),
  'displayName?': type('string').describe("The config's display name set by developers."),
  'enabled?': type('boolean').describe('True if allows the user to sign in with the provider.'),
  'issuer?': type('string').describe('For OIDC Idps, the issuer identifier.'),
  'name?': type('string').describe(
    "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
  ),
  'responseType?': GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.describe(
    'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
  ),
}).describe('Configuration options for authenticating with an OAuth IDP.')

export type GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig =
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'oauthIdpConfigs?': type(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .array()
    .describe('The set of configs.'),
}).describe('Response for ListOAuthIdpConfigs')

export type GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse =
  typeof GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2TenantSchema = type({
  'allowPasswordSignup?': type('boolean').describe(
    'Whether to allow email/password user authentication.',
  ),
  'autodeleteAnonymousUsers?': type('boolean').describe(
    'Whether anonymous users will be auto-deleted after a period of 30 days.',
  ),
  'client?': GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.describe(
    'Options related to how clients making requests on behalf of a project should be configured.',
  ),
  'disableAuth?': type('boolean').describe(
    'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
  ),
  'displayName?': type('string').describe('Display name of the tenant.'),
  'emailPrivacyConfig?': GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.describe(
    'Configuration for settings related to email privacy and public visibility.',
  ),
  'enableAnonymousUser?': type('boolean').describe(
    'Whether to enable anonymous user authentication.',
  ),
  'enableEmailLinkSignin?': type('boolean').describe(
    'Whether to enable email link user authentication.',
  ),
  'hashConfig?': GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.describe(
    'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
  ),
  'inheritance?': GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.describe(
    'Specify the settings that the tenant could inherit.',
  ),
  'mfaConfig?': GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.describe(
    'The tenant-level configuration of MFA options.',
  ),
  'monitoring?': GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.describe(
    'Configuration related to monitoring project activity.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
  ),
  'recaptchaConfig?': GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.describe(
    'The tenant-level reCAPTCHA config.',
  ),
  'smsRegionConfig?': GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.describe(
    'Configures which regions are enabled for SMS verification code sending.',
  ),
  'testPhoneNumbers?': type({ '[string]': 'string' }).describe(
    'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
  ),
}).describe('A Tenant contains configuration for the tenant in a multi-tenant project.')

export type GoogleCloudIdentitytoolkitAdminV2Tenant =
  typeof GoogleCloudIdentitytoolkitAdminV2TenantSchema.infer

export const GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema = type({
  'nextPageToken?': type('string').describe('The token to get the next page of results.'),
  'tenants?': type(GoogleCloudIdentitytoolkitAdminV2TenantSchema)
    .array()
    .describe('A list of tenants under the given agent project.'),
}).describe('Response message for ListTenants.')

export type GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse =
  typeof GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema = type({
  'authenticatorData?': type('string').describe('The AuthenticatorData from the authenticator.'),
  'clientDataJson?': type('string').describe(
    'The CollectedClientData object from the authenticator.',
  ),
  'signature?': type('string').describe('The signature from the authenticator.'),
  'userHandle?': type('string').describe('The user handle.'),
}).describe('Authentication response from a FIDO authenticator.')

export type GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponse =
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema = type({
  'attestationObject?': type('string').describe('The attestation object from the authenticator.'),
  'clientDataJson?': type('string').describe(
    'The CollectedClientData object from the authenticator.',
  ),
  'transports?': type('string[]').describe(
    'Authenticator transports that are supported by the authenticator.',
  ),
}).describe('Attestation response from a FIDO authenticator.')

export type GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponse =
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema = type({
  'authenticatorAssertionResponse?':
    GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema.describe(
      'Authentication assertion from the authenticator.',
    ),
  'credentialId?': type('string').describe('Identifier for the authentication credential.'),
  'credentialType?': type('string').describe('The type of public key.'),
}).describe('Authenticator response to authenticate the user with an existing FIDO key.')

export type GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponse =
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema = type({
  'authenticatorAttestationResponse?':
    GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema.describe(
      'The attestation response object as described in the spec.',
    ),
  'credentialId?': type('string').describe('Identifier for the registered credential.'),
  'credentialType?': type('string').describe('The type of credential.'),
}).describe('Authenticator response to register a new FIDO key.')

export type GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponse =
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema = type({
  'authenticatorAttachment?': type('string').describe(
    'The preferred authenticator attachment modality.',
  ),
  'requireResidentKey?': type('boolean').describe('Whether resident key is required.'),
  'userVerification?': type('string').describe(
    "The Relying Party's user verification requirements.",
  ),
}).describe('Criteria for the authenticator to create a registered FIDO key.')

export type GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteria =
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema.infer

export const GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema = type({
  'appSignatureHash?': type('string').describe(
    "The Android app's signature hash for Google Play Service's SMS Retriever API.",
  ),
}).describe('The information required to auto-retrieve an SMS.')

export type GoogleCloudIdentitytoolkitV2AutoRetrievalInfo =
  typeof GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema = type({
  'androidVerificationProof?': type('string').describe(
    'Android only. Uses for "instant" phone number verification though GmsCore.',
  ),
  'code?': type('string').describe('User-entered verification code.'),
  'phoneNumber?': type('string').describe('Required if Android verification proof is presented.'),
  'sessionInfo?': type('string').describe(
    'An opaque string that represents the enrollment session.',
  ),
}).describe('Phone Verification info for a FinalizeMfa request.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfo =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema = type({
  'sessionInfo?': type('string').describe(
    'An opaque string that represents the enrollment session.',
  ),
  'verificationCode?': type('string').describe('User-entered verification code.'),
}).describe('Mfa request info specific to TOTP auth for FinalizeMfa.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfo =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema = type({
  'displayName?': type('string').describe(
    'Display name which is entered by users to distinguish between different second factors with same type or different type.',
  ),
  'idToken?': type('string').describe('Required. ID token.'),
  'phoneVerificationInfo?': GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.describe(
    'Verification info to authorize sending an SMS for phone verification.',
  ),
  'tenantId?': type('string').describe(
    'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
  ),
  'totpVerificationInfo?':
    GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.describe(
      'Verification information for TOTP.',
    ),
}).describe('Finishes enrolling a second factor for the user.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema = type({
  'androidVerificationProof?': type('string').describe(
    'Android only. Long-lived replacement for valid code tied to android device.',
  ),
  'androidVerificationProofExpireTime?': type('string').describe(
    'Android only. Expiration time of verification proof in seconds.',
  ),
  'phoneNumber?': type('string').describe('For Android verification proof.'),
}).describe('Phone Verification info for a FinalizeMfa response.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfo =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema = type(
  {},
).describe('Mfa response info specific to TOTP auth for FinalizeMfa.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfo =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema = type({
  'idToken?': type('string').describe('ID token updated to reflect MFA enrollment.'),
  'phoneAuthInfo?': GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema.describe(
    'Auxiliary auth info specific to phone auth.',
  ),
  'refreshToken?': type('string').describe('Refresh token updated to reflect MFA enrollment.'),
  'totpAuthInfo?': GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema.describe(
    'Auxiliary auth info specific to TOTP auth.',
  ),
}).describe('FinalizeMfaEnrollment response.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema = type({
  'verificationCode?': type('string').describe('User-entered verification code.'),
}).describe('TOTP verification info for FinalizeMfaSignInRequest.')

export type GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfo =
  typeof GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema = type({
  'mfaEnrollmentId?': type('string').describe(
    "The MFA enrollment ID from the user's list of current MFA enrollments.",
  ),
  'mfaPendingCredential?': type('string').describe(
    'Required. Pending credential from first factor sign-in.',
  ),
  'phoneVerificationInfo?': GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.describe(
    'Proof of completion of the SMS based MFA challenge.',
  ),
  'tenantId?': type('string').describe(
    'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
  ),
  'totpVerificationInfo?': GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.describe(
    'Proof of completion of the TOTP based MFA challenge.',
  ),
}).describe('Finalizes sign-in by verifying MFA challenge.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema = type({
  'idToken?': type('string').describe('ID token for the authenticated user.'),
  'phoneAuthInfo?': GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema.describe(
    'Extra phone auth info, including android verification proof.',
  ),
  'refreshToken?': type('string').describe('Refresh token for the authenticated user.'),
}).describe('FinalizeMfaSignIn response.')

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse =
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema = type({
  'authenticatorRegistrationResponse?':
    GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.describe(
      'Optional. The registration object from the authenticator.',
    ),
  'idToken?': type('string').describe('Required. The GCIP ID token of the signed-in user'),
  'tenantId?': type('string').describe(
    'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
  ),
}).describe('FinalizePasskeyEnrollment request. Registers passkey as a first factor for the user.')

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest =
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema = type({
  'idToken?': type('string').describe('ID token for the authenticated user.'),
  'refreshToken?': type('string').describe('Refresh token for the authenticated user.'),
}).describe('FinalizePasskeyEnrollment response.')

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse =
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema = type({
  'authenticatorAuthenticationResponse?':
    GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.describe(
      'Required. The authentication response object from the authenticator.',
    ),
  'sessionId?': type('string').describe(
    'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
  ),
  'tenantId?': type('string').describe(
    'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
  ),
}).describe('Request to finalize a passkey sign-in.')

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest =
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema = type({
  'idToken?': type('string').describe('ID token for the authenticated user.'),
  'refreshToken?': type('string').describe('Refresh token for the authenticated user.'),
}).describe('Response for FinalizePasskeySignIn.')

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse =
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema = type({
  'credentialId?': type('string').describe('The identifier for the credential.'),
  'credentialType?': type('string').describe('The type of public key.'),
  'transports?': type('string[]').describe(
    'Authenticator transports that are supported by the authenticator.',
  ),
}).describe('Descriptor for a public key credential.')

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptor =
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema.infer

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema = type({
  'alg?': type('string').describe(
    'The COSE registry number of the cryptographic signature algorithm.',
  ),
  'credentialType?': type('string').describe('The type of public key to be created.'),
}).describe('Parameters to create a public credential.')

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialParameters =
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema.infer

export const GoogleCloudIdentitytoolkitV2RpEntitySchema = type({
  'id?': type('string').describe('The RP ID of the FIDO Relying Party.'),
}).describe('The entity object for the Relying Party.')

export type GoogleCloudIdentitytoolkitV2RpEntity =
  typeof GoogleCloudIdentitytoolkitV2RpEntitySchema.infer

export const GoogleCloudIdentitytoolkitV2UserEntitySchema = type({
  'id?': type('string').describe('The user ID.'),
}).describe('The entity object for the user.')

export type GoogleCloudIdentitytoolkitV2UserEntity =
  typeof GoogleCloudIdentitytoolkitV2UserEntitySchema.infer

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema = type({
  'authenticatorSelection?':
    GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema.describe(
      'Criteria for the authenticator to create a credential.',
    ),
  'challenge?': type('string').describe('The FIDO challenge.'),
  'excludeCredentials?': type(GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema)
    .array()
    .describe('Credentials already mapped to this user.'),
  'pubKeyCredParams?': type(GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema)
    .array()
    .describe('Lists the supported key types and signature algorithms.'),
  'rp?': GoogleCloudIdentitytoolkitV2RpEntitySchema.describe(
    'The relying party attributes for creating a new credential.',
  ),
  'user?': GoogleCloudIdentitytoolkitV2UserEntitySchema.describe(
    'The user attributes for creating a new credential.',
  ),
}).describe('Parameters for creating a FIDO key.')

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptions =
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema.infer

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema = type({
  'challenge?': type('string').describe('The FIDO challenge.'),
  'rpId?': type('string').describe('The relying party identifier.'),
  'userVerification?': type('string').describe('The requirements regarding user verification.'),
}).describe('Parameters for signing a challenge with a FIDO key.')

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptions =
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema.infer

export const GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema = type({
  'enforcementState?': type(
    "'ENFORCEMENT_STATE_UNSPECIFIED' | 'OFF' | 'AUDIT' | 'ENFORCE'",
  ).describe('The reCAPTCHA enforcement state for the provider.'),
  'provider?': type("'RECAPTCHA_PROVIDER_UNSPECIFIED' | 'EMAIL_PASSWORD_PROVIDER'").describe(
    'The provider that has reCAPTCHA protection.',
  ),
}).describe('Enforcement states for reCAPTCHA protection.')

export type GoogleCloudIdentitytoolkitV2RecaptchaEnforcementState =
  typeof GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema.infer

export const GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema = type({
  'recaptchaEnforcementState?': type(GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema)
    .array()
    .describe(
      'The reCAPTCHA enforcement state for the providers that GCIP supports reCAPTCHA protection.',
    ),
  'recaptchaKey?': type('string').describe(
    'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}".',
  ),
}).describe('Configuration for reCAPTCHA')

export type GoogleCloudIdentitytoolkitV2RecaptchaConfig =
  typeof GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema.infer

export const GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema = type({
  'idToken?': type('string').describe(
    'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
  ),
  'providerId?': type('string').describe(
    'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
  ),
  'redirectUri?': type('string').describe(
    'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
  ),
  'tenantId?': type('string').describe(
    'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
  ),
  'token?': type('string').describe(
    'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
  ),
  'tokenType?': type(
    "'TOKEN_TYPE_UNSPECIFIED' | 'REFRESH_TOKEN' | 'ACCESS_TOKEN' | 'CODE'",
  ).describe('Required. The type of the token to be revoked.'),
}).describe('Request message for RevokeToken.')

export type GoogleCloudIdentitytoolkitV2RevokeTokenRequest =
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema = type({}).describe(
  'Response message for RevokeToken. Empty for now.',
)

export type GoogleCloudIdentitytoolkitV2RevokeTokenResponse =
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema = type({
  'autoRetrievalInfo?': GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema.describe(
    'Android only. Used by Google Play Services to identify the app for auto-retrieval.',
  ),
  'iosReceipt?': type('string').describe(
    'iOS only. Receipt of successful app token validation with APNS.',
  ),
  'iosSecret?': type('string').describe('iOS only. Secret delivered to iOS app via APNS.'),
  'phoneNumber?': type('string').describe(
    'Required for enrollment. Phone number to be enrolled as MFA.',
  ),
  'playIntegrityToken?': type('string').describe(
    'Android only. Used to assert application identity in place of a recaptcha token (or safety net token). A Play Integrity Token can be generated via the [PlayIntegrity API] (https://developer.android.com/google/play/integrity) with applying SHA256 to the `phone_number` field as the nonce.',
  ),
  'recaptchaToken?': type('string').describe('Web only. Recaptcha solution.'),
  'safetyNetToken?': type('string').describe(
    'Android only. Used to assert application identity in place of a recaptcha token. A SafetyNet Token can be generated via the [SafetyNet Android Attestation API](https://developer.android.com/training/safetynet/attestation.html), with the Base64 encoding of the `phone_number` field as the nonce.',
  ),
}).describe('App Verification info for a StartMfa request.')

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfo =
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema = type(
  {},
).describe('Mfa request info specific to TOTP auth for StartMfa.')

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfo =
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema = type({
  'idToken?': type('string').describe("Required. User's ID token."),
  'phoneEnrollmentInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.describe(
    'Verification info to authorize sending an SMS for phone verification.',
  ),
  'tenantId?': type('string').describe(
    'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
  ),
  'totpEnrollmentInfo?':
    GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.describe(
      'Sign-in info specific to TOTP auth.',
    ),
}).describe('Sends MFA enrollment verification SMS for a user.')

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest =
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema = type({
  'sessionInfo?': type('string').describe(
    'An opaque string that represents the enrollment session.',
  ),
}).describe('Phone Verification info for a StartMfa response.')

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfo =
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema = type({
  'finalizeEnrollmentTime?': type('string').describe(
    'The time by which the enrollment must finish.',
  ),
  'hashingAlgorithm?': type('string').describe(
    'The hashing algorithm used to generate the verification code.',
  ),
  'periodSec?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Duration in seconds at which the verification code will change.',
  ),
  'sessionInfo?': type('string').describe(
    'An encoded string that represents the enrollment session.',
  ),
  'sharedSecretKey?': type('string').describe(
    'A base 32 encoded string that represents the shared TOTP secret. The base 32 encoding is the one specified by [RFC4648#section-6](https://datatracker.ietf.org/doc/html/rfc4648#section-6). (This is the same as the base 32 encoding from [RFC3548#section-5](https://datatracker.ietf.org/doc/html/rfc3548#section-5).)',
  ),
  'verificationCodeLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The length of the verification code that needs to be generated.'),
}).describe('Mfa response info specific to TOTP auth for StartMfa.')

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfo =
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema = type({
  'phoneSessionInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema.describe(
    'Verification info to authorize sending an SMS for phone verification.',
  ),
  'totpSessionInfo?': GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema.describe(
    'Enrollment response info specific to TOTP auth.',
  ),
}).describe('StartMfaEnrollment response.')

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse =
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema = type({
  'mfaEnrollmentId?': type('string').describe(
    "Required. MFA enrollment id from the user's list of current MFA enrollments.",
  ),
  'mfaPendingCredential?': type('string').describe(
    'Required. Pending credential from first factor sign-in.',
  ),
  'phoneSignInInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.describe(
    'Verification info to authorize sending an SMS for phone verification.',
  ),
  'tenantId?': type('string').describe(
    'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
  ),
}).describe('Starts multi-factor sign-in by sending the multi-factor auth challenge.')

export type GoogleCloudIdentitytoolkitV2StartMfaSignInRequest =
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema = type({
  'phoneResponseInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema.describe(
    'MultiFactor sign-in session information specific to SMS-type second factors. Along with the one-time code retrieved from the sent SMS, the contents of this session information should be passed to FinalizeMfaSignIn to complete the sign in.',
  ),
}).describe('StartMfaSignIn response.')

export type GoogleCloudIdentitytoolkitV2StartMfaSignInResponse =
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema = type({
  'idToken?': type('string').describe('Required. The GCIP ID token of the signed-in user'),
  'tenantId?': type('string').describe(
    'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
  ),
}).describe(
  'Starts passkey enrollment for passkey as a first factor by returning the FIDO challenge.',
)

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest =
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema = type({
  'credentialCreationOptions?':
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema.describe(
      'Parameters specified for the authenticator to create a public key.',
    ),
}).describe('StartPasskeyEnrollment response.')

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse =
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema = type({
  'sessionId?': type('string').describe(
    'Optional. The developer can bind their own concept of a user session to this flow.',
  ),
  'tenantId?': type('string').describe(
    'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
  ),
}).describe('Starts passkey sign-in by returning the FIDO challenge.')

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest =
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema = type({
  'credentialRequestOptions?':
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema.describe(
      'Parameters specified for the authenticator to sign a challenge.',
    ),
}).describe('Response for StartPasskeySignIn.')

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse =
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema.infer

export const GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema = type({
  'idToken?': type('string').describe("Required. User's ID token."),
  'mfaEnrollmentId?': type('string').describe(
    'Required. MFA enrollment id from a current MFA enrollment.',
  ),
  'tenantId?': type('string').describe(
    'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
  ),
}).describe('Withdraws MFA.')

export type GoogleCloudIdentitytoolkitV2WithdrawMfaRequest =
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema.infer

export const GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema = type({
  'idToken?': type('string').describe('ID token updated to reflect removal of the second factor.'),
  'refreshToken?': type('string').describe(
    'Refresh token updated to reflect removal of the second factor.',
  ),
}).describe('Withdraws MultiFactorAuth response.')

export type GoogleCloudIdentitytoolkitV2WithdrawMfaResponse =
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema.infer

export const GoogleIamV1AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type GoogleIamV1AuditLogConfig = typeof GoogleIamV1AuditLogConfigSchema.infer

export const GoogleIamV1AuditConfigSchema = type({
  'auditLogConfigs?': type(GoogleIamV1AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type GoogleIamV1AuditConfig = typeof GoogleIamV1AuditConfigSchema.infer

export const GoogleTypeExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type GoogleTypeExpr = typeof GoogleTypeExprSchema.infer

export const GoogleIamV1BindingSchema = type({
  'condition?': GoogleTypeExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type GoogleIamV1Binding = typeof GoogleIamV1BindingSchema.infer

export const GoogleIamV1GetPolicyOptionsSchema = type({
  'requestedPolicyVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe('Encapsulates settings provided to GetIamPolicy.')

export type GoogleIamV1GetPolicyOptions = typeof GoogleIamV1GetPolicyOptionsSchema.infer

export const GoogleIamV1GetIamPolicyRequestSchema = type({
  'options?': GoogleIamV1GetPolicyOptionsSchema.describe(
    'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
  ),
}).describe('Request message for `GetIamPolicy` method.')

export type GoogleIamV1GetIamPolicyRequest = typeof GoogleIamV1GetIamPolicyRequestSchema.infer

export const GoogleIamV1PolicySchema = type({
  'auditConfigs?': type(GoogleIamV1AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(GoogleIamV1BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type GoogleIamV1Policy = typeof GoogleIamV1PolicySchema.infer

export const GoogleIamV1SetIamPolicyRequestSchema = type({
  'policy?': GoogleIamV1PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type GoogleIamV1SetIamPolicyRequest = typeof GoogleIamV1SetIamPolicyRequestSchema.infer

export const GoogleIamV1TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsRequest =
  typeof GoogleIamV1TestIamPermissionsRequestSchema.infer

export const GoogleIamV1TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsResponse =
  typeof GoogleIamV1TestIamPermissionsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV2AccountsMfaEnrollmentFinalizeHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema['~standard'],
  },
})

export const postV2AccountsMfaEnrollmentStartHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema['~standard'],
  },
})

export const postV2AccountsMfaEnrollmentWithdrawHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema['~standard'] },
})

export const postV2AccountsMfaSignInFinalizeHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema['~standard'],
  },
})

export const postV2AccountsMfaSignInStartHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema['~standard'] },
})

export const postV2AccountsPasskeyEnrollmentFinalizeHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema['~standard'],
  },
})

export const postV2AccountsPasskeyEnrollmentStartHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema['~standard'],
  },
})

export const postV2AccountsPasskeySignInFinalizeHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema['~standard'],
  },
})

export const postV2AccountsPasskeySignInStartHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema['~standard'],
  },
})

export const postV2AccountsRevokeTokenHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema['~standard'] },
})

export const getV2DefaultSupportedIdpsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema['~standard'],
  },
})

export const getV2RecaptchaConfigHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clientType?':
        "'CLIENT_TYPE_UNSPECIFIED' | 'CLIENT_TYPE_WEB' | 'CLIENT_TYPE_ANDROID' | 'CLIENT_TYPE_IOS'",
      'tenantId?': 'string',
      'version?': "'RECAPTCHA_VERSION_UNSPECIFIED' | 'RECAPTCHA_ENTERPRISE'",
    })['~standard'],
  },
  response: { '~standard': GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema['~standard'] },
})

export const getV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema['~standard'] },
})

export const getV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema['~standard'],
  },
})

export const postV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'idpId?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema['~standard'],
  },
})

export const getV2ParentInboundSamlConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema['~standard'],
  },
})

export const postV2ParentInboundSamlConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'inboundSamlConfigId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema['~standard'] },
})

export const getV2ParentOauthIdpConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema['~standard'],
  },
})

export const postV2ParentOauthIdpConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'oauthIdpConfigId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema['~standard'] },
})

export const getV2ParentTenantsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema['~standard'],
  },
})

export const postV2ParentTenantsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudIdentitytoolkitAdminV2TenantSchema['~standard'] },
  response: { '~standard': GoogleCloudIdentitytoolkitAdminV2TenantSchema['~standard'] },
})

export const postV2ProjectIdentityPlatformInitializeAuthHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard':
      GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema['~standard'],
  },
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleIamV1GetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleIamV1SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleIamV1TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1TestIamPermissionsResponseSchema['~standard'] },
})
