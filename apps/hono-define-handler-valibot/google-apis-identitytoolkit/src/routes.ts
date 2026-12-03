import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema = v.pipe(
  v.partial(
    v.object({
      disallowedRegions: v.pipe(
        v.array(v.string()),
        v.description(
          'Two letter unicode region codes to disallow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
        ),
      ),
    }),
  ),
  v.description(
    'Defines a policy of allowing every region by default and adding disallowed regions to a disallow list.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2AllowByDefault = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema = v.pipe(
  v.partial(
    v.object({
      allowedRegions: v.pipe(
        v.array(v.string()),
        v.description(
          'Two letter unicode region codes to allow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
        ),
      ),
    }),
  ),
  v.description(
    'Defines a policy of only allowing regions by explicitly adding them to an allowlist.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2AllowlistOnly = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema
>

export const GoogleCloudIdentitytoolkitAdminV2AnonymousSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether anonymous user auth is enabled for the project or not.'),
      ),
    }),
  ),
  v.description('Configuration options related to authenticating an anonymous user.'),
)

export type GoogleCloudIdentitytoolkitAdminV2Anonymous = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2AnonymousSchema
>

export const GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema = v.pipe(
  v.partial(
    v.object({
      keyId: v.pipe(v.string(), v.description('Key ID for the private key.')),
      privateKey: v.pipe(
        v.string(),
        v.description('Private key used for signing the client secret JWT.'),
      ),
      teamId: v.pipe(v.string(), v.description('Apple Developer Team ID.')),
    }),
  ),
  v.description('Additional config for Apple for code flow.'),
)

export type GoogleCloudIdentitytoolkitAdminV2CodeFlowConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema = v.pipe(
  v.partial(
    v.object({
      bundleIds: v.pipe(
        v.array(v.string()),
        v.description("A list of Bundle ID's usable by this project"),
      ),
      codeFlowConfig: GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema,
    }),
  ),
  v.description('Additional config for SignInWithApple.'),
)

export type GoogleCloudIdentitytoolkitAdminV2AppleSignInConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.boolean(),
        v.description("Whether to pass the user's OAuth identity provider's access token."),
      ),
      idToken: v.pipe(
        v.boolean(),
        v.description("Whether to pass the user's OIDC identity provider's ID token."),
      ),
      refreshToken: v.pipe(
        v.boolean(),
        v.description("Whether to pass the user's OAuth identity provider's refresh token."),
      ),
    }),
  ),
  v.description('Indicates which credentials to pass to the registered Blocking Functions.'),
)

export type GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentials = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TriggerSchema = v.pipe(
  v.partial(
    v.object({
      functionUri: v.pipe(v.string(), v.description('HTTP URI trigger for the Cloud Function.')),
      updateTime: v.pipe(v.string(), v.description('When the trigger was changed.')),
    }),
  ),
  v.description('Synchronous Cloud Function with HTTP Trigger'),
)

export type GoogleCloudIdentitytoolkitAdminV2Trigger = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2TriggerSchema
>

export const GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema = v.pipe(
  v.partial(
    v.object({
      forwardInboundCredentials: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema,
        v.description(
          'The user credentials to include in the JWT payload that is sent to the registered Blocking Functions.',
        ),
      ),
      triggers: v.pipe(
        v.record(v.string(), GoogleCloudIdentitytoolkitAdminV2TriggerSchema),
        v.description(
          'Map of Trigger to event type. Key should be one of the supported event types: "beforeCreate", "beforeSignIn"',
        ),
      ),
    }),
  ),
  v.description('Configuration related to Blocking Functions.'),
)

export type GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PermissionsSchema = v.pipe(
  v.partial(
    v.object({
      disabledUserDeletion: v.pipe(
        v.boolean(),
        v.description(
          'When true, end users cannot delete their account on the associated project through any of our API methods',
        ),
      ),
      disabledUserSignup: v.pipe(
        v.boolean(),
        v.description(
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
        ),
      ),
    }),
  ),
  v.description("Configuration related to restricting a user's ability to affect their account."),
)

export type GoogleCloudIdentitytoolkitAdminV2Permissions = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2PermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.pipe(
        v.string(),
        v.description(
          'Output only. API key that can be used when making requests for this project.',
        ),
        v.metadata({ readOnly: true }),
      ),
      firebaseSubdomain: v.pipe(
        v.string(),
        v.description('Output only. Firebase subdomain.'),
        v.metadata({ readOnly: true }),
      ),
      permissions: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2PermissionsSchema,
        v.description(
          "Configuration related to restricting a user's ability to affect their account.",
        ),
      ),
    }),
  ),
  v.description(
    'Options related to how clients making requests on behalf of a project should be configured.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2ClientConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      disabledUserDeletion: v.pipe(
        v.boolean(),
        v.description(
          'When true, end users cannot delete their account on the associated project through any of our API methods',
        ),
      ),
      disabledUserSignup: v.pipe(
        v.boolean(),
        v.description(
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
        ),
      ),
    }),
  ),
  v.description("Configuration related to restricting a user's ability to affect their account."),
)

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissions = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema,
        v.description(
          "Configuration related to restricting a user's ability to affect their account.",
        ),
      ),
    }),
  ),
  v.description(
    'Options related to how clients making requests on behalf of a tenant should be configured.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableImprovedEmailPrivacy: v.pipe(
        v.boolean(),
        v.description(
          "Migrates the project to a state of improved email privacy. For example certain error codes are more generic to avoid giving away information on whether the account exists. In addition, this disables certain features that as a side-effect allow user enumeration. Enabling this toggle disables the fetchSignInMethodsForEmail functionality and changing the user's email to an unverified email. It is recommended to remove dependence on this functionality and enable this toggle to improve user privacy.",
        ),
      ),
    }),
  ),
  v.description(
    'Configuration for settings related to email privacy and public visibility. Settings in this config protect against email enumeration, but may make some trade-offs in user-friendliness.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema = v.pipe(
  v.partial(
    v.object({
      adjacentIntervals: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The allowed number of adjacent intervals that will be used for verification to avoid clock skew.',
        ),
      ),
    }),
  ),
  v.description('TotpMFAProviderConfig represents the TOTP based MFA provider.'),
)

export type GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist(['MFA_STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY']),
        v.description('Describes the state of the MultiFactor Authentication type.'),
      ),
      totpProviderConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema,
        v.description('TOTP MFA provider config for this project.'),
      ),
    }),
  ),
  v.description(
    'ProviderConfig describes the supported MFA providers along with their configurations.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2ProviderConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabledProviders: v.pipe(
        v.array(v.picklist(['PROVIDER_UNSPECIFIED', 'PHONE_SMS'])),
        v.description('A list of usable second factors for this project.'),
      ),
      providerConfigs: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema),
        v.description(
          "A list of usable second factors for this project along with their configurations. This field does not support phone based MFA, for that use the 'enabled_providers' field.",
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY']),
        v.description('Whether MultiFactor Authentication has been enabled for this project.'),
      ),
    }),
  ),
  v.description('Options related to MultiFactor Authentication for the project.'),
)

export type GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether logging is enabled for this project or not.'),
      ),
    }),
  ),
  v.description('Configuration for logging requests made to this project to Stackdriver Logging'),
)

export type GoogleCloudIdentitytoolkitAdminV2RequestLogging = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema = v.pipe(
  v.partial(
    v.object({
      requestLogging: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema,
        v.description(
          'Configuration for logging requests made to this project to Stackdriver Logging',
        ),
      ),
    }),
  ),
  v.description('Configuration related to monitoring project activity.'),
)

export type GoogleCloudIdentitytoolkitAdminV2MonitoringConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowTenants: v.pipe(
        v.boolean(),
        v.description('Whether this project can have tenants or not.'),
      ),
      defaultTenantLocation: v.pipe(
        v.string(),
        v.description(
          'The default cloud parent org or folder that the tenant project should be created under. The parent resource name should be in the format of "/", such as "folders/123" or "organizations/456". If the value is not set, the tenant will be created under the same organization or folder as the agent project.',
        ),
      ),
    }),
  ),
  v.description('Configuration related to multi-tenant functionality.'),
)

export type GoogleCloudIdentitytoolkitAdminV2MultiTenantConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('Email body')),
      bodyFormat: v.pipe(
        v.picklist(['BODY_FORMAT_UNSPECIFIED', 'PLAIN_TEXT', 'HTML']),
        v.description('Email body format'),
      ),
      customized: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the body or subject of the email is customized.'),
        v.metadata({ readOnly: true }),
      ),
      replyTo: v.pipe(v.string(), v.description('Reply-to address')),
      senderDisplayName: v.pipe(v.string(), v.description('Sender display name')),
      senderLocalPart: v.pipe(v.string(), v.description('Local part of From address')),
      subject: v.pipe(v.string(), v.description('Subject of the email')),
    }),
  ),
  v.description(
    "Email template. The subject and body fields can contain the following placeholders which will be replaced with the appropriate values: %LINK% - The link to use to redeem the send OOB code. %EMAIL% - The email where the email is being sent. %NEW_EMAIL% - The new email being set for the account (when applicable). %APP_NAME% - The GCP project's display name. %DISPLAY_NAME% - The user's display name.",
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2EmailTemplate = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema = v.pipe(
  v.partial(
    v.object({
      customDomain: v.pipe(
        v.string(),
        v.description('Output only. The applied verified custom domain.'),
        v.metadata({ readOnly: true }),
      ),
      customDomainState: v.pipe(
        v.picklist([
          'VERIFICATION_STATE_UNSPECIFIED',
          'NOT_STARTED',
          'IN_PROGRESS',
          'FAILED',
          'SUCCEEDED',
        ]),
        v.description(
          'Output only. The current verification state of the custom domain. The custom domain will only be used once the domain verification is successful.',
        ),
        v.metadata({ readOnly: true }),
      ),
      domainVerificationRequestTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp of initial request for the current domain verification.',
        ),
        v.metadata({ readOnly: true }),
      ),
      pendingCustomDomain: v.pipe(
        v.string(),
        v.description("Output only. The custom domain that's to be verified."),
        v.metadata({ readOnly: true }),
      ),
      useCustomDomain: v.pipe(v.boolean(), v.description('Whether to use custom domain.')),
    }),
  ),
  v.description(
    'Information of custom domain DNS verification. By default, default_domain will be used. A custom domain can be configured using VerifyCustomDomain.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2DnsInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmtpSchema = v.pipe(
  v.partial(
    v.object({
      host: v.pipe(v.string(), v.description('SMTP relay host')),
      password: v.pipe(v.string(), v.description('SMTP relay password')),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SMTP relay port'),
      ),
      securityMode: v.pipe(
        v.picklist(['SECURITY_MODE_UNSPECIFIED', 'SSL', 'START_TLS']),
        v.description('SMTP security mode.'),
      ),
      senderEmail: v.pipe(v.string(), v.description('Sender email for the SMTP relay')),
      username: v.pipe(v.string(), v.description('SMTP relay username')),
    }),
  ),
  v.description('Configuration for SMTP relay'),
)

export type GoogleCloudIdentitytoolkitAdminV2Smtp = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SmtpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendEmailSchema = v.pipe(
  v.partial(
    v.object({
      callbackUri: v.pipe(v.string(), v.description('action url in email template.')),
      changeEmailTemplate: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
        v.description('Email template for change email'),
      ),
      dnsInfo: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema,
        v.description('Information of custom domain DNS verification.'),
      ),
      legacyResetPasswordTemplate: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
        v.description('Reset password email template for legacy Firebase V1 app.'),
      ),
      method: v.pipe(
        v.picklist(['METHOD_UNSPECIFIED', 'DEFAULT', 'CUSTOM_SMTP']),
        v.description('The method used for sending an email.'),
      ),
      resetPasswordTemplate: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
        v.description('Email template for reset password'),
      ),
      revertSecondFactorAdditionTemplate: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
        v.description('Email template for reverting second factor addition emails'),
      ),
      smtp: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SmtpSchema,
        v.description('Use a custom SMTP relay'),
      ),
      verifyEmailTemplate: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
        v.description('Email template for verify email'),
      ),
    }),
  ),
  v.description('Options for email sending.'),
)

export type GoogleCloudIdentitytoolkitAdminV2SendEmail = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SendEmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description(
          "Output only. The SMS's content. Can contain the following placeholders which will be replaced with the appropriate values: %APP_NAME% - For Android or iOS apps, the app's display name. For web apps, the domain hosting the application. %LOGIN_CODE% - The OOB code being sent in the SMS.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The template to use when sending an SMS.'),
)

export type GoogleCloudIdentitytoolkitAdminV2SmsTemplate = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SendSmsSchema = v.pipe(
  v.partial(
    v.object({
      smsTemplate: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema,
        v.description('Output only. The template to use when sending an SMS.'),
        v.metadata({ readOnly: true }),
      ),
      useDeviceLocale: v.pipe(
        v.boolean(),
        v.description('Whether to use the accept_language header for SMS.'),
      ),
    }),
  ),
  v.description('Options for SMS sending.'),
)

export type GoogleCloudIdentitytoolkitAdminV2SendSms = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SendSmsSchema
>

export const GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({
      defaultLocale: v.pipe(
        v.string(),
        v.description('Default locale used for email and SMS in IETF BCP 47 format.'),
      ),
      sendEmail: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SendEmailSchema,
        v.description('Options for email sending.'),
      ),
      sendSms: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SendSmsSchema,
        v.description('Options for SMS sending.'),
      ),
    }),
  ),
  v.description('Configuration related to sending notifications to users.'),
)

export type GoogleCloudIdentitytoolkitAdminV2NotificationConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema = v.pipe(
  v.partial(
    v.object({
      quota: v.pipe(
        v.string(),
        v.description("Corresponds to the 'refill_token_count' field in QuotaServer config"),
      ),
      quotaDuration: v.pipe(v.string(), v.description('How long this quota will be active for')),
      startTime: v.pipe(v.string(), v.description('When this quota will take affect')),
    }),
  ),
  v.description('Temporary quota increase / decrease'),
)

export type GoogleCloudIdentitytoolkitAdminV2TemporaryQuota = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema
>

export const GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema = v.pipe(
  v.partial(
    v.object({
      signUpQuotaConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema,
        v.description(
          'Quota for the Signup endpoint, if overwritten. Signup quota is measured in sign ups per project per hour per IP.',
        ),
      ),
    }),
  ),
  v.description('Configuration related to quotas.'),
)

export type GoogleCloudIdentitytoolkitAdminV2QuotaConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['RECAPTCHA_ACTION_UNSPECIFIED', 'BLOCK']),
        v.description(
          'The action taken if the reCAPTCHA score of a request is within the interval [start_score, end_score].',
        ),
      ),
      endScore: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The end score (inclusive) of the score range for an action. Must be a value between 0.0 and 1.0, at 11 discrete values; e.g. 0, 0.1, 0.2, 0.3, ... 0.9, 1.0. A score of 0.0 indicates the riskiest request (likely a bot), whereas 1.0 indicates the safest request (likely a human). See https://cloud.google.com/recaptcha-enterprise/docs/interpret-assessment.',
        ),
      ),
    }),
  ),
  v.description(
    'The config for a reCAPTCHA managed rule. Models a single interval [start_score, end_score]. The start_score is implicit. It is either the closest smaller end_score (if one is available) or 0. Intervals in aggregate span [0, 1] without overlapping.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRule = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}"',
        ),
      ),
      type: v.pipe(
        v.picklist(['CLIENT_TYPE_UNSPECIFIED', 'WEB', 'IOS', 'ANDROID']),
        v.description("The client's platform type."),
      ),
    }),
  ),
  v.description(
    'The reCAPTCHA key config. reCAPTCHA Enterprise offers different keys for different client platforms.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaKey = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema
>

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema = v.pipe(
  v.partial(
    v.object({
      emailPasswordEnforcementState: v.pipe(
        v.picklist(['RECAPTCHA_PROVIDER_ENFORCEMENT_STATE_UNSPECIFIED', 'OFF', 'AUDIT', 'ENFORCE']),
        v.description(
          'The reCAPTCHA config for email/password provider, containing the enforcement status. The email/password provider contains all related user flows protected by reCAPTCHA.',
        ),
      ),
      managedRules: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema),
        v.description(
          'The managed rules for authentication action based on reCAPTCHA scores. The rules are shared across providers for a given tenant project.',
        ),
      ),
      recaptchaKeys: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema),
        v.description('Output only. The reCAPTCHA keys.'),
        v.metadata({ readOnly: true }),
      ),
      useAccountDefender: v.pipe(
        v.boolean(),
        v.description(
          'Whether to use the account defender for reCAPTCHA assessment. Defaults to `false`.',
        ),
      ),
    }),
  ),
  v.description('The reCAPTCHA Enterprise integration config.'),
)

export type GoogleCloudIdentitytoolkitAdminV2RecaptchaConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2EmailSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether email auth is enabled for the project or not.'),
      ),
      passwordRequired: v.pipe(
        v.boolean(),
        v.description(
          'Whether a password is required for email auth or not. If true, both an email and password must be provided to sign in. If false, a user may sign in via either email/password or email link.',
        ),
      ),
    }),
  ),
  v.description('Configuration options related to authenticating a user by their email address.'),
)

export type GoogleCloudIdentitytoolkitAdminV2Email = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2EmailSchema
>

export const GoogleCloudIdentitytoolkitAdminV2HashConfigSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. Different password hash algorithms used in Identity Toolkit.'),
        v.metadata({ readOnly: true }),
      ),
      memoryCost: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. Memory cost for hash calculation. Used by scrypt and other similar password derivation algorithms. See https://tools.ietf.org/html/rfc7914 for explanation of field.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rounds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. How many rounds for hash calculation. Used by scrypt and other similar password derivation algorithms.',
        ),
        v.metadata({ readOnly: true }),
      ),
      saltSeparator: v.pipe(
        v.string(),
        v.description(
          'Output only. Non-printable character to be inserted between the salt and plain text password in base64.',
        ),
        v.metadata({ readOnly: true }),
      ),
      signerKey: v.pipe(
        v.string(),
        v.description('Output only. Signer key in base64.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "History information of the hash algorithm and key. Different accounts' passwords may be generated by different version.",
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2HashConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2HashConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether phone number auth is enabled for the project or not.'),
      ),
      testPhoneNumbers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of that can be used for phone auth testing.'),
      ),
    }),
  ),
  v.description('Configuration options related to authenticated a user by their phone number.'),
)

export type GoogleCloudIdentitytoolkitAdminV2PhoneNumber = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowDuplicateEmails: v.pipe(
        v.boolean(),
        v.description('Whether to allow more than one account to have the same email.'),
      ),
      anonymous: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2AnonymousSchema,
        v.description('Configuration options related to authenticating an anonymous user.'),
      ),
      email: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailSchema,
        v.description(
          'Configuration options related to authenticating a user by their email address.',
        ),
      ),
      hashConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
        v.description('Output only. Hash config information.'),
        v.metadata({ readOnly: true }),
      ),
      phoneNumber: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema,
        v.description(
          'Configuration options related to authenticated a user by their phone number.',
        ),
      ),
    }),
  ),
  v.description('Configuration related to local sign in methods.'),
)

export type GoogleCloudIdentitytoolkitAdminV2SignInConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowByDefault: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema,
        v.description(
          'A policy of allowing SMS to every region by default and adding disallowed regions to a disallow list.',
        ),
      ),
      allowlistOnly: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema,
        v.description(
          'A policy of only allowing regions by explicitly adding them to an allowlist.',
        ),
      ),
    }),
  ),
  v.description(
    'Configures the regions where users are allowed to send verification SMS for the project or tenant. This is based on the calling code of the destination phone number.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2SmsRegionConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ConfigSchema = v.pipe(
  v.partial(
    v.object({
      authorizedDomains: v.pipe(
        v.array(v.string()),
        v.description('List of domains authorized for OAuth redirects'),
      ),
      autodeleteAnonymousUsers: v.pipe(
        v.boolean(),
        v.description('Whether anonymous users will be auto-deleted after a period of 30 days.'),
      ),
      blockingFunctions: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema,
        v.description('Configuration related to blocking functions.'),
      ),
      client: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema,
        v.description(
          'Options related to how clients making requests on behalf of a project should be configured.',
        ),
      ),
      emailPrivacyConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
        v.description('Configuration for settings related to email privacy and public visibility.'),
      ),
      mfa: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema,
        v.description(
          "Configuration for this project's multi-factor authentication, including whether it is active and what factors can be used for the second factor",
        ),
      ),
      monitoring: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema,
        v.description('Configuration related to monitoring project activity.'),
      ),
      multiTenant: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema,
        v.description('Configuration related to multi-tenant functionality.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the Config resource. Example: "projects/my-awesome-project/config"',
        ),
        v.metadata({ readOnly: true }),
      ),
      notification: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema,
        v.description('Configuration related to sending notifications to users.'),
      ),
      quota: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema,
        v.description('Configuration related to quotas.'),
      ),
      recaptchaConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
        v.description('The project-level reCAPTCHA config.'),
      ),
      signIn: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema,
        v.description('Configuration related to local sign in methods.'),
      ),
      smsRegionConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
        v.description('Configures which regions are enabled for SMS verification code sending.'),
      ),
      subtype: v.pipe(
        v.picklist(['SUBTYPE_UNSPECIFIED', 'IDENTITY_PLATFORM', 'FIREBASE_AUTH']),
        v.description('Output only. The subtype of this config.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents an Identity Toolkit project.'),
)

export type GoogleCloudIdentitytoolkitAdminV2Config = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the Idp')),
      idpId: v.pipe(v.string(), v.description('Id the of Idp')),
    }),
  ),
  v.description('Standard Identity Toolkit-trusted IDPs.'),
)

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdp = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema
>

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema = v.pipe(
  v.partial(
    v.object({
      appleSignInConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema,
        v.description('Additional config for Apple-based projects.'),
      ),
      clientId: v.pipe(v.string(), v.description('OAuth client ID.')),
      clientSecret: v.pipe(v.string(), v.description('OAuth client secret.')),
      enabled: v.pipe(
        v.boolean(),
        v.description('True if allows the user to sign in with the provider.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
        ),
      ),
    }),
  ),
  v.description(
    'Configurations options for authenticating with a the standard set of Identity Toolkit-trusted IDPs.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema = v.pipe(
  v.partial(
    v.object({ x509Certificate: v.pipe(v.string(), v.description('The x509 certificate')) }),
  ),
  v.description(
    "The IDP's certificate data to verify the signature in the SAMLResponse issued by the IDP.",
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2IdpCertificate = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema = v.pipe(
  v.partial(
    v.object({
      idpCertificates: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema),
        v.description("IDP's public keys for verifying signature in the assertions."),
      ),
      idpEntityId: v.pipe(v.string(), v.description('Unique identifier for all SAML entities.')),
      signRequest: v.pipe(
        v.boolean(),
        v.description('Indicates if outbounding SAMLRequest should be signed.'),
      ),
      ssoUrl: v.pipe(v.string(), v.description('URL to send Authentication request to.')),
    }),
  ),
  v.description(
    'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2IdpConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema = v.pipe(
  v.partial(
    v.object({
      expiresAt: v.pipe(v.string(), v.description('Timestamp of the cert expiration instance.')),
      x509Certificate: v.pipe(v.string(), v.description('Self-signed public certificate.')),
    }),
  ),
  v.description("The SP's certificate data for IDP to verify the SAMLRequest generated by the SP."),
)

export type GoogleCloudIdentitytoolkitAdminV2SpCertificate = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema
>

export const GoogleCloudIdentitytoolkitAdminV2SpConfigSchema = v.pipe(
  v.partial(
    v.object({
      callbackUri: v.pipe(
        v.string(),
        v.description('Callback URI where responses from IDP are handled.'),
      ),
      spCertificates: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema),
        v.description(
          'Output only. Public certificates generated by the server to verify the signature in SAMLRequest in the SP-initiated flow.',
        ),
        v.metadata({ readOnly: true }),
      ),
      spEntityId: v.pipe(v.string(), v.description('Unique identifier for all SAML entities.')),
    }),
  ),
  v.description(
    'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2SpConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2SpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description("The config's display name set by developers."),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('True if allows the user to sign in with the provider.'),
      ),
      idpConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema,
        v.description(
          'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
        ),
      ),
      spConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SpConfigSchema,
        v.description(
          'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
        ),
      ),
    }),
  ),
  v.description('A pair of SAML RP-IDP configurations when the project acts as the relying party.'),
)

export type GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InheritanceSchema = v.pipe(
  v.partial(
    v.object({
      emailSendingConfig: v.pipe(
        v.boolean(),
        v.description(
          'Whether to allow the tenant to inherit custom domains, email templates, and custom SMTP settings. If true, email sent from tenant will follow the project level email sending configurations. If false (by default), emails will go with the default settings with no customizations.',
        ),
      ),
    }),
  ),
  v.description('Settings that the tenants will inherit from project level.'),
)

export type GoogleCloudIdentitytoolkitAdminV2Inheritance = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2InheritanceSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for InitializeIdentityPlatform.'),
)

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema
>

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for InitializeIdentityPlatform. Empty for now.'),
)

export type GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      defaultSupportedIdpConfigs: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema),
        v.description('The set of configs.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Response for DefaultSupportedIdpConfigs'),
)

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema = v.pipe(
  v.partial(
    v.object({
      defaultSupportedIdps: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema),
        v.description('The set of configs.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Response for ListDefaultSupportedIdps'),
)

export type GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      inboundSamlConfigs: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema),
        v.description('The set of configs.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Response for ListInboundSamlConfigs'),
)

export type GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.boolean(),
        v.description("If true, authorization code is returned from IdP's authorization endpoint."),
      ),
      idToken: v.pipe(
        v.boolean(),
        v.description("If true, ID token is returned from IdP's authorization endpoint."),
      ),
      token: v.pipe(
        v.boolean(),
        v.description('Do not use. The `token` response type is not supported at the moment.'),
      ),
    }),
  ),
  v.description(
    'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported. See https://openid.net/specs/openid-connect-core-1_0.html#Authentication for a mapping of response type to OAuth 2.0 flow.',
  ),
)

export type GoogleCloudIdentitytoolkitAdminV2OAuthResponseType = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema
>

export const GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(v.string(), v.description('The client id of an OAuth client.')),
      clientSecret: v.pipe(
        v.string(),
        v.description('The client secret of the OAuth client, to enable OIDC code flow.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description("The config's display name set by developers."),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('True if allows the user to sign in with the provider.'),
      ),
      issuer: v.pipe(v.string(), v.description('For OIDC Idps, the issuer identifier.')),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
        ),
      ),
      responseType: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
        v.description(
          'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
        ),
      ),
    }),
  ),
  v.description('Configuration options for authenticating with an OAuth IDP.'),
)

export type GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      oauthIdpConfigs: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
        v.description('The set of configs.'),
      ),
    }),
  ),
  v.description('Response for ListOAuthIdpConfigs'),
)

export type GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema
>

export const GoogleCloudIdentitytoolkitAdminV2TenantSchema = v.pipe(
  v.partial(
    v.object({
      allowPasswordSignup: v.pipe(
        v.boolean(),
        v.description('Whether to allow email/password user authentication.'),
      ),
      autodeleteAnonymousUsers: v.pipe(
        v.boolean(),
        v.description('Whether anonymous users will be auto-deleted after a period of 30 days.'),
      ),
      client: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema,
        v.description(
          'Options related to how clients making requests on behalf of a project should be configured.',
        ),
      ),
      disableAuth: v.pipe(
        v.boolean(),
        v.description(
          'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('Display name of the tenant.')),
      emailPrivacyConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
        v.description('Configuration for settings related to email privacy and public visibility.'),
      ),
      enableAnonymousUser: v.pipe(
        v.boolean(),
        v.description('Whether to enable anonymous user authentication.'),
      ),
      enableEmailLinkSignin: v.pipe(
        v.boolean(),
        v.description('Whether to enable email link user authentication.'),
      ),
      hashConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
        v.description(
          'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
        ),
        v.metadata({ readOnly: true }),
      ),
      inheritance: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2InheritanceSchema,
        v.description('Specify the settings that the tenant could inherit.'),
      ),
      mfaConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema,
        v.description('The tenant-level configuration of MFA options.'),
      ),
      monitoring: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema,
        v.description('Configuration related to monitoring project activity.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
        ),
        v.metadata({ readOnly: true }),
      ),
      recaptchaConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
        v.description('The tenant-level reCAPTCHA config.'),
      ),
      smsRegionConfig: v.pipe(
        GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
        v.description('Configures which regions are enabled for SMS verification code sending.'),
      ),
      testPhoneNumbers: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
        ),
      ),
    }),
  ),
  v.description('A Tenant contains configuration for the tenant in a multi-tenant project.'),
)

export type GoogleCloudIdentitytoolkitAdminV2Tenant = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2TenantSchema
>

export const GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token to get the next page of results.'),
      ),
      tenants: v.pipe(
        v.array(GoogleCloudIdentitytoolkitAdminV2TenantSchema),
        v.description('A list of tenants under the given agent project.'),
      ),
    }),
  ),
  v.description('Response message for ListTenants.'),
)

export type GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorData: v.pipe(
        v.string(),
        v.description('The AuthenticatorData from the authenticator.'),
      ),
      clientDataJson: v.pipe(
        v.string(),
        v.description('The CollectedClientData object from the authenticator.'),
      ),
      signature: v.pipe(v.string(), v.description('The signature from the authenticator.')),
      userHandle: v.pipe(v.string(), v.description('The user handle.')),
    }),
  ),
  v.description('Authentication response from a FIDO authenticator.'),
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema = v.pipe(
  v.partial(
    v.object({
      attestationObject: v.pipe(
        v.string(),
        v.description('The attestation object from the authenticator.'),
      ),
      clientDataJson: v.pipe(
        v.string(),
        v.description('The CollectedClientData object from the authenticator.'),
      ),
      transports: v.pipe(
        v.array(v.string()),
        v.description('Authenticator transports that are supported by the authenticator.'),
      ),
    }),
  ),
  v.description('Attestation response from a FIDO authenticator.'),
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorAssertionResponse: v.pipe(
        GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema,
        v.description('Authentication assertion from the authenticator.'),
      ),
      credentialId: v.pipe(
        v.string(),
        v.description('Identifier for the authentication credential.'),
      ),
      credentialType: v.pipe(v.string(), v.description('The type of public key.')),
    }),
  ),
  v.description('Authenticator response to authenticate the user with an existing FIDO key.'),
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorAttestationResponse: v.pipe(
        GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema,
        v.description('The attestation response object as described in the spec.'),
      ),
      credentialId: v.pipe(v.string(), v.description('Identifier for the registered credential.')),
      credentialType: v.pipe(v.string(), v.description('The type of credential.')),
    }),
  ),
  v.description('Authenticator response to register a new FIDO key.'),
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema
>

export const GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorAttachment: v.pipe(
        v.string(),
        v.description('The preferred authenticator attachment modality.'),
      ),
      requireResidentKey: v.pipe(v.boolean(), v.description('Whether resident key is required.')),
      userVerification: v.pipe(
        v.string(),
        v.description("The Relying Party's user verification requirements."),
      ),
    }),
  ),
  v.description('Criteria for the authenticator to create a registered FIDO key.'),
)

export type GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteria = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema
>

export const GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema = v.pipe(
  v.partial(
    v.object({
      appSignatureHash: v.pipe(
        v.string(),
        v.description(
          "The Android app's signature hash for Google Play Service's SMS Retriever API.",
        ),
      ),
    }),
  ),
  v.description('The information required to auto-retrieve an SMS.'),
)

export type GoogleCloudIdentitytoolkitV2AutoRetrievalInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema = v.pipe(
  v.partial(
    v.object({
      androidVerificationProof: v.pipe(
        v.string(),
        v.description('Android only. Uses for "instant" phone number verification though GmsCore.'),
      ),
      code: v.pipe(v.string(), v.description('User-entered verification code.')),
      phoneNumber: v.pipe(
        v.string(),
        v.description('Required if Android verification proof is presented.'),
      ),
      sessionInfo: v.pipe(
        v.string(),
        v.description('An opaque string that represents the enrollment session.'),
      ),
    }),
  ),
  v.description('Phone Verification info for a FinalizeMfa request.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema = v.pipe(
  v.partial(
    v.object({
      sessionInfo: v.pipe(
        v.string(),
        v.description('An opaque string that represents the enrollment session.'),
      ),
      verificationCode: v.pipe(v.string(), v.description('User-entered verification code.')),
    }),
  ),
  v.description('Mfa request info specific to TOTP auth for FinalizeMfa.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Display name which is entered by users to distinguish between different second factors with same type or different type.',
        ),
      ),
      idToken: v.pipe(v.string(), v.description('Required. ID token.')),
      phoneVerificationInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
        v.description('Verification info to authorize sending an SMS for phone verification.'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        ),
      ),
      totpVerificationInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
        v.description('Verification information for TOTP.'),
      ),
    }),
  ),
  v.description('Finishes enrolling a second factor for the user.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema = v.pipe(
  v.partial(
    v.object({
      androidVerificationProof: v.pipe(
        v.string(),
        v.description(
          'Android only. Long-lived replacement for valid code tied to android device.',
        ),
      ),
      androidVerificationProofExpireTime: v.pipe(
        v.string(),
        v.description('Android only. Expiration time of verification proof in seconds.'),
      ),
      phoneNumber: v.pipe(v.string(), v.description('For Android verification proof.')),
    }),
  ),
  v.description('Phone Verification info for a FinalizeMfa response.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Mfa response info specific to TOTP auth for FinalizeMfa.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(v.string(), v.description('ID token updated to reflect MFA enrollment.')),
      phoneAuthInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema,
        v.description('Auxiliary auth info specific to phone auth.'),
      ),
      refreshToken: v.pipe(
        v.string(),
        v.description('Refresh token updated to reflect MFA enrollment.'),
      ),
      totpAuthInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema,
        v.description('Auxiliary auth info specific to TOTP auth.'),
      ),
    }),
  ),
  v.description('FinalizeMfaEnrollment response.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema = v.pipe(
  v.partial(
    v.object({
      verificationCode: v.pipe(v.string(), v.description('User-entered verification code.')),
    }),
  ),
  v.description('TOTP verification info for FinalizeMfaSignInRequest.'),
)

export type GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema = v.pipe(
  v.partial(
    v.object({
      mfaEnrollmentId: v.pipe(
        v.string(),
        v.description("The MFA enrollment ID from the user's list of current MFA enrollments."),
      ),
      mfaPendingCredential: v.pipe(
        v.string(),
        v.description('Required. Pending credential from first factor sign-in.'),
      ),
      phoneVerificationInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
        v.description('Proof of completion of the SMS based MFA challenge.'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      ),
      totpVerificationInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
        v.description('Proof of completion of the TOTP based MFA challenge.'),
      ),
    }),
  ),
  v.description('Finalizes sign-in by verifying MFA challenge.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(v.string(), v.description('ID token for the authenticated user.')),
      phoneAuthInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema,
        v.description('Extra phone auth info, including android verification proof.'),
      ),
      refreshToken: v.pipe(v.string(), v.description('Refresh token for the authenticated user.')),
    }),
  ),
  v.description('FinalizeMfaSignIn response.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorRegistrationResponse: v.pipe(
        GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
        v.description('Optional. The registration object from the authenticator.'),
      ),
      idToken: v.pipe(
        v.string(),
        v.description('Required. The GCIP ID token of the signed-in user'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      ),
    }),
  ),
  v.description(
    'FinalizePasskeyEnrollment request. Registers passkey as a first factor for the user.',
  ),
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(v.string(), v.description('ID token for the authenticated user.')),
      refreshToken: v.pipe(v.string(), v.description('Refresh token for the authenticated user.')),
    }),
  ),
  v.description('FinalizePasskeyEnrollment response.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorAuthenticationResponse: v.pipe(
        GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
        v.description('Required. The authentication response object from the authenticator.'),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description('Optional. The session ID that was passed into StartPasskeySignIn, if any.'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      ),
    }),
  ),
  v.description('Request to finalize a passkey sign-in.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(v.string(), v.description('ID token for the authenticated user.')),
      refreshToken: v.pipe(v.string(), v.description('Refresh token for the authenticated user.')),
    }),
  ),
  v.description('Response for FinalizePasskeySignIn.'),
)

export type GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      credentialId: v.pipe(v.string(), v.description('The identifier for the credential.')),
      credentialType: v.pipe(v.string(), v.description('The type of public key.')),
      transports: v.pipe(
        v.array(v.string()),
        v.description('Authenticator transports that are supported by the authenticator.'),
      ),
    }),
  ),
  v.description('Descriptor for a public key credential.'),
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptor = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema = v.pipe(
  v.partial(
    v.object({
      alg: v.pipe(
        v.string(),
        v.description('The COSE registry number of the cryptographic signature algorithm.'),
      ),
      credentialType: v.pipe(v.string(), v.description('The type of public key to be created.')),
    }),
  ),
  v.description('Parameters to create a public credential.'),
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialParameters = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema
>

export const GoogleCloudIdentitytoolkitV2RpEntitySchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.string(), v.description('The RP ID of the FIDO Relying Party.')) }),
  ),
  v.description('The entity object for the Relying Party.'),
)

export type GoogleCloudIdentitytoolkitV2RpEntity = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2RpEntitySchema
>

export const GoogleCloudIdentitytoolkitV2UserEntitySchema = v.pipe(
  v.partial(v.object({ id: v.pipe(v.string(), v.description('The user ID.')) })),
  v.description('The entity object for the user.'),
)

export type GoogleCloudIdentitytoolkitV2UserEntity = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2UserEntitySchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorSelection: v.pipe(
        GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema,
        v.description('Criteria for the authenticator to create a credential.'),
      ),
      challenge: v.pipe(v.string(), v.description('The FIDO challenge.')),
      excludeCredentials: v.pipe(
        v.array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema),
        v.description('Credentials already mapped to this user.'),
      ),
      pubKeyCredParams: v.pipe(
        v.array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema),
        v.description('Lists the supported key types and signature algorithms.'),
      ),
      rp: v.pipe(
        GoogleCloudIdentitytoolkitV2RpEntitySchema,
        v.description('The relying party attributes for creating a new credential.'),
      ),
      user: v.pipe(
        GoogleCloudIdentitytoolkitV2UserEntitySchema,
        v.description('The user attributes for creating a new credential.'),
      ),
    }),
  ),
  v.description('Parameters for creating a FIDO key.'),
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptions = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema = v.pipe(
  v.partial(
    v.object({
      challenge: v.pipe(v.string(), v.description('The FIDO challenge.')),
      rpId: v.pipe(v.string(), v.description('The relying party identifier.')),
      userVerification: v.pipe(
        v.string(),
        v.description('The requirements regarding user verification.'),
      ),
    }),
  ),
  v.description('Parameters for signing a challenge with a FIDO key.'),
)

export type GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptions = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema = v.pipe(
  v.partial(
    v.object({
      enforcementState: v.pipe(
        v.picklist(['ENFORCEMENT_STATE_UNSPECIFIED', 'OFF', 'AUDIT', 'ENFORCE']),
        v.description('The reCAPTCHA enforcement state for the provider.'),
      ),
      provider: v.pipe(
        v.picklist(['RECAPTCHA_PROVIDER_UNSPECIFIED', 'EMAIL_PASSWORD_PROVIDER']),
        v.description('The provider that has reCAPTCHA protection.'),
      ),
    }),
  ),
  v.description('Enforcement states for reCAPTCHA protection.'),
)

export type GoogleCloudIdentitytoolkitV2RecaptchaEnforcementState = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema
>

export const GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema = v.pipe(
  v.partial(
    v.object({
      recaptchaEnforcementState: v.pipe(
        v.array(GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema),
        v.description(
          'The reCAPTCHA enforcement state for the providers that GCIP supports reCAPTCHA protection.',
        ),
      ),
      recaptchaKey: v.pipe(
        v.string(),
        v.description(
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}".',
        ),
      ),
    }),
  ),
  v.description('Configuration for reCAPTCHA'),
)

export type GoogleCloudIdentitytoolkitV2RecaptchaConfig = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(
        v.string(),
        v.description(
          'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
        ),
      ),
      providerId: v.pipe(
        v.string(),
        v.description(
          'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
        ),
      ),
      redirectUri: v.pipe(
        v.string(),
        v.description(
          'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
        ),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
        ),
      ),
      tokenType: v.pipe(
        v.picklist(['TOKEN_TYPE_UNSPECIFIED', 'REFRESH_TOKEN', 'ACCESS_TOKEN', 'CODE']),
        v.description('Required. The type of the token to be revoked.'),
      ),
    }),
  ),
  v.description('Request message for RevokeToken.'),
)

export type GoogleCloudIdentitytoolkitV2RevokeTokenRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema
>

export const GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for RevokeToken. Empty for now.'),
)

export type GoogleCloudIdentitytoolkitV2RevokeTokenResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema = v.pipe(
  v.partial(
    v.object({
      autoRetrievalInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema,
        v.description(
          'Android only. Used by Google Play Services to identify the app for auto-retrieval.',
        ),
      ),
      iosReceipt: v.pipe(
        v.string(),
        v.description('iOS only. Receipt of successful app token validation with APNS.'),
      ),
      iosSecret: v.pipe(
        v.string(),
        v.description('iOS only. Secret delivered to iOS app via APNS.'),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description('Required for enrollment. Phone number to be enrolled as MFA.'),
      ),
      playIntegrityToken: v.pipe(
        v.string(),
        v.description(
          'Android only. Used to assert application identity in place of a recaptcha token (or safety net token). A Play Integrity Token can be generated via the [PlayIntegrity API] (https://developer.android.com/google/play/integrity) with applying SHA256 to the `phone_number` field as the nonce.',
        ),
      ),
      recaptchaToken: v.pipe(v.string(), v.description('Web only. Recaptcha solution.')),
      safetyNetToken: v.pipe(
        v.string(),
        v.description(
          'Android only. Used to assert application identity in place of a recaptcha token. A SafetyNet Token can be generated via the [SafetyNet Android Attestation API](https://developer.android.com/training/safetynet/attestation.html), with the Base64 encoding of the `phone_number` field as the nonce.',
        ),
      ),
    }),
  ),
  v.description('App Verification info for a StartMfa request.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Mfa request info specific to TOTP auth for StartMfa.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(v.string(), v.description("Required. User's ID token.")),
      phoneEnrollmentInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
        v.description('Verification info to authorize sending an SMS for phone verification.'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        ),
      ),
      totpEnrollmentInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
        v.description('Sign-in info specific to TOTP auth.'),
      ),
    }),
  ),
  v.description('Sends MFA enrollment verification SMS for a user.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema = v.pipe(
  v.partial(
    v.object({
      sessionInfo: v.pipe(
        v.string(),
        v.description('An opaque string that represents the enrollment session.'),
      ),
    }),
  ),
  v.description('Phone Verification info for a StartMfa response.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema = v.pipe(
  v.partial(
    v.object({
      finalizeEnrollmentTime: v.pipe(
        v.string(),
        v.description('The time by which the enrollment must finish.'),
      ),
      hashingAlgorithm: v.pipe(
        v.string(),
        v.description('The hashing algorithm used to generate the verification code.'),
      ),
      periodSec: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Duration in seconds at which the verification code will change.'),
      ),
      sessionInfo: v.pipe(
        v.string(),
        v.description('An encoded string that represents the enrollment session.'),
      ),
      sharedSecretKey: v.pipe(
        v.string(),
        v.description(
          'A base 32 encoded string that represents the shared TOTP secret. The base 32 encoding is the one specified by [RFC4648#section-6](https://datatracker.ietf.org/doc/html/rfc4648#section-6). (This is the same as the base 32 encoding from [RFC3548#section-5](https://datatracker.ietf.org/doc/html/rfc3548#section-5).)',
        ),
      ),
      verificationCodeLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The length of the verification code that needs to be generated.'),
      ),
    }),
  ),
  v.description('Mfa response info specific to TOTP auth for StartMfa.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfo = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      phoneSessionInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema,
        v.description('Verification info to authorize sending an SMS for phone verification.'),
      ),
      totpSessionInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema,
        v.description('Enrollment response info specific to TOTP auth.'),
      ),
    }),
  ),
  v.description('StartMfaEnrollment response.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema = v.pipe(
  v.partial(
    v.object({
      mfaEnrollmentId: v.pipe(
        v.string(),
        v.description(
          "Required. MFA enrollment id from the user's list of current MFA enrollments.",
        ),
      ),
      mfaPendingCredential: v.pipe(
        v.string(),
        v.description('Required. Pending credential from first factor sign-in.'),
      ),
      phoneSignInInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
        v.description('Verification info to authorize sending an SMS for phone verification.'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      ),
    }),
  ),
  v.description('Starts multi-factor sign-in by sending the multi-factor auth challenge.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaSignInRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema = v.pipe(
  v.partial(
    v.object({
      phoneResponseInfo: v.pipe(
        GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema,
        v.description(
          'MultiFactor sign-in session information specific to SMS-type second factors. Along with the one-time code retrieved from the sent SMS, the contents of this session information should be passed to FinalizeMfaSignIn to complete the sign in.',
        ),
      ),
    }),
  ),
  v.description('StartMfaSignIn response.'),
)

export type GoogleCloudIdentitytoolkitV2StartMfaSignInResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(
        v.string(),
        v.description('Required. The GCIP ID token of the signed-in user'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      ),
    }),
  ),
  v.description(
    'Starts passkey enrollment for passkey as a first factor by returning the FIDO challenge.',
  ),
)

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      credentialCreationOptions: v.pipe(
        GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema,
        v.description('Parameters specified for the authenticator to create a public key.'),
      ),
    }),
  ),
  v.description('StartPasskeyEnrollment response.'),
)

export type GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema = v.pipe(
  v.partial(
    v.object({
      sessionId: v.pipe(
        v.string(),
        v.description(
          'Optional. The developer can bind their own concept of a user session to this flow.',
        ),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      ),
    }),
  ),
  v.description('Starts passkey sign-in by returning the FIDO challenge.'),
)

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema
>

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema = v.pipe(
  v.partial(
    v.object({
      credentialRequestOptions: v.pipe(
        GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema,
        v.description('Parameters specified for the authenticator to sign a challenge.'),
      ),
    }),
  ),
  v.description('Response for StartPasskeySignIn.'),
)

export type GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(v.string(), v.description("Required. User's ID token.")),
      mfaEnrollmentId: v.pipe(
        v.string(),
        v.description('Required. MFA enrollment id from a current MFA enrollment.'),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        ),
      ),
    }),
  ),
  v.description('Withdraws MFA.'),
)

export type GoogleCloudIdentitytoolkitV2WithdrawMfaRequest = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema
>

export const GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema = v.pipe(
  v.partial(
    v.object({
      idToken: v.pipe(
        v.string(),
        v.description('ID token updated to reflect removal of the second factor.'),
      ),
      refreshToken: v.pipe(
        v.string(),
        v.description('Refresh token updated to reflect removal of the second factor.'),
      ),
    }),
  ),
  v.description('Withdraws MultiFactorAuth response.'),
)

export type GoogleCloudIdentitytoolkitV2WithdrawMfaResponse = v.InferOutput<
  typeof GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type GoogleIamV1AuditLogConfig = v.InferOutput<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(GoogleIamV1AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type GoogleIamV1AuditConfig = v.InferOutput<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type GoogleTypeExpr = v.InferOutput<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        GoogleTypeExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type GoogleIamV1Binding = v.InferOutput<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1GetPolicyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      requestedPolicyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description('Encapsulates settings provided to GetIamPolicy.'),
)

export type GoogleIamV1GetPolicyOptions = v.InferOutput<typeof GoogleIamV1GetPolicyOptionsSchema>

export const GoogleIamV1GetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        GoogleIamV1GetPolicyOptionsSchema,
        v.description(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      ),
    }),
  ),
  v.description('Request message for `GetIamPolicy` method.'),
)

export type GoogleIamV1GetIamPolicyRequest = v.InferOutput<
  typeof GoogleIamV1GetIamPolicyRequestSchema
>

export const GoogleIamV1PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(GoogleIamV1AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(GoogleIamV1BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type GoogleIamV1Policy = v.InferOutput<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        GoogleIamV1PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type GoogleIamV1SetIamPolicyRequest = v.InferOutput<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsRequest = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsResponse = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema,
})

export const postV2AccountsMfaEnrollmentStartHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema,
})

export const postV2AccountsMfaEnrollmentWithdrawHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema,
  response: GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema,
})

export const postV2AccountsMfaSignInFinalizeHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema,
})

export const postV2AccountsMfaSignInStartHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema,
})

export const postV2AccountsPasskeyEnrollmentFinalizeHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
})

export const postV2AccountsPasskeyEnrollmentStartHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema,
})

export const postV2AccountsPasskeySignInFinalizeHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema,
})

export const postV2AccountsPasskeySignInStartHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema,
  response: GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema,
})

export const postV2AccountsRevokeTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema,
  response: GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema,
})

export const getV2DefaultSupportedIdpsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema,
})

export const getV2RecaptchaConfigHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clientType: v.picklist([
        'CLIENT_TYPE_UNSPECIFIED',
        'CLIENT_TYPE_WEB',
        'CLIENT_TYPE_ANDROID',
        'CLIENT_TYPE_IOS',
      ]),
      tenantId: v.string(),
      version: v.picklist(['RECAPTCHA_VERSION_UNSPECIFIED', 'RECAPTCHA_ENTERPRISE']),
    }),
  ),
  response: GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema,
})

export const getV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
})

export const getV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema,
})

export const postV2ParentDefaultSupportedIdpConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      idpId: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
})

export const getV2ParentInboundSamlConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema,
})

export const postV2ParentInboundSamlConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      inboundSamlConfigId: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
})

export const getV2ParentOauthIdpConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema,
})

export const postV2ParentOauthIdpConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      oauthIdpConfigId: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
  response: GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
})

export const getV2ParentTenantsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema,
})

export const postV2ParentTenantsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitAdminV2TenantSchema,
  response: GoogleCloudIdentitytoolkitAdminV2TenantSchema,
})

export const postV2ProjectIdentityPlatformInitializeAuthHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema,
  response: GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema,
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleIamV1GetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
