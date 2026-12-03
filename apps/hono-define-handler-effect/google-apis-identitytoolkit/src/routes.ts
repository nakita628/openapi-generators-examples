import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema = Schema.Struct({
  disallowedRegions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Two letter unicode region codes to disallow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
    }),
  ),
}).annotate({
  description:
    'Defines a policy of allowing every region by default and adding disallowed regions to a disallow list.',
})

export type GoogleCloudIdentitytoolkitAdminV2AllowByDefault = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema = Schema.Struct({
  allowedRegions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Two letter unicode region codes to allow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
    }),
  ),
}).annotate({
  description:
    'Defines a policy of only allowing regions by explicitly adding them to an allowlist.',
})

export type GoogleCloudIdentitytoolkitAdminV2AllowlistOnly = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema
>

export const GoogleCloudIdentitytoolkitAdminV2AnonymousSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether anonymous user auth is enabled for the project or not.',
    }),
  ),
}).annotate({ description: 'Configuration options related to authenticating an anonymous user.' })

export type GoogleCloudIdentitytoolkitAdminV2Anonymous = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2AnonymousSchema
>

export const GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema = Schema.Struct({
  keyId: Schema.optionalKey(Schema.String.annotate({ description: 'Key ID for the private key.' })),
  privateKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Private key used for signing the client secret JWT.' }),
  ),
  teamId: Schema.optionalKey(Schema.String.annotate({ description: 'Apple Developer Team ID.' })),
}).annotate({ description: 'Additional config for Apple for code flow.' })

export type GoogleCloudIdentitytoolkitAdminV2CodeFlowConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema = Schema.Struct({
  bundleIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of Bundle ID's usable by this project",
    }),
  ),
  codeFlowConfig: Schema.optionalKey(GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema),
}).annotate({ description: 'Additional config for SignInWithApple.' })

export type GoogleCloudIdentitytoolkitAdminV2AppleSignInConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to pass the user's OAuth identity provider's access token.",
    }),
  ),
  idToken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to pass the user's OIDC identity provider's ID token.",
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to pass the user's OAuth identity provider's refresh token.",
    }),
  ),
}).annotate({
  description: 'Indicates which credentials to pass to the registered Blocking Functions.',
})

export type GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentials = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TriggerSchema = Schema.Struct({
  functionUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP URI trigger for the Cloud Function.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the trigger was changed.' }),
  ),
}).annotate({ description: 'Synchronous Cloud Function with HTTP Trigger' })

export type GoogleCloudIdentitytoolkitAdminV2Trigger = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2TriggerSchema
>

export const GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema = Schema.Struct({
  forwardInboundCredentials: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema.annotate({
      description:
        'The user credentials to include in the JWT payload that is sent to the registered Blocking Functions.',
    }),
  ),
  triggers: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudIdentitytoolkitAdminV2TriggerSchema).annotate({
      description:
        'Map of Trigger to event type. Key should be one of the supported event types: "beforeCreate", "beforeSignIn"',
    }),
  ),
}).annotate({ description: 'Configuration related to Blocking Functions.' })

export type GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PermissionsSchema = Schema.Struct({
  disabledUserDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, end users cannot delete their account on the associated project through any of our API methods',
    }),
  ),
  disabledUserSignup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
    }),
  ),
}).annotate({
  description: "Configuration related to restricting a user's ability to affect their account.",
})

export type GoogleCloudIdentitytoolkitAdminV2Permissions = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2PermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema = Schema.Struct({
  apiKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API key that can be used when making requests for this project.',
      readOnly: true,
    }),
  ),
  firebaseSubdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Firebase subdomain.', readOnly: true }),
  ),
  permissions: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2PermissionsSchema.annotate({
      description: "Configuration related to restricting a user's ability to affect their account.",
    }),
  ),
}).annotate({
  description:
    'Options related to how clients making requests on behalf of a project should be configured.',
})

export type GoogleCloudIdentitytoolkitAdminV2ClientConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema = Schema.Struct({
  disabledUserDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, end users cannot delete their account on the associated project through any of our API methods',
    }),
  ),
  disabledUserSignup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
    }),
  ),
}).annotate({
  description: "Configuration related to restricting a user's ability to affect their account.",
})

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissions = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema.annotate({
      description: "Configuration related to restricting a user's ability to affect their account.",
    }),
  ),
}).annotate({
  description:
    'Options related to how clients making requests on behalf of a tenant should be configured.',
})

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema = Schema.Struct({
  enableImprovedEmailPrivacy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Migrates the project to a state of improved email privacy. For example certain error codes are more generic to avoid giving away information on whether the account exists. In addition, this disables certain features that as a side-effect allow user enumeration. Enabling this toggle disables the fetchSignInMethodsForEmail functionality and changing the user's email to an unverified email. It is recommended to remove dependence on this functionality and enable this toggle to improve user privacy.",
    }),
  ),
}).annotate({
  description:
    'Configuration for settings related to email privacy and public visibility. Settings in this config protect against email enumeration, but may make some trade-offs in user-friendliness.',
})

export type GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema = Schema.Struct({
  adjacentIntervals: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The allowed number of adjacent intervals that will be used for verification to avoid clock skew.',
    }),
  ),
}).annotate({ description: 'TotpMFAProviderConfig represents the TOTP based MFA provider.' })

export type GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['MFA_STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY']).annotate({
      description: 'Describes the state of the MultiFactor Authentication type.',
    }),
  ),
  totpProviderConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema.annotate({
      description: 'TOTP MFA provider config for this project.',
    }),
  ),
}).annotate({
  description:
    'ProviderConfig describes the supported MFA providers along with their configurations.',
})

export type GoogleCloudIdentitytoolkitAdminV2ProviderConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema = Schema.Struct({
  enabledProviders: Schema.optionalKey(
    Schema.Array(Schema.Literals(['PROVIDER_UNSPECIFIED', 'PHONE_SMS'])).annotate({
      description: 'A list of usable second factors for this project.',
    }),
  ),
  providerConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema).annotate({
      description:
        "A list of usable second factors for this project along with their configurations. This field does not support phone based MFA, for that use the 'enabled_providers' field.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY']).annotate({
      description: 'Whether MultiFactor Authentication has been enabled for this project.',
    }),
  ),
}).annotate({ description: 'Options related to MultiFactor Authentication for the project.' })

export type GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether logging is enabled for this project or not.' }),
  ),
}).annotate({
  description: 'Configuration for logging requests made to this project to Stackdriver Logging',
})

export type GoogleCloudIdentitytoolkitAdminV2RequestLogging = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema = Schema.Struct({
  requestLogging: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema.annotate({
      description: 'Configuration for logging requests made to this project to Stackdriver Logging',
    }),
  ),
}).annotate({ description: 'Configuration related to monitoring project activity.' })

export type GoogleCloudIdentitytoolkitAdminV2MonitoringConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema = Schema.Struct({
  allowTenants: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this project can have tenants or not.' }),
  ),
  defaultTenantLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default cloud parent org or folder that the tenant project should be created under. The parent resource name should be in the format of "/", such as "folders/123" or "organizations/456". If the value is not set, the tenant will be created under the same organization or folder as the agent project.',
    }),
  ),
}).annotate({ description: 'Configuration related to multi-tenant functionality.' })

export type GoogleCloudIdentitytoolkitAdminV2MultiTenantConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String.annotate({ description: 'Email body' })),
  bodyFormat: Schema.optionalKey(
    Schema.Literals(['BODY_FORMAT_UNSPECIFIED', 'PLAIN_TEXT', 'HTML']).annotate({
      description: 'Email body format',
    }),
  ),
  customized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the body or subject of the email is customized.',
      readOnly: true,
    }),
  ),
  replyTo: Schema.optionalKey(Schema.String.annotate({ description: 'Reply-to address' })),
  senderDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sender display name' }),
  ),
  senderLocalPart: Schema.optionalKey(
    Schema.String.annotate({ description: 'Local part of From address' }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject of the email' })),
}).annotate({
  description:
    "Email template. The subject and body fields can contain the following placeholders which will be replaced with the appropriate values: %LINK% - The link to use to redeem the send OOB code. %EMAIL% - The email where the email is being sent. %NEW_EMAIL% - The new email being set for the account (when applicable). %APP_NAME% - The GCP project's display name. %DISPLAY_NAME% - The user's display name.",
})

export type GoogleCloudIdentitytoolkitAdminV2EmailTemplate = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema = Schema.Struct({
  customDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The applied verified custom domain.',
      readOnly: true,
    }),
  ),
  customDomainState: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_STATE_UNSPECIFIED',
      'NOT_STARTED',
      'IN_PROGRESS',
      'FAILED',
      'SUCCEEDED',
    ]).annotate({
      description:
        'Output only. The current verification state of the custom domain. The custom domain will only be used once the domain verification is successful.',
      readOnly: true,
    }),
  ),
  domainVerificationRequestTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp of initial request for the current domain verification.',
      readOnly: true,
    }),
  ),
  pendingCustomDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The custom domain that's to be verified.",
      readOnly: true,
    }),
  ),
  useCustomDomain: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to use custom domain.' }),
  ),
}).annotate({
  description:
    'Information of custom domain DNS verification. By default, default_domain will be used. A custom domain can be configured using VerifyCustomDomain.',
})

export type GoogleCloudIdentitytoolkitAdminV2DnsInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmtpSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String.annotate({ description: 'SMTP relay host' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'SMTP relay password' })),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'SMTP relay port' }),
  ),
  securityMode: Schema.optionalKey(
    Schema.Literals(['SECURITY_MODE_UNSPECIFIED', 'SSL', 'START_TLS']).annotate({
      description: 'SMTP security mode.',
    }),
  ),
  senderEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sender email for the SMTP relay' }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'SMTP relay username' })),
}).annotate({ description: 'Configuration for SMTP relay' })

export type GoogleCloudIdentitytoolkitAdminV2Smtp = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SmtpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendEmailSchema = Schema.Struct({
  callbackUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'action url in email template.' }),
  ),
  changeEmailTemplate: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.annotate({
      description: 'Email template for change email',
    }),
  ),
  dnsInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema.annotate({
      description: 'Information of custom domain DNS verification.',
    }),
  ),
  legacyResetPasswordTemplate: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.annotate({
      description: 'Reset password email template for legacy Firebase V1 app.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.Literals(['METHOD_UNSPECIFIED', 'DEFAULT', 'CUSTOM_SMTP']).annotate({
      description: 'The method used for sending an email.',
    }),
  ),
  resetPasswordTemplate: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.annotate({
      description: 'Email template for reset password',
    }),
  ),
  revertSecondFactorAdditionTemplate: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.annotate({
      description: 'Email template for reverting second factor addition emails',
    }),
  ),
  smtp: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SmtpSchema.annotate({
      description: 'Use a custom SMTP relay',
    }),
  ),
  verifyEmailTemplate: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema.annotate({
      description: 'Email template for verify email',
    }),
  ),
}).annotate({ description: 'Options for email sending.' })

export type GoogleCloudIdentitytoolkitAdminV2SendEmail = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SendEmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The SMS's content. Can contain the following placeholders which will be replaced with the appropriate values: %APP_NAME% - For Android or iOS apps, the app's display name. For web apps, the domain hosting the application. %LOGIN_CODE% - The OOB code being sent in the SMS.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The template to use when sending an SMS.' })

export type GoogleCloudIdentitytoolkitAdminV2SmsTemplate = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendSmsSchema = Schema.Struct({
  smsTemplate: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema.annotate({
      description: 'Output only. The template to use when sending an SMS.',
      readOnly: true,
    }),
  ),
  useDeviceLocale: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to use the accept_language header for SMS.' }),
  ),
}).annotate({ description: 'Options for SMS sending.' })

export type GoogleCloudIdentitytoolkitAdminV2SendSms = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SendSmsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema = Schema.Struct({
  defaultLocale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default locale used for email and SMS in IETF BCP 47 format.',
    }),
  ),
  sendEmail: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SendEmailSchema.annotate({
      description: 'Options for email sending.',
    }),
  ),
  sendSms: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SendSmsSchema.annotate({
      description: 'Options for SMS sending.',
    }),
  ),
}).annotate({ description: 'Configuration related to sending notifications to users.' })

export type GoogleCloudIdentitytoolkitAdminV2NotificationConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema = Schema.Struct({
  quota: Schema.optionalKey(
    Schema.String.annotate({
      description: "Corresponds to the 'refill_token_count' field in QuotaServer config",
    }),
  ),
  quotaDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'How long this quota will be active for' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When this quota will take affect' }),
  ),
}).annotate({ description: 'Temporary quota increase / decrease' })

export type GoogleCloudIdentitytoolkitAdminV2TemporaryQuota = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema
>

export const GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema = Schema.Struct({
  signUpQuotaConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema.annotate({
      description:
        'Quota for the Signup endpoint, if overwritten. Signup quota is measured in sign ups per project per hour per IP.',
    }),
  ),
}).annotate({ description: 'Configuration related to quotas.' })

export type GoogleCloudIdentitytoolkitAdminV2QuotaConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['RECAPTCHA_ACTION_UNSPECIFIED', 'BLOCK']).annotate({
      description:
        'The action taken if the reCAPTCHA score of a request is within the interval [start_score, end_score].',
    }),
  ),
  endScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The end score (inclusive) of the score range for an action. Must be a value between 0.0 and 1.0, at 11 discrete values; e.g. 0, 0.1, 0.2, 0.3, ... 0.9, 1.0. A score of 0.0 indicates the riskiest request (likely a bot), whereas 1.0 indicates the safest request (likely a human). See https://cloud.google.com/recaptcha-enterprise/docs/interpret-assessment.',
    }),
  ),
}).annotate({
  description:
    'The config for a reCAPTCHA managed rule. Models a single interval [start_score, end_score]. The start_score is implicit. It is either the closest smaller end_score (if one is available) or 0. Intervals in aggregate span [0, 1] without overlapping.',
})

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRule = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}"',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['CLIENT_TYPE_UNSPECIFIED', 'WEB', 'IOS', 'ANDROID']).annotate({
      description: "The client's platform type.",
    }),
  ),
}).annotate({
  description:
    'The reCAPTCHA key config. reCAPTCHA Enterprise offers different keys for different client platforms.',
})

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaKey = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema = Schema.Struct({
  emailPasswordEnforcementState: Schema.optionalKey(
    Schema.Literals([
      'RECAPTCHA_PROVIDER_ENFORCEMENT_STATE_UNSPECIFIED',
      'OFF',
      'AUDIT',
      'ENFORCE',
    ]).annotate({
      description:
        'The reCAPTCHA config for email/password provider, containing the enforcement status. The email/password provider contains all related user flows protected by reCAPTCHA.',
    }),
  ),
  managedRules: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema).annotate({
      description:
        'The managed rules for authentication action based on reCAPTCHA scores. The rules are shared across providers for a given tenant project.',
    }),
  ),
  recaptchaKeys: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema).annotate({
      description: 'Output only. The reCAPTCHA keys.',
      readOnly: true,
    }),
  ),
  useAccountDefender: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to use the account defender for reCAPTCHA assessment. Defaults to `false`.',
    }),
  ),
}).annotate({ description: 'The reCAPTCHA Enterprise integration config.' })

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether email auth is enabled for the project or not.',
    }),
  ),
  passwordRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a password is required for email auth or not. If true, both an email and password must be provided to sign in. If false, a user may sign in via either email/password or email link.',
    }),
  ),
}).annotate({
  description: 'Configuration options related to authenticating a user by their email address.',
})

export type GoogleCloudIdentitytoolkitAdminV2Email = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2HashConfigSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. Different password hash algorithms used in Identity Toolkit.',
      readOnly: true,
    }),
  ),
  memoryCost: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. Memory cost for hash calculation. Used by scrypt and other similar password derivation algorithms. See https://tools.ietf.org/html/rfc7914 for explanation of field.',
      readOnly: true,
    }),
  ),
  rounds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. How many rounds for hash calculation. Used by scrypt and other similar password derivation algorithms.',
      readOnly: true,
    }),
  ),
  saltSeparator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Non-printable character to be inserted between the salt and plain text password in base64.',
      readOnly: true,
    }),
  ),
  signerKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Signer key in base64.', readOnly: true }),
  ),
}).annotate({
  description:
    "History information of the hash algorithm and key. Different accounts' passwords may be generated by different version.",
})

export type GoogleCloudIdentitytoolkitAdminV2HashConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2HashConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether phone number auth is enabled for the project or not.',
    }),
  ),
  testPhoneNumbers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of that can be used for phone auth testing.',
    }),
  ),
}).annotate({
  description: 'Configuration options related to authenticated a user by their phone number.',
})

export type GoogleCloudIdentitytoolkitAdminV2PhoneNumber = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema = Schema.Struct({
  allowDuplicateEmails: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to allow more than one account to have the same email.',
    }),
  ),
  anonymous: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2AnonymousSchema.annotate({
      description: 'Configuration options related to authenticating an anonymous user.',
    }),
  ),
  email: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailSchema.annotate({
      description: 'Configuration options related to authenticating a user by their email address.',
    }),
  ),
  hashConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.annotate({
      description: 'Output only. Hash config information.',
      readOnly: true,
    }),
  ),
  phoneNumber: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema.annotate({
      description: 'Configuration options related to authenticated a user by their phone number.',
    }),
  ),
}).annotate({ description: 'Configuration related to local sign in methods.' })

export type GoogleCloudIdentitytoolkitAdminV2SignInConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema = Schema.Struct({
  allowByDefault: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema.annotate({
      description:
        'A policy of allowing SMS to every region by default and adding disallowed regions to a disallow list.',
    }),
  ),
  allowlistOnly: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema.annotate({
      description: 'A policy of only allowing regions by explicitly adding them to an allowlist.',
    }),
  ),
}).annotate({
  description:
    'Configures the regions where users are allowed to send verification SMS for the project or tenant. This is based on the calling code of the destination phone number.',
})

export type GoogleCloudIdentitytoolkitAdminV2SmsRegionConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ConfigSchema = Schema.Struct({
  authorizedDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of domains authorized for OAuth redirects',
    }),
  ),
  autodeleteAnonymousUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
    }),
  ),
  blockingFunctions: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema.annotate({
      description: 'Configuration related to blocking functions.',
    }),
  ),
  client: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema.annotate({
      description:
        'Options related to how clients making requests on behalf of a project should be configured.',
    }),
  ),
  emailPrivacyConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.annotate({
      description: 'Configuration for settings related to email privacy and public visibility.',
    }),
  ),
  mfa: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.annotate({
      description:
        "Configuration for this project's multi-factor authentication, including whether it is active and what factors can be used for the second factor",
    }),
  ),
  monitoring: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.annotate({
      description: 'Configuration related to monitoring project activity.',
    }),
  ),
  multiTenant: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema.annotate({
      description: 'Configuration related to multi-tenant functionality.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the Config resource. Example: "projects/my-awesome-project/config"',
      readOnly: true,
    }),
  ),
  notification: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema.annotate({
      description: 'Configuration related to sending notifications to users.',
    }),
  ),
  quota: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema.annotate({
      description: 'Configuration related to quotas.',
    }),
  ),
  recaptchaConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.annotate({
      description: 'The project-level reCAPTCHA config.',
    }),
  ),
  signIn: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema.annotate({
      description: 'Configuration related to local sign in methods.',
    }),
  ),
  smsRegionConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.annotate({
      description: 'Configures which regions are enabled for SMS verification code sending.',
    }),
  ),
  subtype: Schema.optionalKey(
    Schema.Literals(['SUBTYPE_UNSPECIFIED', 'IDENTITY_PLATFORM', 'FIREBASE_AUTH']).annotate({
      description: 'Output only. The subtype of this config.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents an Identity Toolkit project.' })

export type GoogleCloudIdentitytoolkitAdminV2Config = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the Idp' }),
  ),
  idpId: Schema.optionalKey(Schema.String.annotate({ description: 'Id the of Idp' })),
}).annotate({ description: 'Standard Identity Toolkit-trusted IDPs.' })

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdp = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema = Schema.Struct({
  appleSignInConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.annotate({
      description: 'Additional config for Apple-based projects.',
    }),
  ),
  clientId: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client ID.' })),
  clientSecret: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client secret.' })),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if allows the user to sign in with the provider.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
    }),
  ),
}).annotate({
  description:
    'Configurations options for authenticating with a the standard set of Identity Toolkit-trusted IDPs.',
})

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema = Schema.Struct({
  x509Certificate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The x509 certificate' }),
  ),
}).annotate({
  description:
    "The IDP's certificate data to verify the signature in the SAMLResponse issued by the IDP.",
})

export type GoogleCloudIdentitytoolkitAdminV2IdpCertificate = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema = Schema.Struct({
  idpCertificates: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema).annotate({
      description: "IDP's public keys for verifying signature in the assertions.",
    }),
  ),
  idpEntityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for all SAML entities.' }),
  ),
  signRequest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if outbounding SAMLRequest should be signed.',
    }),
  ),
  ssoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to send Authentication request to.' }),
  ),
}).annotate({
  description:
    'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
})

export type GoogleCloudIdentitytoolkitAdminV2IdpConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema = Schema.Struct({
  expiresAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of the cert expiration instance.' }),
  ),
  x509Certificate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Self-signed public certificate.' }),
  ),
}).annotate({
  description: "The SP's certificate data for IDP to verify the SAMLRequest generated by the SP.",
})

export type GoogleCloudIdentitytoolkitAdminV2SpCertificate = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpConfigSchema = Schema.Struct({
  callbackUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Callback URI where responses from IDP are handled.' }),
  ),
  spCertificates: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema).annotate({
      description:
        'Output only. Public certificates generated by the server to verify the signature in SAMLRequest in the SP-initiated flow.',
      readOnly: true,
    }),
  ),
  spEntityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for all SAML entities.' }),
  ),
}).annotate({
  description:
    'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
})

export type GoogleCloudIdentitytoolkitAdminV2SpConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2SpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The config's display name set by developers." }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if allows the user to sign in with the provider.',
    }),
  ),
  idpConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.annotate({
      description:
        'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
    }),
  ),
  spConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.annotate({
      description:
        'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
    }),
  ),
}).annotate({
  description: 'A pair of SAML RP-IDP configurations when the project acts as the relying party.',
})

export type GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InheritanceSchema = Schema.Struct({
  emailSendingConfig: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to allow the tenant to inherit custom domains, email templates, and custom SMTP settings. If true, email sent from tenant will follow the project level email sending configurations. If false (by default), emails will go with the default settings with no customizations.',
    }),
  ),
}).annotate({ description: 'Settings that the tenants will inherit from project level.' })

export type GoogleCloudIdentitytoolkitAdminV2Inheritance = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2InheritanceSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema =
  Schema.Struct({}).annotate({ description: 'Request for InitializeIdentityPlatform.' })

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema =
  Schema.Struct({}).annotate({
    description: 'Response for InitializeIdentityPlatform. Empty for now.',
  })

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse =
  Schema.Schema.Type<
    typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema
  >

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema =
  Schema.Struct({
    defaultSupportedIdpConfigs: Schema.optionalKey(
      Schema.Array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema).annotate({
        description: 'The set of configs.',
      }),
    ),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  }).annotate({ description: 'Response for DefaultSupportedIdpConfigs' })

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema
  >

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema =
  Schema.Struct({
    defaultSupportedIdps: Schema.optionalKey(
      Schema.Array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema).annotate({
        description: 'The set of configs.',
      }),
    ),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  }).annotate({ description: 'Response for ListDefaultSupportedIdps' })

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema = Schema.Struct({
  inboundSamlConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema).annotate({
      description: 'The set of configs.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Response for ListInboundSamlConfigs' })

export type GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, authorization code is returned from IdP's authorization endpoint.",
    }),
  ),
  idToken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, ID token is returned from IdP's authorization endpoint.",
    }),
  ),
  token: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do not use. The `token` response type is not supported at the moment.',
    }),
  ),
}).annotate({
  description:
    'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported. See https://openid.net/specs/openid-connect-core-1_0.html#Authentication for a mapping of response type to OAuth 2.0 flow.',
})

export type GoogleCloudIdentitytoolkitAdminV2OAuthResponseType = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client id of an OAuth client.' }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client secret of the OAuth client, to enable OIDC code flow.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The config's display name set by developers." }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if allows the user to sign in with the provider.',
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({ description: 'For OIDC Idps, the issuer identifier.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
    }),
  ),
  responseType: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.annotate({
      description:
        'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
    }),
  ),
}).annotate({ description: 'Configuration options for authenticating with an OAuth IDP.' })

export type GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  oauthIdpConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema).annotate({
      description: 'The set of configs.',
    }),
  ),
}).annotate({ description: 'Response for ListOAuthIdpConfigs' })

export type GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TenantSchema = Schema.Struct({
  allowPasswordSignup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to allow email/password user authentication.',
    }),
  ),
  autodeleteAnonymousUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
    }),
  ),
  client: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.annotate({
      description:
        'Options related to how clients making requests on behalf of a project should be configured.',
    }),
  ),
  disableAuth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the tenant.' }),
  ),
  emailPrivacyConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.annotate({
      description: 'Configuration for settings related to email privacy and public visibility.',
    }),
  ),
  enableAnonymousUser: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable anonymous user authentication.' }),
  ),
  enableEmailLinkSignin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable email link user authentication.' }),
  ),
  hashConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.annotate({
      description:
        'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
      readOnly: true,
    }),
  ),
  inheritance: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.annotate({
      description: 'Specify the settings that the tenant could inherit.',
    }),
  ),
  mfaConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.annotate({
      description: 'The tenant-level configuration of MFA options.',
    }),
  ),
  monitoring: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.annotate({
      description: 'Configuration related to monitoring project activity.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
      readOnly: true,
    }),
  ),
  recaptchaConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.annotate({
      description: 'The tenant-level reCAPTCHA config.',
    }),
  ),
  smsRegionConfig: Schema.optionalKey(
    GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.annotate({
      description: 'Configures which regions are enabled for SMS verification code sending.',
    }),
  ),
  testPhoneNumbers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
    }),
  ),
}).annotate({
  description: 'A Tenant contains configuration for the tenant in a multi-tenant project.',
})

export type GoogleCloudIdentitytoolkitAdminV2Tenant = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2TenantSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token to get the next page of results.' }),
  ),
  tenants: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitAdminV2TenantSchema).annotate({
      description: 'A list of tenants under the given agent project.',
    }),
  ),
}).annotate({ description: 'Response message for ListTenants.' })

export type GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema = Schema.Struct({
  authenticatorData: Schema.optionalKey(
    Schema.String.annotate({ description: 'The AuthenticatorData from the authenticator.' }),
  ),
  clientDataJson: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CollectedClientData object from the authenticator.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({ description: 'The signature from the authenticator.' }),
  ),
  userHandle: Schema.optionalKey(Schema.String.annotate({ description: 'The user handle.' })),
}).annotate({ description: 'Authentication response from a FIDO authenticator.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema = Schema.Struct({
  attestationObject: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attestation object from the authenticator.' }),
  ),
  clientDataJson: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CollectedClientData object from the authenticator.',
    }),
  ),
  transports: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Authenticator transports that are supported by the authenticator.',
    }),
  ),
}).annotate({ description: 'Attestation response from a FIDO authenticator.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema = Schema.Struct({
  authenticatorAssertionResponse: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema.annotate({
      description: 'Authentication assertion from the authenticator.',
    }),
  ),
  credentialId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier for the authentication credential.' }),
  ),
  credentialType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of public key.' }),
  ),
}).annotate({
  description: 'Authenticator response to authenticate the user with an existing FIDO key.',
})

export type GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema = Schema.Struct({
  authenticatorAttestationResponse: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema.annotate({
      description: 'The attestation response object as described in the spec.',
    }),
  ),
  credentialId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier for the registered credential.' }),
  ),
  credentialType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of credential.' }),
  ),
}).annotate({ description: 'Authenticator response to register a new FIDO key.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema = Schema.Struct({
  authenticatorAttachment: Schema.optionalKey(
    Schema.String.annotate({ description: 'The preferred authenticator attachment modality.' }),
  ),
  requireResidentKey: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether resident key is required.' }),
  ),
  userVerification: Schema.optionalKey(
    Schema.String.annotate({ description: "The Relying Party's user verification requirements." }),
  ),
}).annotate({ description: 'Criteria for the authenticator to create a registered FIDO key.' })

export type GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteria = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema
>

export const GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema = Schema.Struct({
  appSignatureHash: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Android app's signature hash for Google Play Service's SMS Retriever API.",
    }),
  ),
}).annotate({ description: 'The information required to auto-retrieve an SMS.' })

export type GoogleCloudIdentitytoolkitV2AutoRetrievalInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema = Schema.Struct({
  androidVerificationProof: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Android only. Uses for "instant" phone number verification though GmsCore.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-entered verification code.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if Android verification proof is presented.' }),
  ),
  sessionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque string that represents the enrollment session.',
    }),
  ),
}).annotate({ description: 'Phone Verification info for a FinalizeMfa request.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema = Schema.Struct(
  {
    sessionInfo: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An opaque string that represents the enrollment session.',
      }),
    ),
    verificationCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'User-entered verification code.' }),
    ),
  },
).annotate({ description: 'Mfa request info specific to TOTP auth for FinalizeMfa.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name which is entered by users to distinguish between different second factors with same type or different type.',
    }),
  ),
  idToken: Schema.optionalKey(Schema.String.annotate({ description: 'Required. ID token.' })),
  phoneVerificationInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.annotate({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
    }),
  ),
  totpVerificationInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.annotate({
      description: 'Verification information for TOTP.',
    }),
  ),
}).annotate({ description: 'Finishes enrolling a second factor for the user.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema = Schema.Struct({
  androidVerificationProof: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Android only. Long-lived replacement for valid code tied to android device.',
    }),
  ),
  androidVerificationProofExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Android only. Expiration time of verification proof in seconds.',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'For Android verification proof.' }),
  ),
}).annotate({ description: 'Phone Verification info for a FinalizeMfa response.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema =
  Schema.Struct({}).annotate({
    description: 'Mfa response info specific to TOTP auth for FinalizeMfa.',
  })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID token updated to reflect MFA enrollment.' }),
  ),
  phoneAuthInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema.annotate({
      description: 'Auxiliary auth info specific to phone auth.',
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refresh token updated to reflect MFA enrollment.' }),
  ),
  totpAuthInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema.annotate({
      description: 'Auxiliary auth info specific to TOTP auth.',
    }),
  ),
}).annotate({ description: 'FinalizeMfaEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema = Schema.Struct({
  verificationCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-entered verification code.' }),
  ),
}).annotate({ description: 'TOTP verification info for FinalizeMfaSignInRequest.' })

export type GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema = Schema.Struct({
  mfaEnrollmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MFA enrollment ID from the user's list of current MFA enrollments.",
    }),
  ),
  mfaPendingCredential: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Pending credential from first factor sign-in.',
    }),
  ),
  phoneVerificationInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.annotate({
      description: 'Proof of completion of the SMS based MFA challenge.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
    }),
  ),
  totpVerificationInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.annotate({
      description: 'Proof of completion of the TOTP based MFA challenge.',
    }),
  ),
}).annotate({ description: 'Finalizes sign-in by verifying MFA challenge.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID token for the authenticated user.' }),
  ),
  phoneAuthInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema.annotate({
      description: 'Extra phone auth info, including android verification proof.',
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refresh token for the authenticated user.' }),
  ),
}).annotate({ description: 'FinalizeMfaSignIn response.' })

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema = Schema.Struct({
  authenticatorRegistrationResponse: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.annotate({
      description: 'Optional. The registration object from the authenticator.',
    }),
  ),
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The GCIP ID token of the signed-in user' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
    }),
  ),
}).annotate({
  description:
    'FinalizePasskeyEnrollment request. Registers passkey as a first factor for the user.',
})

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID token for the authenticated user.' }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refresh token for the authenticated user.' }),
  ),
}).annotate({ description: 'FinalizePasskeyEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema = Schema.Struct({
  authenticatorAuthenticationResponse: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.annotate({
      description: 'Required. The authentication response object from the authenticator.',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
    }),
  ),
}).annotate({ description: 'Request to finalize a passkey sign-in.' })

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID token for the authenticated user.' }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refresh token for the authenticated user.' }),
  ),
}).annotate({ description: 'Response for FinalizePasskeySignIn.' })

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema = Schema.Struct({
  credentialId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier for the credential.' }),
  ),
  credentialType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of public key.' }),
  ),
  transports: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Authenticator transports that are supported by the authenticator.',
    }),
  ),
}).annotate({ description: 'Descriptor for a public key credential.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptor = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema = Schema.Struct({
  alg: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The COSE registry number of the cryptographic signature algorithm.',
    }),
  ),
  credentialType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of public key to be created.' }),
  ),
}).annotate({ description: 'Parameters to create a public credential.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialParameters = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema
>

export const GoogleCloudIdentitytoolkitV2RpEntitySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The RP ID of the FIDO Relying Party.' }),
  ),
}).annotate({ description: 'The entity object for the Relying Party.' })

export type GoogleCloudIdentitytoolkitV2RpEntity = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2RpEntitySchema
>

export const GoogleCloudIdentitytoolkitV2UserEntitySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The user ID.' })),
}).annotate({ description: 'The entity object for the user.' })

export type GoogleCloudIdentitytoolkitV2UserEntity = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2UserEntitySchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema = Schema.Struct({
  authenticatorSelection: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema.annotate({
      description: 'Criteria for the authenticator to create a credential.',
    }),
  ),
  challenge: Schema.optionalKey(Schema.String.annotate({ description: 'The FIDO challenge.' })),
  excludeCredentials: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema).annotate({
      description: 'Credentials already mapped to this user.',
    }),
  ),
  pubKeyCredParams: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema).annotate({
      description: 'Lists the supported key types and signature algorithms.',
    }),
  ),
  rp: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2RpEntitySchema.annotate({
      description: 'The relying party attributes for creating a new credential.',
    }),
  ),
  user: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2UserEntitySchema.annotate({
      description: 'The user attributes for creating a new credential.',
    }),
  ),
}).annotate({ description: 'Parameters for creating a FIDO key.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptions = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema = Schema.Struct({
  challenge: Schema.optionalKey(Schema.String.annotate({ description: 'The FIDO challenge.' })),
  rpId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relying party identifier.' }),
  ),
  userVerification: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requirements regarding user verification.' }),
  ),
}).annotate({ description: 'Parameters for signing a challenge with a FIDO key.' })

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptions = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema = Schema.Struct({
  enforcementState: Schema.optionalKey(
    Schema.Literals(['ENFORCEMENT_STATE_UNSPECIFIED', 'OFF', 'AUDIT', 'ENFORCE']).annotate({
      description: 'The reCAPTCHA enforcement state for the provider.',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals(['RECAPTCHA_PROVIDER_UNSPECIFIED', 'EMAIL_PASSWORD_PROVIDER']).annotate({
      description: 'The provider that has reCAPTCHA protection.',
    }),
  ),
}).annotate({ description: 'Enforcement states for reCAPTCHA protection.' })

export type GoogleCloudIdentitytoolkitV2RecaptchaEnforcementState = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema = Schema.Struct({
  recaptchaEnforcementState: Schema.optionalKey(
    Schema.Array(GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema).annotate({
      description:
        'The reCAPTCHA enforcement state for the providers that GCIP supports reCAPTCHA protection.',
    }),
  ),
  recaptchaKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}".',
    }),
  ),
}).annotate({ description: 'Configuration for reCAPTCHA' })

export type GoogleCloudIdentitytoolkitV2RecaptchaConfig = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
    }),
  ),
  providerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
    }),
  ),
  redirectUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
    }),
  ),
  tokenType: Schema.optionalKey(
    Schema.Literals(['TOKEN_TYPE_UNSPECIFIED', 'REFRESH_TOKEN', 'ACCESS_TOKEN', 'CODE']).annotate({
      description: 'Required. The type of the token to be revoked.',
    }),
  ),
}).annotate({ description: 'Request message for RevokeToken.' })

export type GoogleCloudIdentitytoolkitV2RevokeTokenRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema = Schema.Struct({}).annotate({
  description: 'Response message for RevokeToken. Empty for now.',
})

export type GoogleCloudIdentitytoolkitV2RevokeTokenResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema = Schema.Struct({
  autoRetrievalInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema.annotate({
      description:
        'Android only. Used by Google Play Services to identify the app for auto-retrieval.',
    }),
  ),
  iosReceipt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'iOS only. Receipt of successful app token validation with APNS.',
    }),
  ),
  iosSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'iOS only. Secret delivered to iOS app via APNS.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for enrollment. Phone number to be enrolled as MFA.',
    }),
  ),
  playIntegrityToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Android only. Used to assert application identity in place of a recaptcha token (or safety net token). A Play Integrity Token can be generated via the [PlayIntegrity API] (https://developer.android.com/google/play/integrity) with applying SHA256 to the `phone_number` field as the nonce.',
    }),
  ),
  recaptchaToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Web only. Recaptcha solution.' }),
  ),
  safetyNetToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Android only. Used to assert application identity in place of a recaptcha token. A SafetyNet Token can be generated via the [SafetyNet Android Attestation API](https://developer.android.com/training/safetynet/attestation.html), with the Base64 encoding of the `phone_number` field as the nonce.',
    }),
  ),
}).annotate({ description: 'App Verification info for a StartMfa request.' })

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema = Schema.Struct(
  {},
).annotate({ description: 'Mfa request info specific to TOTP auth for StartMfa.' })

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. User's ID token." }),
  ),
  phoneEnrollmentInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.annotate({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
    }),
  ),
  totpEnrollmentInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.annotate({
      description: 'Sign-in info specific to TOTP auth.',
    }),
  ),
}).annotate({ description: 'Sends MFA enrollment verification SMS for a user.' })

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema = Schema.Struct({
  sessionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque string that represents the enrollment session.',
    }),
  ),
}).annotate({ description: 'Phone Verification info for a StartMfa response.' })

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema = Schema.Struct({
  finalizeEnrollmentTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time by which the enrollment must finish.' }),
  ),
  hashingAlgorithm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashing algorithm used to generate the verification code.',
    }),
  ),
  periodSec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Duration in seconds at which the verification code will change.',
    }),
  ),
  sessionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An encoded string that represents the enrollment session.',
    }),
  ),
  sharedSecretKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A base 32 encoded string that represents the shared TOTP secret. The base 32 encoding is the one specified by [RFC4648#section-6](https://datatracker.ietf.org/doc/html/rfc4648#section-6). (This is the same as the base 32 encoding from [RFC3548#section-5](https://datatracker.ietf.org/doc/html/rfc3548#section-5).)',
    }),
  ),
  verificationCodeLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The length of the verification code that needs to be generated.',
    }),
  ),
}).annotate({ description: 'Mfa response info specific to TOTP auth for StartMfa.' })

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfo = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema = Schema.Struct({
  phoneSessionInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema.annotate({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }),
  ),
  totpSessionInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema.annotate({
      description: 'Enrollment response info specific to TOTP auth.',
    }),
  ),
}).annotate({ description: 'StartMfaEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema = Schema.Struct({
  mfaEnrollmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required. MFA enrollment id from the user's list of current MFA enrollments.",
    }),
  ),
  mfaPendingCredential: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Pending credential from first factor sign-in.',
    }),
  ),
  phoneSignInInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.annotate({
      description: 'Verification info to authorize sending an SMS for phone verification.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
    }),
  ),
}).annotate({
  description: 'Starts multi-factor sign-in by sending the multi-factor auth challenge.',
})

export type GoogleCloudIdentitytoolkitV2StartMfaSignInRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema = Schema.Struct({
  phoneResponseInfo: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema.annotate({
      description:
        'MultiFactor sign-in session information specific to SMS-type second factors. Along with the one-time code retrieved from the sent SMS, the contents of this session information should be passed to FinalizeMfaSignIn to complete the sign in.',
    }),
  ),
}).annotate({ description: 'StartMfaSignIn response.' })

export type GoogleCloudIdentitytoolkitV2StartMfaSignInResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The GCIP ID token of the signed-in user' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
    }),
  ),
}).annotate({
  description:
    'Starts passkey enrollment for passkey as a first factor by returning the FIDO challenge.',
})

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema = Schema.Struct({
  credentialCreationOptions: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema.annotate({
      description: 'Parameters specified for the authenticator to create a public key.',
    }),
  ),
}).annotate({ description: 'StartPasskeyEnrollment response.' })

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema = Schema.Struct({
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The developer can bind their own concept of a user session to this flow.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
    }),
  ),
}).annotate({ description: 'Starts passkey sign-in by returning the FIDO challenge.' })

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema = Schema.Struct({
  credentialRequestOptions: Schema.optionalKey(
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema.annotate({
      description: 'Parameters specified for the authenticator to sign a challenge.',
    }),
  ),
}).annotate({ description: 'Response for StartPasskeySignIn.' })

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. User's ID token." }),
  ),
  mfaEnrollmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. MFA enrollment id from a current MFA enrollment.',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
    }),
  ),
}).annotate({ description: 'Withdraws MFA.' })

export type GoogleCloudIdentitytoolkitV2WithdrawMfaRequest = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema = Schema.Struct({
  idToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID token updated to reflect removal of the second factor.',
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refresh token updated to reflect removal of the second factor.',
    }),
  ),
}).annotate({ description: 'Withdraws MultiFactorAuth response.' })

export type GoogleCloudIdentitytoolkitV2WithdrawMfaResponse = Schema.Schema.Type<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type GoogleIamV1AuditLogConfig = Schema.Schema.Type<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type GoogleIamV1AuditConfig = Schema.Schema.Type<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type GoogleTypeExpr = Schema.Schema.Type<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GoogleTypeExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = Schema.Schema.Type<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = Schema.Struct({
  requestedPolicyVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GoogleIamV1GetPolicyOptions = Schema.Schema.Type<
  typeof GoogleIamV1GetPolicyOptionsSchema
>

export const GoogleIamV1GetIamPolicyRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    GoogleIamV1GetPolicyOptionsSchema.annotate({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }),
  ),
}).annotate({ description: 'Request message for `GetIamPolicy` method.' })

export type GoogleIamV1GetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1GetIamPolicyRequestSchema
>

export const GoogleIamV1PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(GoogleIamV1BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type GoogleIamV1Policy = Schema.Schema.Type<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    GoogleIamV1PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema,
  ),
})

export const postV2AccountsMfaEnrollmentStartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema),
})

export const postV2AccountsMfaEnrollmentWithdrawHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema),
})

export const postV2AccountsMfaSignInFinalizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema),
})

export const postV2AccountsMfaSignInStartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema),
})

export const postV2AccountsPasskeyEnrollmentFinalizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
  ),
})

export const postV2AccountsPasskeyEnrollmentStartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema,
  ),
})

export const postV2AccountsPasskeySignInFinalizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema,
  ),
})

export const postV2AccountsPasskeySignInStartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema),
})

export const postV2AccountsRevokeTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema),
})

export const getV2DefaultSupportedIdpsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema,
  ),
})

export const getV2RecaptchaConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientType: Schema.optionalKey(
        Schema.Literals([
          'CLIENT_TYPE_UNSPECIFIED',
          'CLIENT_TYPE_WEB',
          'CLIENT_TYPE_ANDROID',
          'CLIENT_TYPE_IOS',
        ]),
      ),
      tenantId: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(
        Schema.Literals(['RECAPTCHA_VERSION_UNSPECIFIED', 'RECAPTCHA_ENTERPRISE']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema),
})

export const getV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
})

export const deleteV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
})

export const getV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema,
  ),
})

export const postV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      idpId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
  ),
})

export const getV2ParentInboundSamlConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema,
  ),
})

export const postV2ParentInboundSamlConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      inboundSamlConfigId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema),
})

export const getV2ParentOauthIdpConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema,
  ),
})

export const postV2ParentOauthIdpConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      oauthIdpConfigId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
})

export const getV2ParentTenantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema),
})

export const postV2ParentTenantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2TenantSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2TenantSchema),
})

export const postV2ProjectIdentityPlatformInitializeAuthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema,
  ),
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1GetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema),
})
