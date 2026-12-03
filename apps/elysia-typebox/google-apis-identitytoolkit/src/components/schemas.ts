import { t } from 'elysia'

export const GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema = t.Object(
  {
    disallowedRegions: t.Optional(
      t.Array(t.String(), {
        description:
          'Two letter unicode region codes to disallow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
      }),
    ),
  },
  {
    description:
      'Defines a policy of allowing every region by default and adding disallowed regions to a disallow list.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema = t.Object(
  {
    allowedRegions: t.Optional(
      t.Array(t.String(), {
        description:
          'Two letter unicode region codes to allow as defined by https://cldr.unicode.org/ The full list of these region codes is here: https://github.com/unicode-cldr/cldr-localenames-full/blob/master/main/en/territories.json',
      }),
    ),
  },
  {
    description:
      'Defines a policy of only allowing regions by explicitly adding them to an allowlist.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2AnonymousSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether anonymous user auth is enabled for the project or not.' }),
    ),
  },
  { description: 'Configuration options related to authenticating an anonymous user.' },
)

export const GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema = t.Object(
  {
    keyId: t.Optional(t.String({ description: 'Key ID for the private key.' })),
    privateKey: t.Optional(
      t.String({ description: 'Private key used for signing the client secret JWT.' }),
    ),
    teamId: t.Optional(t.String({ description: 'Apple Developer Team ID.' })),
  },
  { description: 'Additional config for Apple for code flow.' },
)

export const GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema = t.Object(
  {
    bundleIds: t.Optional(
      t.Array(t.String(), { description: "A list of Bundle ID's usable by this project" }),
    ),
    codeFlowConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema),
  },
  { description: 'Additional config for SignInWithApple.' },
)

export const GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema = t.Object(
  {
    accessToken: t.Optional(
      t.Boolean({
        description: "Whether to pass the user's OAuth identity provider's access token.",
      }),
    ),
    idToken: t.Optional(
      t.Boolean({ description: "Whether to pass the user's OIDC identity provider's ID token." }),
    ),
    refreshToken: t.Optional(
      t.Boolean({
        description: "Whether to pass the user's OAuth identity provider's refresh token.",
      }),
    ),
  },
  { description: 'Indicates which credentials to pass to the registered Blocking Functions.' },
)

export const GoogleCloudIdentitytoolkitAdminV2TriggerSchema = t.Object(
  {
    functionUri: t.Optional(t.String({ description: 'HTTP URI trigger for the Cloud Function.' })),
    updateTime: t.Optional(t.String({ description: 'When the trigger was changed.' })),
  },
  { description: 'Synchronous Cloud Function with HTTP Trigger' },
)

export const GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema = t.Object(
  {
    forwardInboundCredentials: t.Optional(
      GoogleCloudIdentitytoolkitAdminV2ForwardInboundCredentialsSchema,
    ),
    triggers: t.Optional(
      t.Record(t.String(), GoogleCloudIdentitytoolkitAdminV2TriggerSchema, {
        description:
          'Map of Trigger to event type. Key should be one of the supported event types: "beforeCreate", "beforeSignIn"',
      }),
    ),
  },
  { description: 'Configuration related to Blocking Functions.' },
)

export const GoogleCloudIdentitytoolkitAdminV2PermissionsSchema = t.Object(
  {
    disabledUserDeletion: t.Optional(
      t.Boolean({
        description:
          'When true, end users cannot delete their account on the associated project through any of our API methods',
      }),
    ),
    disabledUserSignup: t.Optional(
      t.Boolean({
        description:
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
      }),
    ),
  },
  { description: "Configuration related to restricting a user's ability to affect their account." },
)

export const GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema = t.Object(
  {
    apiKey: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API key that can be used when making requests for this project.',
        readOnly: true,
      }),
    ),
    firebaseSubdomain: t.ReadonlyOptional(
      t.String({ description: 'Output only. Firebase subdomain.', readOnly: true }),
    ),
    permissions: t.Optional(GoogleCloudIdentitytoolkitAdminV2PermissionsSchema),
  },
  {
    description:
      'Options related to how clients making requests on behalf of a project should be configured.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema = t.Object(
  {
    disabledUserDeletion: t.Optional(
      t.Boolean({
        description:
          'When true, end users cannot delete their account on the associated project through any of our API methods',
      }),
    ),
    disabledUserSignup: t.Optional(
      t.Boolean({
        description:
          'When true, end users cannot sign up for a new account on the associated project through any of our API methods',
      }),
    ),
  },
  { description: "Configuration related to restricting a user's ability to affect their account." },
)

export const GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema = t.Object(
  { permissions: t.Optional(GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema) },
  {
    description:
      'Options related to how clients making requests on behalf of a tenant should be configured.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema = t.Object(
  {
    enableImprovedEmailPrivacy: t.Optional(
      t.Boolean({
        description:
          "Migrates the project to a state of improved email privacy. For example certain error codes are more generic to avoid giving away information on whether the account exists. In addition, this disables certain features that as a side-effect allow user enumeration. Enabling this toggle disables the fetchSignInMethodsForEmail functionality and changing the user's email to an unverified email. It is recommended to remove dependence on this functionality and enable this toggle to improve user privacy.",
      }),
    ),
  },
  {
    description:
      'Configuration for settings related to email privacy and public visibility. Settings in this config protect against email enumeration, but may make some trade-offs in user-friendliness.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema = t.Object(
  {
    adjacentIntervals: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The allowed number of adjacent intervals that will be used for verification to avoid clock skew.',
      }),
    ),
  },
  { description: 'TotpMFAProviderConfig represents the TOTP based MFA provider.' },
)

export const GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['MFA_STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY'], {
        description: 'Describes the state of the MultiFactor Authentication type.',
        default: undefined,
      }),
    ),
    totpProviderConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema),
  },
  {
    description:
      'ProviderConfig describes the supported MFA providers along with their configurations.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema = t.Object(
  {
    enabledProviders: t.Optional(
      t.Array(t.UnionEnum(['PROVIDER_UNSPECIFIED', 'PHONE_SMS'], { default: undefined }), {
        description: 'A list of usable second factors for this project.',
      }),
    ),
    providerConfigs: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema, {
        description:
          "A list of usable second factors for this project along with their configurations. This field does not support phone based MFA, for that use the 'enabled_providers' field.",
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'DISABLED', 'ENABLED', 'MANDATORY'], {
        description: 'Whether MultiFactor Authentication has been enabled for this project.',
        default: undefined,
      }),
    ),
  },
  { description: 'Options related to MultiFactor Authentication for the project.' },
)

export const GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether logging is enabled for this project or not.' }),
    ),
  },
  { description: 'Configuration for logging requests made to this project to Stackdriver Logging' },
)

export const GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema = t.Object(
  { requestLogging: t.Optional(GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema) },
  { description: 'Configuration related to monitoring project activity.' },
)

export const GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema = t.Object(
  {
    allowTenants: t.Optional(
      t.Boolean({ description: 'Whether this project can have tenants or not.' }),
    ),
    defaultTenantLocation: t.Optional(
      t.String({
        description:
          'The default cloud parent org or folder that the tenant project should be created under. The parent resource name should be in the format of "/", such as "folders/123" or "organizations/456". If the value is not set, the tenant will be created under the same organization or folder as the agent project.',
      }),
    ),
  },
  { description: 'Configuration related to multi-tenant functionality.' },
)

export const GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'Email body' })),
    bodyFormat: t.Optional(
      t.UnionEnum(['BODY_FORMAT_UNSPECIFIED', 'PLAIN_TEXT', 'HTML'], {
        description: 'Email body format',
        default: undefined,
      }),
    ),
    customized: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the body or subject of the email is customized.',
        readOnly: true,
      }),
    ),
    replyTo: t.Optional(t.String({ description: 'Reply-to address' })),
    senderDisplayName: t.Optional(t.String({ description: 'Sender display name' })),
    senderLocalPart: t.Optional(t.String({ description: 'Local part of From address' })),
    subject: t.Optional(t.String({ description: 'Subject of the email' })),
  },
  {
    description:
      "Email template. The subject and body fields can contain the following placeholders which will be replaced with the appropriate values: %LINK% - The link to use to redeem the send OOB code. %EMAIL% - The email where the email is being sent. %NEW_EMAIL% - The new email being set for the account (when applicable). %APP_NAME% - The GCP project's display name. %DISPLAY_NAME% - The user's display name.",
  },
)

export const GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema = t.Object(
  {
    customDomain: t.ReadonlyOptional(
      t.String({ description: 'Output only. The applied verified custom domain.', readOnly: true }),
    ),
    customDomainState: t.ReadonlyOptional(
      t.UnionEnum(
        ['VERIFICATION_STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FAILED', 'SUCCEEDED'],
        {
          description:
            'Output only. The current verification state of the custom domain. The custom domain will only be used once the domain verification is successful.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    domainVerificationRequestTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp of initial request for the current domain verification.',
        readOnly: true,
      }),
    ),
    pendingCustomDomain: t.ReadonlyOptional(
      t.String({
        description: "Output only. The custom domain that's to be verified.",
        readOnly: true,
      }),
    ),
    useCustomDomain: t.Optional(t.Boolean({ description: 'Whether to use custom domain.' })),
  },
  {
    description:
      'Information of custom domain DNS verification. By default, default_domain will be used. A custom domain can be configured using VerifyCustomDomain.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2SmtpSchema = t.Object(
  {
    host: t.Optional(t.String({ description: 'SMTP relay host' })),
    password: t.Optional(t.String({ description: 'SMTP relay password' })),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'SMTP relay port',
      }),
    ),
    securityMode: t.Optional(
      t.UnionEnum(['SECURITY_MODE_UNSPECIFIED', 'SSL', 'START_TLS'], {
        description: 'SMTP security mode.',
        default: undefined,
      }),
    ),
    senderEmail: t.Optional(t.String({ description: 'Sender email for the SMTP relay' })),
    username: t.Optional(t.String({ description: 'SMTP relay username' })),
  },
  { description: 'Configuration for SMTP relay' },
)

export const GoogleCloudIdentitytoolkitAdminV2SendEmailSchema = t.Object(
  {
    callbackUri: t.Optional(t.String({ description: 'action url in email template.' })),
    changeEmailTemplate: t.Optional(GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema),
    dnsInfo: t.Optional(GoogleCloudIdentitytoolkitAdminV2DnsInfoSchema),
    legacyResetPasswordTemplate: t.Optional(GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema),
    method: t.Optional(
      t.UnionEnum(['METHOD_UNSPECIFIED', 'DEFAULT', 'CUSTOM_SMTP'], {
        description: 'The method used for sending an email.',
        default: undefined,
      }),
    ),
    resetPasswordTemplate: t.Optional(GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema),
    revertSecondFactorAdditionTemplate: t.Optional(
      GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema,
    ),
    smtp: t.Optional(GoogleCloudIdentitytoolkitAdminV2SmtpSchema),
    verifyEmailTemplate: t.Optional(GoogleCloudIdentitytoolkitAdminV2EmailTemplateSchema),
  },
  { description: 'Options for email sending.' },
)

export const GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema = t.Object(
  {
    content: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The SMS's content. Can contain the following placeholders which will be replaced with the appropriate values: %APP_NAME% - For Android or iOS apps, the app's display name. For web apps, the domain hosting the application. %LOGIN_CODE% - The OOB code being sent in the SMS.",
        readOnly: true,
      }),
    ),
  },
  { description: 'The template to use when sending an SMS.' },
)

export const GoogleCloudIdentitytoolkitAdminV2SendSmsSchema = t.Object(
  {
    smsTemplate: t.ReadonlyOptional(GoogleCloudIdentitytoolkitAdminV2SmsTemplateSchema),
    useDeviceLocale: t.Optional(
      t.Boolean({ description: 'Whether to use the accept_language header for SMS.' }),
    ),
  },
  { description: 'Options for SMS sending.' },
)

export const GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema = t.Object(
  {
    defaultLocale: t.Optional(
      t.String({ description: 'Default locale used for email and SMS in IETF BCP 47 format.' }),
    ),
    sendEmail: t.Optional(GoogleCloudIdentitytoolkitAdminV2SendEmailSchema),
    sendSms: t.Optional(GoogleCloudIdentitytoolkitAdminV2SendSmsSchema),
  },
  { description: 'Configuration related to sending notifications to users.' },
)

export const GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema = t.Object(
  {
    quota: t.Optional(
      t.String({
        description: "Corresponds to the 'refill_token_count' field in QuotaServer config",
      }),
    ),
    quotaDuration: t.Optional(t.String({ description: 'How long this quota will be active for' })),
    startTime: t.Optional(t.String({ description: 'When this quota will take affect' })),
  },
  { description: 'Temporary quota increase / decrease' },
)

export const GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema = t.Object(
  { signUpQuotaConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2TemporaryQuotaSchema) },
  { description: 'Configuration related to quotas.' },
)

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['RECAPTCHA_ACTION_UNSPECIFIED', 'BLOCK'], {
        description:
          'The action taken if the reCAPTCHA score of a request is within the interval [start_score, end_score].',
        default: undefined,
      }),
    ),
    endScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The end score (inclusive) of the score range for an action. Must be a value between 0.0 and 1.0, at 11 discrete values; e.g. 0, 0.1, 0.2, 0.3, ... 0.9, 1.0. A score of 0.0 indicates the riskiest request (likely a bot), whereas 1.0 indicates the safest request (likely a human). See https://cloud.google.com/recaptcha-enterprise/docs/interpret-assessment.',
      }),
    ),
  },
  {
    description:
      'The config for a reCAPTCHA managed rule. Models a single interval [start_score, end_score]. The start_score is implicit. It is either the closest smaller end_score (if one is available) or 0. Intervals in aggregate span [0, 1] without overlapping.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}"',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['CLIENT_TYPE_UNSPECIFIED', 'WEB', 'IOS', 'ANDROID'], {
        description: "The client's platform type.",
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The reCAPTCHA key config. reCAPTCHA Enterprise offers different keys for different client platforms.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema = t.Object(
  {
    emailPasswordEnforcementState: t.Optional(
      t.UnionEnum(['RECAPTCHA_PROVIDER_ENFORCEMENT_STATE_UNSPECIFIED', 'OFF', 'AUDIT', 'ENFORCE'], {
        description:
          'The reCAPTCHA config for email/password provider, containing the enforcement status. The email/password provider contains all related user flows protected by reCAPTCHA.',
        default: undefined,
      }),
    ),
    managedRules: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema, {
        description:
          'The managed rules for authentication action based on reCAPTCHA scores. The rules are shared across providers for a given tenant project.',
      }),
    ),
    recaptchaKeys: t.ReadonlyOptional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema, {
        description: 'Output only. The reCAPTCHA keys.',
        readOnly: true,
      }),
    ),
    useAccountDefender: t.Optional(
      t.Boolean({
        description:
          'Whether to use the account defender for reCAPTCHA assessment. Defaults to `false`.',
      }),
    ),
  },
  { description: 'The reCAPTCHA Enterprise integration config.' },
)

export const GoogleCloudIdentitytoolkitAdminV2EmailSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether email auth is enabled for the project or not.' }),
    ),
    passwordRequired: t.Optional(
      t.Boolean({
        description:
          'Whether a password is required for email auth or not. If true, both an email and password must be provided to sign in. If false, a user may sign in via either email/password or email link.',
      }),
    ),
  },
  { description: 'Configuration options related to authenticating a user by their email address.' },
)

export const GoogleCloudIdentitytoolkitAdminV2HashConfigSchema = t.Object(
  {
    algorithm: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. Different password hash algorithms used in Identity Toolkit.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    memoryCost: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. Memory cost for hash calculation. Used by scrypt and other similar password derivation algorithms. See https://tools.ietf.org/html/rfc7914 for explanation of field.',
        readOnly: true,
      }),
    ),
    rounds: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. How many rounds for hash calculation. Used by scrypt and other similar password derivation algorithms.',
        readOnly: true,
      }),
    ),
    saltSeparator: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Non-printable character to be inserted between the salt and plain text password in base64.',
        readOnly: true,
      }),
    ),
    signerKey: t.ReadonlyOptional(
      t.String({ description: 'Output only. Signer key in base64.', readOnly: true }),
    ),
  },
  {
    description:
      "History information of the hash algorithm and key. Different accounts' passwords may be generated by different version.",
  },
)

export const GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether phone number auth is enabled for the project or not.' }),
    ),
    testPhoneNumbers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of that can be used for phone auth testing.',
      }),
    ),
  },
  { description: 'Configuration options related to authenticated a user by their phone number.' },
)

export const GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema = t.Object(
  {
    allowDuplicateEmails: t.Optional(
      t.Boolean({ description: 'Whether to allow more than one account to have the same email.' }),
    ),
    anonymous: t.Optional(GoogleCloudIdentitytoolkitAdminV2AnonymousSchema),
    email: t.Optional(GoogleCloudIdentitytoolkitAdminV2EmailSchema),
    hashConfig: t.ReadonlyOptional(GoogleCloudIdentitytoolkitAdminV2HashConfigSchema),
    phoneNumber: t.Optional(GoogleCloudIdentitytoolkitAdminV2PhoneNumberSchema),
  },
  { description: 'Configuration related to local sign in methods.' },
)

export const GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema = t.Object(
  {
    allowByDefault: t.Optional(GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema),
    allowlistOnly: t.Optional(GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema),
  },
  {
    description:
      'Configures the regions where users are allowed to send verification SMS for the project or tenant. This is based on the calling code of the destination phone number.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2ConfigSchema = t.Object(
  {
    authorizedDomains: t.Optional(
      t.Array(t.String(), { description: 'List of domains authorized for OAuth redirects' }),
    ),
    autodeleteAnonymousUsers: t.Optional(
      t.Boolean({
        description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
      }),
    ),
    blockingFunctions: t.Optional(GoogleCloudIdentitytoolkitAdminV2BlockingFunctionsConfigSchema),
    client: t.Optional(GoogleCloudIdentitytoolkitAdminV2ClientConfigSchema),
    emailPrivacyConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema),
    mfa: t.Optional(GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema),
    monitoring: t.Optional(GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema),
    multiTenant: t.Optional(GoogleCloudIdentitytoolkitAdminV2MultiTenantConfigSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the Config resource. Example: "projects/my-awesome-project/config"',
        readOnly: true,
      }),
    ),
    notification: t.Optional(GoogleCloudIdentitytoolkitAdminV2NotificationConfigSchema),
    quota: t.Optional(GoogleCloudIdentitytoolkitAdminV2QuotaConfigSchema),
    recaptchaConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema),
    signIn: t.Optional(GoogleCloudIdentitytoolkitAdminV2SignInConfigSchema),
    smsRegionConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema),
    subtype: t.ReadonlyOptional(
      t.UnionEnum(['SUBTYPE_UNSPECIFIED', 'IDENTITY_PLATFORM', 'FIREBASE_AUTH'], {
        description: 'Output only. The subtype of this config.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Represents an Identity Toolkit project.' },
)

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the Idp' })),
    idpId: t.Optional(t.String({ description: 'Id the of Idp' })),
  },
  { description: 'Standard Identity Toolkit-trusted IDPs.' },
)

export const GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema = t.Object(
  {
    appleSignInConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema),
    clientId: t.Optional(t.String({ description: 'OAuth client ID.' })),
    clientSecret: t.Optional(t.String({ description: 'OAuth client secret.' })),
    enabled: t.Optional(
      t.Boolean({ description: 'True if allows the user to sign in with the provider.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
      }),
    ),
  },
  {
    description:
      'Configurations options for authenticating with a the standard set of Identity Toolkit-trusted IDPs.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema = t.Object(
  { x509Certificate: t.Optional(t.String({ description: 'The x509 certificate' })) },
  {
    description:
      "The IDP's certificate data to verify the signature in the SAMLResponse issued by the IDP.",
  },
)

export const GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema = t.Object(
  {
    idpCertificates: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema, {
        description: "IDP's public keys for verifying signature in the assertions.",
      }),
    ),
    idpEntityId: t.Optional(t.String({ description: 'Unique identifier for all SAML entities.' })),
    signRequest: t.Optional(
      t.Boolean({ description: 'Indicates if outbounding SAMLRequest should be signed.' }),
    ),
    ssoUrl: t.Optional(t.String({ description: 'URL to send Authentication request to.' })),
  },
  {
    description:
      'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema = t.Object(
  {
    expiresAt: t.Optional(t.String({ description: 'Timestamp of the cert expiration instance.' })),
    x509Certificate: t.Optional(t.String({ description: 'Self-signed public certificate.' })),
  },
  {
    description: "The SP's certificate data for IDP to verify the SAMLRequest generated by the SP.",
  },
)

export const GoogleCloudIdentitytoolkitAdminV2SpConfigSchema = t.Object(
  {
    callbackUri: t.Optional(
      t.String({ description: 'Callback URI where responses from IDP are handled.' }),
    ),
    spCertificates: t.ReadonlyOptional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema, {
        description:
          'Output only. Public certificates generated by the server to verify the signature in SAMLRequest in the SP-initiated flow.',
        readOnly: true,
      }),
    ),
    spEntityId: t.Optional(t.String({ description: 'Unique identifier for all SAML entities.' })),
  },
  {
    description:
      'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: "The config's display name set by developers." }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'True if allows the user to sign in with the provider.' }),
    ),
    idpConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema),
    name: t.Optional(
      t.String({
        description:
          "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
      }),
    ),
    spConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2SpConfigSchema),
  },
  {
    description: 'A pair of SAML RP-IDP configurations when the project acts as the relying party.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2InheritanceSchema = t.Object(
  {
    emailSendingConfig: t.Optional(
      t.Boolean({
        description:
          'Whether to allow the tenant to inherit custom domains, email templates, and custom SMTP settings. If true, email sent from tenant will follow the project level email sending configurations. If false (by default), emails will go with the default settings with no customizations.',
      }),
    ),
  },
  { description: 'Settings that the tenants will inherit from project level.' },
)

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema = t.Object(
  {},
  { description: 'Request for InitializeIdentityPlatform.' },
)

export const GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema = t.Object(
  {},
  { description: 'Response for InitializeIdentityPlatform. Empty for now.' },
)

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema =
  t.Object(
    {
      defaultSupportedIdpConfigs: t.Optional(
        t.Array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema, {
          description: 'The set of configs.',
        }),
      ),
      nextPageToken: t.Optional(
        t.String({
          description:
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        }),
      ),
    },
    { description: 'Response for DefaultSupportedIdpConfigs' },
  )

export const GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema = t.Object(
  {
    defaultSupportedIdps: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema, {
        description: 'The set of configs.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Response for ListDefaultSupportedIdps' },
)

export const GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema = t.Object(
  {
    inboundSamlConfigs: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema, {
        description: 'The set of configs.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Response for ListInboundSamlConfigs' },
)

export const GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema = t.Object(
  {
    code: t.Optional(
      t.Boolean({
        description: "If true, authorization code is returned from IdP's authorization endpoint.",
      }),
    ),
    idToken: t.Optional(
      t.Boolean({
        description: "If true, ID token is returned from IdP's authorization endpoint.",
      }),
    ),
    token: t.Optional(
      t.Boolean({
        description: 'Do not use. The `token` response type is not supported at the moment.',
      }),
    ),
  },
  {
    description:
      'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported. See https://openid.net/specs/openid-connect-core-1_0.html#Authentication for a mapping of response type to OAuth 2.0 flow.',
  },
)

export const GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema = t.Object(
  {
    clientId: t.Optional(t.String({ description: 'The client id of an OAuth client.' })),
    clientSecret: t.Optional(
      t.String({ description: 'The client secret of the OAuth client, to enable OIDC code flow.' }),
    ),
    displayName: t.Optional(
      t.String({ description: "The config's display name set by developers." }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'True if allows the user to sign in with the provider.' }),
    ),
    issuer: t.Optional(t.String({ description: 'For OIDC Idps, the issuer identifier.' })),
    name: t.Optional(
      t.String({
        description:
          "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
      }),
    ),
    responseType: t.Optional(GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema),
  },
  { description: 'Configuration options for authenticating with an OAuth IDP.' },
)

export const GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    oauthIdpConfigs: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema, {
        description: 'The set of configs.',
      }),
    ),
  },
  { description: 'Response for ListOAuthIdpConfigs' },
)

export const GoogleCloudIdentitytoolkitAdminV2TenantSchema = t.Object(
  {
    allowPasswordSignup: t.Optional(
      t.Boolean({ description: 'Whether to allow email/password user authentication.' }),
    ),
    autodeleteAnonymousUsers: t.Optional(
      t.Boolean({
        description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
      }),
    ),
    client: t.Optional(GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema),
    disableAuth: t.Optional(
      t.Boolean({
        description:
          'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Display name of the tenant.' })),
    emailPrivacyConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema),
    enableAnonymousUser: t.Optional(
      t.Boolean({ description: 'Whether to enable anonymous user authentication.' }),
    ),
    enableEmailLinkSignin: t.Optional(
      t.Boolean({ description: 'Whether to enable email link user authentication.' }),
    ),
    hashConfig: t.ReadonlyOptional(GoogleCloudIdentitytoolkitAdminV2HashConfigSchema),
    inheritance: t.Optional(GoogleCloudIdentitytoolkitAdminV2InheritanceSchema),
    mfaConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema),
    monitoring: t.Optional(GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
        readOnly: true,
      }),
    ),
    recaptchaConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema),
    smsRegionConfig: t.Optional(GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema),
    testPhoneNumbers: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
      }),
    ),
  },
  { description: 'A Tenant contains configuration for the tenant in a multi-tenant project.' },
)

export const GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'The token to get the next page of results.' }),
    ),
    tenants: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitAdminV2TenantSchema, {
        description: 'A list of tenants under the given agent project.',
      }),
    ),
  },
  { description: 'Response message for ListTenants.' },
)

export const GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema = t.Object(
  {
    authenticatorData: t.Optional(
      t.String({ format: 'byte', description: 'The AuthenticatorData from the authenticator.' }),
    ),
    clientDataJson: t.Optional(
      t.String({
        format: 'byte',
        description: 'The CollectedClientData object from the authenticator.',
      }),
    ),
    signature: t.Optional(
      t.String({ format: 'byte', description: 'The signature from the authenticator.' }),
    ),
    userHandle: t.Optional(t.String({ format: 'byte', description: 'The user handle.' })),
  },
  { description: 'Authentication response from a FIDO authenticator.' },
)

export const GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema = t.Object(
  {
    attestationObject: t.Optional(
      t.String({ format: 'byte', description: 'The attestation object from the authenticator.' }),
    ),
    clientDataJson: t.Optional(
      t.String({
        format: 'byte',
        description: 'The CollectedClientData object from the authenticator.',
      }),
    ),
    transports: t.Optional(
      t.Array(t.String(), {
        description: 'Authenticator transports that are supported by the authenticator.',
      }),
    ),
  },
  { description: 'Attestation response from a FIDO authenticator.' },
)

export const GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema = t.Object(
  {
    authenticatorAssertionResponse: t.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema,
    ),
    credentialId: t.Optional(
      t.String({ format: 'byte', description: 'Identifier for the authentication credential.' }),
    ),
    credentialType: t.Optional(t.String({ description: 'The type of public key.' })),
  },
  { description: 'Authenticator response to authenticate the user with an existing FIDO key.' },
)

export const GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema = t.Object(
  {
    authenticatorAttestationResponse: t.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema,
    ),
    credentialId: t.Optional(
      t.String({ format: 'byte', description: 'Identifier for the registered credential.' }),
    ),
    credentialType: t.Optional(t.String({ description: 'The type of credential.' })),
  },
  { description: 'Authenticator response to register a new FIDO key.' },
)

export const GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema = t.Object(
  {
    authenticatorAttachment: t.Optional(
      t.String({ description: 'The preferred authenticator attachment modality.' }),
    ),
    requireResidentKey: t.Optional(t.Boolean({ description: 'Whether resident key is required.' })),
    userVerification: t.Optional(
      t.String({ description: "The Relying Party's user verification requirements." }),
    ),
  },
  { description: 'Criteria for the authenticator to create a registered FIDO key.' },
)

export const GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema = t.Object(
  {
    appSignatureHash: t.Optional(
      t.String({
        description:
          "The Android app's signature hash for Google Play Service's SMS Retriever API.",
      }),
    ),
  },
  { description: 'The information required to auto-retrieve an SMS.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema = t.Object(
  {
    androidVerificationProof: t.Optional(
      t.String({
        description: 'Android only. Uses for "instant" phone number verification though GmsCore.',
      }),
    ),
    code: t.Optional(t.String({ description: 'User-entered verification code.' })),
    phoneNumber: t.Optional(
      t.String({ description: 'Required if Android verification proof is presented.' }),
    ),
    sessionInfo: t.Optional(
      t.String({ description: 'An opaque string that represents the enrollment session.' }),
    ),
  },
  { description: 'Phone Verification info for a FinalizeMfa request.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema = t.Object(
  {
    sessionInfo: t.Optional(
      t.String({ description: 'An opaque string that represents the enrollment session.' }),
    ),
    verificationCode: t.Optional(t.String({ description: 'User-entered verification code.' })),
  },
  { description: 'Mfa request info specific to TOTP auth for FinalizeMfa.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Display name which is entered by users to distinguish between different second factors with same type or different type.',
      }),
    ),
    idToken: t.Optional(t.String({ description: 'Required. ID token.' })),
    phoneVerificationInfo: t.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      }),
    ),
    totpVerificationInfo: t.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
    ),
  },
  { description: 'Finishes enrolling a second factor for the user.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema = t.Object(
  {
    androidVerificationProof: t.Optional(
      t.String({
        description: 'Android only. Long-lived replacement for valid code tied to android device.',
      }),
    ),
    androidVerificationProofExpireTime: t.Optional(
      t.String({ description: 'Android only. Expiration time of verification proof in seconds.' }),
    ),
    phoneNumber: t.Optional(t.String({ description: 'For Android verification proof.' })),
  },
  { description: 'Phone Verification info for a FinalizeMfa response.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema = t.Object(
  {},
  { description: 'Mfa response info specific to TOTP auth for FinalizeMfa.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema = t.Object(
  {
    idToken: t.Optional(t.String({ description: 'ID token updated to reflect MFA enrollment.' })),
    phoneAuthInfo: t.Optional(GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema),
    refreshToken: t.Optional(
      t.String({ description: 'Refresh token updated to reflect MFA enrollment.' }),
    ),
    totpAuthInfo: t.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema,
    ),
  },
  { description: 'FinalizeMfaEnrollment response.' },
)

export const GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema = t.Object(
  { verificationCode: t.Optional(t.String({ description: 'User-entered verification code.' })) },
  { description: 'TOTP verification info for FinalizeMfaSignInRequest.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema = t.Object(
  {
    mfaEnrollmentId: t.Optional(
      t.String({
        description: "The MFA enrollment ID from the user's list of current MFA enrollments.",
      }),
    ),
    mfaPendingCredential: t.Optional(
      t.String({ description: 'Required. Pending credential from first factor sign-in.' }),
    ),
    phoneVerificationInfo: t.Optional(
      GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
    totpVerificationInfo: t.Optional(GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema),
  },
  { description: 'Finalizes sign-in by verifying MFA challenge.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema = t.Object(
  {
    idToken: t.Optional(t.String({ description: 'ID token for the authenticated user.' })),
    phoneAuthInfo: t.Optional(GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema),
    refreshToken: t.Optional(
      t.String({ description: 'Refresh token for the authenticated user.' }),
    ),
  },
  { description: 'FinalizeMfaSignIn response.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema = t.Object(
  {
    authenticatorRegistrationResponse: t.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
    ),
    idToken: t.Optional(
      t.String({ description: 'Required. The GCIP ID token of the signed-in user' }),
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  {
    description:
      'FinalizePasskeyEnrollment request. Registers passkey as a first factor for the user.',
  },
)

export const GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema = t.Object(
  {
    idToken: t.Optional(t.String({ description: 'ID token for the authenticated user.' })),
    refreshToken: t.Optional(
      t.String({ description: 'Refresh token for the authenticated user.' }),
    ),
  },
  { description: 'FinalizePasskeyEnrollment response.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema = t.Object(
  {
    authenticatorAuthenticationResponse: t.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
    ),
    sessionId: t.Optional(
      t.String({
        format: 'byte',
        description: 'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
      }),
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  { description: 'Request to finalize a passkey sign-in.' },
)

export const GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema = t.Object(
  {
    idToken: t.Optional(t.String({ description: 'ID token for the authenticated user.' })),
    refreshToken: t.Optional(
      t.String({ description: 'Refresh token for the authenticated user.' }),
    ),
  },
  { description: 'Response for FinalizePasskeySignIn.' },
)

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema = t.Object(
  {
    credentialId: t.Optional(
      t.String({ format: 'byte', description: 'The identifier for the credential.' }),
    ),
    credentialType: t.Optional(t.String({ description: 'The type of public key.' })),
    transports: t.Optional(
      t.Array(t.String(), {
        description: 'Authenticator transports that are supported by the authenticator.',
      }),
    ),
  },
  { description: 'Descriptor for a public key credential.' },
)

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema = t.Object(
  {
    alg: t.Optional(
      t.String({
        description: 'The COSE registry number of the cryptographic signature algorithm.',
      }),
    ),
    credentialType: t.Optional(t.String({ description: 'The type of public key to be created.' })),
  },
  { description: 'Parameters to create a public credential.' },
)

export const GoogleCloudIdentitytoolkitV2RpEntitySchema = t.Object(
  { id: t.Optional(t.String({ description: 'The RP ID of the FIDO Relying Party.' })) },
  { description: 'The entity object for the Relying Party.' },
)

export const GoogleCloudIdentitytoolkitV2UserEntitySchema = t.Object(
  { id: t.Optional(t.String({ format: 'byte', description: 'The user ID.' })) },
  { description: 'The entity object for the user.' },
)

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema = t.Object(
  {
    authenticatorSelection: t.Optional(
      GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema,
    ),
    challenge: t.Optional(t.String({ format: 'byte', description: 'The FIDO challenge.' })),
    excludeCredentials: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema, {
        description: 'Credentials already mapped to this user.',
      }),
    ),
    pubKeyCredParams: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema, {
        description: 'Lists the supported key types and signature algorithms.',
      }),
    ),
    rp: t.Optional(GoogleCloudIdentitytoolkitV2RpEntitySchema),
    user: t.Optional(GoogleCloudIdentitytoolkitV2UserEntitySchema),
  },
  { description: 'Parameters for creating a FIDO key.' },
)

export const GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema = t.Object(
  {
    challenge: t.Optional(t.String({ format: 'byte', description: 'The FIDO challenge.' })),
    rpId: t.Optional(t.String({ description: 'The relying party identifier.' })),
    userVerification: t.Optional(
      t.String({ description: 'The requirements regarding user verification.' }),
    ),
  },
  { description: 'Parameters for signing a challenge with a FIDO key.' },
)

export const GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema = t.Object(
  {
    enforcementState: t.Optional(
      t.UnionEnum(['ENFORCEMENT_STATE_UNSPECIFIED', 'OFF', 'AUDIT', 'ENFORCE'], {
        description: 'The reCAPTCHA enforcement state for the provider.',
        default: undefined,
      }),
    ),
    provider: t.Optional(
      t.UnionEnum(['RECAPTCHA_PROVIDER_UNSPECIFIED', 'EMAIL_PASSWORD_PROVIDER'], {
        description: 'The provider that has reCAPTCHA protection.',
        default: undefined,
      }),
    ),
  },
  { description: 'Enforcement states for reCAPTCHA protection.' },
)

export const GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema = t.Object(
  {
    recaptchaEnforcementState: t.Optional(
      t.Array(GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema, {
        description:
          'The reCAPTCHA enforcement state for the providers that GCIP supports reCAPTCHA protection.',
      }),
    ),
    recaptchaKey: t.Optional(
      t.String({
        description:
          'The reCAPTCHA Enterprise key resource name, e.g. "projects/{project}/keys/{key}".',
      }),
    ),
  },
  { description: 'Configuration for reCAPTCHA' },
)

export const GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema = t.Object(
  {
    idToken: t.Optional(
      t.String({
        description:
          'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
      }),
    ),
    providerId: t.Optional(
      t.String({
        description:
          'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
      }),
    ),
    redirectUri: t.Optional(
      t.String({
        description:
          'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
      }),
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
      }),
    ),
    tokenType: t.Optional(
      t.UnionEnum(['TOKEN_TYPE_UNSPECIFIED', 'REFRESH_TOKEN', 'ACCESS_TOKEN', 'CODE'], {
        description: 'Required. The type of the token to be revoked.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request message for RevokeToken.' },
)

export const GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema = t.Object(
  {},
  { description: 'Response message for RevokeToken. Empty for now.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema = t.Object(
  {
    autoRetrievalInfo: t.Optional(GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema),
    iosReceipt: t.Optional(
      t.String({ description: 'iOS only. Receipt of successful app token validation with APNS.' }),
    ),
    iosSecret: t.Optional(
      t.String({ description: 'iOS only. Secret delivered to iOS app via APNS.' }),
    ),
    phoneNumber: t.Optional(
      t.String({ description: 'Required for enrollment. Phone number to be enrolled as MFA.' }),
    ),
    playIntegrityToken: t.Optional(
      t.String({
        description:
          'Android only. Used to assert application identity in place of a recaptcha token (or safety net token). A Play Integrity Token can be generated via the [PlayIntegrity API] (https://developer.android.com/google/play/integrity) with applying SHA256 to the `phone_number` field as the nonce.',
      }),
    ),
    recaptchaToken: t.Optional(t.String({ description: 'Web only. Recaptcha solution.' })),
    safetyNetToken: t.Optional(
      t.String({
        description:
          'Android only. Used to assert application identity in place of a recaptcha token. A SafetyNet Token can be generated via the [SafetyNet Android Attestation API](https://developer.android.com/training/safetynet/attestation.html), with the Base64 encoding of the `phone_number` field as the nonce.',
      }),
    ),
  },
  { description: 'App Verification info for a StartMfa request.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema = t.Object(
  {},
  { description: 'Mfa request info specific to TOTP auth for StartMfa.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema = t.Object(
  {
    idToken: t.Optional(t.String({ description: "Required. User's ID token." })),
    phoneEnrollmentInfo: t.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema),
    tenantId: t.Optional(
      t.String({
        description:
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      }),
    ),
    totpEnrollmentInfo: t.Optional(
      GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
    ),
  },
  { description: 'Sends MFA enrollment verification SMS for a user.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema = t.Object(
  {
    sessionInfo: t.Optional(
      t.String({ description: 'An opaque string that represents the enrollment session.' }),
    ),
  },
  { description: 'Phone Verification info for a StartMfa response.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema = t.Object(
  {
    finalizeEnrollmentTime: t.Optional(
      t.String({ description: 'The time by which the enrollment must finish.' }),
    ),
    hashingAlgorithm: t.Optional(
      t.String({ description: 'The hashing algorithm used to generate the verification code.' }),
    ),
    periodSec: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Duration in seconds at which the verification code will change.',
      }),
    ),
    sessionInfo: t.Optional(
      t.String({ description: 'An encoded string that represents the enrollment session.' }),
    ),
    sharedSecretKey: t.Optional(
      t.String({
        description:
          'A base 32 encoded string that represents the shared TOTP secret. The base 32 encoding is the one specified by [RFC4648#section-6](https://datatracker.ietf.org/doc/html/rfc4648#section-6). (This is the same as the base 32 encoding from [RFC3548#section-5](https://datatracker.ietf.org/doc/html/rfc3548#section-5).)',
      }),
    ),
    verificationCodeLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The length of the verification code that needs to be generated.',
      }),
    ),
  },
  { description: 'Mfa response info specific to TOTP auth for StartMfa.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema = t.Object(
  {
    phoneSessionInfo: t.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema),
    totpSessionInfo: t.Optional(
      GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema,
    ),
  },
  { description: 'StartMfaEnrollment response.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema = t.Object(
  {
    mfaEnrollmentId: t.Optional(
      t.String({
        description: "Required. MFA enrollment id from the user's list of current MFA enrollments.",
      }),
    ),
    mfaPendingCredential: t.Optional(
      t.String({ description: 'Required. Pending credential from first factor sign-in.' }),
    ),
    phoneSignInInfo: t.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema),
    tenantId: t.Optional(
      t.String({
        description:
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  { description: 'Starts multi-factor sign-in by sending the multi-factor auth challenge.' },
)

export const GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema = t.Object(
  { phoneResponseInfo: t.Optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema) },
  { description: 'StartMfaSignIn response.' },
)

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema = t.Object(
  {
    idToken: t.Optional(
      t.String({ description: 'Required. The GCIP ID token of the signed-in user' }),
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  {
    description:
      'Starts passkey enrollment for passkey as a first factor by returning the FIDO challenge.',
  },
)

export const GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema = t.Object(
  {
    credentialCreationOptions: t.Optional(
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema,
    ),
  },
  { description: 'StartPasskeyEnrollment response.' },
)

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema = t.Object(
  {
    sessionId: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. The developer can bind their own concept of a user session to this flow.',
      }),
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      }),
    ),
  },
  { description: 'Starts passkey sign-in by returning the FIDO challenge.' },
)

export const GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema = t.Object(
  {
    credentialRequestOptions: t.Optional(
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema,
    ),
  },
  { description: 'Response for StartPasskeySignIn.' },
)

export const GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema = t.Object(
  {
    idToken: t.Optional(t.String({ description: "Required. User's ID token." })),
    mfaEnrollmentId: t.Optional(
      t.String({ description: 'Required. MFA enrollment id from a current MFA enrollment.' }),
    ),
    tenantId: t.Optional(
      t.String({
        description:
          'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      }),
    ),
  },
  { description: 'Withdraws MFA.' },
)

export const GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema = t.Object(
  {
    idToken: t.Optional(
      t.String({ description: 'ID token updated to reflect removal of the second factor.' }),
    ),
    refreshToken: t.Optional(
      t.String({ description: 'Refresh token updated to reflect removal of the second factor.' }),
    ),
  },
  { description: 'Withdraws MultiFactorAuth response.' },
)

export const GoogleIamV1AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const GoogleIamV1AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const GoogleTypeExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(GoogleTypeExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const GoogleIamV1GetPolicyOptionsSchema = t.Object(
  {
    requestedPolicyVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export const GoogleIamV1GetIamPolicyRequestSchema = t.Object(
  { options: t.Optional(GoogleIamV1GetPolicyOptionsSchema) },
  { description: 'Request message for `GetIamPolicy` method.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(GoogleIamV1PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
