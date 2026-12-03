import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema = z
  .object({
    disallowedRegions: z
      .array(z.string())
      .meta({
        description:
          'Two letter unicode region codes to disallow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a policy of allowing every region by default and adding disallowed regions to a disallow list.',
  })

export type GoogleCloudIdentitytoolkitAdminV2AllowByDefault = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema = z
  .object({
    allowedRegions: z
      .array(z.string())
      .meta({
        description:
          'Two letter unicode region codes to allow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a policy of only allowing regions by explicitly adding them to an allowlist.',
  })

export type GoogleCloudIdentitytoolkitAdminV2AllowlistOnly = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema
>

export const GoogleCloudIdentitytoolkitAdminV2AnonymousSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether anonymous user auth is enabled for the project or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration options related to authenticating an anonymous user.' })

export type GoogleCloudIdentitytoolkitAdminV2Anonymous = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2AnonymousSchema
>

export const GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema = z
  .object({
    keyId: z.string().meta({ description: 'Key ID for the private key.' }).exactOptional(),
    privateKey: z
      .string()
      .meta({ description: 'Private key used for signing the client secret JWT.' })
      .exactOptional(),
    teamId: z.string().meta({ description: 'Apple Developer Team ID.' }).exactOptional(),
  })
  .meta({ description: 'Additional config for Apple for code flow.' })

export type GoogleCloudIdentitytoolkitAdminV2CodeFlowConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema = z
  .object({
    bundleIds: z
      .array(z.string())
      .meta({ description: "A list of Bundle ID's usable by this project" })
      .exactOptional(),
    codeFlowConfig: GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema.exactOptional(),
  })
  .meta({ description: 'Additional config for SignInWithApple.' })

export type GoogleCloudIdentitytoolkitAdminV2AppleSignInConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema = z
  .object({
    accessToken: z
      .boolean()
      .meta({ description: "Whether to pass the user's OAuth identity provider's access token." })
      .exactOptional(),
    idToken: z
      .boolean()
      .meta({ description: "Whether to pass the user's OIDC identity provider's ID token." })
      .exactOptional(),
    refreshToken: z
      .boolean()
      .meta({ description: "Whether to pass the user's OAuth identity provider's refresh token." })
      .exactOptional(),
  })
  .meta({
    description: 'Indicates which credentials to pass to the registered Blocking Functions.',
  })

export type GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentials = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TriggerSchema = z
  .object({
    functionUri: z
      .string()
      .meta({ description: 'HTTP URI trigger for the Cloud Function.' })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'When the trigger was changed.' }).exactOptional(),
  })
  .meta({ description: 'Synchronous Cloud Function with HTTP Trigger' })

export type GoogleCloudIdentitytoolkitAdminV2Trigger = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2TriggerSchema
>

export const GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema = z
  .object({
    forwardInboundCredentials:
      GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema.meta({
        description:
          'The user credentials to include in the JWT payload that is sent to the registered Blocking Functions.',
      }).exactOptional(),
    triggers: z
      .record(z.string(), GoogleCloudIdentitytoolkitAdminV2TriggerSchema)
      .meta({
        description:
          'Map of Trigger to event type. Key should be one of the supported event types: "beforeCreate", "beforeSignIn"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration related to Blocking Functions.' })

export type GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PermissionsSchema = z
  .object({
    disabledUserDeletion: z
      .boolean()
      .meta({
        description:
          'When true, end users cannot delete their account on the associated project through any of our API methods',
      })
      .exactOptional(),
    disabledUserSignup: z
      .boolean()
      .meta({
        description:
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
      })
      .exactOptional(),
  })
  .meta({
    description: "Configuration related to restricting a user's ability to affect their account.",
  })

export type GoogleCloudIdentitytoolkitAdminV2Permissions = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2PermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema = z
  .object({
    apiKey: z
      .string()
      .meta({
        description: 'Output only. API key that can be used when making requests for this project.',
        readOnly: true,
      })
      .exactOptional(),
    firebaseSubdomain: z
      .string()
      .meta({ description: 'Output only. Firebase subdomain.', readOnly: true })
      .exactOptional(),
    permissions: GoogleCloudIdentitytoolkitAdminV2PermissionsSchema.meta({
      description: "Configuration related to restricting a user's ability to affect their account.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Options related to how clients making requests on behalf of a project should be configured.',
  })

export type GoogleCloudIdentitytoolkitAdminV2ClientConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema = z
  .object({
    disabledUserDeletion: z
      .boolean()
      .meta({
        description:
          'When true, end users cannot delete their account on the associated project through any of our API methods',
      })
      .exactOptional(),
    disabledUserSignup: z
      .boolean()
      .meta({
        description:
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
      })
      .exactOptional(),
  })
  .meta({
    description: "Configuration related to restricting a user's ability to affect their account.",
  })

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissions = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema = z
  .object({
    permissions: GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema.meta({
      description: "Configuration related to restricting a user's ability to affect their account.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Options related to how clients making requests on behalf of a tenant should be configured.',
  })

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema = z
  .object({
    enableImprovedEmailPrivacy: z
      .boolean()
      .meta({
        description:
          "Migrates the project to a state of improved email privacy. For example certain error codes are more generic to avoid giving away information on whether the account exists. In addition, this disables certain features that as a side-effect allow user enumeration. Enabling this toggle disables the fetchSignInMethodsForEmail functionality and changing the user's email to an unverified email. It is recommended to remove dependence on this functionality and enable this toggle to improve user privacy.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for settings related to email privacy and public visibility. Settings in this config protect against email enumeration, but may make some trade-offs in user-friendliness.',
  })

export type GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema = z
  .object({
    adjacentIntervals: z
      .int32()
      .meta({
        description:
          'The allowed number of adjacent intervals that will be used for verification to avoid clock skew.',
      })
      .exactOptional(),
  })
  .meta({ description: 'TotpMFAProviderConfig represents the TOTP based MFA provider.' })

export type GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema = z
  .object({
    state: z
      .enum(['MFA_STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY'])
      .meta({ description: 'Describes the state of the MultiFactor Authentication type.' })
      .exactOptional(),
    totpProviderConfig: GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema.meta({
      description: 'TOTP MFA provider config for this project.',
    }).exactOptional(),
  })
  .meta({
    description:
      'ProviderConfig describes the supported MFA providers along with their configurations.',
  })

export type GoogleCloudIdentitytoolkitAdminV2ProviderConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema = z
  .object({
    enabledProviders: z
      .array(z.enum(['PROVIDER_UNSPECIFIED', 'PHONE_SMS']))
      .meta({ description: 'A list of usable second factors for this project.' })
      .exactOptional(),
    providerConfigs: z
      .array(GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema)
      .meta({
        description:
          "A list of usable second factors for this project along with their configurations. This field does not support phone based MFA, for that use the 'enabled_providers' field.",
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY'])
      .meta({
        description: 'Whether MultiFactor Authentication has been enabled for this project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options related to MultiFactor Authentication for the project.' })

export type GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether logging is enabled for this project or not.' })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for logging requests made to this project to Stackdriver Logging',
  })

export type GoogleCloudIdentitytoolkitAdminV2RequestLogging = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema = z
  .object({
    requestLogging: GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema.meta({
      description: 'Configuration for logging requests made to this project to Stackdriver Logging',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration related to monitoring project activity.' })

export type GoogleCloudIdentitytoolkitAdminV2MonitoringConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema = z
  .object({
    allowTenants: z
      .boolean()
      .meta({ description: 'Whether this project can have tenants or not.' })
      .exactOptional(),
    defaultTenantLocation: z
      .string()
      .meta({
        description:
          'The default cloud parent org or folder that the tenant project should be created under. The parent resource name should be in the format of "/", such as "folders/123" or "organizations/456". If the value is not set, the tenant will be created under the same organization or folder as the agent project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration related to multi-tenant functionality.' })

export type GoogleCloudIdentitytoolkitAdminV2MultiTenantConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema = z
  .object({
    body: z.string().meta({ description: 'Email body' }).exactOptional(),
    bodyFormat: z
      .enum(['BODY_FORMAT_UNSPECIFIED', 'PLAIN_TEXT', 'HTML'])
      .meta({ description: 'Email body format' })
      .exactOptional(),
    customized: z
      .boolean()
      .meta({
        description: 'Output only. Whether the body or subject of the email is customized.',
        readOnly: true,
      })
      .exactOptional(),
    replyTo: z.string().meta({ description: 'Reply-to address' }).exactOptional(),
    senderDisplayName: z.string().meta({ description: 'Sender display name' }).exactOptional(),
    senderLocalPart: z.string().meta({ description: 'Local part of From address' }).exactOptional(),
    subject: z.string().meta({ description: 'Subject of the email' }).exactOptional(),
  })
  .meta({
    description:
      "Email template. The subject and body fields can contain the following placeholders which will be replaced with the appropriate values: %LINK% - The link to use to redeem the send OOB code. %EMAIL% - The email where the email is being sent. %NEW_EMAIL% - The new email being set for the account (when applicable). %APP_NAME% - The GCP project's display name. %DISPLAY_NAME% - The user's display name.",
  })

export type GoogleCloudIdentitytoolkitAdminV2EmailTemplate = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema = z
  .object({
    customDomain: z
      .string()
      .meta({ description: 'Output only. The applied verified custom domain.', readOnly: true })
      .exactOptional(),
    customDomainState: z
      .enum(['VERIFICATION_STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FAILED', 'SUCCEEDED'])
      .meta({
        description:
          'Output only. The current verification state of the custom domain. The custom domain will only be used once the domain verification is successful.',
        readOnly: true,
      })
      .exactOptional(),
    domainVerificationRequestTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp of initial request for the current domain verification.',
        readOnly: true,
      })
      .exactOptional(),
    pendingCustomDomain: z
      .string()
      .meta({
        description: "Output only. The custom domain that's to be verified.",
        readOnly: true,
      })
      .exactOptional(),
    useCustomDomain: z
      .boolean()
      .meta({ description: 'Whether to use custom domain.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Information of custom domain DNS verification. By default, default_domain will be used. A custom domain can be configured using VerifyCustomDomain.',
  })

export type GoogleCloudIdentitytoolkitAdminV2DnsInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmtpSchema = z
  .object({
    host: z.string().meta({ description: 'SMTP relay host' }).exactOptional(),
    password: z.string().meta({ description: 'SMTP relay password' }).exactOptional(),
    port: z.int32().meta({ description: 'SMTP relay port' }).exactOptional(),
    securityMode: z
      .enum(['SECURITY_MODE_UNSPECIFIED', 'SSL', 'START_TLS'])
      .meta({ description: 'SMTP security mode.' })
      .exactOptional(),
    senderEmail: z
      .string()
      .meta({ description: 'Sender email for the SMTP relay' })
      .exactOptional(),
    username: z.string().meta({ description: 'SMTP relay username' }).exactOptional(),
  })
  .meta({ description: 'Configuration for SMTP relay' })

export type GoogleCloudIdentitytoolkitAdminV2Smtp = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SmtpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendEmailSchema = z
  .object({
    callbackUri: z.string().meta({ description: 'action url in email template.' }).exactOptional(),
    changeEmailTemplate: GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.meta({
      description: 'Email template for change email',
    }).exactOptional(),
    dnsInfo: GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema.meta({
      description: 'Information of custom domain DNS verification.',
    }).exactOptional(),
    legacyResetPasswordTemplate: GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.meta({
      description: 'Reset password email template for legacy Firebase V1 app.',
    }).exactOptional(),
    method: z
      .enum(['METHOD_UNSPECIFIED', 'DEFAULT', 'CUSTOM_SMTP'])
      .meta({ description: 'The method used for sending an email.' })
      .exactOptional(),
    resetPasswordTemplate: GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.meta({
      description: 'Email template for reset password',
    }).exactOptional(),
    revertSecondFactorAdditionTemplate: GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.meta({
      description: 'Email template for reverting second factor addition emails',
    }).exactOptional(),
    smtp: GoogleCloudIdentitytoolkitAdminV2SmtpSchema.meta({
      description: 'Use a custom SMTP relay',
    }).exactOptional(),
    verifyEmailTemplate: GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.meta({
      description: 'Email template for verify email',
    }).exactOptional(),
  })
  .meta({ description: 'Options for email sending.' })

export type GoogleCloudIdentitytoolkitAdminV2SendEmail = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SendEmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          "Output only. The SMS's content. Can contain the following placeholders which will be replaced with the appropriate values: %APP_NAME% - For Android or iOS apps, the app's display name. For web apps, the domain hosting the application. %LOGIN_CODE% - The OOB code being sent in the SMS.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The template to use when sending an SMS.' })

export type GoogleCloudIdentitytoolkitAdminV2SmsTemplate = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendSmsSchema = z
  .object({
    smsTemplate: GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema.meta({
      description: 'Output only. The template to use when sending an SMS.',
      readOnly: true,
    }).exactOptional(),
    useDeviceLocale: z
      .boolean()
      .meta({ description: 'Whether to use the accept_language header for SMS.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for SMS sending.' })

export type GoogleCloudIdentitytoolkitAdminV2SendSms = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SendSmsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema = z
  .object({
    defaultLocale: z
      .string()
      .meta({ description: 'Default locale used for email and SMS in IETF BCP 47 format.' })
      .exactOptional(),
    sendEmail: GoogleCloudIdentitytoolkitAdminV2SendEmailSchema.meta({
      description: 'Options for email sending.',
    }).exactOptional(),
    sendSms: GoogleCloudIdentitytoolkitAdminV2SendSmsSchema.meta({
      description: 'Options for SMS sending.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration related to sending notifications to users.' })

export type GoogleCloudIdentitytoolkitAdminV2NotificationConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema = z
  .object({
    quota: z
      .string()
      .meta({ description: "Corresponds to the 'refill_token_count' field in QuotaServer config" })
      .exactOptional(),
    quotaDuration: z
      .string()
      .meta({ description: 'How long this quota will be active for' })
      .exactOptional(),
    startTime: z.string().meta({ description: 'When this quota will take affect' }).exactOptional(),
  })
  .meta({ description: 'Temporary quota increase / decrease' })

export type GoogleCloudIdentitytoolkitAdminV2TemporaryQuota = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema
>

export const GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema = z
  .object({
    signUpQuotaConfig: GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema.meta({
      description:
        'Quota for the Signup endpoint, if overwritten. Signup quota is measured in sign ups per project per hour per IP.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration related to quotas.' })

export type GoogleCloudIdentitytoolkitAdminV2QuotaConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema = z
  .object({
    action: z
      .enum(['RECAPTCHA_ACTION_UNSPECIFIED', 'BLOCK'])
      .meta({
        description:
          'The action taken if the reCAPTCHA score of a request is within the interval [start_score, end_score].',
      })
      .exactOptional(),
    endScore: z
      .float32()
      .meta({
        description:
          'The end score (inclusive) of the score range for an action. Must be a value between 0.0 and 1.0, at 11 discrete values; e.g. 0, 0.1, 0.2, 0.3, ... 0.9, 1.0. A score of 0.0 indicates the riskiest request (likely a bot), whereas 1.0 indicates the safest request (likely a human). See https://cloud.google.com/recaptcha-enterprise/docs/interpret-assessment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The config for a reCAPTCHA managed rule. Models a single interval [start_score, end_score]. The start_score is implicit. It is either the closest smaller end_score (if one is available) or 0. Intervals in aggregate span [0, 1] without overlapping.',
  })

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRule = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}"',
      })
      .exactOptional(),
    type: z
      .enum(['CLIENT_TYPE_UNSPECIFIED', 'WEB', 'IOS', 'ANDROID'])
      .meta({ description: "The client's platform type." })
      .exactOptional(),
  })
  .meta({
    description:
      'The reCAPTCHA key config. reCAPTCHA Enterprise offers different keys for different client platforms.',
  })

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaKey = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema = z
  .object({
    emailPasswordEnforcementState: z
      .enum(['RECAPTCHA_PROVIDER_ENFORCEMENT_STATE_UNSPECIFIED', 'OFF', 'AUDIT', 'ENFORCE'])
      .meta({
        description:
          'The reCAPTCHA config for email/password provider, containing the enforcement status. The email/password provider contains all related user flows protected by reCAPTCHA.',
      })
      .exactOptional(),
    managedRules: z
      .array(GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema)
      .meta({
        description:
          'The managed rules for authentication action based on reCAPTCHA scores. The rules are shared across providers for a given tenant project.',
      })
      .exactOptional(),
    recaptchaKeys: z
      .array(GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema)
      .meta({ description: 'Output only. The reCAPTCHA keys.', readOnly: true })
      .exactOptional(),
    useAccountDefender: z
      .boolean()
      .meta({
        description:
          'Whether to use the account defender for reCAPTCHA assessment. Defaults to `false`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The reCAPTCHA Enterprise integration config.' })

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether email auth is enabled for the project or not.' })
      .exactOptional(),
    passwordRequired: z
      .boolean()
      .meta({
        description:
          'Whether a password is required for email auth or not. If true, both an email and password must be provided to sign in. If false, a user may sign in via either email/password or email link.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration options related to authenticating a user by their email address.',
  })

export type GoogleCloudIdentitytoolkitAdminV2Email = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2HashConfigSchema = z
  .object({
    algorithm: z
      .enum([
        'HASH_ALGORITHM_UNSPECIFIED',
        'HMAC_SHA256',
        'HMAC_SHA1',
        'HMAC_MD5',
        'SCRYPT',
        'PBKDF_SHA1',
        'MD5',
        'HMAC_SHA512',
        'SHA1',
        'BCRYPT',
        'PBKDF2_SHA256',
        'SHA256',
        'SHA512',
        'STANDARD_SCRYPT',
      ])
      .meta({
        description: 'Output only. Different password hash algorithms used in Identity Toolkit.',
        readOnly: true,
      })
      .exactOptional(),
    memoryCost: z
      .int32()
      .meta({
        description:
          'Output only. Memory cost for hash calculation. Used by scrypt and other similar password derivation algorithms. See https://tools.ietf.org/html/rfc7914 for explanation of field.',
        readOnly: true,
      })
      .exactOptional(),
    rounds: z
      .int32()
      .meta({
        description:
          'Output only. How many rounds for hash calculation. Used by scrypt and other similar password derivation algorithms.',
        readOnly: true,
      })
      .exactOptional(),
    saltSeparator: z
      .string()
      .meta({
        description:
          'Output only. Non-printable character to be inserted between the salt and plain text password in base64.',
        readOnly: true,
      })
      .exactOptional(),
    signerKey: z
      .string()
      .meta({ description: 'Output only. Signer key in base64.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      "History information of the hash algorithm and key. Different accounts' passwords may be generated by different version.",
  })

export type GoogleCloudIdentitytoolkitAdminV2HashConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2HashConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether phone number auth is enabled for the project or not.' })
      .exactOptional(),
    testPhoneNumbers: z
      .record(z.string(), z.string())
      .meta({ description: 'A map of that can be used for phone auth testing.' })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration options related to authenticated a user by their phone number.',
  })

export type GoogleCloudIdentitytoolkitAdminV2PhoneNumber = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema = z
  .object({
    allowDuplicateEmails: z
      .boolean()
      .meta({ description: 'Whether to allow more than one account to have the same email.' })
      .exactOptional(),
    anonymous: GoogleCloudIdentitytoolkitAdminV2AnonymousSchema.meta({
      description: 'Configuration options related to authenticating an anonymous user.',
    }).exactOptional(),
    email: GoogleCloudIdentitytoolkitAdminV2EmailSchema.meta({
      description: 'Configuration options related to authenticating a user by their email address.',
    }).exactOptional(),
    hashConfig: GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.meta({
      description: 'Output only. Hash config information.',
      readOnly: true,
    }).exactOptional(),
    phoneNumber: GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema.meta({
      description: 'Configuration options related to authenticated a user by their phone number.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration related to local sign in methods.' })

export type GoogleCloudIdentitytoolkitAdminV2SignInConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema = z
  .object({
    allowByDefault: GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema.meta({
      description:
        'A policy of allowing SMS to every region by default and adding disallowed regions to a disallow list.',
    }).exactOptional(),
    allowlistOnly: GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema.meta({
      description: 'A policy of only allowing regions by explicitly adding them to an allowlist.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configures the regions where users are allowed to send verification SMS for the project or tenant. This is based on the calling code of the destination phone number.',
  })

export type GoogleCloudIdentitytoolkitAdminV2SmsRegionConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ConfigSchema = z
  .object({
    authorizedDomains: z
      .array(z.string())
      .meta({ description: 'List of domains authorized for OAuth redirects' })
      .exactOptional(),
    autodeleteAnonymousUsers: z
      .boolean()
      .meta({
        description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
      })
      .exactOptional(),
    blockingFunctions: GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema.meta({
      description: 'Configuration related to blocking functions.',
    }).exactOptional(),
    client: GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema.meta({
      description:
        'Options related to how clients making requests on behalf of a project should be configured.',
    }).exactOptional(),
    emailPrivacyConfig: GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.meta({
      description: 'Configuration for settings related to email privacy and public visibility.',
    }).exactOptional(),
    mfa: GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.meta({
      description:
        "Configuration for this project's multi-factor authentication, including whether it is active and what factors can be used for the second factor",
    }).exactOptional(),
    monitoring: GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.meta({
      description: 'Configuration related to monitoring project activity.',
    }).exactOptional(),
    multiTenant: GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema.meta({
      description: 'Configuration related to multi-tenant functionality.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The name of the Config resource. Example: "projects/my-awesome-project/config"',
        readOnly: true,
      })
      .exactOptional(),
    notification: GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema.meta({
      description: 'Configuration related to sending notifications to users.',
    }).exactOptional(),
    quota: GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema.meta({
      description: 'Configuration related to quotas.',
    }).exactOptional(),
    recaptchaConfig: GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.meta({
      description: 'The project-level reCAPTCHA config.',
    }).exactOptional(),
    signIn: GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema.meta({
      description: 'Configuration related to local sign in methods.',
    }).exactOptional(),
    smsRegionConfig: GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.meta({
      description: 'Configures which regions are enabled for SMS verification code sending.',
    }).exactOptional(),
    subtype: z
      .enum(['SUBTYPE_UNSPECIFIED', 'IDENTITY_PLATFORM', 'FIREBASE_AUTH'])
      .meta({ description: 'Output only. The subtype of this config.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents an Identity Toolkit project.' })

export type GoogleCloudIdentitytoolkitAdminV2Config = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the Idp' }).exactOptional(),
    idpId: z.string().meta({ description: 'Id the of Idp' }).exactOptional(),
  })
  .meta({ description: 'Standard Identity Toolkit-trusted IDPs.' })

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdp = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema = z
  .object({
    appleSignInConfig: GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.meta({
      description: 'Additional config for Apple-based projects.',
    }).exactOptional(),
    clientId: z.string().meta({ description: 'OAuth client ID.' }).exactOptional(),
    clientSecret: z.string().meta({ description: 'OAuth client secret.' }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'True if allows the user to sign in with the provider.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configurations options for authenticating with a the standard set of Identity Toolkit-trusted IDPs.',
  })

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema = z
  .object({
    x509Certificate: z.string().meta({ description: 'The x509 certificate' }).exactOptional(),
  })
  .meta({
    description:
      "The IDP's certificate data to verify the signature in the SAMLResponse issued by the IDP.",
  })

export type GoogleCloudIdentitytoolkitAdminV2IdpCertificate = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema = z
  .object({
    idpCertificates: z
      .array(GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema)
      .meta({ description: "IDP's public keys for verifying signature in the assertions." })
      .exactOptional(),
    idpEntityId: z
      .string()
      .meta({ description: 'Unique identifier for all SAML entities.' })
      .exactOptional(),
    signRequest: z
      .boolean()
      .meta({ description: 'Indicates if outbounding SAMLRequest should be signed.' })
      .exactOptional(),
    ssoUrl: z
      .string()
      .meta({ description: 'URL to send Authentication request to.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
  })

export type GoogleCloudIdentitytoolkitAdminV2IdpConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema = z
  .object({
    expiresAt: z
      .string()
      .meta({ description: 'Timestamp of the cert expiration instance.' })
      .exactOptional(),
    x509Certificate: z
      .string()
      .meta({ description: 'Self-signed public certificate.' })
      .exactOptional(),
  })
  .meta({
    description: "The SP's certificate data for IDP to verify the SAMLRequest generated by the SP.",
  })

export type GoogleCloudIdentitytoolkitAdminV2SpCertificate = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpConfigSchema = z
  .object({
    callbackUri: z
      .string()
      .meta({ description: 'Callback URI where responses from IDP are handled.' })
      .exactOptional(),
    spCertificates: z
      .array(GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema)
      .meta({
        description:
          'Output only. Public certificates generated by the server to verify the signature in SAMLRequest in the SP-initiated flow.',
        readOnly: true,
      })
      .exactOptional(),
    spEntityId: z
      .string()
      .meta({ description: 'Unique identifier for all SAML entities.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
  })

export type GoogleCloudIdentitytoolkitAdminV2SpConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2SpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: "The config's display name set by developers." })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'True if allows the user to sign in with the provider.' })
      .exactOptional(),
    idpConfig: GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.meta({
      description:
        'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
      })
      .exactOptional(),
    spConfig: GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.meta({
      description:
        'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
    }).exactOptional(),
  })
  .meta({
    description: 'A pair of SAML RP-IDP configurations when the project acts as the relying party.',
  })

export type GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InheritanceSchema = z
  .object({
    emailSendingConfig: z
      .boolean()
      .meta({
        description:
          'Whether to allow the tenant to inherit custom domains, email templates, and custom SMTP settings. If true, email sent from tenant will follow the project level email sending configurations. If false (by default), emails will go with the default settings with no customizations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings that the tenants will inherit from project level.' })

export type GoogleCloudIdentitytoolkitAdminV2Inheritance = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2InheritanceSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema = z
  .object({})
  .meta({ description: 'Request for InitializeIdentityPlatform.' })

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema = z
  .object({})
  .meta({ description: 'Response for InitializeIdentityPlatform. Empty for now.' })

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema = z
  .object({
    defaultSupportedIdpConfigs: z
      .array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema)
      .meta({ description: 'The set of configs.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for DefaultSupportedIdpConfigs' })

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema = z
  .object({
    defaultSupportedIdps: z
      .array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema)
      .meta({ description: 'The set of configs.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListDefaultSupportedIdps' })

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema = z
  .object({
    inboundSamlConfigs: z
      .array(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema)
      .meta({ description: 'The set of configs.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListInboundSamlConfigs' })

export type GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema = z
  .object({
    code: z
      .boolean()
      .meta({
        description: "If true, authorization code is returned from IdP's authorization endpoint.",
      })
      .exactOptional(),
    idToken: z
      .boolean()
      .meta({ description: "If true, ID token is returned from IdP's authorization endpoint." })
      .exactOptional(),
    token: z
      .boolean()
      .meta({
        description: 'Do not use. The `token` response type is not supported at the moment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported. See https://openid.net/specs/openid-connect-core-1_0.html#Authentication for a mapping of response type to OAuth 2.0 flow.',
  })

export type GoogleCloudIdentitytoolkitAdminV2OAuthResponseType = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema = z
  .object({
    clientId: z.string().meta({ description: 'The client id of an OAuth client.' }).exactOptional(),
    clientSecret: z
      .string()
      .meta({ description: 'The client secret of the OAuth client, to enable OIDC code flow.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: "The config's display name set by developers." })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'True if allows the user to sign in with the provider.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'For OIDC Idps, the issuer identifier.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
      })
      .exactOptional(),
    responseType: GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.meta({
      description:
        'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration options for authenticating with an OAuth IDP.' })

export type GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    oauthIdpConfigs: z
      .array(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
      .meta({ description: 'The set of configs.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListOAuthIdpConfigs' })

export type GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TenantSchema = z
  .object({
    allowPasswordSignup: z
      .boolean()
      .meta({ description: 'Whether to allow email/password user authentication.' })
      .exactOptional(),
    autodeleteAnonymousUsers: z
      .boolean()
      .meta({
        description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
      })
      .exactOptional(),
    client: GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.meta({
      description:
        'Options related to how clients making requests on behalf of a project should be configured.',
    }).exactOptional(),
    disableAuth: z
      .boolean()
      .meta({
        description:
          'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
      })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Display name of the tenant.' }).exactOptional(),
    emailPrivacyConfig: GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.meta({
      description: 'Configuration for settings related to email privacy and public visibility.',
    }).exactOptional(),
    enableAnonymousUser: z
      .boolean()
      .meta({ description: 'Whether to enable anonymous user authentication.' })
      .exactOptional(),
    enableEmailLinkSignin: z
      .boolean()
      .meta({ description: 'Whether to enable email link user authentication.' })
      .exactOptional(),
    hashConfig: GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.meta({
      description:
        'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
      readOnly: true,
    }).exactOptional(),
    inheritance: GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.meta({
      description: 'Specify the settings that the tenant could inherit.',
    }).exactOptional(),
    mfaConfig: GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.meta({
      description: 'The tenant-level configuration of MFA options.',
    }).exactOptional(),
    monitoring: GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.meta({
      description: 'Configuration related to monitoring project activity.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
        readOnly: true,
      })
      .exactOptional(),
    recaptchaConfig: GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.meta({
      description: 'The tenant-level reCAPTCHA config.',
    }).exactOptional(),
    smsRegionConfig: GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.meta({
      description: 'Configures which regions are enabled for SMS verification code sending.',
    }).exactOptional(),
    testPhoneNumbers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A Tenant contains configuration for the tenant in a multi-tenant project.',
  })

export type GoogleCloudIdentitytoolkitAdminV2Tenant = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2TenantSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The token to get the next page of results.' })
      .exactOptional(),
    tenants: z
      .array(GoogleCloudIdentitytoolkitAdminV2TenantSchema)
      .meta({ description: 'A list of tenants under the given agent project.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListTenants.' })

export type GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema = z
  .object({
    authenticatorData: z
      .string()
      .meta({ description: 'The AuthenticatorData from the authenticator.' })
      .exactOptional(),
    clientDataJson: z
      .string()
      .meta({ description: 'The CollectedClientData object from the authenticator.' })
      .exactOptional(),
    signature: z
      .string()
      .meta({ description: 'The signature from the authenticator.' })
      .exactOptional(),
    userHandle: z.string().meta({ description: 'The user handle.' }).exactOptional(),
  })
  .meta({ description: 'Authentication response from a FIDO authenticator.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema = z
  .object({
    attestationObject: z
      .string()
      .meta({ description: 'The attestation object from the authenticator.' })
      .exactOptional(),
    clientDataJson: z
      .string()
      .meta({ description: 'The CollectedClientData object from the authenticator.' })
      .exactOptional(),
    transports: z
      .array(z.string())
      .meta({ description: 'Authenticator transports that are supported by the authenticator.' })
      .exactOptional(),
  })
  .meta({ description: 'Attestation response from a FIDO authenticator.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema = z
  .object({
    authenticatorAssertionResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema.meta({
        description: 'Authentication assertion from the authenticator.',
      }).exactOptional(),
    credentialId: z
      .string()
      .meta({ description: 'Identifier for the authentication credential.' })
      .exactOptional(),
    credentialType: z.string().meta({ description: 'The type of public key.' }).exactOptional(),
  })
  .meta({
    description: 'Authenticator response to authenticate the user with an existing FIDO key.',
  })

export type GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema = z
  .object({
    authenticatorAttestationResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema.meta({
        description: 'The attestation response object as described in the spec.',
      }).exactOptional(),
    credentialId: z
      .string()
      .meta({ description: 'Identifier for the registered credential.' })
      .exactOptional(),
    credentialType: z.string().meta({ description: 'The type of credential.' }).exactOptional(),
  })
  .meta({ description: 'Authenticator response to register a new FIDO key.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema = z
  .object({
    authenticatorAttachment: z
      .string()
      .meta({ description: 'The preferred authenticator attachment modality.' })
      .exactOptional(),
    requireResidentKey: z
      .boolean()
      .meta({ description: 'Whether resident key is required.' })
      .exactOptional(),
    userVerification: z
      .string()
      .meta({ description: "The Relying Party's user verification requirements." })
      .exactOptional(),
  })
  .meta({ description: 'Criteria for the authenticator to create a registered FIDO key.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteria = z.infer<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema
>

export const GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema = z
  .object({
    appSignatureHash: z
      .string()
      .meta({
        description:
          "The Android app's signature hash for Google Play Service's SMS Retriever API.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The information required to auto-retrieve an SMS.' })

export type GoogleCloudIdentitytoolkitV2AutoRetrievalInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema = z
  .object({
    androidVerificationProof: z
      .string()
      .meta({
        description: 'Android only. Uses for "instant" phone number verification though GmsCore.',
      })
      .exactOptional(),
    code: z.string().meta({ description: 'User-entered verification code.' }).exactOptional(),
    phoneNumber: z
      .string()
      .meta({ description: 'Required if Android verification proof is presented.' })
      .exactOptional(),
    sessionInfo: z
      .string()
      .meta({ description: 'An opaque string that represents the enrollment session.' })
      .exactOptional(),
  })
  .meta({ description: 'Phone Verification info for a FinalizeMfa request.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema = z
  .object({
    sessionInfo: z
      .string()
      .meta({ description: 'An opaque string that represents the enrollment session.' })
      .exactOptional(),
    verificationCode: z
      .string()
      .meta({ description: 'User-entered verification code.' })
      .exactOptional(),
  })
  .meta({ description: 'Mfa request info specific to TOTP auth for FinalizeMfa.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Display name which is entered by users to distinguish between different second factors with same type or different type.',
      })
      .exactOptional(),
    idToken: z.string().meta({ description: 'Required. ID token.' }).exactOptional(),
    phoneVerificationInfo: GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.meta({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }).exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      })
      .exactOptional(),
    totpVerificationInfo:
      GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.meta({
        description: 'Verification information for TOTP.',
      }).exactOptional(),
  })
  .meta({ description: 'Finishes enrolling a second factor for the user.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema = z
  .object({
    androidVerificationProof: z
      .string()
      .meta({
        description: 'Android only. Long-lived replacement for valid code tied to android device.',
      })
      .exactOptional(),
    androidVerificationProofExpireTime: z
      .string()
      .meta({ description: 'Android only. Expiration time of verification proof in seconds.' })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({ description: 'For Android verification proof.' })
      .exactOptional(),
  })
  .meta({ description: 'Phone Verification info for a FinalizeMfa response.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema = z
  .object({})
  .meta({ description: 'Mfa response info specific to TOTP auth for FinalizeMfa.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema = z
  .object({
    idToken: z
      .string()
      .meta({ description: 'ID token updated to reflect MFA enrollment.' })
      .exactOptional(),
    phoneAuthInfo: GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema.meta({
      description: 'Auxiliary auth info specific to phone auth.',
    }).exactOptional(),
    refreshToken: z
      .string()
      .meta({ description: 'Refresh token updated to reflect MFA enrollment.' })
      .exactOptional(),
    totpAuthInfo: GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema.meta({
      description: 'Auxiliary auth info specific to TOTP auth.',
    }).exactOptional(),
  })
  .meta({ description: 'FinalizeMfaEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema = z
  .object({
    verificationCode: z
      .string()
      .meta({ description: 'User-entered verification code.' })
      .exactOptional(),
  })
  .meta({ description: 'TOTP verification info for FinalizeMfaSignInRequest.' })

export type GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema = z
  .object({
    mfaEnrollmentId: z
      .string()
      .meta({
        description: "The MFA enrollment ID from the user's list of current MFA enrollments.",
      })
      .exactOptional(),
    mfaPendingCredential: z
      .string()
      .meta({ description: 'Required. Pending credential from first factor sign-in.' })
      .exactOptional(),
    phoneVerificationInfo: GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.meta({
      description: 'Proof of completion of the SMS based MFA challenge.',
    }).exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      })
      .exactOptional(),
    totpVerificationInfo: GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.meta({
      description: 'Proof of completion of the TOTP based MFA challenge.',
    }).exactOptional(),
  })
  .meta({ description: 'Finalizes sign-in by verifying MFA challenge.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema = z
  .object({
    idToken: z
      .string()
      .meta({ description: 'ID token for the authenticated user.' })
      .exactOptional(),
    phoneAuthInfo: GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema.meta({
      description: 'Extra phone auth info, including android verification proof.',
    }).exactOptional(),
    refreshToken: z
      .string()
      .meta({ description: 'Refresh token for the authenticated user.' })
      .exactOptional(),
  })
  .meta({ description: 'FinalizeMfaSignIn response.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema = z
  .object({
    authenticatorRegistrationResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.meta({
        description: 'Optional. The registration object from the authenticator.',
      }).exactOptional(),
    idToken: z
      .string()
      .meta({ description: 'Required. The GCIP ID token of the signed-in user' })
      .exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'FinalizePasskeyEnrollment request. Registers passkey as a first factor for the user.',
  })

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema = z
  .object({
    idToken: z
      .string()
      .meta({ description: 'ID token for the authenticated user.' })
      .exactOptional(),
    refreshToken: z
      .string()
      .meta({ description: 'Refresh token for the authenticated user.' })
      .exactOptional(),
  })
  .meta({ description: 'FinalizePasskeyEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema = z
  .object({
    authenticatorAuthenticationResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.meta({
        description: 'Required. The authentication response object from the authenticator.',
      }).exactOptional(),
    sessionId: z
      .string()
      .meta({
        description: 'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
      })
      .exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to finalize a passkey sign-in.' })

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema = z
  .object({
    idToken: z
      .string()
      .meta({ description: 'ID token for the authenticated user.' })
      .exactOptional(),
    refreshToken: z
      .string()
      .meta({ description: 'Refresh token for the authenticated user.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for FinalizePasskeySignIn.' })

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema = z
  .object({
    credentialId: z
      .string()
      .meta({ description: 'The identifier for the credential.' })
      .exactOptional(),
    credentialType: z.string().meta({ description: 'The type of public key.' }).exactOptional(),
    transports: z
      .array(z.string())
      .meta({ description: 'Authenticator transports that are supported by the authenticator.' })
      .exactOptional(),
  })
  .meta({ description: 'Descriptor for a public key credential.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptor = z.infer<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema = z
  .object({
    alg: z
      .string()
      .meta({ description: 'The COSE registry number of the cryptographic signature algorithm.' })
      .exactOptional(),
    credentialType: z
      .string()
      .meta({ description: 'The type of public key to be created.' })
      .exactOptional(),
  })
  .meta({ description: 'Parameters to create a public credential.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialParameters = z.infer<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema
>

export const GoogleCloudIdentitytoolkitV2RpEntitySchema = z
  .object({
    id: z.string().meta({ description: 'The RP ID of the FIDO Relying Party.' }).exactOptional(),
  })
  .meta({ description: 'The entity object for the Relying Party.' })

export type GoogleCloudIdentitytoolkitV2RpEntity = z.infer<
  typeof GoogleCloudIdentitytoolkitV2RpEntitySchema
>

export const GoogleCloudIdentitytoolkitV2UserEntitySchema = z
  .object({ id: z.string().meta({ description: 'The user ID.' }).exactOptional() })
  .meta({ description: 'The entity object for the user.' })

export type GoogleCloudIdentitytoolkitV2UserEntity = z.infer<
  typeof GoogleCloudIdentitytoolkitV2UserEntitySchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema = z
  .object({
    authenticatorSelection: GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema.meta({
      description: 'Criteria for the authenticator to create a credential.',
    }).exactOptional(),
    challenge: z.string().meta({ description: 'The FIDO challenge.' }).exactOptional(),
    excludeCredentials: z
      .array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema)
      .meta({ description: 'Credentials already mapped to this user.' })
      .exactOptional(),
    pubKeyCredParams: z
      .array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema)
      .meta({ description: 'Lists the supported key types and signature algorithms.' })
      .exactOptional(),
    rp: GoogleCloudIdentitytoolkitV2RpEntitySchema.meta({
      description: 'The relying party attributes for creating a new credential.',
    }).exactOptional(),
    user: GoogleCloudIdentitytoolkitV2UserEntitySchema.meta({
      description: 'The user attributes for creating a new credential.',
    }).exactOptional(),
  })
  .meta({ description: 'Parameters for creating a FIDO key.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptions = z.infer<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema = z
  .object({
    challenge: z.string().meta({ description: 'The FIDO challenge.' }).exactOptional(),
    rpId: z.string().meta({ description: 'The relying party identifier.' }).exactOptional(),
    userVerification: z
      .string()
      .meta({ description: 'The requirements regarding user verification.' })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for signing a challenge with a FIDO key.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptions = z.infer<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema = z
  .object({
    enforcementState: z
      .enum(['ENFORCEMENT_STATE_UNSPECIFIED', 'OFF', 'AUDIT', 'ENFORCE'])
      .meta({ description: 'The reCAPTCHA enforcement state for the provider.' })
      .exactOptional(),
    provider: z
      .enum(['RECAPTCHA_PROVIDER_UNSPECIFIED', 'EMAIL_PASSWORD_PROVIDER'])
      .meta({ description: 'The provider that has reCAPTCHA protection.' })
      .exactOptional(),
  })
  .meta({ description: 'Enforcement states for reCAPTCHA protection.' })

export type GoogleCloudIdentitytoolkitV2RecaptchaEnforcementState = z.infer<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema = z
  .object({
    recaptchaEnforcementState: z
      .array(GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema)
      .meta({
        description:
          'The reCAPTCHA enforcement state for the providers that GCIP supports reCAPTCHA protection.',
      })
      .exactOptional(),
    recaptchaKey: z
      .string()
      .meta({
        description:
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for reCAPTCHA' })

export type GoogleCloudIdentitytoolkitV2RecaptchaConfig = z.infer<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema = z
  .object({
    idToken: z
      .string()
      .meta({
        description:
          'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
      })
      .exactOptional(),
    providerId: z
      .string()
      .meta({
        description:
          'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
      })
      .exactOptional(),
    redirectUri: z
      .string()
      .meta({
        description:
          'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
      })
      .exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
      })
      .exactOptional(),
    tokenType: z
      .enum(['TOKEN_TYPE_UNSPECIFIED', 'REFRESH_TOKEN', 'ACCESS_TOKEN', 'CODE'])
      .meta({ description: 'Required. The type of the token to be revoked.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for RevokeToken.' })

export type GoogleCloudIdentitytoolkitV2RevokeTokenRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema = z
  .object({})
  .meta({ description: 'Response message for RevokeToken. Empty for now.' })

export type GoogleCloudIdentitytoolkitV2RevokeTokenResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema = z
  .object({
    autoRetrievalInfo: GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema.meta({
      description:
        'Android only. Used by Google Play Services to identify the app for auto-retrieval.',
    }).exactOptional(),
    iosReceipt: z
      .string()
      .meta({ description: 'iOS only. Receipt of successful app token validation with APNS.' })
      .exactOptional(),
    iosSecret: z
      .string()
      .meta({ description: 'iOS only. Secret delivered to iOS app via APNS.' })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({ description: 'Required for enrollment. Phone number to be enrolled as MFA.' })
      .exactOptional(),
    playIntegrityToken: z
      .string()
      .meta({
        description:
          'Android only. Used to assert application identity in place of a recaptcha token (or safety net token). A Play Integrity Token can be generated via the [PlayIntegrity API] (https://developer.android.com/google/play/integrity) with applying SHA256 to the `phone_number` field as the nonce.',
      })
      .exactOptional(),
    recaptchaToken: z
      .string()
      .meta({ description: 'Web only. Recaptcha solution.' })
      .exactOptional(),
    safetyNetToken: z
      .string()
      .meta({
        description:
          'Android only. Used to assert application identity in place of a recaptcha token. A SafetyNet Token can be generated via the [SafetyNet Android Attestation API](https://developer.android.com/training/safetynet/attestation.html), with the Base64 encoding of the `phone_number` field as the nonce.',
      })
      .exactOptional(),
  })
  .meta({ description: 'App Verification info for a StartMfa request.' })

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema = z
  .object({})
  .meta({ description: 'Mfa request info specific to TOTP auth for StartMfa.' })

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema = z
  .object({
    idToken: z.string().meta({ description: "Required. User's ID token." }).exactOptional(),
    phoneEnrollmentInfo: GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.meta({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }).exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      })
      .exactOptional(),
    totpEnrollmentInfo: GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.meta({
      description: 'Sign-in info specific to TOTP auth.',
    }).exactOptional(),
  })
  .meta({ description: 'Sends MFA enrollment verification SMS for a user.' })

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema = z
  .object({
    sessionInfo: z
      .string()
      .meta({ description: 'An opaque string that represents the enrollment session.' })
      .exactOptional(),
  })
  .meta({ description: 'Phone Verification info for a StartMfa response.' })

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema = z
  .object({
    finalizeEnrollmentTime: z
      .string()
      .meta({ description: 'The time by which the enrollment must finish.' })
      .exactOptional(),
    hashingAlgorithm: z
      .string()
      .meta({ description: 'The hashing algorithm used to generate the verification code.' })
      .exactOptional(),
    periodSec: z
      .int32()
      .meta({ description: 'Duration in seconds at which the verification code will change.' })
      .exactOptional(),
    sessionInfo: z
      .string()
      .meta({ description: 'An encoded string that represents the enrollment session.' })
      .exactOptional(),
    sharedSecretKey: z
      .string()
      .meta({
        description:
          'A base 32 encoded string that represents the shared TOTP secret. The base 32 encoding is the one specified by [RFC4648#section-6](https://datatracker.ietf.org/doc/html/rfc4648#section-6). (This is the same as the base 32 encoding from [RFC3548#section-5](https://datatracker.ietf.org/doc/html/rfc3548#section-5).)',
      })
      .exactOptional(),
    verificationCodeLength: z
      .int32()
      .meta({ description: 'The length of the verification code that needs to be generated.' })
      .exactOptional(),
  })
  .meta({ description: 'Mfa response info specific to TOTP auth for StartMfa.' })

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfo = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema = z
  .object({
    phoneSessionInfo: GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema.meta({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }).exactOptional(),
    totpSessionInfo: GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema.meta({
      description: 'Enrollment response info specific to TOTP auth.',
    }).exactOptional(),
  })
  .meta({ description: 'StartMfaEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema = z
  .object({
    mfaEnrollmentId: z
      .string()
      .meta({
        description: "Required. MFA enrollment id from the user's list of current MFA enrollments.",
      })
      .exactOptional(),
    mfaPendingCredential: z
      .string()
      .meta({ description: 'Required. Pending credential from first factor sign-in.' })
      .exactOptional(),
    phoneSignInInfo: GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.meta({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }).exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Starts multi-factor sign-in by sending the multi-factor auth challenge.' })

export type GoogleCloudIdentitytoolkitV2StartMfaSignInRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema = z
  .object({
    phoneResponseInfo: GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema.meta({
      description:
        'MultiFactor sign-in session information specific to SMS-type second factors. Along with the one-time code retrieved from the sent SMS, the contents of this session information should be passed to FinalizeMfaSignIn to complete the sign in.',
    }).exactOptional(),
  })
  .meta({ description: 'StartMfaSignIn response.' })

export type GoogleCloudIdentitytoolkitV2StartMfaSignInResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema = z
  .object({
    idToken: z
      .string()
      .meta({ description: 'Required. The GCIP ID token of the signed-in user' })
      .exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Starts passkey enrollment for passkey as a first factor by returning the FIDO challenge.',
  })

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema = z
  .object({
    credentialCreationOptions:
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema.meta({
        description: 'Parameters specified for the authenticator to create a public key.',
      }).exactOptional(),
  })
  .meta({ description: 'StartPasskeyEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema = z
  .object({
    sessionId: z
      .string()
      .meta({
        description:
          'Optional. The developer can bind their own concept of a user session to this flow.',
      })
      .exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Starts passkey sign-in by returning the FIDO challenge.' })

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema = z
  .object({
    credentialRequestOptions:
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema.meta({
        description: 'Parameters specified for the authenticator to sign a challenge.',
      }).exactOptional(),
  })
  .meta({ description: 'Response for StartPasskeySignIn.' })

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema = z
  .object({
    idToken: z.string().meta({ description: "Required. User's ID token." }).exactOptional(),
    mfaEnrollmentId: z
      .string()
      .meta({ description: 'Required. MFA enrollment id from a current MFA enrollment.' })
      .exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Withdraws MFA.' })

export type GoogleCloudIdentitytoolkitV2WithdrawMfaRequest = z.infer<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema = z
  .object({
    idToken: z
      .string()
      .meta({ description: 'ID token updated to reflect removal of the second factor.' })
      .exactOptional(),
    refreshToken: z
      .string()
      .meta({ description: 'Refresh token updated to reflect removal of the second factor.' })
      .exactOptional(),
  })
  .meta({ description: 'Withdraws MultiFactorAuth response.' })

export type GoogleCloudIdentitytoolkitV2WithdrawMfaResponse = z.infer<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type GoogleIamV1AuditLogConfig = z.infer<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(GoogleIamV1AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type GoogleIamV1AuditConfig = z.infer<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type GoogleTypeExpr = z.infer<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = z
  .object({
    condition: GoogleTypeExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = z.infer<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GoogleIamV1GetPolicyOptions = z.infer<typeof GoogleIamV1GetPolicyOptionsSchema>

export const GoogleIamV1GetIamPolicyRequestSchema = z
  .object({
    options: GoogleIamV1GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GoogleIamV1GetIamPolicyRequest = z.infer<typeof GoogleIamV1GetIamPolicyRequestSchema>

export const GoogleIamV1PolicySchema = z
  .object({
    auditConfigs: z
      .array(GoogleIamV1AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(GoogleIamV1BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type GoogleIamV1Policy = z.infer<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = z
  .object({
    policy: GoogleIamV1PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = z.infer<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = z.infer<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = z.infer<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema,
})

export const postV2AccountsMfaEnrollmentStartHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema,
})

export const postV2AccountsMfaEnrollmentWithdrawHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema,
  response: GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema,
})

export const postV2AccountsMfaSignInFinalizeHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema,
})

export const postV2AccountsMfaSignInStartHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema,
})

export const postV2AccountsPasskeyEnrollmentFinalizeHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
})

export const postV2AccountsPasskeyEnrollmentStartHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema,
})

export const postV2AccountsPasskeySignInFinalizeHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema,
})

export const postV2AccountsPasskeySignInStartHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema,
})

export const postV2AccountsRevokeTokenHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema,
  response: GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema,
})

export const getV2DefaultSupportedIdpsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema,
})

export const getV2RecaptchaConfigHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clientType: z
      .enum([
        'CLIENT_TYPE_UNSPECIFIED',
        'CLIENT_TYPE_WEB',
        'CLIENT_TYPE_ANDROID',
        'CLIENT_TYPE_IOS',
      ])
      .exactOptional(),
    tenantId: z.string().exactOptional(),
    version: z.enum(['RECAPTCHA_VERSION_UNSPECIFIED', 'RECAPTCHA_ENTERPRISE']).exactOptional(),
  }),
  response: GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema,
})

export const getV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
})

export const getV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema,
})

export const postV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    idpId: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
})

export const getV2ParentInboundSamlConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema,
})

export const postV2ParentInboundSamlConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    inboundSamlConfigId: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
})

export const getV2ParentOauthIdpConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema,
})

export const postV2ParentOauthIdpConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    oauthIdpConfigId: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
})

export const getV2ParentTenantsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema,
})

export const postV2ParentTenantsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitAdminV2TenantSchema,
  response: GoogleCloudIdentitytoolkitAdminV2TenantSchema,
})

export const postV2ProjectIdentityPlatformInitializeAuthHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema,
  response: GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema,
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV1GetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
