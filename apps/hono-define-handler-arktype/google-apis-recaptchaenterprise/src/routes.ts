import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema = type({
  'labels?': type(
    "'ACCOUNT_DEFENDER_LABEL_UNSPECIFIED' | 'PROFILE_MATCH' | 'SUSPICIOUS_LOGIN_ACTIVITY' | 'SUSPICIOUS_ACCOUNT_CREATION' | 'RELATED_ACCOUNTS_NUMBER_HIGH'",
  )
    .array()
    .describe('Labels for this request.'),
}).describe('Account defender risk assessment.')

export type GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessment =
  typeof GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema.infer

export const GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema = type({
  'emailAddress?': type('string').describe(
    'Email address for which to trigger a verification request.',
  ),
  'lastVerificationTime?': type('string').describe(
    'Output only. Timestamp of the last successful verification for the endpoint, if any.',
  ),
  'phoneNumber?': type('string').describe(
    'Phone number for which to trigger a verification request. Should be given in E.164 format.',
  ),
  'requestToken?': type('string').describe(
    'Output only. Token to provide to the client to trigger endpoint verification. It must be used within 15 minutes.',
  ),
}).describe('Information about a verification endpoint that can be used for 2FA.')

export type GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfo =
  typeof GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema.infer

export const GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema = type({
  'endpoints?': type(GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema)
    .array()
    .describe('Endpoints that can be used for identity verification.'),
  'languageCode?': type('string').describe(
    'Language code preference for the verification message, set as a IETF BCP 47 language code.',
  ),
  'latestVerificationResult?': type(
    "'RESULT_UNSPECIFIED' | 'SUCCESS_USER_VERIFIED' | 'ERROR_USER_NOT_VERIFIED' | 'ERROR_SITE_ONBOARDING_INCOMPLETE' | 'ERROR_RECIPIENT_NOT_ALLOWED' | 'ERROR_RECIPIENT_ABUSE_LIMIT_EXHAUSTED' | 'ERROR_CRITICAL_INTERNAL' | 'ERROR_CUSTOMER_QUOTA_EXHAUSTED' | 'ERROR_VERIFICATION_BYPASSED' | 'ERROR_VERDICT_MISMATCH'",
  ).describe('Output only. Result of the latest account verification challenge.'),
  'username?': type('string').describe(
    'Username of the account that is being verified. Deprecated. Customers should now provide the hashed account ID field in Event.',
  ),
}).describe('Information about account verification, used for identity verification.')

export type GoogleCloudRecaptchaenterpriseV1AccountVerificationInfo =
  typeof GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema.infer

export const GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema = type({
  'allowAllPackageNames?': type('boolean').describe(
    'If set to true, allowed_package_names are not enforced.',
  ),
  'allowedPackageNames?': type('string[]').describe(
    "Android package names of apps allowed to use the key. Example: 'com.companyname.appname'",
  ),
  'supportNonGoogleAppStoreDistribution?': type('boolean').describe(
    'Set to true for keys that are used in an Android application that is available for download in app stores in addition to the Google Play Store.',
  ),
}).describe('Settings specific to keys that can be used by Android apps.')

export type GoogleCloudRecaptchaenterpriseV1AndroidKeySettings =
  typeof GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TransactionEventSchema = type({
  'eventTime?': type('string').describe(
    'Optional. Timestamp when this transaction event occurred; otherwise assumed to be the time of the API call.',
  ),
  'eventType?': type
    .enumerated(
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
    )
    .describe('Optional. The type of this transaction event.'),
  'reason?': type('string').describe(
    'Optional. The reason or standardized code that corresponds with this transaction event, if one exists. For example, a CHARGEBACK event with code 6005.',
  ),
  'value?': type('number').describe(
    'Optional. The value that corresponds with this transaction event, if one exists. For example, a refund event where $5.00 was refunded. Currency is obtained from the original transaction data.',
  ),
}).describe('Describes an event in the lifecycle of a payment transaction.')

export type GoogleCloudRecaptchaenterpriseV1TransactionEvent =
  typeof GoogleCloudRecaptchaenterpriseV1TransactionEventSchema.infer

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema = type({
  'annotation?': type(
    "'ANNOTATION_UNSPECIFIED' | 'LEGITIMATE' | 'FRAUDULENT' | 'PASSWORD_CORRECT' | 'PASSWORD_INCORRECT'",
  ).describe(
    'Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.',
  ),
  'hashedAccountId?': type('string').describe(
    'Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.',
  ),
  'reasons?': type(
    "'REASON_UNSPECIFIED' | 'CHARGEBACK' | 'CHARGEBACK_FRAUD' | 'CHARGEBACK_DISPUTE' | 'REFUND' | 'REFUND_FRAUD' | 'TRANSACTION_ACCEPTED' | 'TRANSACTION_DECLINED' | 'PAYMENT_HEURISTICS' | 'INITIATED_TWO_FACTOR' | 'PASSED_TWO_FACTOR' | 'FAILED_TWO_FACTOR' | 'CORRECT_PASSWORD' | 'INCORRECT_PASSWORD' | 'SOCIAL_SPAM'",
  )
    .array()
    .describe('Optional. Optional reasons for the annotation that will be assigned to the Event.'),
  'transactionEvent?': GoogleCloudRecaptchaenterpriseV1TransactionEventSchema.describe(
    'Optional. If the assessment is part of a payment transaction, provide details on payment lifecycle events that occur in the transaction.',
  ),
}).describe('The request message to annotate an Assessment.')

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequest =
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema.infer

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema = type({}).describe(
  'Empty response for AnnotateAssessment.',
)

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponse =
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema = type({
  'address?': type('string[]').describe(
    'The first lines of the address. The first line generally contains the street name and number, and further lines may include information such as an apartment number.',
  ),
  'administrativeArea?': type('string').describe(
    'The state, province, or otherwise administrative area of the address.',
  ),
  'locality?': type('string').describe('The town/city of the address.'),
  'postalCode?': type('string').describe('The postal or ZIP code of the address.'),
  'recipient?': type('string').describe(
    'The recipient name, potentially including information such as "care of".',
  ),
  'regionCode?': type('string').describe('The CLDR country/region of the address.'),
}).describe('Structured address format for billing and shipping addresses.')

export type GoogleCloudRecaptchaenterpriseV1TransactionDataAddress =
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema = type({
  'avsResponseCode?': type('string').describe(
    'AVS response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
  ),
  'cvvResponseCode?': type('string').describe(
    'CVV response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
  ),
  'gatewayResponseCode?': type('string').describe(
    'Gateway response code describing the state of the transaction.',
  ),
  'name?': type('string').describe(
    'Name of the gateway service (for example, stripe, square, paypal).',
  ),
}).describe('Details about the transaction from the gateway.')

export type GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfo =
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema = type({
  'merchantAccountId?': type('string').describe(
    'When a merchant is specified, its corresponding account_id. Necessary to populate marketplace-style transactions.',
  ),
  'name?': type('string').describe('The full name of the item.'),
  'quantity?': type('string').describe('The quantity of this item that is being purchased.'),
  'value?': type('number').describe(
    'The value per item that the user is paying, in the transaction currency, after discounts.',
  ),
}).describe('Line items being purchased in this transaction.')

export type GoogleCloudRecaptchaenterpriseV1TransactionDataItem =
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema = type({
  'accountId?': type('string').describe(
    'Unique account identifier for this user. If using account defender, this should match the hashed_account_id field. Otherwise, a unique and persistent identifier for this account.',
  ),
  'creationMs?': type('string').describe("The epoch milliseconds of the user's account creation."),
  'email?': type('string').describe('The email address of the user.'),
  'emailVerified?': type('boolean').describe(
    'Whether the email has been verified to be accessible by the user (OTP or similar).',
  ),
  'phoneNumber?': type('string').describe('The phone number of the user, with country code.'),
  'phoneVerified?': type('boolean').describe(
    'Whether the phone number has been verified to be accessible by the user (OTP or similar).',
  ),
}).describe("Details about a user's account involved in the transaction.")

export type GoogleCloudRecaptchaenterpriseV1TransactionDataUser =
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TransactionDataSchema = type({
  'billingAddress?': GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema.describe(
    'Address associated with the payment method when applicable.',
  ),
  'cardBin?': type('string').describe(
    'The Bank Identification Number - generally the first 6 or 8 digits of the card.',
  ),
  'cardLastFour?': type('string').describe('The last four digits of the card.'),
  'currencyCode?': type('string').describe('The currency code in ISO-4217 format.'),
  'gatewayInfo?': GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema.describe(
    "Information about the payment gateway's response to the transaction.",
  ),
  'items?': type(GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema)
    .array()
    .describe('Items purchased in this transaction.'),
  'merchants?': type(GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema)
    .array()
    .describe('Information about the user or users fulfilling the transaction.'),
  'paymentMethod?': type('string').describe(
    'The payment method for the transaction. The allowed values are: * credit-card * debit-card * gift-card * processor-{name} (If a third-party is used, for example, processor-paypal) * custom-{name} (If an alternative method is used, for example, custom-crypto)',
  ),
  'shippingAddress?': GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema.describe(
    'Destination address if this transaction involves shipping a physical item.',
  ),
  'shippingValue?': type('number').describe(
    'The value of shipping in the specified currency. 0 for free or no shipping.',
  ),
  'transactionId?': type('string').describe(
    'Unique identifier for the transaction. This custom identifier can be used to reference this transaction in the future, for example, labeling a refund or chargeback event. Two attempts at the same transaction should use the same transaction id.',
  ),
  'user?': GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema.describe(
    'Information about the user paying/initiating the transaction.',
  ),
  'value?': type('number').describe(
    'The decimal value of the transaction in the specified currency.',
  ),
}).describe(
  'Transaction data associated with a payment protected by reCAPTCHA Enterprise. All fields are optional.',
)

export type GoogleCloudRecaptchaenterpriseV1TransactionData =
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataSchema.infer

export const GoogleCloudRecaptchaenterpriseV1EventSchema = type({
  'expectedAction?': type('string').describe(
    'Optional. The expected action for this type of event. This should be the same action provided at token generation time on client-side platforms already integrated with recaptcha enterprise.',
  ),
  'express?': type('boolean').describe(
    'Optional. Flag for a reCAPTCHA express request for an assessment without a token. If enabled, `site_key` must reference a SCORE key with WAF feature set to EXPRESS.',
  ),
  'firewallPolicyEvaluation?': type('boolean').describe(
    'Optional. Flag for enabling firewall policy config assessment. If this flag is enabled, the firewall policy will be evaluated and a suggested firewall action will be returned in the response.',
  ),
  'hashedAccountId?': type('string').describe(
    'Optional. Unique stable hashed user identifier for the request. The identifier must be hashed using hmac-sha256 with stable secret.',
  ),
  'headers?': type('string[]').describe('Optional. HTTP header information about the request.'),
  'ja3?': type('string').describe('Optional. Optional JA3 fingerprint for SSL clients.'),
  'requestedUri?': type('string').describe(
    'Optional. The URI resource the user requested that triggered an assessment.',
  ),
  'siteKey?': type('string').describe(
    'Optional. The site key that was used to invoke reCAPTCHA Enterprise on your site and generate the token.',
  ),
  'token?': type('string').describe(
    'Optional. The user response token provided by the reCAPTCHA Enterprise client-side integration on your site.',
  ),
  'transactionData?': GoogleCloudRecaptchaenterpriseV1TransactionDataSchema.describe(
    'Optional. Data describing a payment transaction to be assessed. Sending this data enables reCAPTCHA Enterprise Fraud Prevention and the FraudPreventionAssessment component in the response.',
  ),
  'userAgent?': type('string').describe(
    "Optional. The user agent present in the request from the user's device related to this event.",
  ),
  'userIpAddress?': type('string').describe(
    "Optional. The IP address in the request from the user's device related to this event.",
  ),
  'wafTokenAssessment?': type('boolean').describe(
    'Optional. Flag for running WAF token assessment. If enabled, the token must be specified, and have been created by a WAF-enabled key.',
  ),
}).describe('The event being assessed.')

export type GoogleCloudRecaptchaenterpriseV1Event =
  typeof GoogleCloudRecaptchaenterpriseV1EventSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema = type({}).describe(
  'An allow action continues processing a request unimpeded.',
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionAllowAction =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema = type({}).describe(
  'A block action serves an HTTP error code a prevents the request from hitting the backend.',
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionBlockAction =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema = type({}).describe(
  'A redirect action returns a 307 (temporary redirect) response, pointing the user to a ReCaptcha interstitial page to attach a token.',
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectAction =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema = type({
  'key?': type('string').describe('The header key to set in the request to the backend server.'),
  'value?': type('string').describe(
    'The header value to set in the request to the backend server.',
  ),
}).describe(
  'A set header action sets a header and forwards the request to the backend. This can be used to trigger custom protection implemented on the backend.',
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderAction =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema = type({
  'path?': type('string').describe(
    'The address to redirect to. The target is a relative path in the current host. Example: "/blog/404.html".',
  ),
}).describe('A substitute action transparently serves a different page than the one requested.')

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteAction =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSchema = type({
  'allow?': GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema.describe(
    'The user request did not match any policy and should be allowed access to the requested resource.',
  ),
  'block?': GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema.describe(
    'This action will deny access to a given page. The user will get an HTTP error code.',
  ),
  'redirect?': GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema.describe(
    'This action will redirect the request to a ReCaptcha interstitial to attach a token.',
  ),
  'setHeader?': GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema.describe(
    'This action will set a custom header but allow the request to continue to the customer backend.',
  ),
  'substitute?': GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema.describe(
    'This action will transparently serve a different page to an offending user.',
  ),
}).describe('An individual action. Each action represents what to do if a policy matches.')

export type GoogleCloudRecaptchaenterpriseV1FirewallAction =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema = type({
  'actions?': type(GoogleCloudRecaptchaenterpriseV1FirewallActionSchema)
    .array()
    .describe(
      'The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.',
    ),
  'condition?': type('string').describe(
    'A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.',
  ),
  'description?': type('string').describe(
    'A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.',
  ),
  'name?': type('string').describe(
    'The resource name for the FirewallPolicy in the format "projects/{project}/firewallpolicies/{firewallpolicy}".',
  ),
  'path?': type('string').describe(
    'The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.',
  ),
}).describe('A FirewallPolicy represents a single matching pattern and resulting actions to take.')

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicy =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema.infer

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema = type({
  'error?': GoogleRpcStatusSchema.describe(
    'If the processing of a policy config fails, an error will be populated and the firewall_policy will be left empty.',
  ),
  'firewallPolicy?': GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema.describe(
    'Output only. The policy that matched the request. If more than one policy may match, this is the first match. If no policy matches the incoming request, the policy field will be left empty.',
  ),
}).describe('Policy config assessment.')

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessment =
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema =
  type({
    'trust?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'Probability (0-1) of this transaction attempt being executed in a behaviorally trustworthy way.',
      ),
  }).describe('Information about behavioral trust of the transaction.')

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdict =
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema =
  type({
    'risk?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'Probability (0-1) of this transaction attempt being part of a card testing attack.',
      ),
  }).describe(
    'Information about card testing fraud, where an adversary is testing fraudulently obtained cards or brute forcing their details.',
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdict =
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema =
  type({
    'risk?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Probability (0-1) of this transaction being executed with a stolen instrument.'),
  }).describe(
    'Information about stolen instrument fraud, where the user is not the legitimate owner of the instrument being used for the purchase.',
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdict =
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema.infer

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema = type({
  'behavioralTrustVerdict?':
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema.describe(
      'Assessment of this transaction for behavioral trust.',
    ),
  'cardTestingVerdict?':
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema.describe(
      'Assessment of this transaction for risk of being part of a card testing attack.',
    ),
  'stolenInstrumentVerdict?':
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema.describe(
      'Assessment of this transaction for risk of a stolen instrument.',
    ),
  'transactionRisk?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Probability (0-1) of this transaction being fraudulent. Summarizes the combined risk of attack vectors below.',
    ),
}).describe('Assessment for Fraud Prevention.')

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessment =
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema.infer

export const GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema = type({
  'encryptedLeakMatchPrefixes?': type('string[]').describe(
    'Output only. List of prefixes of the encrypted potential password leaks that matched the given parameters. They must be compared with the client-side decryption prefix of `reencrypted_user_credentials_hash`',
  ),
  'encryptedUserCredentialsHash?': type('string').describe(
    'Optional. Encrypted Scrypt hash of the canonicalized username+password. It is re-encrypted by the server and returned through `reencrypted_user_credentials_hash`.',
  ),
  'lookupHashPrefix?': type('string').describe(
    'Optional. Exactly 26-bit prefix of the SHA-256 hash of the canonicalized username. It is used to look up password leaks associated with that hash prefix.',
  ),
  'reencryptedUserCredentialsHash?': type('string').describe(
    'Output only. Corresponds to the re-encryption of the `encrypted_user_credentials_hash` field. It is used to match potential password leaks within `encrypted_leak_match_prefixes`.',
  ),
}).describe('Private password leak verification info.')

export type GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerification =
  typeof GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema.infer

export const GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema = type({
  'extendedVerdictReasons?': type('string[]').describe(
    'Extended verdict reasons to be used for experimentation only. The set of possible reasons is subject to change.',
  ),
  'reasons?': type(
    "'CLASSIFICATION_REASON_UNSPECIFIED' | 'AUTOMATION' | 'UNEXPECTED_ENVIRONMENT' | 'TOO_MUCH_TRAFFIC' | 'UNEXPECTED_USAGE_PATTERNS' | 'LOW_CONFIDENCE_SCORE' | 'SUSPECTED_CARDING' | 'SUSPECTED_CHARGEBACK'",
  )
    .array()
    .describe('Reasons contributing to the risk analysis verdict.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Legitimate event score from 0.0 to 1.0. (1.0 means very likely legitimate traffic while 0.0 means very likely non-legitimate traffic).',
    ),
}).describe('Risk analysis result for an event.')

export type GoogleCloudRecaptchaenterpriseV1RiskAnalysis =
  typeof GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema = type({
  'action?': type('string').describe('Action name provided at token generation.'),
  'androidPackageName?': type('string').describe(
    'The name of the Android package with which the token was generated (Android keys only).',
  ),
  'createTime?': type('string').describe(
    'The timestamp corresponding to the generation of the token.',
  ),
  'hostname?': type('string').describe(
    'The hostname of the page on which the token was generated (Web keys only).',
  ),
  'invalidReason?': type(
    "'INVALID_REASON_UNSPECIFIED' | 'UNKNOWN_INVALID_REASON' | 'MALFORMED' | 'EXPIRED' | 'DUPE' | 'MISSING' | 'BROWSER_ERROR'",
  ).describe('Reason associated with the response when valid = false.'),
  'iosBundleId?': type('string').describe(
    'The ID of the iOS bundle with which the token was generated (iOS keys only).',
  ),
  'valid?': type('boolean').describe(
    'Whether the provided user response token is valid. When valid = false, the reason could be specified in invalid_reason or it could also be due to a user failing to solve a challenge or a sitekey mismatch (i.e the sitekey used to generate the token was different than the one specified in the assessment).',
  ),
}).describe('Properties of the provided event token.')

export type GoogleCloudRecaptchaenterpriseV1TokenProperties =
  typeof GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema.infer

export const GoogleCloudRecaptchaenterpriseV1AssessmentSchema = type({
  'accountDefenderAssessment?':
    GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema.describe(
      'Assessment returned by account defender when a hashed_account_id is provided.',
    ),
  'accountVerification?': GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema.describe(
    'Account verification information for identity verification. The assessment event must include a token and site key to use this feature.',
  ),
  'event?': GoogleCloudRecaptchaenterpriseV1EventSchema.describe('The event being assessed.'),
  'firewallPolicyAssessment?':
    GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema.describe(
      'Assessment returned when firewall policies belonging to the project are evaluated using the field firewall_policy_evaluation.',
    ),
  'fraudPreventionAssessment?':
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema.describe(
      'Assessment returned by Fraud Prevention when TransactionData is provided.',
    ),
  'name?': type('string').describe(
    'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
  ),
  'privatePasswordLeakVerification?':
    GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema.describe(
      'The private password leak verification field contains the parameters that are used to to check for leaks privately without sharing user credentials.',
    ),
  'riskAnalysis?': GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema.describe(
    'Output only. The risk analysis result for the event being assessed.',
  ),
  'tokenProperties?': GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema.describe(
    'Output only. Properties of the provided event token.',
  ),
}).describe('A reCAPTCHA Enterprise assessment resource.')

export type GoogleCloudRecaptchaenterpriseV1Assessment =
  typeof GoogleCloudRecaptchaenterpriseV1AssessmentSchema.infer

export const GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema = type({
  'failedCount?': type('string').describe(
    'Count of submitted challenge solutions that were incorrect or otherwise deemed suspicious such that a subsequent challenge was triggered.',
  ),
  'nocaptchaCount?': type('string').describe(
    'Count of nocaptchas (successful verification without a challenge) issued.',
  ),
  'pageloadCount?': type('string').describe(
    'Count of reCAPTCHA checkboxes or badges rendered. This is mostly equivalent to a count of pageloads for pages that include reCAPTCHA.',
  ),
  'passedCount?': type('string').describe(
    'Count of nocaptchas (successful verification without a challenge) plus submitted challenge solutions that were correct and resulted in verification.',
  ),
}).describe('Metrics related to challenges.')

export type GoogleCloudRecaptchaenterpriseV1ChallengeMetrics =
  typeof GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema = type({
  'allowAllBundleIds?': type('boolean').describe(
    'If set to true, allowed_bundle_ids are not enforced.',
  ),
  'allowedBundleIds?': type('string[]').describe(
    "iOS bundle ids of apps allowed to use the key. Example: 'com.companyname.productname.appname'",
  ),
}).describe('Settings specific to keys that can be used by iOS apps.')

export type GoogleCloudRecaptchaenterpriseV1IOSKeySettings =
  typeof GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema = type({
  'testingChallenge?': type(
    "'TESTING_CHALLENGE_UNSPECIFIED' | 'NOCAPTCHA' | 'UNSOLVABLE_CHALLENGE'",
  ).describe(
    'For challenge-based keys only (CHECKBOX, INVISIBLE), all challenge requests for this site will return nocaptcha if NOCAPTCHA, or an unsolvable challenge if CHALLENGE.',
  ),
  'testingScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'All assessments for this Key will return this score. Must be between 0 (likely not legitimate) and 1 (likely legitimate) inclusive.',
    ),
}).describe('Options for user acceptance testing.')

export type GoogleCloudRecaptchaenterpriseV1TestingOptions =
  typeof GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1WafSettingsSchema = type({
  'wafFeature?': type(
    "'WAF_FEATURE_UNSPECIFIED' | 'CHALLENGE_PAGE' | 'SESSION_TOKEN' | 'ACTION_TOKEN' | 'EXPRESS'",
  ).describe('Required. The WAF feature for which this key is enabled.'),
  'wafService?': type("'WAF_SERVICE_UNSPECIFIED' | 'CA' | 'FASTLY'").describe(
    'Required. The WAF service that uses this key.',
  ),
}).describe('Settings specific to keys that can be used for WAF (Web Application Firewall).')

export type GoogleCloudRecaptchaenterpriseV1WafSettings =
  typeof GoogleCloudRecaptchaenterpriseV1WafSettingsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema = type({
  'allowAllDomains?': type('boolean').describe(
    'If set to true, it means allowed_domains will not be enforced.',
  ),
  'allowAmpTraffic?': type('boolean').describe(
    'If set to true, the key can be used on AMP (Accelerated Mobile Pages) websites. This is supported only for the SCORE integration type.',
  ),
  'allowedDomains?': type('string[]').describe(
    "Domains or subdomains of websites allowed to use the key. All subdomains of an allowed domain are automatically allowed. A valid domain requires a host and must not include any path, port, query or fragment. Examples: 'example.com' or 'subdomain.example.com'",
  ),
  'challengeSecurityPreference?': type(
    "'CHALLENGE_SECURITY_PREFERENCE_UNSPECIFIED' | 'USABILITY' | 'BALANCE' | 'SECURITY'",
  ).describe(
    'Settings for the frequency and difficulty at which this key triggers captcha challenges. This should only be specified for IntegrationTypes CHECKBOX and INVISIBLE.',
  ),
  'integrationType?': type(
    "'INTEGRATION_TYPE_UNSPECIFIED' | 'SCORE' | 'CHECKBOX' | 'INVISIBLE'",
  ).describe('Required. Describes how this key is integrated with the website.'),
}).describe('Settings specific to keys that can be used by websites.')

export type GoogleCloudRecaptchaenterpriseV1WebKeySettings =
  typeof GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1KeySchema = type({
  'androidSettings?': GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema.describe(
    'Settings for keys that can be used by Android apps.',
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp corresponding to the creation of this key.',
  ),
  'displayName?': type('string').describe(
    'Human-readable display name of this key. Modifiable by user.',
  ),
  'iosSettings?': GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema.describe(
    'Settings for keys that can be used by iOS apps.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('See Creating and managing labels.'),
  'name?': type('string').describe(
    'The resource name for the Key in the format "projects/{project}/keys/{key}".',
  ),
  'testingOptions?': GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema.describe(
    'Options for user acceptance testing.',
  ),
  'wafSettings?': GoogleCloudRecaptchaenterpriseV1WafSettingsSchema.describe('Settings for WAF'),
  'webSettings?': GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema.describe(
    'Settings for keys that can be used by websites.',
  ),
}).describe(
  'A key used to identify and configure applications (web and/or mobile) that use reCAPTCHA Enterprise.',
)

export type GoogleCloudRecaptchaenterpriseV1Key =
  typeof GoogleCloudRecaptchaenterpriseV1KeySchema.infer

export const GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema = type({
  'firewallPolicies?': type(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema)
    .array()
    .describe('Policy details.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. It is set to empty if no policies remain in results.',
  ),
}).describe('Response to request to list firewall policies belonging to a key.')

export type GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponse =
  typeof GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema.infer

export const GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema = type({
  'keys?': type(GoogleCloudRecaptchaenterpriseV1KeySchema).array().describe('Key details.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. It is set to empty if no keys remain in results.',
  ),
}).describe('Response to request to list keys in a project.')

export type GoogleCloudRecaptchaenterpriseV1ListKeysResponse =
  typeof GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema.infer

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema = type({
  'hashedAccountId?': type('string').describe(
    'The unique stable hashed user identifier of the member. The identifier corresponds to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
  ),
  'name?': type('string').describe(
    'Required. The resource name for this membership in the format `projects/{project}/relatedaccountgroups/{relatedaccountgroup}/memberships/{membership}`.',
  ),
}).describe('A membership in a group of related accounts.')

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembership =
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema.infer

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema =
  type({
    'nextPageToken?': type('string').describe(
      'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    ),
    'relatedAccountGroupMemberships?': type(
      GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema,
    )
      .array()
      .describe('The memberships listed by the query.'),
  }).describe('The response to a `ListRelatedAccountGroupMemberships` call.')

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponse =
  typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema.infer

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema = type({
  'name?': type('string').describe(
    'Required. The resource name for the related account group in the format `projects/{project}/relatedaccountgroups/{related_account_group}`.',
  ),
}).describe('A group of related accounts.')

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroup =
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema.infer

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'relatedAccountGroups?': type(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema)
    .array()
    .describe('The groups of related accounts listed by the query.'),
}).describe('The response to a `ListRelatedAccountGroups` call.')

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponse =
  typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema.infer

export const GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema = type({
  'scoreBuckets?': type({ '[string]': 'string' }).describe(
    'Map key is score value multiplied by 100. The scores are discrete values between [0, 1]. The maximum number of buckets is on order of a few dozen, but typically much lower (ie. 10).',
  ),
}).describe('Score distribution.')

export type GoogleCloudRecaptchaenterpriseV1ScoreDistribution =
  typeof GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema.infer

export const GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema = type({
  'actionMetrics?': type({
    '[string]': GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema,
  }).describe(
    'Action-based metrics. The map key is the action name which specified by the site owners at time of the "execute" client-side call.',
  ),
  'overallMetrics?': GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema.describe(
    'Aggregated score metrics for all traffic.',
  ),
}).describe('Metrics related to scoring.')

export type GoogleCloudRecaptchaenterpriseV1ScoreMetrics =
  typeof GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1MetricsSchema = type({
  'challengeMetrics?': type(GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema)
    .array()
    .describe(
      'Metrics will be continuous and in order by dates, and in the granularity of day. Only challenge-based keys (CHECKBOX, INVISIBLE), will have challenge-based data.',
    ),
  'name?': type('string').describe(
    'Output only. The name of the metrics, in the format "projects/{project}/keys/{key}/metrics".',
  ),
  'scoreMetrics?': type(GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema)
    .array()
    .describe(
      'Metrics will be continuous and in order by dates, and in the granularity of day. All Key types should have score-based data.',
    ),
  'startTime?': type('string').describe('Inclusive start time aligned to a day (UTC).'),
}).describe('Metrics for a single Key.')

export type GoogleCloudRecaptchaenterpriseV1Metrics =
  typeof GoogleCloudRecaptchaenterpriseV1MetricsSchema.infer

export const GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema = type({
  'skipBillingCheck?': type('boolean').describe(
    'Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.',
  ),
}).describe('The migrate key request message.')

export type GoogleCloudRecaptchaenterpriseV1MigrateKeyRequest =
  typeof GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema.infer

export const GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema = type({
  'legacySecretKey?': type('string').describe(
    'The secret key (also known as shared secret) authorizes communication between your application backend and the reCAPTCHA Enterprise server to create an assessment. The secret key needs to be kept safe for security purposes.',
  ),
}).describe(
  'Secret key is used only in legacy reCAPTCHA. It must be used in a 3rd party integration with legacy reCAPTCHA.',
)

export type GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponse =
  typeof GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema.infer

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema =
  type({
    'hashedAccountId?': type('string').describe(
      'Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
    ),
    'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.',
    ),
    'pageToken?': type('string').describe(
      'Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.',
    ),
  }).describe('The request message to search related account group memberships.')

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequest =
  typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema.infer

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema =
  type({
    'nextPageToken?': type('string').describe(
      'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    ),
    'relatedAccountGroupMemberships?': type(
      GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema,
    )
      .array()
      .describe('The queried memberships.'),
  }).describe('The response to a `SearchRelatedAccountGroupMemberships` call.')

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponse =
  typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema.infer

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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1KeyRetrieveLegacySecretKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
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
  response: {
    '~standard': GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema['~standard'],
  },
})

export const getV1NameHandler = defineHandler({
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
  response: { '~standard': GoogleCloudRecaptchaenterpriseV1MetricsSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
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

export const patchV1NameHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRecaptchaenterpriseV1KeySchema['~standard'] },
  response: { '~standard': GoogleCloudRecaptchaenterpriseV1KeySchema['~standard'] },
})

export const postV1NameAnnotateHandler = defineHandler({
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
  json: {
    '~standard': GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema['~standard'],
  },
})

export const postV1NameMigrateHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudRecaptchaenterpriseV1KeySchema['~standard'] },
})

export const postV1ParentAssessmentsHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRecaptchaenterpriseV1AssessmentSchema['~standard'] },
  response: { '~standard': GoogleCloudRecaptchaenterpriseV1AssessmentSchema['~standard'] },
})

export const getV1ParentFirewallpoliciesHandler = defineHandler({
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
    '~standard': GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema['~standard'],
  },
})

export const postV1ParentFirewallpoliciesHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema['~standard'] },
  response: { '~standard': GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema['~standard'] },
})

export const getV1ParentKeysHandler = defineHandler({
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
  response: { '~standard': GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema['~standard'] },
})

export const postV1ParentKeysHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRecaptchaenterpriseV1KeySchema['~standard'] },
  response: { '~standard': GoogleCloudRecaptchaenterpriseV1KeySchema['~standard'] },
})

export const getV1ParentMembershipsHandler = defineHandler({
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
      GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema['~standard'],
  },
})

export const getV1ParentRelatedaccountgroupsHandler = defineHandler({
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
      GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema['~standard'],
  },
})

export const postV1ProjectRelatedaccountgroupmembershipsSearchHandler = defineHandler({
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
      GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema[
        '~standard'
      ],
  },
  response: {
    '~standard':
      GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema[
        '~standard'
      ],
  },
})
