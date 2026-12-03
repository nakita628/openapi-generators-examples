import { t } from 'elysia'

export const GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ACCOUNT_DEFENDER_LABEL_UNSPECIFIED',
            'PROFILE_MATCH',
            'SUSPICIOUS_LOGIN_ACTIVITY',
            'SUSPICIOUS_ACCOUNT_CREATION',
            'RELATED_ACCOUNTS_NUMBER_HIGH',
          ],
          { default: undefined },
        ),
        { description: 'Labels for this request.' },
      ),
    ),
  },
  { description: 'Account defender risk assessment.' },
)

export const GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema = t.Object(
  {
    emailAddress: t.Optional(
      t.String({ description: 'Email address for which to trigger a verification request.' }),
    ),
    lastVerificationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of the last successful verification for the endpoint, if any.',
        readOnly: true,
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'Phone number for which to trigger a verification request. Should be given in E.164 format.',
      }),
    ),
    requestToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Token to provide to the client to trigger endpoint verification. It must be used within 15 minutes.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information about a verification endpoint that can be used for 2FA.' },
)

export const GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema = t.Object(
  {
    endpoints: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema, {
        description: 'Endpoints that can be used for identity verification.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Language code preference for the verification message, set as a IETF BCP 47 language code.',
      }),
    ),
    latestVerificationResult: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'RESULT_UNSPECIFIED',
          'SUCCESS_USER_VERIFIED',
          'ERROR_USER_NOT_VERIFIED',
          'ERROR_SITE_ONBOARDING_INCOMPLETE',
          'ERROR_RECIPIENT_NOT_ALLOWED',
          'ERROR_RECIPIENT_ABUSE_LIMIT_EXHAUSTED',
          'ERROR_CRITICAL_INTERNAL',
          'ERROR_CUSTOMER_QUOTA_EXHAUSTED',
          'ERROR_VERIFICATION_BYPASSED',
          'ERROR_VERDICT_MISMATCH',
        ],
        {
          description: 'Output only. Result of the latest account verification challenge.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    username: t.Optional(
      t.String({
        description:
          'Username of the account that is being verified. Deprecated. Customers should now provide the hashed account ID field in Event.',
      }),
    ),
  },
  { description: 'Information about account verification, used for identity verification.' },
)

export const GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema = t.Object(
  {
    allowAllPackageNames: t.Optional(
      t.Boolean({ description: 'If set to true, allowed_package_names are not enforced.' }),
    ),
    allowedPackageNames: t.Optional(
      t.Array(t.String(), {
        description:
          "Android package names of apps allowed to use the key. Example: 'com.companyname.appname'",
      }),
    ),
    supportNonGoogleAppStoreDistribution: t.Optional(
      t.Boolean({
        description:
          'Set to true for keys that are used in an Android application that is available for download in app stores in addition to the Google Play Store.',
      }),
    ),
  },
  { description: 'Settings specific to keys that can be used by Android apps.' },
)

export const GoogleCloudRecaptchaenterpriseV1TransactionEventSchema = t.Object(
  {
    eventTime: t.Optional(
      t.String({
        description:
          'Optional. Timestamp when this transaction event occurred; otherwise assumed to be the time of the API call.',
      }),
    ),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'TRANSACTION_EVENT_TYPE_UNSPECIFIED',
          'MERCHANT_APPROVE',
          'MERCHANT_DENY',
          'MANUAL_REVIEW',
          'AUTHORIZATION',
          'AUTHORIZATION_DECLINE',
          'PAYMENT_CAPTURE',
          'PAYMENT_CAPTURE_DECLINE',
          'CANCEL',
          'CHARGEBACK_INQUIRY',
          'CHARGEBACK_ALERT',
          'FRAUD_NOTIFICATION',
          'CHARGEBACK',
          'CHARGEBACK_REPRESENTMENT',
          'CHARGEBACK_REVERSE',
          'REFUND_REQUEST',
          'REFUND_DECLINE',
          'REFUND',
          'REFUND_REVERSE',
        ],
        { description: 'Optional. The type of this transaction event.', default: undefined },
      ),
    ),
    reason: t.Optional(
      t.String({
        description:
          'Optional. The reason or standardized code that corresponds with this transaction event, if one exists. For example, a CHARGEBACK event with code 6005.',
      }),
    ),
    value: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. The value that corresponds with this transaction event, if one exists. For example, a refund event where $5.00 was refunded. Currency is obtained from the original transaction data.',
      }),
    ),
  },
  { description: 'Describes an event in the lifecycle of a payment transaction.' },
)

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema = t.Object(
  {
    annotation: t.Optional(
      t.UnionEnum(
        [
          'ANNOTATION_UNSPECIFIED',
          'LEGITIMATE',
          'FRAUDULENT',
          'PASSWORD_CORRECT',
          'PASSWORD_INCORRECT',
        ],
        {
          description:
            'Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.',
          default: undefined,
        },
      ),
    ),
    hashedAccountId: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.',
      }),
    ),
    reasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'REASON_UNSPECIFIED',
            'CHARGEBACK',
            'CHARGEBACK_FRAUD',
            'CHARGEBACK_DISPUTE',
            'REFUND',
            'REFUND_FRAUD',
            'TRANSACTION_ACCEPTED',
            'TRANSACTION_DECLINED',
            'PAYMENT_HEURISTICS',
            'INITIATED_TWO_FACTOR',
            'PASSED_TWO_FACTOR',
            'FAILED_TWO_FACTOR',
            'CORRECT_PASSWORD',
            'INCORRECT_PASSWORD',
            'SOCIAL_SPAM',
          ],
          { default: undefined },
        ),
        {
          description:
            'Optional. Optional reasons for the annotation that will be assigned to the Event.',
        },
      ),
    ),
    transactionEvent: t.Optional(GoogleCloudRecaptchaenterpriseV1TransactionEventSchema),
  },
  { description: 'The request message to annotate an Assessment.' },
)

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema = t.Object(
  {},
  { description: 'Empty response for AnnotateAssessment.' },
)

export const GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema = t.Object(
  {
    address: t.Optional(
      t.Array(t.String(), {
        description:
          'The first lines of the address. The first line generally contains the street name and number, and further lines may include information such as an apartment number.',
      }),
    ),
    administrativeArea: t.Optional(
      t.String({
        description: 'The state, province, or otherwise administrative area of the address.',
      }),
    ),
    locality: t.Optional(t.String({ description: 'The town/city of the address.' })),
    postalCode: t.Optional(t.String({ description: 'The postal or ZIP code of the address.' })),
    recipient: t.Optional(
      t.String({
        description: 'The recipient name, potentially including information such as "care of".',
      }),
    ),
    regionCode: t.Optional(t.String({ description: 'The CLDR country/region of the address.' })),
  },
  { description: 'Structured address format for billing and shipping addresses.' },
)

export const GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema = t.Object(
  {
    avsResponseCode: t.Optional(
      t.String({
        description:
          'AVS response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
      }),
    ),
    cvvResponseCode: t.Optional(
      t.String({
        description:
          'CVV response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
      }),
    ),
    gatewayResponseCode: t.Optional(
      t.String({ description: 'Gateway response code describing the state of the transaction.' }),
    ),
    name: t.Optional(
      t.String({
        description: 'Name of the gateway service (for example, stripe, square, paypal).',
      }),
    ),
  },
  { description: 'Details about the transaction from the gateway.' },
)

export const GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema = t.Object(
  {
    merchantAccountId: t.Optional(
      t.String({
        description:
          'When a merchant is specified, its corresponding account_id. Necessary to populate marketplace-style transactions.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The full name of the item.' })),
    quantity: t.Optional(
      t.String({ description: 'The quantity of this item that is being purchased.' }),
    ),
    value: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value per item that the user is paying, in the transaction currency, after discounts.',
      }),
    ),
  },
  { description: 'Line items being purchased in this transaction.' },
)

export const GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'Unique account identifier for this user. If using account defender, this should match the hashed_account_id field. Otherwise, a unique and persistent identifier for this account.',
      }),
    ),
    creationMs: t.Optional(
      t.String({ description: "The epoch milliseconds of the user's account creation." }),
    ),
    email: t.Optional(t.String({ description: 'The email address of the user.' })),
    emailVerified: t.Optional(
      t.Boolean({
        description:
          'Whether the email has been verified to be accessible by the user (OTP or similar).',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({ description: 'The phone number of the user, with country code.' }),
    ),
    phoneVerified: t.Optional(
      t.Boolean({
        description:
          'Whether the phone number has been verified to be accessible by the user (OTP or similar).',
      }),
    ),
  },
  { description: "Details about a user's account involved in the transaction." },
)

export const GoogleCloudRecaptchaenterpriseV1TransactionDataSchema = t.Object(
  {
    billingAddress: t.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema),
    cardBin: t.Optional(
      t.String({
        description:
          'The Bank Identification Number - generally the first 6 or 8 digits of the card.',
      }),
    ),
    cardLastFour: t.Optional(t.String({ description: 'The last four digits of the card.' })),
    currencyCode: t.Optional(t.String({ description: 'The currency code in ISO-4217 format.' })),
    gatewayInfo: t.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema),
    items: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema, {
        description: 'Items purchased in this transaction.',
      }),
    ),
    merchants: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema, {
        description: 'Information about the user or users fulfilling the transaction.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        description:
          'The payment method for the transaction. The allowed values are: * credit-card * debit-card * gift-card * processor-{name} (If a third-party is used, for example, processor-paypal) * custom-{name} (If an alternative method is used, for example, custom-crypto)',
      }),
    ),
    shippingAddress: t.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema),
    shippingValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The value of shipping in the specified currency. 0 for free or no shipping.',
      }),
    ),
    transactionId: t.Optional(
      t.String({
        description:
          'Unique identifier for the transaction. This custom identifier can be used to reference this transaction in the future, for example, labeling a refund or chargeback event. Two attempts at the same transaction should use the same transaction id.',
      }),
    ),
    user: t.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema),
    value: t.Optional(
      t.Number({
        format: 'double',
        description: 'The decimal value of the transaction in the specified currency.',
      }),
    ),
  },
  {
    description:
      'Transaction data associated with a payment protected by reCAPTCHA Enterprise. All fields are optional.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1EventSchema = t.Object(
  {
    expectedAction: t.Optional(
      t.String({
        description:
          'Optional. The expected action for this type of event. This should be the same action provided at token generation time on client-side platforms already integrated with recaptcha enterprise.',
      }),
    ),
    express: t.Optional(
      t.Boolean({
        description:
          'Optional. Flag for a reCAPTCHA express request for an assessment without a token. If enabled, `site_key` must reference a SCORE key with WAF feature set to EXPRESS.',
      }),
    ),
    firewallPolicyEvaluation: t.Optional(
      t.Boolean({
        description:
          'Optional. Flag for enabling firewall policy config assessment. If this flag is enabled, the firewall policy will be evaluated and a suggested firewall action will be returned in the response.',
      }),
    ),
    hashedAccountId: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. Unique stable hashed user identifier for the request. The identifier must be hashed using hmac-sha256 with stable secret.',
      }),
    ),
    headers: t.Optional(
      t.Array(t.String(), { description: 'Optional. HTTP header information about the request.' }),
    ),
    ja3: t.Optional(
      t.String({ description: 'Optional. Optional JA3 fingerprint for SSL clients.' }),
    ),
    requestedUri: t.Optional(
      t.String({
        description: 'Optional. The URI resource the user requested that triggered an assessment.',
      }),
    ),
    siteKey: t.Optional(
      t.String({
        description:
          'Optional. The site key that was used to invoke reCAPTCHA Enterprise on your site and generate the token.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'Optional. The user response token provided by the reCAPTCHA Enterprise client-side integration on your site.',
      }),
    ),
    transactionData: t.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataSchema),
    userAgent: t.Optional(
      t.String({
        description:
          "Optional. The user agent present in the request from the user's device related to this event.",
      }),
    ),
    userIpAddress: t.Optional(
      t.String({
        description:
          "Optional. The IP address in the request from the user's device related to this event.",
      }),
    ),
    wafTokenAssessment: t.Optional(
      t.Boolean({
        description:
          'Optional. Flag for running WAF token assessment. If enabled, the token must be specified, and have been created by a WAF-enabled key.',
      }),
    ),
  },
  { description: 'The event being assessed.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema = t.Object(
  {},
  { description: 'An allow action continues processing a request unimpeded.' },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema = t.Object(
  {},
  {
    description:
      'A block action serves an HTTP error code a prevents the request from hitting the backend.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema = t.Object(
  {},
  {
    description:
      'A redirect action returns a 307 (temporary redirect) response, pointing the user to a ReCaptcha interstitial page to attach a token.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'The header key to set in the request to the backend server.' }),
    ),
    value: t.Optional(
      t.String({ description: 'The header value to set in the request to the backend server.' }),
    ),
  },
  {
    description:
      'A set header action sets a header and forwards the request to the backend. This can be used to trigger custom protection implemented on the backend.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description:
          'The address to redirect to. The target is a relative path in the current host. Example: "/blog/404.html".',
      }),
    ),
  },
  {
    description:
      'A substitute action transparently serves a different page than the one requested.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSchema = t.Object(
  {
    allow: t.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema),
    block: t.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema),
    redirect: t.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema),
    setHeader: t.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema),
    substitute: t.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema),
  },
  { description: 'An individual action. Each action represents what to do if a policy matches.' },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema = t.Object(
  {
    actions: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1FirewallActionSchema, {
        description:
          'The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.',
      }),
    ),
    condition: t.Optional(
      t.String({
        description:
          'A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name for the FirewallPolicy in the format "projects/{project}/firewallpolicies/{firewallpolicy}".',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          'The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.',
      }),
    ),
  },
  {
    description:
      'A FirewallPolicy represents a single matching pattern and resulting actions to take.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema = t.Object(
  {
    error: t.Optional(GoogleRpcStatusSchema),
    firewallPolicy: t.ReadonlyOptional(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema),
  },
  { description: 'Policy config assessment.' },
)

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema =
  t.Object(
    {
      trust: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Probability (0-1) of this transaction attempt being executed in a behaviorally trustworthy way.',
        }),
      ),
    },
    { description: 'Information about behavioral trust of the transaction.' },
  )

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema =
  t.Object(
    {
      risk: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Probability (0-1) of this transaction attempt being part of a card testing attack.',
        }),
      ),
    },
    {
      description:
        'Information about card testing fraud, where an adversary is testing fraudulently obtained cards or brute forcing their details.',
    },
  )

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema =
  t.Object(
    {
      risk: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Probability (0-1) of this transaction being executed with a stolen instrument.',
        }),
      ),
    },
    {
      description:
        'Information about stolen instrument fraud, where the user is not the legitimate owner of the instrument being used for the purchase.',
    },
  )

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema = t.Object(
  {
    behavioralTrustVerdict: t.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema,
    ),
    cardTestingVerdict: t.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema,
    ),
    stolenInstrumentVerdict: t.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema,
    ),
    transactionRisk: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Probability (0-1) of this transaction being fraudulent. Summarizes the combined risk of attack vectors below.',
      }),
    ),
  },
  { description: 'Assessment for Fraud Prevention.' },
)

export const GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema = t.Object(
  {
    encryptedLeakMatchPrefixes: t.ReadonlyOptional(
      t.Array(t.String({ format: 'byte' }), {
        description:
          'Output only. List of prefixes of the encrypted potential password leaks that matched the given parameters. They must be compared with the client-side decryption prefix of `reencrypted_user_credentials_hash`',
        readOnly: true,
      }),
    ),
    encryptedUserCredentialsHash: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. Encrypted Scrypt hash of the canonicalized username+password. It is re-encrypted by the server and returned through `reencrypted_user_credentials_hash`.',
      }),
    ),
    lookupHashPrefix: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Optional. Exactly 26-bit prefix of the SHA-256 hash of the canonicalized username. It is used to look up password leaks associated with that hash prefix.',
      }),
    ),
    reencryptedUserCredentialsHash: t.ReadonlyOptional(
      t.String({
        format: 'byte',
        description:
          'Output only. Corresponds to the re-encryption of the `encrypted_user_credentials_hash` field. It is used to match potential password leaks within `encrypted_leak_match_prefixes`.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Private password leak verification info.' },
)

export const GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema = t.Object(
  {
    extendedVerdictReasons: t.Optional(
      t.Array(t.String(), {
        description:
          'Extended verdict reasons to be used for experimentation only. The set of possible reasons is subject to change.',
      }),
    ),
    reasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CLASSIFICATION_REASON_UNSPECIFIED',
            'AUTOMATION',
            'UNEXPECTED_ENVIRONMENT',
            'TOO_MUCH_TRAFFIC',
            'UNEXPECTED_USAGE_PATTERNS',
            'LOW_CONFIDENCE_SCORE',
            'SUSPECTED_CARDING',
            'SUSPECTED_CHARGEBACK',
          ],
          { default: undefined },
        ),
        { description: 'Reasons contributing to the risk analysis verdict.' },
      ),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Legitimate event score from 0.0 to 1.0. (1.0 means very likely legitimate traffic while 0.0 means very likely non-legitimate traffic).',
      }),
    ),
  },
  { description: 'Risk analysis result for an event.' },
)

export const GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'Action name provided at token generation.' })),
    androidPackageName: t.Optional(
      t.String({
        description:
          'The name of the Android package with which the token was generated (Android keys only).',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'The timestamp corresponding to the generation of the token.' }),
    ),
    hostname: t.Optional(
      t.String({
        description: 'The hostname of the page on which the token was generated (Web keys only).',
      }),
    ),
    invalidReason: t.Optional(
      t.UnionEnum(
        [
          'INVALID_REASON_UNSPECIFIED',
          'UNKNOWN_INVALID_REASON',
          'MALFORMED',
          'EXPIRED',
          'DUPE',
          'MISSING',
          'BROWSER_ERROR',
        ],
        {
          description: 'Reason associated with the response when valid = false.',
          default: undefined,
        },
      ),
    ),
    iosBundleId: t.Optional(
      t.String({
        description: 'The ID of the iOS bundle with which the token was generated (iOS keys only).',
      }),
    ),
    valid: t.Optional(
      t.Boolean({
        description:
          'Whether the provided user response token is valid. When valid = false, the reason could be specified in invalid_reason or it could also be due to a user failing to solve a challenge or a sitekey mismatch (i.e the sitekey used to generate the token was different than the one specified in the assessment).',
      }),
    ),
  },
  { description: 'Properties of the provided event token.' },
)

export const GoogleCloudRecaptchaenterpriseV1AssessmentSchema = t.Object(
  {
    accountDefenderAssessment: t.Optional(
      GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema,
    ),
    accountVerification: t.Optional(GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema),
    event: t.Optional(GoogleCloudRecaptchaenterpriseV1EventSchema),
    firewallPolicyAssessment: t.Optional(
      GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema,
    ),
    fraudPreventionAssessment: t.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema,
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
        readOnly: true,
      }),
    ),
    privatePasswordLeakVerification: t.Optional(
      GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema,
    ),
    riskAnalysis: t.ReadonlyOptional(GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema),
    tokenProperties: t.ReadonlyOptional(GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema),
  },
  { description: 'A reCAPTCHA Enterprise assessment resource.' },
)

export const GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema = t.Object(
  {
    failedCount: t.Optional(
      t.String({
        description:
          'Count of submitted challenge solutions that were incorrect or otherwise deemed suspicious such that a subsequent challenge was triggered.',
      }),
    ),
    nocaptchaCount: t.Optional(
      t.String({
        description: 'Count of nocaptchas (successful verification without a challenge) issued.',
      }),
    ),
    pageloadCount: t.Optional(
      t.String({
        description:
          'Count of reCAPTCHA checkboxes or badges rendered. This is mostly equivalent to a count of pageloads for pages that include reCAPTCHA.',
      }),
    ),
    passedCount: t.Optional(
      t.String({
        description:
          'Count of nocaptchas (successful verification without a challenge) plus submitted challenge solutions that were correct and resulted in verification.',
      }),
    ),
  },
  { description: 'Metrics related to challenges.' },
)

export const GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema = t.Object(
  {
    allowAllBundleIds: t.Optional(
      t.Boolean({ description: 'If set to true, allowed_bundle_ids are not enforced.' }),
    ),
    allowedBundleIds: t.Optional(
      t.Array(t.String(), {
        description:
          "iOS bundle ids of apps allowed to use the key. Example: 'com.companyname.productname.appname'",
      }),
    ),
  },
  { description: 'Settings specific to keys that can be used by iOS apps.' },
)

export const GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema = t.Object(
  {
    testingChallenge: t.Optional(
      t.UnionEnum(['TESTING_CHALLENGE_UNSPECIFIED', 'NOCAPTCHA', 'UNSOLVABLE_CHALLENGE'], {
        description:
          'For challenge-based keys only (CHECKBOX, INVISIBLE), all challenge requests for this site will return nocaptcha if NOCAPTCHA, or an unsolvable challenge if CHALLENGE.',
        default: undefined,
      }),
    ),
    testingScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          'All assessments for this Key will return this score. Must be between 0 (likely not legitimate) and 1 (likely legitimate) inclusive.',
      }),
    ),
  },
  { description: 'Options for user acceptance testing.' },
)

export const GoogleCloudRecaptchaenterpriseV1WafSettingsSchema = t.Object(
  {
    wafFeature: t.Optional(
      t.UnionEnum(
        ['WAF_FEATURE_UNSPECIFIED', 'CHALLENGE_PAGE', 'SESSION_TOKEN', 'ACTION_TOKEN', 'EXPRESS'],
        {
          description: 'Required. The WAF feature for which this key is enabled.',
          default: undefined,
        },
      ),
    ),
    wafService: t.Optional(
      t.UnionEnum(['WAF_SERVICE_UNSPECIFIED', 'CA', 'FASTLY'], {
        description: 'Required. The WAF service that uses this key.',
        default: undefined,
      }),
    ),
  },
  { description: 'Settings specific to keys that can be used for WAF (Web Application Firewall).' },
)

export const GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema = t.Object(
  {
    allowAllDomains: t.Optional(
      t.Boolean({ description: 'If set to true, it means allowed_domains will not be enforced.' }),
    ),
    allowAmpTraffic: t.Optional(
      t.Boolean({
        description:
          'If set to true, the key can be used on AMP (Accelerated Mobile Pages) websites. This is supported only for the SCORE integration type.',
      }),
    ),
    allowedDomains: t.Optional(
      t.Array(t.String(), {
        description:
          "Domains or subdomains of websites allowed to use the key. All subdomains of an allowed domain are automatically allowed. A valid domain requires a host and must not include any path, port, query or fragment. Examples: 'example.com' or 'subdomain.example.com'",
      }),
    ),
    challengeSecurityPreference: t.Optional(
      t.UnionEnum(
        ['CHALLENGE_SECURITY_PREFERENCE_UNSPECIFIED', 'USABILITY', 'BALANCE', 'SECURITY'],
        {
          description:
            'Settings for the frequency and difficulty at which this key triggers captcha challenges. This should only be specified for IntegrationTypes CHECKBOX and INVISIBLE.',
          default: undefined,
        },
      ),
    ),
    integrationType: t.Optional(
      t.UnionEnum(['INTEGRATION_TYPE_UNSPECIFIED', 'SCORE', 'CHECKBOX', 'INVISIBLE'], {
        description: 'Required. Describes how this key is integrated with the website.',
        default: undefined,
      }),
    ),
  },
  { description: 'Settings specific to keys that can be used by websites.' },
)

export const GoogleCloudRecaptchaenterpriseV1KeySchema = t.Object(
  {
    androidSettings: t.Optional(GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp corresponding to the creation of this key.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Human-readable display name of this key. Modifiable by user.' }),
    ),
    iosSettings: t.Optional(GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'See Creating and managing labels.' }),
    ),
    name: t.Optional(
      t.String({
        description: 'The resource name for the Key in the format "projects/{project}/keys/{key}".',
      }),
    ),
    testingOptions: t.Optional(GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema),
    wafSettings: t.Optional(GoogleCloudRecaptchaenterpriseV1WafSettingsSchema),
    webSettings: t.Optional(GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema),
  },
  {
    description:
      'A key used to identify and configure applications (web and/or mobile) that use reCAPTCHA Enterprise.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema = t.Object(
  {
    firewallPolicies: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema, {
        description: 'Policy details.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results. It is set to empty if no policies remain in results.',
      }),
    ),
  },
  { description: 'Response to request to list firewall policies belonging to a key.' },
)

export const GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema = t.Object(
  {
    keys: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1KeySchema, { description: 'Key details.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results. It is set to empty if no keys remain in results.',
      }),
    ),
  },
  { description: 'Response to request to list keys in a project.' },
)

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema = t.Object(
  {
    hashedAccountId: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The unique stable hashed user identifier of the member. The identifier corresponds to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name for this membership in the format `projects/{project}/relatedaccountgroups/{relatedaccountgroup}/memberships/{membership}`.',
      }),
    ),
  },
  { description: 'A membership in a group of related accounts.' },
)

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema =
  t.Object(
    {
      nextPageToken: t.Optional(
        t.String({
          description:
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        }),
      ),
      relatedAccountGroupMemberships: t.Optional(
        t.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema, {
          description: 'The memberships listed by the query.',
        }),
      ),
    },
    { description: 'The response to a `ListRelatedAccountGroupMemberships` call.' },
  )

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name for the related account group in the format `projects/{project}/relatedaccountgroups/{related_account_group}`.',
      }),
    ),
  },
  { description: 'A group of related accounts.' },
)

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    relatedAccountGroups: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema, {
        description: 'The groups of related accounts listed by the query.',
      }),
    ),
  },
  { description: 'The response to a `ListRelatedAccountGroups` call.' },
)

export const GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema = t.Object(
  {
    scoreBuckets: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map key is score value multiplied by 100. The scores are discrete values between [0, 1]. The maximum number of buckets is on order of a few dozen, but typically much lower (ie. 10).',
      }),
    ),
  },
  { description: 'Score distribution.' },
)

export const GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema = t.Object(
  {
    actionMetrics: t.Optional(
      t.Record(t.String(), GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema, {
        description:
          'Action-based metrics. The map key is the action name which specified by the site owners at time of the "execute" client-side call.',
      }),
    ),
    overallMetrics: t.Optional(GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema),
  },
  { description: 'Metrics related to scoring.' },
)

export const GoogleCloudRecaptchaenterpriseV1MetricsSchema = t.Object(
  {
    challengeMetrics: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema, {
        description:
          'Metrics will be continuous and in order by dates, and in the granularity of day. Only challenge-based keys (CHECKBOX, INVISIBLE), will have challenge-based data.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the metrics, in the format "projects/{project}/keys/{key}/metrics".',
        readOnly: true,
      }),
    ),
    scoreMetrics: t.Optional(
      t.Array(GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema, {
        description:
          'Metrics will be continuous and in order by dates, and in the granularity of day. All Key types should have score-based data.',
      }),
    ),
    startTime: t.Optional(
      t.String({ description: 'Inclusive start time aligned to a day (UTC).' }),
    ),
  },
  { description: 'Metrics for a single Key.' },
)

export const GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema = t.Object(
  {
    skipBillingCheck: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.',
      }),
    ),
  },
  { description: 'The migrate key request message.' },
)

export const GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema = t.Object(
  {
    legacySecretKey: t.Optional(
      t.String({
        description:
          'The secret key (also known as shared secret) authorizes communication between your application backend and the reCAPTCHA Enterprise server to create an assessment. The secret key needs to be kept safe for security purposes.',
      }),
    ),
  },
  {
    description:
      'Secret key is used only in legacy reCAPTCHA. It must be used in a 3rd party integration with legacy reCAPTCHA.',
  },
)

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema =
  t.Object(
    {
      hashedAccountId: t.Optional(
        t.String({
          format: 'byte',
          description:
            'Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
        }),
      ),
      pageSize: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.',
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description:
            'Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.',
        }),
      ),
    },
    { description: 'The request message to search related account group memberships.' },
  )

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema =
  t.Object(
    {
      nextPageToken: t.Optional(
        t.String({
          description:
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        }),
      ),
      relatedAccountGroupMemberships: t.Optional(
        t.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema, {
          description: 'The queried memberships.',
        }),
      ),
    },
    { description: 'The response to a `SearchRelatedAccountGroupMemberships` call.' },
  )

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
