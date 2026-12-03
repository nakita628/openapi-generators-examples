import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ACCOUNT_DEFENDER_LABEL_UNSPECIFIED',
        'PROFILE_MATCH',
        'SUSPICIOUS_LOGIN_ACTIVITY',
        'SUSPICIOUS_ACCOUNT_CREATION',
        'RELATED_ACCOUNTS_NUMBER_HIGH',
      ]),
    ).annotate({ description: 'Labels for this request.' }),
  ),
}).annotate({ description: 'Account defender risk assessment.' })

export type GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessment = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address for which to trigger a verification request.',
    }),
  ),
  lastVerificationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp of the last successful verification for the endpoint, if any.',
      readOnly: true,
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Phone number for which to trigger a verification request. Should be given in E.164 format.',
    }),
  ),
  requestToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Token to provide to the client to trigger endpoint verification. It must be used within 15 minutes.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information about a verification endpoint that can be used for 2FA.' })

export type GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfo = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema = Schema.Struct({
  endpoints: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema).annotate({
      description: 'Endpoints that can be used for identity verification.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language code preference for the verification message, set as a IETF BCP 47 language code.',
    }),
  ),
  latestVerificationResult: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. Result of the latest account verification challenge.',
      readOnly: true,
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Username of the account that is being verified. Deprecated. Customers should now provide the hashed account ID field in Event.',
    }),
  ),
}).annotate({
  description: 'Information about account verification, used for identity verification.',
})

export type GoogleCloudRecaptchaenterpriseV1AccountVerificationInfo = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema = Schema.Struct({
  allowAllPackageNames: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, allowed_package_names are not enforced.',
    }),
  ),
  allowedPackageNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Android package names of apps allowed to use the key. Example: 'com.companyname.appname'",
    }),
  ),
  supportNonGoogleAppStoreDistribution: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to true for keys that are used in an Android application that is available for download in app stores in addition to the Google Play Store.',
    }),
  ),
}).annotate({ description: 'Settings specific to keys that can be used by Android apps.' })

export type GoogleCloudRecaptchaenterpriseV1AndroidKeySettings = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionEventSchema = Schema.Struct({
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Timestamp when this transaction event occurred; otherwise assumed to be the time of the API call.',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Optional. The type of this transaction event.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The reason or standardized code that corresponds with this transaction event, if one exists. For example, a CHARGEBACK event with code 6005.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. The value that corresponds with this transaction event, if one exists. For example, a refund event where $5.00 was refunded. Currency is obtained from the original transaction data.',
    }),
  ),
}).annotate({ description: 'Describes an event in the lifecycle of a payment transaction.' })

export type GoogleCloudRecaptchaenterpriseV1TransactionEvent = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionEventSchema
>

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema = Schema.Struct({
  annotation: Schema.optionalKey(
    Schema.Literals([
      'ANNOTATION_UNSPECIFIED',
      'LEGITIMATE',
      'FRAUDULENT',
      'PASSWORD_CORRECT',
      'PASSWORD_INCORRECT',
    ]).annotate({
      description:
        'Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.',
    }),
  ),
  hashedAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.',
    }),
  ),
  reasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'Optional. Optional reasons for the annotation that will be assigned to the Event.',
    }),
  ),
  transactionEvent: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TransactionEventSchema.annotate({
      description:
        'Optional. If the assessment is part of a payment transaction, provide details on payment lifecycle events that occur in the transaction.',
    }),
  ),
}).annotate({ description: 'The request message to annotate an Assessment.' })

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequest = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema
>

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Empty response for AnnotateAssessment.' })

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponse = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The first lines of the address. The first line generally contains the street name and number, and further lines may include information such as an apartment number.',
    }),
  ),
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state, province, or otherwise administrative area of the address.',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({ description: 'The town/city of the address.' }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postal or ZIP code of the address.' }),
  ),
  recipient: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recipient name, potentially including information such as "care of".',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The CLDR country/region of the address.' }),
  ),
}).annotate({ description: 'Structured address format for billing and shipping addresses.' })

export type GoogleCloudRecaptchaenterpriseV1TransactionDataAddress = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema = Schema.Struct({
  avsResponseCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AVS response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
    }),
  ),
  cvvResponseCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CVV response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
    }),
  ),
  gatewayResponseCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Gateway response code describing the state of the transaction.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the gateway service (for example, stripe, square, paypal).',
    }),
  ),
}).annotate({ description: 'Details about the transaction from the gateway.' })

export type GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfo = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema = Schema.Struct({
  merchantAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When a merchant is specified, its corresponding account_id. Necessary to populate marketplace-style transactions.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The full name of the item.' })),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The quantity of this item that is being purchased.' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value per item that the user is paying, in the transaction currency, after discounts.',
    }),
  ),
}).annotate({ description: 'Line items being purchased in this transaction.' })

export type GoogleCloudRecaptchaenterpriseV1TransactionDataItem = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique account identifier for this user. If using account defender, this should match the hashed_account_id field. Otherwise, a unique and persistent identifier for this account.',
    }),
  ),
  creationMs: Schema.optionalKey(
    Schema.String.annotate({
      description: "The epoch milliseconds of the user's account creation.",
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the user.' }),
  ),
  emailVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the email has been verified to be accessible by the user (OTP or similar).',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The phone number of the user, with country code.' }),
  ),
  phoneVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the phone number has been verified to be accessible by the user (OTP or similar).',
    }),
  ),
}).annotate({ description: "Details about a user's account involved in the transaction." })

export type GoogleCloudRecaptchaenterpriseV1TransactionDataUser = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataSchema = Schema.Struct({
  billingAddress: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema.annotate({
      description: 'Address associated with the payment method when applicable.',
    }),
  ),
  cardBin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Bank Identification Number - generally the first 6 or 8 digits of the card.',
    }),
  ),
  cardLastFour: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last four digits of the card.' }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency code in ISO-4217 format.' }),
  ),
  gatewayInfo: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema.annotate({
      description: "Information about the payment gateway's response to the transaction.",
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema).annotate({
      description: 'Items purchased in this transaction.',
    }),
  ),
  merchants: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema).annotate({
      description: 'Information about the user or users fulfilling the transaction.',
    }),
  ),
  paymentMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payment method for the transaction. The allowed values are: * credit-card * debit-card * gift-card * processor-{name} (If a third-party is used, for example, processor-paypal) * custom-{name} (If an alternative method is used, for example, custom-crypto)',
    }),
  ),
  shippingAddress: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema.annotate({
      description: 'Destination address if this transaction involves shipping a physical item.',
    }),
  ),
  shippingValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The value of shipping in the specified currency. 0 for free or no shipping.',
    }),
  ),
  transactionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the transaction. This custom identifier can be used to reference this transaction in the future, for example, labeling a refund or chargeback event. Two attempts at the same transaction should use the same transaction id.',
    }),
  ),
  user: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema.annotate({
      description: 'Information about the user paying/initiating the transaction.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The decimal value of the transaction in the specified currency.',
    }),
  ),
}).annotate({
  description:
    'Transaction data associated with a payment protected by reCAPTCHA Enterprise. All fields are optional.',
})

export type GoogleCloudRecaptchaenterpriseV1TransactionData = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataSchema
>

export const GoogleCloudRecaptchaenterpriseV1EventSchema = Schema.Struct({
  expectedAction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The expected action for this type of event. This should be the same action provided at token generation time on client-side platforms already integrated with recaptcha enterprise.',
    }),
  ),
  express: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Flag for a reCAPTCHA express request for an assessment without a token. If enabled, `site_key` must reference a SCORE key with WAF feature set to EXPRESS.',
    }),
  ),
  firewallPolicyEvaluation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Flag for enabling firewall policy config assessment. If this flag is enabled, the firewall policy will be evaluated and a suggested firewall action will be returned in the response.',
    }),
  ),
  hashedAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Unique stable hashed user identifier for the request. The identifier must be hashed using hmac-sha256 with stable secret.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. HTTP header information about the request.',
    }),
  ),
  ja3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Optional JA3 fingerprint for SSL clients.' }),
  ),
  requestedUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The URI resource the user requested that triggered an assessment.',
    }),
  ),
  siteKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The site key that was used to invoke reCAPTCHA Enterprise on your site and generate the token.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The user response token provided by the reCAPTCHA Enterprise client-side integration on your site.',
    }),
  ),
  transactionData: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TransactionDataSchema.annotate({
      description:
        'Optional. Data describing a payment transaction to be assessed. Sending this data enables reCAPTCHA Enterprise Fraud Prevention and the FraudPreventionAssessment component in the response.',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The user agent present in the request from the user's device related to this event.",
    }),
  ),
  userIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The IP address in the request from the user's device related to this event.",
    }),
  ),
  wafTokenAssessment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Flag for running WAF token assessment. If enabled, the token must be specified, and have been created by a WAF-enabled key.',
    }),
  ),
}).annotate({ description: 'The event being assessed.' })

export type GoogleCloudRecaptchaenterpriseV1Event = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1EventSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema = Schema.Struct(
  {},
).annotate({ description: 'An allow action continues processing a request unimpeded.' })

export type GoogleCloudRecaptchaenterpriseV1FirewallActionAllowAction = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema = Schema.Struct(
  {},
).annotate({
  description:
    'A block action serves an HTTP error code a prevents the request from hitting the backend.',
})

export type GoogleCloudRecaptchaenterpriseV1FirewallActionBlockAction = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema = Schema.Struct(
  {},
).annotate({
  description:
    'A redirect action returns a 307 (temporary redirect) response, pointing the user to a ReCaptcha interstitial page to attach a token.',
})

export type GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectAction = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The header key to set in the request to the backend server.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The header value to set in the request to the backend server.',
    }),
  ),
}).annotate({
  description:
    'A set header action sets a header and forwards the request to the backend. This can be used to trigger custom protection implemented on the backend.',
})

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderAction = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The address to redirect to. The target is a relative path in the current host. Example: "/blog/404.html".',
    }),
  ),
}).annotate({
  description: 'A substitute action transparently serves a different page than the one requested.',
})

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteAction = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSchema = Schema.Struct({
  allow: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema.annotate({
      description:
        'The user request did not match any policy and should be allowed access to the requested resource.',
    }),
  ),
  block: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema.annotate({
      description:
        'This action will deny access to a given page. The user will get an HTTP error code.',
    }),
  ),
  redirect: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema.annotate({
      description:
        'This action will redirect the request to a ReCaptcha interstitial to attach a token.',
    }),
  ),
  setHeader: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema.annotate({
      description:
        'This action will set a custom header but allow the request to continue to the customer backend.',
    }),
  ),
  substitute: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema.annotate({
      description: 'This action will transparently serve a different page to an offending user.',
    }),
  ),
}).annotate({
  description: 'An individual action. Each action represents what to do if a policy matches.',
})

export type GoogleCloudRecaptchaenterpriseV1FirewallAction = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1FirewallActionSchema).annotate({
      description:
        'The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.',
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the FirewallPolicy in the format "projects/{project}/firewallpolicies/{firewallpolicy}".',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.',
    }),
  ),
}).annotate({
  description:
    'A FirewallPolicy represents a single matching pattern and resulting actions to take.',
})

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicy = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema = Schema.Struct({
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'If the processing of a policy config fails, an error will be populated and the firewall_policy will be left empty.',
    }),
  ),
  firewallPolicy: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema.annotate({
      description:
        'Output only. The policy that matched the request. If more than one policy may match, this is the first match. If no policy matches the incoming request, the policy field will be left empty.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Policy config assessment.' })

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessment = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema =
  Schema.Struct({
    trust: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Probability (0-1) of this transaction attempt being executed in a behaviorally trustworthy way.',
      }),
    ),
  }).annotate({ description: 'Information about behavioral trust of the transaction.' })

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdict =
  Schema.Schema.Type<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema =
  Schema.Struct({
    risk: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Probability (0-1) of this transaction attempt being part of a card testing attack.',
      }),
    ),
  }).annotate({
    description:
      'Information about card testing fraud, where an adversary is testing fraudulently obtained cards or brute forcing their details.',
  })

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdict =
  Schema.Schema.Type<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema =
  Schema.Struct({
    risk: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Probability (0-1) of this transaction being executed with a stolen instrument.',
      }),
    ),
  }).annotate({
    description:
      'Information about stolen instrument fraud, where the user is not the legitimate owner of the instrument being used for the purchase.',
  })

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdict =
  Schema.Schema.Type<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema = Schema.Struct({
  behavioralTrustVerdict: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema.annotate({
      description: 'Assessment of this transaction for behavioral trust.',
    }),
  ),
  cardTestingVerdict: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema.annotate({
      description:
        'Assessment of this transaction for risk of being part of a card testing attack.',
    }),
  ),
  stolenInstrumentVerdict: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema.annotate(
      { description: 'Assessment of this transaction for risk of a stolen instrument.' },
    ),
  ),
  transactionRisk: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Probability (0-1) of this transaction being fraudulent. Summarizes the combined risk of attack vectors below.',
    }),
  ),
}).annotate({ description: 'Assessment for Fraud Prevention.' })

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessment = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema = Schema.Struct({
  encryptedLeakMatchPrefixes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. List of prefixes of the encrypted potential password leaks that matched the given parameters. They must be compared with the client-side decryption prefix of `reencrypted_user_credentials_hash`',
      readOnly: true,
    }),
  ),
  encryptedUserCredentialsHash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Encrypted Scrypt hash of the canonicalized username+password. It is re-encrypted by the server and returned through `reencrypted_user_credentials_hash`.',
    }),
  ),
  lookupHashPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Exactly 26-bit prefix of the SHA-256 hash of the canonicalized username. It is used to look up password leaks associated with that hash prefix.',
    }),
  ),
  reencryptedUserCredentialsHash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Corresponds to the re-encryption of the `encrypted_user_credentials_hash` field. It is used to match potential password leaks within `encrypted_leak_match_prefixes`.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Private password leak verification info.' })

export type GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerification = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema
>

export const GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema = Schema.Struct({
  extendedVerdictReasons: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Extended verdict reasons to be used for experimentation only. The set of possible reasons is subject to change.',
    }),
  ),
  reasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'CLASSIFICATION_REASON_UNSPECIFIED',
        'AUTOMATION',
        'UNEXPECTED_ENVIRONMENT',
        'TOO_MUCH_TRAFFIC',
        'UNEXPECTED_USAGE_PATTERNS',
        'LOW_CONFIDENCE_SCORE',
        'SUSPECTED_CARDING',
        'SUSPECTED_CHARGEBACK',
      ]),
    ).annotate({ description: 'Reasons contributing to the risk analysis verdict.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Legitimate event score from 0.0 to 1.0. (1.0 means very likely legitimate traffic while 0.0 means very likely non-legitimate traffic).',
    }),
  ),
}).annotate({ description: 'Risk analysis result for an event.' })

export type GoogleCloudRecaptchaenterpriseV1RiskAnalysis = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema
>

export const GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Action name provided at token generation.' }),
  ),
  androidPackageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Android package with which the token was generated (Android keys only).',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp corresponding to the generation of the token.',
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hostname of the page on which the token was generated (Web keys only).',
    }),
  ),
  invalidReason: Schema.optionalKey(
    Schema.Literals([
      'INVALID_REASON_UNSPECIFIED',
      'UNKNOWN_INVALID_REASON',
      'MALFORMED',
      'EXPIRED',
      'DUPE',
      'MISSING',
      'BROWSER_ERROR',
    ]).annotate({ description: 'Reason associated with the response when valid = false.' }),
  ),
  iosBundleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the iOS bundle with which the token was generated (iOS keys only).',
    }),
  ),
  valid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the provided user response token is valid. When valid = false, the reason could be specified in invalid_reason or it could also be due to a user failing to solve a challenge or a sitekey mismatch (i.e the sitekey used to generate the token was different than the one specified in the assessment).',
    }),
  ),
}).annotate({ description: 'Properties of the provided event token.' })

export type GoogleCloudRecaptchaenterpriseV1TokenProperties = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema
>

export const GoogleCloudRecaptchaenterpriseV1AssessmentSchema = Schema.Struct({
  accountDefenderAssessment: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema.annotate({
      description: 'Assessment returned by account defender when a hashed_account_id is provided.',
    }),
  ),
  accountVerification: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema.annotate({
      description:
        'Account verification information for identity verification. The assessment event must include a token and site key to use this feature.',
    }),
  ),
  event: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1EventSchema.annotate({
      description: 'The event being assessed.',
    }),
  ),
  firewallPolicyAssessment: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema.annotate({
      description:
        'Assessment returned when firewall policies belonging to the project are evaluated using the field firewall_policy_evaluation.',
    }),
  ),
  fraudPreventionAssessment: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema.annotate({
      description: 'Assessment returned by Fraud Prevention when TransactionData is provided.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
      readOnly: true,
    }),
  ),
  privatePasswordLeakVerification: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema.annotate({
      description:
        'The private password leak verification field contains the parameters that are used to to check for leaks privately without sharing user credentials.',
    }),
  ),
  riskAnalysis: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema.annotate({
      description: 'Output only. The risk analysis result for the event being assessed.',
      readOnly: true,
    }),
  ),
  tokenProperties: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema.annotate({
      description: 'Output only. Properties of the provided event token.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A reCAPTCHA Enterprise assessment resource.' })

export type GoogleCloudRecaptchaenterpriseV1Assessment = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1AssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema = Schema.Struct({
  failedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of submitted challenge solutions that were incorrect or otherwise deemed suspicious such that a subsequent challenge was triggered.',
    }),
  ),
  nocaptchaCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of nocaptchas (successful verification without a challenge) issued.',
    }),
  ),
  pageloadCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of reCAPTCHA checkboxes or badges rendered. This is mostly equivalent to a count of pageloads for pages that include reCAPTCHA.',
    }),
  ),
  passedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of nocaptchas (successful verification without a challenge) plus submitted challenge solutions that were correct and resulted in verification.',
    }),
  ),
}).annotate({ description: 'Metrics related to challenges.' })

export type GoogleCloudRecaptchaenterpriseV1ChallengeMetrics = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema = Schema.Struct({
  allowAllBundleIds: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, allowed_bundle_ids are not enforced.',
    }),
  ),
  allowedBundleIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "iOS bundle ids of apps allowed to use the key. Example: 'com.companyname.productname.appname'",
    }),
  ),
}).annotate({ description: 'Settings specific to keys that can be used by iOS apps.' })

export type GoogleCloudRecaptchaenterpriseV1IOSKeySettings = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema = Schema.Struct({
  testingChallenge: Schema.optionalKey(
    Schema.Literals([
      'TESTING_CHALLENGE_UNSPECIFIED',
      'NOCAPTCHA',
      'UNSOLVABLE_CHALLENGE',
    ]).annotate({
      description:
        'For challenge-based keys only (CHECKBOX, INVISIBLE), all challenge requests for this site will return nocaptcha if NOCAPTCHA, or an unsolvable challenge if CHALLENGE.',
    }),
  ),
  testingScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'All assessments for this Key will return this score. Must be between 0 (likely not legitimate) and 1 (likely legitimate) inclusive.',
    }),
  ),
}).annotate({ description: 'Options for user acceptance testing.' })

export type GoogleCloudRecaptchaenterpriseV1TestingOptions = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema
>

export const GoogleCloudRecaptchaenterpriseV1WafSettingsSchema = Schema.Struct({
  wafFeature: Schema.optionalKey(
    Schema.Literals([
      'WAF_FEATURE_UNSPECIFIED',
      'CHALLENGE_PAGE',
      'SESSION_TOKEN',
      'ACTION_TOKEN',
      'EXPRESS',
    ]).annotate({ description: 'Required. The WAF feature for which this key is enabled.' }),
  ),
  wafService: Schema.optionalKey(
    Schema.Literals(['WAF_SERVICE_UNSPECIFIED', 'CA', 'FASTLY']).annotate({
      description: 'Required. The WAF service that uses this key.',
    }),
  ),
}).annotate({
  description: 'Settings specific to keys that can be used for WAF (Web Application Firewall).',
})

export type GoogleCloudRecaptchaenterpriseV1WafSettings = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1WafSettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema = Schema.Struct({
  allowAllDomains: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, it means allowed_domains will not be enforced.',
    }),
  ),
  allowAmpTraffic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the key can be used on AMP (Accelerated Mobile Pages) websites. This is supported only for the SCORE integration type.',
    }),
  ),
  allowedDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Domains or subdomains of websites allowed to use the key. All subdomains of an allowed domain are automatically allowed. A valid domain requires a host and must not include any path, port, query or fragment. Examples: 'example.com' or 'subdomain.example.com'",
    }),
  ),
  challengeSecurityPreference: Schema.optionalKey(
    Schema.Literals([
      'CHALLENGE_SECURITY_PREFERENCE_UNSPECIFIED',
      'USABILITY',
      'BALANCE',
      'SECURITY',
    ]).annotate({
      description:
        'Settings for the frequency and difficulty at which this key triggers captcha challenges. This should only be specified for IntegrationTypes CHECKBOX and INVISIBLE.',
    }),
  ),
  integrationType: Schema.optionalKey(
    Schema.Literals(['INTEGRATION_TYPE_UNSPECIFIED', 'SCORE', 'CHECKBOX', 'INVISIBLE']).annotate({
      description: 'Required. Describes how this key is integrated with the website.',
    }),
  ),
}).annotate({ description: 'Settings specific to keys that can be used by websites.' })

export type GoogleCloudRecaptchaenterpriseV1WebKeySettings = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1KeySchema = Schema.Struct({
  androidSettings: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema.annotate({
      description: 'Settings for keys that can be used by Android apps.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp corresponding to the creation of this key.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable display name of this key. Modifiable by user.',
    }),
  ),
  iosSettings: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema.annotate({
      description: 'Settings for keys that can be used by iOS apps.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'See Creating and managing labels.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name for the Key in the format "projects/{project}/keys/{key}".',
    }),
  ),
  testingOptions: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema.annotate({
      description: 'Options for user acceptance testing.',
    }),
  ),
  wafSettings: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1WafSettingsSchema.annotate({ description: 'Settings for WAF' }),
  ),
  webSettings: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema.annotate({
      description: 'Settings for keys that can be used by websites.',
    }),
  ),
}).annotate({
  description:
    'A key used to identify and configure applications (web and/or mobile) that use reCAPTCHA Enterprise.',
})

export type GoogleCloudRecaptchaenterpriseV1Key = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1KeySchema
>

export const GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema = Schema.Struct({
  firewallPolicies: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema).annotate({
      description: 'Policy details.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. It is set to empty if no policies remain in results.',
    }),
  ),
}).annotate({ description: 'Response to request to list firewall policies belonging to a key.' })

export type GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponse = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema = Schema.Struct({
  keys: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1KeySchema).annotate({
      description: 'Key details.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. It is set to empty if no keys remain in results.',
    }),
  ),
}).annotate({ description: 'Response to request to list keys in a project.' })

export type GoogleCloudRecaptchaenterpriseV1ListKeysResponse = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema = Schema.Struct({
  hashedAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique stable hashed user identifier of the member. The identifier corresponds to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name for this membership in the format `projects/{project}/relatedaccountgroups/{relatedaccountgroup}/memberships/{membership}`.',
    }),
  ),
}).annotate({ description: 'A membership in a group of related accounts.' })

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembership = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema =
  Schema.Struct({
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    relatedAccountGroupMemberships: Schema.optionalKey(
      Schema.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema).annotate({
        description: 'The memberships listed by the query.',
      }),
    ),
  }).annotate({ description: 'The response to a `ListRelatedAccountGroupMemberships` call.' })

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema
  >

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name for the related account group in the format `projects/{project}/relatedaccountgroups/{related_account_group}`.',
    }),
  ),
}).annotate({ description: 'A group of related accounts.' })

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroup = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema = Schema.Struct(
  {
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    relatedAccountGroups: Schema.optionalKey(
      Schema.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema).annotate({
        description: 'The groups of related accounts listed by the query.',
      }),
    ),
  },
).annotate({ description: 'The response to a `ListRelatedAccountGroups` call.' })

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponse = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema = Schema.Struct({
  scoreBuckets: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map key is score value multiplied by 100. The scores are discrete values between [0, 1]. The maximum number of buckets is on order of a few dozen, but typically much lower (ie. 10).',
    }),
  ),
}).annotate({ description: 'Score distribution.' })

export type GoogleCloudRecaptchaenterpriseV1ScoreDistribution = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema
>

export const GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema = Schema.Struct({
  actionMetrics: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema).annotate({
      description:
        'Action-based metrics. The map key is the action name which specified by the site owners at time of the "execute" client-side call.',
    }),
  ),
  overallMetrics: Schema.optionalKey(
    GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema.annotate({
      description: 'Aggregated score metrics for all traffic.',
    }),
  ),
}).annotate({ description: 'Metrics related to scoring.' })

export type GoogleCloudRecaptchaenterpriseV1ScoreMetrics = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1MetricsSchema = Schema.Struct({
  challengeMetrics: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema).annotate({
      description:
        'Metrics will be continuous and in order by dates, and in the granularity of day. Only challenge-based keys (CHECKBOX, INVISIBLE), will have challenge-based data.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the metrics, in the format "projects/{project}/keys/{key}/metrics".',
      readOnly: true,
    }),
  ),
  scoreMetrics: Schema.optionalKey(
    Schema.Array(GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema).annotate({
      description:
        'Metrics will be continuous and in order by dates, and in the granularity of day. All Key types should have score-based data.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inclusive start time aligned to a day (UTC).' }),
  ),
}).annotate({ description: 'Metrics for a single Key.' })

export type GoogleCloudRecaptchaenterpriseV1Metrics = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1MetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema = Schema.Struct({
  skipBillingCheck: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.',
    }),
  ),
}).annotate({ description: 'The migrate key request message.' })

export type GoogleCloudRecaptchaenterpriseV1MigrateKeyRequest = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema
>

export const GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema = Schema.Struct({
  legacySecretKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The secret key (also known as shared secret) authorizes communication between your application backend and the reCAPTCHA Enterprise server to create an assessment. The secret key needs to be kept safe for security purposes.',
    }),
  ),
}).annotate({
  description:
    'Secret key is used only in legacy reCAPTCHA. It must be used in a 3rd party integration with legacy reCAPTCHA.',
})

export type GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponse = Schema.Schema.Type<
  typeof GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema =
  Schema.Struct({
    hashedAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
      }),
    ),
    pageSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.',
      }),
    ),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.',
      }),
    ),
  }).annotate({ description: 'The request message to search related account group memberships.' })

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequest =
  Schema.Schema.Type<
    typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema
  >

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema =
  Schema.Struct({
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    relatedAccountGroupMemberships: Schema.optionalKey(
      Schema.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema).annotate({
        description: 'The queried memberships.',
      }),
    ),
  }).annotate({ description: 'The response to a `SearchRelatedAccountGroupMemberships` call.' })

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema,
  ),
})

export const getV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1MetricsSchema),
})

export const deleteV1NameHandler = defineHandler({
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

export const patchV1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1KeySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1KeySchema),
})

export const postV1NameAnnotateHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema,
  ),
})

export const postV1NameMigrateHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1KeySchema),
})

export const postV1ParentAssessmentsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1AssessmentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1AssessmentSchema),
})

export const getV1ParentFirewallpoliciesHandler = defineHandler({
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
    GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema,
  ),
})

export const postV1ParentFirewallpoliciesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema),
})

export const getV1ParentKeysHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema),
})

export const postV1ParentKeysHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1KeySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudRecaptchaenterpriseV1KeySchema),
})

export const getV1ParentMembershipsHandler = defineHandler({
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
    GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema,
  ),
})

export const getV1ParentRelatedaccountgroupsHandler = defineHandler({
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
    GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema,
  ),
})

export const postV1ProjectRelatedaccountgroupmembershipsSearchHandler = defineHandler({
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
    GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema,
  ),
})
