import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema = Type.Object(
  {
    disallowedRegions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Two letter unicode region codes to disallow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2AllowByDefault',
    description:
      'Defines a policy of allowing every region by default and adding disallowed regions to a disallow list.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2AllowByDefault = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema = Type.Object(
  {
    allowedRegions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Two letter unicode region codes to allow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2AllowlistOnly',
    description:
      'Defines a policy of only allowing regions by explicitly adding them to an allowlist.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2AllowlistOnly = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema
>

export const GoogleCloudIdentitytoolkitAdminV2AnonymousSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether anonymous user auth is enabled for the project or not.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2Anonymous',
    description: 'Configuration options related to authenticating an anonymous user.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2Anonymous = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2AnonymousSchema
>

export const GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema = Type.Object(
  {
    keyId: Type.Optional(Type.String({ description: 'Key ID for the private key.' })),
    privateKey: Type.Optional(
      Type.String({ description: 'Private key used for signing the client secret JWT.' }),
    ),
    teamId: Type.Optional(Type.String({ description: 'Apple Developer Team ID.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2CodeFlowConfig',
    description: 'Additional config for Apple for code flow.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2CodeFlowConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema = Type.Object(
  {
    bundleIds: Type.Optional(
      Type.Array(Type.String(), { description: "A list of Bundle ID's usable by this project" }),
    ),
    codeFlowConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2AppleSignInConfig',
    description: 'Additional config for SignInWithApple.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2AppleSignInConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.Boolean({
        description: "Whether to pass the user's OAuth identity provider's access token.",
      }),
    ),
    idToken: Type.Optional(
      Type.Boolean({
        description: "Whether to pass the user's OIDC identity provider's ID token.",
      }),
    ),
    refreshToken: Type.Optional(
      Type.Boolean({
        description: "Whether to pass the user's OAuth identity provider's refresh token.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentials',
    description: 'Indicates which credentials to pass to the registered Blocking Functions.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentials = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TriggerSchema = Type.Object(
  {
    functionUri: Type.Optional(
      Type.String({ description: 'HTTP URI trigger for the Cloud Function.' }),
    ),
    updateTime: Type.Optional(Type.String({ description: 'When the trigger was changed.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2Trigger',
    description: 'Synchronous Cloud Function with HTTP Trigger',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2Trigger = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2TriggerSchema
>

export const GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema = Type.Object(
  {
    forwardInboundCredentials: Type.Optional(
      GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema,
    ),
    triggers: Type.Optional(
      Type.Record(Type.String(), GoogleCloudIdentitytoolkitAdminV2TriggerSchema, {
        description:
          'Map of Trigger to event type. Key should be one of the supported event types: "beforeCreate", "beforeSignIn"',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfig',
    description: 'Configuration related to Blocking Functions.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PermissionsSchema = Type.Object(
  {
    disabledUserDeletion: Type.Optional(
      Type.Boolean({
        description:
          'When true, end users cannot delete their account on the associated project through any of our API methods',
      }),
    ),
    disabledUserSignup: Type.Optional(
      Type.Boolean({
        description:
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2Permissions',
    description: "Configuration related to restricting a user's ability to affect their account.",
  },
)

export type GoogleCloudIdentitytoolkitAdminV2Permissions = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2PermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema = Type.Object(
  {
    apiKey: Type.Optional(
      Type.String({
        description: 'Output only. API key that can be used when making requests for this project.',
        readOnly: true,
      }),
    ),
    firebaseSubdomain: Type.Optional(
      Type.String({ description: 'Output only. Firebase subdomain.', readOnly: true }),
    ),
    permissions: Type.Optional(GoogleCloudIdentitytoolkitAdminV2PermissionsSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ClientConfig',
    description:
      'Options related to how clients making requests on behalf of a project should be configured.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ClientConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema = Type.Object(
  {
    disabledUserDeletion: Type.Optional(
      Type.Boolean({
        description:
          'When true, end users cannot delete their account on the associated project through any of our API methods',
      }),
    ),
    disabledUserSignup: Type.Optional(
      Type.Boolean({
        description:
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ClientPermissions',
    description: "Configuration related to restricting a user's ability to affect their account.",
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissions = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema = Type.Object(
  { permissions: Type.Optional(GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema) },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfig',
    description:
      'Options related to how clients making requests on behalf of a tenant should be configured.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema = Type.Object(
  {
    enableImprovedEmailPrivacy: Type.Optional(
      Type.Boolean({
        description:
          "Migrates the project to a state of improved email privacy. For example certain error codes are more generic to avoid giving away information on whether the account exists. In addition, this disables certain features that as a side-effect allow user enumeration. Enabling this toggle disables the fetchSignInMethodsForEmail functionality and changing the user's email to an unverified email. It is recommended to remove dependence on this functionality and enable this toggle to improve user privacy.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfig',
    description:
      'Configuration for settings related to email privacy and public visibility. Settings in this config protect against email enumeration, but may make some trade-offs in user-friendliness.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema = Type.Object(
  {
    adjacentIntervals: Type.Optional(
      Type.Integer({
        description:
          'The allowed number of adjacent intervals that will be used for verification to avoid clock skew.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfig',
    description: 'TotpMFAProviderConfig represents the TOTP based MFA provider.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('MFA_STATE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('ENABLED'),
          Type.Literal('MANDATORY'),
        ],
        { description: 'Describes the state of the MultiFactor Authentication type.' },
      ),
    ),
    totpProviderConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ProviderConfig',
    description:
      'ProviderConfig describes the supported MFA providers along with their configurations.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ProviderConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema = Type.Object(
  {
    enabledProviders: Type.Optional(
      Type.Array(Type.Union([Type.Literal('PROVIDER_UNSPECIFIED'), Type.Literal('PHONE_SMS')]), {
        description: 'A list of usable second factors for this project.',
      }),
    ),
    providerConfigs: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema, {
        description:
          "A list of usable second factors for this project along with their configurations. This field does not support phone based MFA, for that use the 'enabled_providers' field.",
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('ENABLED'),
          Type.Literal('MANDATORY'),
        ],
        { description: 'Whether MultiFactor Authentication has been enabled for this project.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfig',
    description: 'Options related to MultiFactor Authentication for the project.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether logging is enabled for this project or not.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2RequestLogging',
    description: 'Configuration for logging requests made to this project to Stackdriver Logging',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2RequestLogging = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema = Type.Object(
  { requestLogging: Type.Optional(GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema) },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2MonitoringConfig',
    description: 'Configuration related to monitoring project activity.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2MonitoringConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema = Type.Object(
  {
    allowTenants: Type.Optional(
      Type.Boolean({ description: 'Whether this project can have tenants or not.' }),
    ),
    defaultTenantLocation: Type.Optional(
      Type.String({
        description:
          'The default cloud parent org or folder that the tenant project should be created under. The parent resource name should be in the format of "/", such as "folders/123" or "organizations/456". If the value is not set, the tenant will be created under the same organization or folder as the agent project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2MultiTenantConfig',
    description: 'Configuration related to multi-tenant functionality.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2MultiTenantConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'Email body' })),
    bodyFormat: Type.Optional(
      Type.Union(
        [Type.Literal('BODY_FORMAT_UNSPECIFIED'), Type.Literal('PLAIN_TEXT'), Type.Literal('HTML')],
        { description: 'Email body format' },
      ),
    ),
    customized: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the body or subject of the email is customized.',
        readOnly: true,
      }),
    ),
    replyTo: Type.Optional(Type.String({ description: 'Reply-to address' })),
    senderDisplayName: Type.Optional(Type.String({ description: 'Sender display name' })),
    senderLocalPart: Type.Optional(Type.String({ description: 'Local part of From address' })),
    subject: Type.Optional(Type.String({ description: 'Subject of the email' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2EmailTemplate',
    description:
      "Email template. The subject and body fields can contain the following placeholders which will be replaced with the appropriate values: %LINK% - The link to use to redeem the send OOB code. %EMAIL% - The email where the email is being sent. %NEW_EMAIL% - The new email being set for the account (when applicable). %APP_NAME% - The GCP project's display name. %DISPLAY_NAME% - The user's display name.",
  },
)

export type GoogleCloudIdentitytoolkitAdminV2EmailTemplate = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema = Type.Object(
  {
    customDomain: Type.Optional(
      Type.String({
        description: 'Output only. The applied verified custom domain.',
        readOnly: true,
      }),
    ),
    customDomainState: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
        ],
        {
          description:
            'Output only. The current verification state of the custom domain. The custom domain will only be used once the domain verification is successful.',
          readOnly: true,
        },
      ),
    ),
    domainVerificationRequestTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp of initial request for the current domain verification.',
        readOnly: true,
      }),
    ),
    pendingCustomDomain: Type.Optional(
      Type.String({
        description: "Output only. The custom domain that's to be verified.",
        readOnly: true,
      }),
    ),
    useCustomDomain: Type.Optional(Type.Boolean({ description: 'Whether to use custom domain.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2DnsInfo',
    description:
      'Information of custom domain DNS verification. By default, default_domain will be used. A custom domain can be configured using VerifyCustomDomain.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2DnsInfo = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmtpSchema = Type.Object(
  {
    host: Type.Optional(Type.String({ description: 'SMTP relay host' })),
    password: Type.Optional(Type.String({ description: 'SMTP relay password' })),
    port: Type.Optional(Type.Integer({ description: 'SMTP relay port' })),
    securityMode: Type.Optional(
      Type.Union(
        [Type.Literal('SECURITY_MODE_UNSPECIFIED'), Type.Literal('SSL'), Type.Literal('START_TLS')],
        { description: 'SMTP security mode.' },
      ),
    ),
    senderEmail: Type.Optional(Type.String({ description: 'Sender email for the SMTP relay' })),
    username: Type.Optional(Type.String({ description: 'SMTP relay username' })),
  },
  { ref: 'GoogleCloudIdentitytoolkitAdminV2Smtp', description: 'Configuration for SMTP relay' },
)

export type GoogleCloudIdentitytoolkitAdminV2Smtp = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SmtpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendEmailSchema = Type.Object(
  {
    callbackUri: Type.Optional(Type.String({ description: 'action url in email template.' })),
    changeEmailTemplate: Type.Optional(GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema),
    dnsInfo: Type.Optional(GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema),
    legacyResetPasswordTemplate: Type.Optional(
      GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
    ),
    method: Type.Optional(
      Type.Union(
        [Type.Literal('METHOD_UNSPECIFIED'), Type.Literal('DEFAULT'), Type.Literal('CUSTOM_SMTP')],
        { description: 'The method used for sending an email.' },
      ),
    ),
    resetPasswordTemplate: Type.Optional(GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema),
    revertSecondFactorAdditionTemplate: Type.Optional(
      GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
    ),
    smtp: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SmtpSchema),
    verifyEmailTemplate: Type.Optional(GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema),
  },
  { ref: 'GoogleCloudIdentitytoolkitAdminV2SendEmail', description: 'Options for email sending.' },
)

export type GoogleCloudIdentitytoolkitAdminV2SendEmail = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SendEmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          "Output only. The SMS's content. Can contain the following placeholders which will be replaced with the appropriate values: %APP_NAME% - For Android or iOS apps, the app's display name. For web apps, the domain hosting the application. %LOGIN_CODE% - The OOB code being sent in the SMS.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2SmsTemplate',
    description: 'The template to use when sending an SMS.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2SmsTemplate = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendSmsSchema = Type.Object(
  {
    smsTemplate: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema),
    useDeviceLocale: Type.Optional(
      Type.Boolean({ description: 'Whether to use the accept_language header for SMS.' }),
    ),
  },
  { ref: 'GoogleCloudIdentitytoolkitAdminV2SendSms', description: 'Options for SMS sending.' },
)

export type GoogleCloudIdentitytoolkitAdminV2SendSms = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SendSmsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema = Type.Object(
  {
    defaultLocale: Type.Optional(
      Type.String({ description: 'Default locale used for email and SMS in IETF BCP 47 format.' }),
    ),
    sendEmail: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SendEmailSchema),
    sendSms: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SendSmsSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2NotificationConfig',
    description: 'Configuration related to sending notifications to users.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2NotificationConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema = Type.Object(
  {
    quota: Type.Optional(
      Type.String({
        description: "Corresponds to the 'refill_token_count' field in QuotaServer config",
      }),
    ),
    quotaDuration: Type.Optional(
      Type.String({ description: 'How long this quota will be active for' }),
    ),
    startTime: Type.Optional(Type.String({ description: 'When this quota will take affect' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2TemporaryQuota',
    description: 'Temporary quota increase / decrease',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2TemporaryQuota = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema
>

export const GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema = Type.Object(
  { signUpQuotaConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema) },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2QuotaConfig',
    description: 'Configuration related to quotas.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2QuotaConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('RECAPTCHA_ACTION_UNSPECIFIED'), Type.Literal('BLOCK')], {
        description:
          'The action taken if the reCAPTCHA score of a request is within the interval [start_score, end_score].',
      }),
    ),
    endScore: Type.Optional(
      Type.Number({
        description:
          'The end score (inclusive) of the score range for an action. Must be a value between 0.0 and 1.0, at 11 discrete values; e.g. 0, 0.1, 0.2, 0.3, ... 0.9, 1.0. A score of 0.0 indicates the riskiest request (likely a bot), whereas 1.0 indicates the safest request (likely a human). See https://cloud.google.com/recaptcha-enterprise/docs/interpret-assessment.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRule',
    description:
      'The config for a reCAPTCHA managed rule. Models a single interval [start_score, end_score]. The start_score is implicit. It is either the closest smaller end_score (if one is available) or 0. Intervals in aggregate span [0, 1] without overlapping.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRule = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}"',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLIENT_TYPE_UNSPECIFIED'),
          Type.Literal('WEB'),
          Type.Literal('IOS'),
          Type.Literal('ANDROID'),
        ],
        { description: "The client's platform type." },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2RecaptchaKey',
    description:
      'The reCAPTCHA key config. reCAPTCHA Enterprise offers different keys for different client platforms.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaKey = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema = Type.Object(
  {
    emailPasswordEnforcementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECAPTCHA_PROVIDER_ENFORCEMENT_STATE_UNSPECIFIED'),
          Type.Literal('OFF'),
          Type.Literal('AUDIT'),
          Type.Literal('ENFORCE'),
        ],
        {
          description:
            'The reCAPTCHA config for email/password provider, containing the enforcement status. The email/password provider contains all related user flows protected by reCAPTCHA.',
        },
      ),
    ),
    managedRules: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema, {
        description:
          'The managed rules for authentication action based on reCAPTCHA scores. The rules are shared across providers for a given tenant project.',
      }),
    ),
    recaptchaKeys: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema, {
        description: 'Output only. The reCAPTCHA keys.',
        readOnly: true,
      }),
    ),
    useAccountDefender: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use the account defender for reCAPTCHA assessment. Defaults to `false`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2RecaptchaConfig',
    description: 'The reCAPTCHA Enterprise integration config.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether email auth is enabled for the project or not.' }),
    ),
    passwordRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether a password is required for email auth or not. If true, both an email and password must be provided to sign in. If false, a user may sign in via either email/password or email link.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2Email',
    description: 'Configuration options related to authenticating a user by their email address.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2Email = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2HashConfigSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('HASH_ALGORITHM_UNSPECIFIED'),
          Type.Literal('HMAC_SHA256'),
          Type.Literal('HMAC_SHA1'),
          Type.Literal('HMAC_MD5'),
          Type.Literal('SCRYPT'),
          Type.Literal('PBKDF_SHA1'),
          Type.Literal('MD5'),
          Type.Literal('HMAC_SHA512'),
          Type.Literal('SHA1'),
          Type.Literal('BCRYPT'),
          Type.Literal('PBKDF2_SHA256'),
          Type.Literal('SHA256'),
          Type.Literal('SHA512'),
          Type.Literal('STANDARD_SCRYPT'),
        ],
        {
          description: 'Output only. Different password hash algorithms used in Identity Toolkit.',
          readOnly: true,
        },
      ),
    ),
    memoryCost: Type.Optional(
      Type.Integer({
        description:
          'Output only. Memory cost for hash calculation. Used by scrypt and other similar password derivation algorithms. See https://tools.ietf.org/html/rfc7914 for explanation of field.',
        readOnly: true,
      }),
    ),
    rounds: Type.Optional(
      Type.Integer({
        description:
          'Output only. How many rounds for hash calculation. Used by scrypt and other similar password derivation algorithms.',
        readOnly: true,
      }),
    ),
    saltSeparator: Type.Optional(
      Type.String({
        description:
          'Output only. Non-printable character to be inserted between the salt and plain text password in base64.',
        readOnly: true,
      }),
    ),
    signerKey: Type.Optional(
      Type.String({ description: 'Output only. Signer key in base64.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2HashConfig',
    description:
      "History information of the hash algorithm and key. Different accounts' passwords may be generated by different version.",
  },
)

export type GoogleCloudIdentitytoolkitAdminV2HashConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2HashConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether phone number auth is enabled for the project or not.' }),
    ),
    testPhoneNumbers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of that can be used for phone auth testing.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2PhoneNumber',
    description: 'Configuration options related to authenticated a user by their phone number.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2PhoneNumber = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema = Type.Object(
  {
    allowDuplicateEmails: Type.Optional(
      Type.Boolean({
        description: 'Whether to allow more than one account to have the same email.',
      }),
    ),
    anonymous: Type.Optional(GoogleCloudIdentitytoolkitAdminV2AnonymousSchema),
    email: Type.Optional(GoogleCloudIdentitytoolkitAdminV2EmailSchema),
    hashConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2HashConfigSchema),
    phoneNumber: Type.Optional(GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2SignInConfig',
    description: 'Configuration related to local sign in methods.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2SignInConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema = Type.Object(
  {
    allowByDefault: Type.Optional(GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema),
    allowlistOnly: Type.Optional(GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2SmsRegionConfig',
    description:
      'Configures the regions where users are allowed to send verification SMS for the project or tenant. This is based on the calling code of the destination phone number.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2SmsRegionConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ConfigSchema = Type.Object(
  {
    authorizedDomains: Type.Optional(
      Type.Array(Type.String(), { description: 'List of domains authorized for OAuth redirects' }),
    ),
    autodeleteAnonymousUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
      }),
    ),
    blockingFunctions: Type.Optional(
      GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema,
    ),
    client: Type.Optional(GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema),
    emailPrivacyConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema),
    mfa: Type.Optional(GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema),
    monitoring: Type.Optional(GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema),
    multiTenant: Type.Optional(GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the Config resource. Example: "projects/my-awesome-project/config"',
        readOnly: true,
      }),
    ),
    notification: Type.Optional(GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema),
    quota: Type.Optional(GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema),
    recaptchaConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema),
    signIn: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema),
    smsRegionConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema),
    subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBTYPE_UNSPECIFIED'),
          Type.Literal('IDENTITY_PLATFORM'),
          Type.Literal('FIREBASE_AUTH'),
        ],
        { description: 'Output only. The subtype of this config.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2Config',
    description: 'Represents an Identity Toolkit project.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2Config = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the Idp' })),
    idpId: Type.Optional(Type.String({ description: 'Id the of Idp' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdp',
    description: 'Standard Identity Toolkit-trusted IDPs.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdp = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema = Type.Object(
  {
    appleSignInConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema),
    clientId: Type.Optional(Type.String({ description: 'OAuth client ID.' })),
    clientSecret: Type.Optional(Type.String({ description: 'OAuth client secret.' })),
    enabled: Type.Optional(
      Type.Boolean({ description: 'True if allows the user to sign in with the provider.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig',
    description:
      'Configurations options for authenticating with a the standard set of Identity Toolkit-trusted IDPs.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema = Type.Object(
  { x509Certificate: Type.Optional(Type.String({ description: 'The x509 certificate' })) },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2IdpCertificate',
    description:
      "The IDP's certificate data to verify the signature in the SAMLResponse issued by the IDP.",
  },
)

export type GoogleCloudIdentitytoolkitAdminV2IdpCertificate = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema = Type.Object(
  {
    idpCertificates: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema, {
        description: "IDP's public keys for verifying signature in the assertions.",
      }),
    ),
    idpEntityId: Type.Optional(
      Type.String({ description: 'Unique identifier for all SAML entities.' }),
    ),
    signRequest: Type.Optional(
      Type.Boolean({ description: 'Indicates if outbounding SAMLRequest should be signed.' }),
    ),
    ssoUrl: Type.Optional(Type.String({ description: 'URL to send Authentication request to.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2IdpConfig',
    description:
      'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2IdpConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema = Type.Object(
  {
    expiresAt: Type.Optional(
      Type.String({ description: 'Timestamp of the cert expiration instance.' }),
    ),
    x509Certificate: Type.Optional(Type.String({ description: 'Self-signed public certificate.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2SpCertificate',
    description: "The SP's certificate data for IDP to verify the SAMLRequest generated by the SP.",
  },
)

export type GoogleCloudIdentitytoolkitAdminV2SpCertificate = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpConfigSchema = Type.Object(
  {
    callbackUri: Type.Optional(
      Type.String({ description: 'Callback URI where responses from IDP are handled.' }),
    ),
    spCertificates: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema, {
        description:
          'Output only. Public certificates generated by the server to verify the signature in SAMLRequest in the SP-initiated flow.',
        readOnly: true,
      }),
    ),
    spEntityId: Type.Optional(
      Type.String({ description: 'Unique identifier for all SAML entities.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2SpConfig',
    description:
      'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2SpConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2SpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: "The config's display name set by developers." }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'True if allows the user to sign in with the provider.' }),
    ),
    idpConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
      }),
    ),
    spConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SpConfigSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig',
    description: 'A pair of SAML RP-IDP configurations when the project acts as the relying party.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InheritanceSchema = Type.Object(
  {
    emailSendingConfig: Type.Optional(
      Type.Boolean({
        description:
          'Whether to allow the tenant to inherit custom domains, email templates, and custom SMTP settings. If true, email sent from tenant will follow the project level email sending configurations. If false (by default), emails will go with the default settings with no customizations.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2Inheritance',
    description: 'Settings that the tenants will inherit from project level.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2Inheritance = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2InheritanceSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest',
    description: 'Request for InitializeIdentityPlatform.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse',
      description: 'Response for InitializeIdentityPlatform. Empty for now.',
    },
  )

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema =
  Type.Object(
    {
      defaultSupportedIdpConfigs: Type.Optional(
        Type.Array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema, {
          description: 'The set of configs.',
        }),
      ),
      nextPageToken: Type.Optional(
        Type.String({
          description:
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse',
      description: 'Response for DefaultSupportedIdpConfigs',
    },
  )

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema = Type.Object(
  {
    defaultSupportedIdps: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema, {
        description: 'The set of configs.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse',
    description: 'Response for ListDefaultSupportedIdps',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema = Type.Object(
  {
    inboundSamlConfigs: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema, {
        description: 'The set of configs.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse',
    description: 'Response for ListInboundSamlConfigs',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Boolean({
        description: "If true, authorization code is returned from IdP's authorization endpoint.",
      }),
    ),
    idToken: Type.Optional(
      Type.Boolean({
        description: "If true, ID token is returned from IdP's authorization endpoint.",
      }),
    ),
    token: Type.Optional(
      Type.Boolean({
        description: 'Do not use. The `token` response type is not supported at the moment.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2OAuthResponseType',
    description:
      'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported. See https://openid.net/specs/openid-connect-core-1_0.html#Authentication for a mapping of response type to OAuth 2.0 flow.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2OAuthResponseType = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String({ description: 'The client id of an OAuth client.' })),
    clientSecret: Type.Optional(
      Type.String({
        description: 'The client secret of the OAuth client, to enable OIDC code flow.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: "The config's display name set by developers." }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'True if allows the user to sign in with the provider.' }),
    ),
    issuer: Type.Optional(Type.String({ description: 'For OIDC Idps, the issuer identifier.' })),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
      }),
    ),
    responseType: Type.Optional(GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig',
    description: 'Configuration options for authenticating with an OAuth IDP.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    oauthIdpConfigs: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema, {
        description: 'The set of configs.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse',
    description: 'Response for ListOAuthIdpConfigs',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TenantSchema = Type.Object(
  {
    allowPasswordSignup: Type.Optional(
      Type.Boolean({ description: 'Whether to allow email/password user authentication.' }),
    ),
    autodeleteAnonymousUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
      }),
    ),
    client: Type.Optional(GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema),
    disableAuth: Type.Optional(
      Type.Boolean({
        description:
          'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Display name of the tenant.' })),
    emailPrivacyConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema),
    enableAnonymousUser: Type.Optional(
      Type.Boolean({ description: 'Whether to enable anonymous user authentication.' }),
    ),
    enableEmailLinkSignin: Type.Optional(
      Type.Boolean({ description: 'Whether to enable email link user authentication.' }),
    ),
    hashConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2HashConfigSchema),
    inheritance: Type.Optional(GoogleCloudIdentitytoolkitAdminV2InheritanceSchema),
    mfaConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema),
    monitoring: Type.Optional(GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
        readOnly: true,
      }),
    ),
    recaptchaConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema),
    smsRegionConfig: Type.Optional(GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema),
    testPhoneNumbers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2Tenant',
    description: 'A Tenant contains configuration for the tenant in a multi-tenant project.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2Tenant = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2TenantSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token to get the next page of results.' }),
    ),
    tenants: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitAdminV2TenantSchema, {
        description: 'A list of tenants under the given agent project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse',
    description: 'Response message for ListTenants.',
  },
)

export type GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse = Static<
  typeof GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema = Type.Object(
  {
    authenticatorData: Type.Optional(
      Type.String({ description: 'The AuthenticatorData from the authenticator.' }),
    ),
    clientDataJson: Type.Optional(
      Type.String({ description: 'The CollectedClientData object from the authenticator.' }),
    ),
    signature: Type.Optional(Type.String({ description: 'The signature from the authenticator.' })),
    userHandle: Type.Optional(Type.String({ description: 'The user handle.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponse',
    description: 'Authentication response from a FIDO authenticator.',
  },
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema = Type.Object(
  {
    attestationObject: Type.Optional(
      Type.String({ description: 'The attestation object from the authenticator.' }),
    ),
    clientDataJson: Type.Optional(
      Type.String({ description: 'The CollectedClientData object from the authenticator.' }),
    ),
    transports: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Authenticator transports that are supported by the authenticator.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponse',
    description: 'Attestation response from a FIDO authenticator.',
  },
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema = Type.Object(
  {
    authenticatorAssertionResponse: Type.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema,
    ),
    credentialId: Type.Optional(
      Type.String({ description: 'Identifier for the authentication credential.' }),
    ),
    credentialType: Type.Optional(Type.String({ description: 'The type of public key.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponse',
    description: 'Authenticator response to authenticate the user with an existing FIDO key.',
  },
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema = Type.Object(
  {
    authenticatorAttestationResponse: Type.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema,
    ),
    credentialId: Type.Optional(
      Type.String({ description: 'Identifier for the registered credential.' }),
    ),
    credentialType: Type.Optional(Type.String({ description: 'The type of credential.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponse',
    description: 'Authenticator response to register a new FIDO key.',
  },
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema = Type.Object(
  {
    authenticatorAttachment: Type.Optional(
      Type.String({ description: 'The preferred authenticator attachment modality.' }),
    ),
    requireResidentKey: Type.Optional(
      Type.Boolean({ description: 'Whether resident key is required.' }),
    ),
    userVerification: Type.Optional(
      Type.String({ description: "The Relying Party's user verification requirements." }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteria',
    description: 'Criteria for the authenticator to create a registered FIDO key.',
  },
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteria = Static<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema
>

export const GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema = Type.Object(
  {
    appSignatureHash: Type.Optional(
      Type.String({
        description:
          "The Android app's signature hash for Google Play Service's SMS Retriever API.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2AutoRetrievalInfo',
    description: 'The information required to auto-retrieve an SMS.',
  },
)

export type GoogleCloudIdentitytoolkitV2AutoRetrievalInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema = Type.Object(
  {
    androidVerificationProof: Type.Optional(
      Type.String({
        description: 'Android only. Uses for "instant" phone number verification though GmsCore.',
      }),
    ),
    code: Type.Optional(Type.String({ description: 'User-entered verification code.' })),
    phoneNumber: Type.Optional(
      Type.String({ description: 'Required if Android verification proof is presented.' }),
    ),
    sessionInfo: Type.Optional(
      Type.String({ description: 'An opaque string that represents the enrollment session.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfo',
    description: 'Phone Verification info for a FinalizeMfa request.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema = Type.Object(
  {
    sessionInfo: Type.Optional(
      Type.String({ description: 'An opaque string that represents the enrollment session.' }),
    ),
    verificationCode: Type.Optional(
      Type.String({ description: 'User-entered verification code.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfo',
    description: 'Mfa request info specific to TOTP auth for FinalizeMfa.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Display name which is entered by users to distinguish between different second factors with same type or different type.',
      }),
    ),
    idToken: Type.Optional(Type.String({ description: 'Required. ID token.' })),
    phoneVerificationInfo: Type.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      }),
    ),
    totpVerificationInfo: Type.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest',
    description: 'Finishes enrolling a second factor for the user.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema = Type.Object(
  {
    androidVerificationProof: Type.Optional(
      Type.String({
        description: 'Android only. Long-lived replacement for valid code tied to android device.',
      }),
    ),
    androidVerificationProofExpireTime: Type.Optional(
      Type.String({
        description: 'Android only. Expiration time of verification proof in seconds.',
      }),
    ),
    phoneNumber: Type.Optional(Type.String({ description: 'For Android verification proof.' })),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfo',
    description: 'Phone Verification info for a FinalizeMfa response.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfo',
    description: 'Mfa response info specific to TOTP auth for FinalizeMfa.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema = Type.Object(
  {
    idToken: Type.Optional(
      Type.String({ description: 'ID token updated to reflect MFA enrollment.' }),
    ),
    phoneAuthInfo: Type.Optional(GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema),
    refreshToken: Type.Optional(
      Type.String({ description: 'Refresh token updated to reflect MFA enrollment.' }),
    ),
    totpAuthInfo: Type.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema,
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse',
    description: 'FinalizeMfaEnrollment response.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema = Type.Object(
  {
    verificationCode: Type.Optional(
      Type.String({ description: 'User-entered verification code.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfo',
    description: 'TOTP verification info for FinalizeMfaSignInRequest.',
  },
)

export type GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema = Type.Object(
  {
    mfaEnrollmentId: Type.Optional(
      Type.String({
        description: "The MFA enrollment ID from the user's list of current MFA enrollments.",
      }),
    ),
    mfaPendingCredential: Type.Optional(
      Type.String({ description: 'Required. Pending credential from first factor sign-in.' }),
    ),
    phoneVerificationInfo: Type.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
    totpVerificationInfo: Type.Optional(GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest',
    description: 'Finalizes sign-in by verifying MFA challenge.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema = Type.Object(
  {
    idToken: Type.Optional(Type.String({ description: 'ID token for the authenticated user.' })),
    phoneAuthInfo: Type.Optional(GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema),
    refreshToken: Type.Optional(
      Type.String({ description: 'Refresh token for the authenticated user.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse',
    description: 'FinalizeMfaSignIn response.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema = Type.Object(
  {
    authenticatorRegistrationResponse: Type.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
    ),
    idToken: Type.Optional(
      Type.String({ description: 'Required. The GCIP ID token of the signed-in user' }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest',
    description:
      'FinalizePasskeyEnrollment request. Registers passkey as a first factor for the user.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema = Type.Object(
  {
    idToken: Type.Optional(Type.String({ description: 'ID token for the authenticated user.' })),
    refreshToken: Type.Optional(
      Type.String({ description: 'Refresh token for the authenticated user.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse',
    description: 'FinalizePasskeyEnrollment response.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema = Type.Object(
  {
    authenticatorAuthenticationResponse: Type.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
    ),
    sessionId: Type.Optional(
      Type.String({
        description: 'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
      }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest',
    description: 'Request to finalize a passkey sign-in.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema = Type.Object(
  {
    idToken: Type.Optional(Type.String({ description: 'ID token for the authenticated user.' })),
    refreshToken: Type.Optional(
      Type.String({ description: 'Refresh token for the authenticated user.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse',
    description: 'Response for FinalizePasskeySignIn.',
  },
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema = Type.Object(
  {
    credentialId: Type.Optional(Type.String({ description: 'The identifier for the credential.' })),
    credentialType: Type.Optional(Type.String({ description: 'The type of public key.' })),
    transports: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Authenticator transports that are supported by the authenticator.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptor',
    description: 'Descriptor for a public key credential.',
  },
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptor = Static<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema = Type.Object(
  {
    alg: Type.Optional(
      Type.String({
        description: 'The COSE registry number of the cryptographic signature algorithm.',
      }),
    ),
    credentialType: Type.Optional(
      Type.String({ description: 'The type of public key to be created.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2PublicKeyCredentialParameters',
    description: 'Parameters to create a public credential.',
  },
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialParameters = Static<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema
>

export const GoogleCloudIdentitytoolkitV2RpEntitySchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The RP ID of the FIDO Relying Party.' })) },
  {
    ref: 'GoogleCloudIdentitytoolkitV2RpEntity',
    description: 'The entity object for the Relying Party.',
  },
)

export type GoogleCloudIdentitytoolkitV2RpEntity = Static<
  typeof GoogleCloudIdentitytoolkitV2RpEntitySchema
>

export const GoogleCloudIdentitytoolkitV2UserEntitySchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The user ID.' })) },
  { ref: 'GoogleCloudIdentitytoolkitV2UserEntity', description: 'The entity object for the user.' },
)

export type GoogleCloudIdentitytoolkitV2UserEntity = Static<
  typeof GoogleCloudIdentitytoolkitV2UserEntitySchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema = Type.Object(
  {
    authenticatorSelection: Type.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema,
    ),
    challenge: Type.Optional(Type.String({ description: 'The FIDO challenge.' })),
    excludeCredentials: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema, {
        description: 'Credentials already mapped to this user.',
      }),
    ),
    pubKeyCredParams: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema, {
        description: 'Lists the supported key types and signature algorithms.',
      }),
    ),
    rp: Type.Optional(GoogleCloudIdentitytoolkitV2RpEntitySchema),
    user: Type.Optional(GoogleCloudIdentitytoolkitV2UserEntitySchema),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptions',
    description: 'Parameters for creating a FIDO key.',
  },
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptions = Static<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema = Type.Object(
  {
    challenge: Type.Optional(Type.String({ description: 'The FIDO challenge.' })),
    rpId: Type.Optional(Type.String({ description: 'The relying party identifier.' })),
    userVerification: Type.Optional(
      Type.String({ description: 'The requirements regarding user verification.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptions',
    description: 'Parameters for signing a challenge with a FIDO key.',
  },
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptions = Static<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema = Type.Object(
  {
    enforcementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENFORCEMENT_STATE_UNSPECIFIED'),
          Type.Literal('OFF'),
          Type.Literal('AUDIT'),
          Type.Literal('ENFORCE'),
        ],
        { description: 'The reCAPTCHA enforcement state for the provider.' },
      ),
    ),
    provider: Type.Optional(
      Type.Union(
        [Type.Literal('RECAPTCHA_PROVIDER_UNSPECIFIED'), Type.Literal('EMAIL_PASSWORD_PROVIDER')],
        { description: 'The provider that has reCAPTCHA protection.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2RecaptchaEnforcementState',
    description: 'Enforcement states for reCAPTCHA protection.',
  },
)

export type GoogleCloudIdentitytoolkitV2RecaptchaEnforcementState = Static<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema = Type.Object(
  {
    recaptchaEnforcementState: Type.Optional(
      Type.Array(GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema, {
        description:
          'The reCAPTCHA enforcement state for the providers that GCIP supports reCAPTCHA protection.',
      }),
    ),
    recaptchaKey: Type.Optional(
      Type.String({
        description:
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2RecaptchaConfig',
    description: 'Configuration for reCAPTCHA',
  },
)

export type GoogleCloudIdentitytoolkitV2RecaptchaConfig = Static<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema = Type.Object(
  {
    idToken: Type.Optional(
      Type.String({
        description:
          'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
      }),
    ),
    providerId: Type.Optional(
      Type.String({
        description:
          'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
      }),
    ),
    redirectUri: Type.Optional(
      Type.String({
        description:
          'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
      }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
      }),
    ),
    tokenType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TOKEN_TYPE_UNSPECIFIED'),
          Type.Literal('REFRESH_TOKEN'),
          Type.Literal('ACCESS_TOKEN'),
          Type.Literal('CODE'),
        ],
        { description: 'Required. The type of the token to be revoked.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2RevokeTokenRequest',
    description: 'Request message for RevokeToken.',
  },
)

export type GoogleCloudIdentitytoolkitV2RevokeTokenRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIdentitytoolkitV2RevokeTokenResponse',
    description: 'Response message for RevokeToken. Empty for now.',
  },
)

export type GoogleCloudIdentitytoolkitV2RevokeTokenResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema = Type.Object(
  {
    autoRetrievalInfo: Type.Optional(GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema),
    iosReceipt: Type.Optional(
      Type.String({
        description: 'iOS only. Receipt of successful app token validation with APNS.',
      }),
    ),
    iosSecret: Type.Optional(
      Type.String({ description: 'iOS only. Secret delivered to iOS app via APNS.' }),
    ),
    phoneNumber: Type.Optional(
      Type.String({ description: 'Required for enrollment. Phone number to be enrolled as MFA.' }),
    ),
    playIntegrityToken: Type.Optional(
      Type.String({
        description:
          'Android only. Used to assert application identity in place of a recaptcha token (or safety net token). A Play Integrity Token can be generated via the [PlayIntegrity API] (https://developer.android.com/google/play/integrity) with applying SHA256 to the `phone_number` field as the nonce.',
      }),
    ),
    recaptchaToken: Type.Optional(Type.String({ description: 'Web only. Recaptcha solution.' })),
    safetyNetToken: Type.Optional(
      Type.String({
        description:
          'Android only. Used to assert application identity in place of a recaptcha token. A SafetyNet Token can be generated via the [SafetyNet Android Attestation API](https://developer.android.com/training/safetynet/attestation.html), with the Base64 encoding of the `phone_number` field as the nonce.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfo',
    description: 'App Verification info for a StartMfa request.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfo',
    description: 'Mfa request info specific to TOTP auth for StartMfa.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema = Type.Object(
  {
    idToken: Type.Optional(Type.String({ description: "Required. User's ID token." })),
    phoneEnrollmentInfo: Type.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema),
    tenantId: Type.Optional(
      Type.String({
        description:
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      }),
    ),
    totpEnrollmentInfo: Type.Optional(
      GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest',
    description: 'Sends MFA enrollment verification SMS for a user.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema = Type.Object(
  {
    sessionInfo: Type.Optional(
      Type.String({ description: 'An opaque string that represents the enrollment session.' }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfo',
    description: 'Phone Verification info for a StartMfa response.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema = Type.Object(
  {
    finalizeEnrollmentTime: Type.Optional(
      Type.String({ description: 'The time by which the enrollment must finish.' }),
    ),
    hashingAlgorithm: Type.Optional(
      Type.String({ description: 'The hashing algorithm used to generate the verification code.' }),
    ),
    periodSec: Type.Optional(
      Type.Integer({
        description: 'Duration in seconds at which the verification code will change.',
      }),
    ),
    sessionInfo: Type.Optional(
      Type.String({ description: 'An encoded string that represents the enrollment session.' }),
    ),
    sharedSecretKey: Type.Optional(
      Type.String({
        description:
          'A base 32 encoded string that represents the shared TOTP secret. The base 32 encoding is the one specified by [RFC4648#section-6](https://datatracker.ietf.org/doc/html/rfc4648#section-6). (This is the same as the base 32 encoding from [RFC3548#section-5](https://datatracker.ietf.org/doc/html/rfc3548#section-5).)',
      }),
    ),
    verificationCodeLength: Type.Optional(
      Type.Integer({
        description: 'The length of the verification code that needs to be generated.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfo',
    description: 'Mfa response info specific to TOTP auth for StartMfa.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfo = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema = Type.Object(
  {
    phoneSessionInfo: Type.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema),
    totpSessionInfo: Type.Optional(
      GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema,
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse',
    description: 'StartMfaEnrollment response.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema = Type.Object(
  {
    mfaEnrollmentId: Type.Optional(
      Type.String({
        description: "Required. MFA enrollment id from the user's list of current MFA enrollments.",
      }),
    ),
    mfaPendingCredential: Type.Optional(
      Type.String({ description: 'Required. Pending credential from first factor sign-in.' }),
    ),
    phoneSignInInfo: Type.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema),
    tenantId: Type.Optional(
      Type.String({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaSignInRequest',
    description: 'Starts multi-factor sign-in by sending the multi-factor auth challenge.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaSignInRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema = Type.Object(
  { phoneResponseInfo: Type.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema) },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartMfaSignInResponse',
    description: 'StartMfaSignIn response.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartMfaSignInResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema = Type.Object(
  {
    idToken: Type.Optional(
      Type.String({ description: 'Required. The GCIP ID token of the signed-in user' }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest',
    description:
      'Starts passkey enrollment for passkey as a first factor by returning the FIDO challenge.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema = Type.Object(
  {
    credentialCreationOptions: Type.Optional(
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema,
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse',
    description: 'StartPasskeyEnrollment response.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema = Type.Object(
  {
    sessionId: Type.Optional(
      Type.String({
        description:
          'Optional. The developer can bind their own concept of a user session to this flow.',
      }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest',
    description: 'Starts passkey sign-in by returning the FIDO challenge.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema = Type.Object(
  {
    credentialRequestOptions: Type.Optional(
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema,
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse',
    description: 'Response for StartPasskeySignIn.',
  },
)

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema = Type.Object(
  {
    idToken: Type.Optional(Type.String({ description: "Required. User's ID token." })),
    mfaEnrollmentId: Type.Optional(
      Type.String({ description: 'Required. MFA enrollment id from a current MFA enrollment.' }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      }),
    ),
  },
  { ref: 'GoogleCloudIdentitytoolkitV2WithdrawMfaRequest', description: 'Withdraws MFA.' },
)

export type GoogleCloudIdentitytoolkitV2WithdrawMfaRequest = Static<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema = Type.Object(
  {
    idToken: Type.Optional(
      Type.String({ description: 'ID token updated to reflect removal of the second factor.' }),
    ),
    refreshToken: Type.Optional(
      Type.String({
        description: 'Refresh token updated to reflect removal of the second factor.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudIdentitytoolkitV2WithdrawMfaResponse',
    description: 'Withdraws MultiFactorAuth response.',
  },
)

export type GoogleCloudIdentitytoolkitV2WithdrawMfaResponse = Static<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'GoogleIamV1AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type GoogleIamV1AuditLogConfig = Static<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type GoogleIamV1AuditConfig = Static<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeExpr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type GoogleTypeExpr = Static<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Type.Object(
  {
    condition: Type.Optional(GoogleTypeExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'GoogleIamV1Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type GoogleIamV1Binding = Static<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1GetPolicyOptions',
    description: 'Encapsulates settings provided to GetIamPolicy.',
  },
)

export type GoogleIamV1GetPolicyOptions = Static<typeof GoogleIamV1GetPolicyOptionsSchema>

export const GoogleIamV1GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GoogleIamV1GetPolicyOptionsSchema) },
  {
    ref: 'GoogleIamV1GetIamPolicyRequest',
    description: 'Request message for `GetIamPolicy` method.',
  },
)

export type GoogleIamV1GetIamPolicyRequest = Static<typeof GoogleIamV1GetIamPolicyRequestSchema>

export const GoogleIamV1PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type GoogleIamV1Policy = Static<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(GoogleIamV1PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1SetIamPolicyRequest',
    description: 'Request message for `SetIamPolicy` method.',
  },
)

export type GoogleIamV1SetIamPolicyRequest = Static<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsRequest = Static<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsResponse = Static<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
