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

export const GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACCOUNT_DEFENDER_LABEL_UNSPECIFIED'),
          Type.Literal('PROFILE_MATCH'),
          Type.Literal('SUSPICIOUS_LOGIN_ACTIVITY'),
          Type.Literal('SUSPICIOUS_ACCOUNT_CREATION'),
          Type.Literal('RELATED_ACCOUNTS_NUMBER_HIGH'),
        ]),
        { description: 'Labels for this request.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessment',
    description: 'Account defender risk assessment.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessment = Static<
  typeof GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({ description: 'Email address for which to trigger a verification request.' }),
    ),
    lastVerificationTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of the last successful verification for the endpoint, if any.',
        readOnly: true,
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Phone number for which to trigger a verification request. Should be given in E.164 format.',
      }),
    ),
    requestToken: Type.Optional(
      Type.String({
        description:
          'Output only. Token to provide to the client to trigger endpoint verification. It must be used within 15 minutes.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfo',
    description: 'Information about a verification endpoint that can be used for 2FA.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfo = Static<
  typeof GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema = Type.Object(
  {
    endpoints: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema, {
        description: 'Endpoints that can be used for identity verification.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language code preference for the verification message, set as a IETF BCP 47 language code.',
      }),
    ),
    latestVerificationResult: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESULT_UNSPECIFIED'),
          Type.Literal('SUCCESS_USER_VERIFIED'),
          Type.Literal('ERROR_USER_NOT_VERIFIED'),
          Type.Literal('ERROR_SITE_ONBOARDING_INCOMPLETE'),
          Type.Literal('ERROR_RECIPIENT_NOT_ALLOWED'),
          Type.Literal('ERROR_RECIPIENT_ABUSE_LIMIT_EXHAUSTED'),
          Type.Literal('ERROR_CRITICAL_INTERNAL'),
          Type.Literal('ERROR_CUSTOMER_QUOTA_EXHAUSTED'),
          Type.Literal('ERROR_VERIFICATION_BYPASSED'),
          Type.Literal('ERROR_VERDICT_MISMATCH'),
        ],
        {
          description: 'Output only. Result of the latest account verification challenge.',
          readOnly: true,
        },
      ),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'Username of the account that is being verified. Deprecated. Customers should now provide the hashed account ID field in Event.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1AccountVerificationInfo',
    description: 'Information about account verification, used for identity verification.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1AccountVerificationInfo = Static<
  typeof GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema = Type.Object(
  {
    allowAllPackageNames: Type.Optional(
      Type.Boolean({ description: 'If set to true, allowed_package_names are not enforced.' }),
    ),
    allowedPackageNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Android package names of apps allowed to use the key. Example: 'com.companyname.appname'",
      }),
    ),
    supportNonGoogleAppStoreDistribution: Type.Optional(
      Type.Boolean({
        description:
          'Set to true for keys that are used in an Android application that is available for download in app stores in addition to the Google Play Store.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1AndroidKeySettings',
    description: 'Settings specific to keys that can be used by Android apps.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1AndroidKeySettings = Static<
  typeof GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionEventSchema = Type.Object(
  {
    eventTime: Type.Optional(
      Type.String({
        description:
          'Optional. Timestamp when this transaction event occurred; otherwise assumed to be the time of the API call.',
      }),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSACTION_EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('MERCHANT_APPROVE'),
          Type.Literal('MERCHANT_DENY'),
          Type.Literal('MANUAL_REVIEW'),
          Type.Literal('AUTHORIZATION'),
          Type.Literal('AUTHORIZATION_DECLINE'),
          Type.Literal('PAYMENT_CAPTURE'),
          Type.Literal('PAYMENT_CAPTURE_DECLINE'),
          Type.Literal('CANCEL'),
          Type.Literal('CHARGEBACK_INQUIRY'),
          Type.Literal('CHARGEBACK_ALERT'),
          Type.Literal('FRAUD_NOTIFICATION'),
          Type.Literal('CHARGEBACK'),
          Type.Literal('CHARGEBACK_REPRESENTMENT'),
          Type.Literal('CHARGEBACK_REVERSE'),
          Type.Literal('REFUND_REQUEST'),
          Type.Literal('REFUND_DECLINE'),
          Type.Literal('REFUND'),
          Type.Literal('REFUND_REVERSE'),
        ],
        { description: 'Optional. The type of this transaction event.' },
      ),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Optional. The reason or standardized code that corresponds with this transaction event, if one exists. For example, a CHARGEBACK event with code 6005.',
      }),
    ),
    value: Type.Optional(
      Type.Number({
        description:
          'Optional. The value that corresponds with this transaction event, if one exists. For example, a refund event where $5.00 was refunded. Currency is obtained from the original transaction data.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TransactionEvent',
    description: 'Describes an event in the lifecycle of a payment transaction.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1TransactionEvent = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionEventSchema
>

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema = Type.Object(
  {
    annotation: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNOTATION_UNSPECIFIED'),
          Type.Literal('LEGITIMATE'),
          Type.Literal('FRAUDULENT'),
          Type.Literal('PASSWORD_CORRECT'),
          Type.Literal('PASSWORD_INCORRECT'),
        ],
        {
          description:
            'Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.',
        },
      ),
    ),
    hashedAccountId: Type.Optional(
      Type.String({
        description:
          'Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.',
      }),
    ),
    reasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('REASON_UNSPECIFIED'),
          Type.Literal('CHARGEBACK'),
          Type.Literal('CHARGEBACK_FRAUD'),
          Type.Literal('CHARGEBACK_DISPUTE'),
          Type.Literal('REFUND'),
          Type.Literal('REFUND_FRAUD'),
          Type.Literal('TRANSACTION_ACCEPTED'),
          Type.Literal('TRANSACTION_DECLINED'),
          Type.Literal('PAYMENT_HEURISTICS'),
          Type.Literal('INITIATED_TWO_FACTOR'),
          Type.Literal('PASSED_TWO_FACTOR'),
          Type.Literal('FAILED_TWO_FACTOR'),
          Type.Literal('CORRECT_PASSWORD'),
          Type.Literal('INCORRECT_PASSWORD'),
          Type.Literal('SOCIAL_SPAM'),
        ]),
        {
          description:
            'Optional. Optional reasons for the annotation that will be assigned to the Event.',
        },
      ),
    ),
    transactionEvent: Type.Optional(GoogleCloudRecaptchaenterpriseV1TransactionEventSchema),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequest',
    description: 'The request message to annotate an Assessment.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequest = Static<
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema
>

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponse',
    description: 'Empty response for AnnotateAssessment.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponse = Static<
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The first lines of the address. The first line generally contains the street name and number, and further lines may include information such as an apartment number.',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description: 'The state, province, or otherwise administrative area of the address.',
      }),
    ),
    locality: Type.Optional(Type.String({ description: 'The town/city of the address.' })),
    postalCode: Type.Optional(
      Type.String({ description: 'The postal or ZIP code of the address.' }),
    ),
    recipient: Type.Optional(
      Type.String({
        description: 'The recipient name, potentially including information such as "care of".',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({ description: 'The CLDR country/region of the address.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TransactionDataAddress',
    description: 'Structured address format for billing and shipping addresses.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataAddress = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema = Type.Object(
  {
    avsResponseCode: Type.Optional(
      Type.String({
        description:
          'AVS response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
      }),
    ),
    cvvResponseCode: Type.Optional(
      Type.String({
        description:
          'CVV response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
      }),
    ),
    gatewayResponseCode: Type.Optional(
      Type.String({
        description: 'Gateway response code describing the state of the transaction.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the gateway service (for example, stripe, square, paypal).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfo',
    description: 'Details about the transaction from the gateway.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfo = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema = Type.Object(
  {
    merchantAccountId: Type.Optional(
      Type.String({
        description:
          'When a merchant is specified, its corresponding account_id. Necessary to populate marketplace-style transactions.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The full name of the item.' })),
    quantity: Type.Optional(
      Type.String({ description: 'The quantity of this item that is being purchased.' }),
    ),
    value: Type.Optional(
      Type.Number({
        description:
          'The value per item that the user is paying, in the transaction currency, after discounts.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TransactionDataItem',
    description: 'Line items being purchased in this transaction.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataItem = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'Unique account identifier for this user. If using account defender, this should match the hashed_account_id field. Otherwise, a unique and persistent identifier for this account.',
      }),
    ),
    creationMs: Type.Optional(
      Type.String({ description: "The epoch milliseconds of the user's account creation." }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of the user.' })),
    emailVerified: Type.Optional(
      Type.Boolean({
        description:
          'Whether the email has been verified to be accessible by the user (OTP or similar).',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({ description: 'The phone number of the user, with country code.' }),
    ),
    phoneVerified: Type.Optional(
      Type.Boolean({
        description:
          'Whether the phone number has been verified to be accessible by the user (OTP or similar).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TransactionDataUser',
    description: "Details about a user's account involved in the transaction.",
  },
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataUser = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataSchema = Type.Object(
  {
    billingAddress: Type.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema),
    cardBin: Type.Optional(
      Type.String({
        description:
          'The Bank Identification Number - generally the first 6 or 8 digits of the card.',
      }),
    ),
    cardLastFour: Type.Optional(Type.String({ description: 'The last four digits of the card.' })),
    currencyCode: Type.Optional(
      Type.String({ description: 'The currency code in ISO-4217 format.' }),
    ),
    gatewayInfo: Type.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema),
    items: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema, {
        description: 'Items purchased in this transaction.',
      }),
    ),
    merchants: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema, {
        description: 'Information about the user or users fulfilling the transaction.',
      }),
    ),
    paymentMethod: Type.Optional(
      Type.String({
        description:
          'The payment method for the transaction. The allowed values are: * credit-card * debit-card * gift-card * processor-{name} (If a third-party is used, for example, processor-paypal) * custom-{name} (If an alternative method is used, for example, custom-crypto)',
      }),
    ),
    shippingAddress: Type.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema),
    shippingValue: Type.Optional(
      Type.Number({
        description: 'The value of shipping in the specified currency. 0 for free or no shipping.',
      }),
    ),
    transactionId: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the transaction. This custom identifier can be used to reference this transaction in the future, for example, labeling a refund or chargeback event. Two attempts at the same transaction should use the same transaction id.',
      }),
    ),
    user: Type.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema),
    value: Type.Optional(
      Type.Number({
        description: 'The decimal value of the transaction in the specified currency.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TransactionData',
    description:
      'Transaction data associated with a payment protected by reCAPTCHA Enterprise. All fields are optional.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1TransactionData = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataSchema
>

export const GoogleCloudRecaptchaenterpriseV1EventSchema = Type.Object(
  {
    expectedAction: Type.Optional(
      Type.String({
        description:
          'Optional. The expected action for this type of event. This should be the same action provided at token generation time on client-side platforms already integrated with recaptcha enterprise.',
      }),
    ),
    express: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Flag for a reCAPTCHA express request for an assessment without a token. If enabled, `site_key` must reference a SCORE key with WAF feature set to EXPRESS.',
      }),
    ),
    firewallPolicyEvaluation: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Flag for enabling firewall policy config assessment. If this flag is enabled, the firewall policy will be evaluated and a suggested firewall action will be returned in the response.',
      }),
    ),
    hashedAccountId: Type.Optional(
      Type.String({
        description:
          'Optional. Unique stable hashed user identifier for the request. The identifier must be hashed using hmac-sha256 with stable secret.',
      }),
    ),
    headers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. HTTP header information about the request.',
      }),
    ),
    ja3: Type.Optional(
      Type.String({ description: 'Optional. Optional JA3 fingerprint for SSL clients.' }),
    ),
    requestedUri: Type.Optional(
      Type.String({
        description: 'Optional. The URI resource the user requested that triggered an assessment.',
      }),
    ),
    siteKey: Type.Optional(
      Type.String({
        description:
          'Optional. The site key that was used to invoke reCAPTCHA Enterprise on your site and generate the token.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Optional. The user response token provided by the reCAPTCHA Enterprise client-side integration on your site.',
      }),
    ),
    transactionData: Type.Optional(GoogleCloudRecaptchaenterpriseV1TransactionDataSchema),
    userAgent: Type.Optional(
      Type.String({
        description:
          "Optional. The user agent present in the request from the user's device related to this event.",
      }),
    ),
    userIpAddress: Type.Optional(
      Type.String({
        description:
          "Optional. The IP address in the request from the user's device related to this event.",
      }),
    ),
    wafTokenAssessment: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Flag for running WAF token assessment. If enabled, the token must be specified, and have been created by a WAF-enabled key.',
      }),
    ),
  },
  { ref: 'GoogleCloudRecaptchaenterpriseV1Event', description: 'The event being assessed.' },
)

export type GoogleCloudRecaptchaenterpriseV1Event = Static<
  typeof GoogleCloudRecaptchaenterpriseV1EventSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallActionAllowAction',
    description: 'An allow action continues processing a request unimpeded.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionAllowAction = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallActionBlockAction',
    description:
      'A block action serves an HTTP error code a prevents the request from hitting the backend.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionBlockAction = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectAction',
    description:
      'A redirect action returns a 307 (temporary redirect) response, pointing the user to a ReCaptcha interstitial page to attach a token.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectAction = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The header key to set in the request to the backend server.' }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The header value to set in the request to the backend server.' }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderAction',
    description:
      'A set header action sets a header and forwards the request to the backend. This can be used to trigger custom protection implemented on the backend.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderAction = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'The address to redirect to. The target is a relative path in the current host. Example: "/blog/404.html".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteAction',
    description:
      'A substitute action transparently serves a different page than the one requested.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteAction = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSchema = Type.Object(
  {
    allow: Type.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema),
    block: Type.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema),
    redirect: Type.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema),
    setHeader: Type.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema),
    substitute: Type.Optional(GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallAction',
    description: 'An individual action. Each action represents what to do if a policy matches.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallAction = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1FirewallActionSchema, {
        description:
          'The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.',
      }),
    ),
    condition: Type.Optional(
      Type.String({
        description:
          'A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for the FirewallPolicy in the format "projects/{project}/firewallpolicies/{firewallpolicy}".',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallPolicy',
    description:
      'A FirewallPolicy represents a single matching pattern and resulting actions to take.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicy = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema = Type.Object(
  {
    error: Type.Optional(GoogleRpcStatusSchema),
    firewallPolicy: Type.Optional(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessment',
    description: 'Policy config assessment.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessment = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema =
  Type.Object(
    {
      trust: Type.Optional(
        Type.Number({
          description:
            'Probability (0-1) of this transaction attempt being executed in a behaviorally trustworthy way.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdict',
      description: 'Information about behavioral trust of the transaction.',
    },
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdict =
  Static<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema =
  Type.Object(
    {
      risk: Type.Optional(
        Type.Number({
          description:
            'Probability (0-1) of this transaction attempt being part of a card testing attack.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdict',
      description:
        'Information about card testing fraud, where an adversary is testing fraudulently obtained cards or brute forcing their details.',
    },
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdict = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema
>

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema =
  Type.Object(
    {
      risk: Type.Optional(
        Type.Number({
          description:
            'Probability (0-1) of this transaction being executed with a stolen instrument.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdict',
      description:
        'Information about stolen instrument fraud, where the user is not the legitimate owner of the instrument being used for the purchase.',
    },
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdict =
  Static<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema = Type.Object(
  {
    behavioralTrustVerdict: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema,
    ),
    cardTestingVerdict: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema,
    ),
    stolenInstrumentVerdict: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema,
    ),
    transactionRisk: Type.Optional(
      Type.Number({
        description:
          'Probability (0-1) of this transaction being fraudulent. Summarizes the combined risk of attack vectors below.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessment',
    description: 'Assessment for Fraud Prevention.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessment = Static<
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema = Type.Object(
  {
    encryptedLeakMatchPrefixes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. List of prefixes of the encrypted potential password leaks that matched the given parameters. They must be compared with the client-side decryption prefix of `reencrypted_user_credentials_hash`',
        readOnly: true,
      }),
    ),
    encryptedUserCredentialsHash: Type.Optional(
      Type.String({
        description:
          'Optional. Encrypted Scrypt hash of the canonicalized username+password. It is re-encrypted by the server and returned through `reencrypted_user_credentials_hash`.',
      }),
    ),
    lookupHashPrefix: Type.Optional(
      Type.String({
        description:
          'Optional. Exactly 26-bit prefix of the SHA-256 hash of the canonicalized username. It is used to look up password leaks associated with that hash prefix.',
      }),
    ),
    reencryptedUserCredentialsHash: Type.Optional(
      Type.String({
        description:
          'Output only. Corresponds to the re-encryption of the `encrypted_user_credentials_hash` field. It is used to match potential password leaks within `encrypted_leak_match_prefixes`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerification',
    description: 'Private password leak verification info.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerification = Static<
  typeof GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema
>

export const GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema = Type.Object(
  {
    extendedVerdictReasons: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Extended verdict reasons to be used for experimentation only. The set of possible reasons is subject to change.',
      }),
    ),
    reasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CLASSIFICATION_REASON_UNSPECIFIED'),
          Type.Literal('AUTOMATION'),
          Type.Literal('UNEXPECTED_ENVIRONMENT'),
          Type.Literal('TOO_MUCH_TRAFFIC'),
          Type.Literal('UNEXPECTED_USAGE_PATTERNS'),
          Type.Literal('LOW_CONFIDENCE_SCORE'),
          Type.Literal('SUSPECTED_CARDING'),
          Type.Literal('SUSPECTED_CHARGEBACK'),
        ]),
        { description: 'Reasons contributing to the risk analysis verdict.' },
      ),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Legitimate event score from 0.0 to 1.0. (1.0 means very likely legitimate traffic while 0.0 means very likely non-legitimate traffic).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1RiskAnalysis',
    description: 'Risk analysis result for an event.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1RiskAnalysis = Static<
  typeof GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema
>

export const GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({ description: 'Action name provided at token generation.' }),
    ),
    androidPackageName: Type.Optional(
      Type.String({
        description:
          'The name of the Android package with which the token was generated (Android keys only).',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'The timestamp corresponding to the generation of the token.' }),
    ),
    hostname: Type.Optional(
      Type.String({
        description: 'The hostname of the page on which the token was generated (Web keys only).',
      }),
    ),
    invalidReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVALID_REASON_UNSPECIFIED'),
          Type.Literal('UNKNOWN_INVALID_REASON'),
          Type.Literal('MALFORMED'),
          Type.Literal('EXPIRED'),
          Type.Literal('DUPE'),
          Type.Literal('MISSING'),
          Type.Literal('BROWSER_ERROR'),
        ],
        { description: 'Reason associated with the response when valid = false.' },
      ),
    ),
    iosBundleId: Type.Optional(
      Type.String({
        description: 'The ID of the iOS bundle with which the token was generated (iOS keys only).',
      }),
    ),
    valid: Type.Optional(
      Type.Boolean({
        description:
          'Whether the provided user response token is valid. When valid = false, the reason could be specified in invalid_reason or it could also be due to a user failing to solve a challenge or a sitekey mismatch (i.e the sitekey used to generate the token was different than the one specified in the assessment).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TokenProperties',
    description: 'Properties of the provided event token.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1TokenProperties = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema
>

export const GoogleCloudRecaptchaenterpriseV1AssessmentSchema = Type.Object(
  {
    accountDefenderAssessment: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema,
    ),
    accountVerification: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema,
    ),
    event: Type.Optional(GoogleCloudRecaptchaenterpriseV1EventSchema),
    firewallPolicyAssessment: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema,
    ),
    fraudPreventionAssessment: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema,
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
        readOnly: true,
      }),
    ),
    privatePasswordLeakVerification: Type.Optional(
      GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema,
    ),
    riskAnalysis: Type.Optional(GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema),
    tokenProperties: Type.Optional(GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1Assessment',
    description: 'A reCAPTCHA Enterprise assessment resource.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1Assessment = Static<
  typeof GoogleCloudRecaptchaenterpriseV1AssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema = Type.Object(
  {
    failedCount: Type.Optional(
      Type.String({
        description:
          'Count of submitted challenge solutions that were incorrect or otherwise deemed suspicious such that a subsequent challenge was triggered.',
      }),
    ),
    nocaptchaCount: Type.Optional(
      Type.String({
        description: 'Count of nocaptchas (successful verification without a challenge) issued.',
      }),
    ),
    pageloadCount: Type.Optional(
      Type.String({
        description:
          'Count of reCAPTCHA checkboxes or badges rendered. This is mostly equivalent to a count of pageloads for pages that include reCAPTCHA.',
      }),
    ),
    passedCount: Type.Optional(
      Type.String({
        description:
          'Count of nocaptchas (successful verification without a challenge) plus submitted challenge solutions that were correct and resulted in verification.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1ChallengeMetrics',
    description: 'Metrics related to challenges.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1ChallengeMetrics = Static<
  typeof GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema = Type.Object(
  {
    allowAllBundleIds: Type.Optional(
      Type.Boolean({ description: 'If set to true, allowed_bundle_ids are not enforced.' }),
    ),
    allowedBundleIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "iOS bundle ids of apps allowed to use the key. Example: 'com.companyname.productname.appname'",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1IOSKeySettings',
    description: 'Settings specific to keys that can be used by iOS apps.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1IOSKeySettings = Static<
  typeof GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema = Type.Object(
  {
    testingChallenge: Type.Optional(
      Type.Union(
        [
          Type.Literal('TESTING_CHALLENGE_UNSPECIFIED'),
          Type.Literal('NOCAPTCHA'),
          Type.Literal('UNSOLVABLE_CHALLENGE'),
        ],
        {
          description:
            'For challenge-based keys only (CHECKBOX, INVISIBLE), all challenge requests for this site will return nocaptcha if NOCAPTCHA, or an unsolvable challenge if CHALLENGE.',
        },
      ),
    ),
    testingScore: Type.Optional(
      Type.Number({
        description:
          'All assessments for this Key will return this score. Must be between 0 (likely not legitimate) and 1 (likely legitimate) inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1TestingOptions',
    description: 'Options for user acceptance testing.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1TestingOptions = Static<
  typeof GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema
>

export const GoogleCloudRecaptchaenterpriseV1WafSettingsSchema = Type.Object(
  {
    wafFeature: Type.Optional(
      Type.Union(
        [
          Type.Literal('WAF_FEATURE_UNSPECIFIED'),
          Type.Literal('CHALLENGE_PAGE'),
          Type.Literal('SESSION_TOKEN'),
          Type.Literal('ACTION_TOKEN'),
          Type.Literal('EXPRESS'),
        ],
        { description: 'Required. The WAF feature for which this key is enabled.' },
      ),
    ),
    wafService: Type.Optional(
      Type.Union(
        [Type.Literal('WAF_SERVICE_UNSPECIFIED'), Type.Literal('CA'), Type.Literal('FASTLY')],
        { description: 'Required. The WAF service that uses this key.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1WafSettings',
    description: 'Settings specific to keys that can be used for WAF (Web Application Firewall).',
  },
)

export type GoogleCloudRecaptchaenterpriseV1WafSettings = Static<
  typeof GoogleCloudRecaptchaenterpriseV1WafSettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema = Type.Object(
  {
    allowAllDomains: Type.Optional(
      Type.Boolean({
        description: 'If set to true, it means allowed_domains will not be enforced.',
      }),
    ),
    allowAmpTraffic: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the key can be used on AMP (Accelerated Mobile Pages) websites. This is supported only for the SCORE integration type.',
      }),
    ),
    allowedDomains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Domains or subdomains of websites allowed to use the key. All subdomains of an allowed domain are automatically allowed. A valid domain requires a host and must not include any path, port, query or fragment. Examples: 'example.com' or 'subdomain.example.com'",
      }),
    ),
    challengeSecurityPreference: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHALLENGE_SECURITY_PREFERENCE_UNSPECIFIED'),
          Type.Literal('USABILITY'),
          Type.Literal('BALANCE'),
          Type.Literal('SECURITY'),
        ],
        {
          description:
            'Settings for the frequency and difficulty at which this key triggers captcha challenges. This should only be specified for IntegrationTypes CHECKBOX and INVISIBLE.',
        },
      ),
    ),
    integrationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATION_TYPE_UNSPECIFIED'),
          Type.Literal('SCORE'),
          Type.Literal('CHECKBOX'),
          Type.Literal('INVISIBLE'),
        ],
        { description: 'Required. Describes how this key is integrated with the website.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1WebKeySettings',
    description: 'Settings specific to keys that can be used by websites.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1WebKeySettings = Static<
  typeof GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1KeySchema = Type.Object(
  {
    androidSettings: Type.Optional(GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp corresponding to the creation of this key.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human-readable display name of this key. Modifiable by user.' }),
    ),
    iosSettings: Type.Optional(GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'See Creating and managing labels.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The resource name for the Key in the format "projects/{project}/keys/{key}".',
      }),
    ),
    testingOptions: Type.Optional(GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema),
    wafSettings: Type.Optional(GoogleCloudRecaptchaenterpriseV1WafSettingsSchema),
    webSettings: Type.Optional(GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1Key',
    description:
      'A key used to identify and configure applications (web and/or mobile) that use reCAPTCHA Enterprise.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1Key = Static<
  typeof GoogleCloudRecaptchaenterpriseV1KeySchema
>

export const GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema = Type.Object(
  {
    firewallPolicies: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema, {
        description: 'Policy details.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. It is set to empty if no policies remain in results.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponse',
    description: 'Response to request to list firewall policies belonging to a key.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponse = Static<
  typeof GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1KeySchema, { description: 'Key details.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. It is set to empty if no keys remain in results.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1ListKeysResponse',
    description: 'Response to request to list keys in a project.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1ListKeysResponse = Static<
  typeof GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema = Type.Object(
  {
    hashedAccountId: Type.Optional(
      Type.String({
        description:
          'The unique stable hashed user identifier of the member. The identifier corresponds to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name for this membership in the format `projects/{project}/relatedaccountgroups/{relatedaccountgroup}/memberships/{membership}`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembership',
    description: 'A membership in a group of related accounts.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembership = Static<
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({
          description:
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        }),
      ),
      relatedAccountGroupMemberships: Type.Optional(
        Type.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema, {
          description: 'The memberships listed by the query.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponse',
      description: 'The response to a `ListRelatedAccountGroupMemberships` call.',
    },
  )

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponse = Static<
  typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name for the related account group in the format `projects/{project}/relatedaccountgroups/{related_account_group}`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1RelatedAccountGroup',
    description: 'A group of related accounts.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroup = Static<
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    relatedAccountGroups: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema, {
        description: 'The groups of related accounts listed by the query.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponse',
    description: 'The response to a `ListRelatedAccountGroups` call.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponse = Static<
  typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema = Type.Object(
  {
    scoreBuckets: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map key is score value multiplied by 100. The scores are discrete values between [0, 1]. The maximum number of buckets is on order of a few dozen, but typically much lower (ie. 10).',
      }),
    ),
  },
  { ref: 'GoogleCloudRecaptchaenterpriseV1ScoreDistribution', description: 'Score distribution.' },
)

export type GoogleCloudRecaptchaenterpriseV1ScoreDistribution = Static<
  typeof GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema
>

export const GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema = Type.Object(
  {
    actionMetrics: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema, {
        description:
          'Action-based metrics. The map key is the action name which specified by the site owners at time of the "execute" client-side call.',
      }),
    ),
    overallMetrics: Type.Optional(GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1ScoreMetrics',
    description: 'Metrics related to scoring.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1ScoreMetrics = Static<
  typeof GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1MetricsSchema = Type.Object(
  {
    challengeMetrics: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema, {
        description:
          'Metrics will be continuous and in order by dates, and in the granularity of day. Only challenge-based keys (CHECKBOX, INVISIBLE), will have challenge-based data.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the metrics, in the format "projects/{project}/keys/{key}/metrics".',
        readOnly: true,
      }),
    ),
    scoreMetrics: Type.Optional(
      Type.Array(GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema, {
        description:
          'Metrics will be continuous and in order by dates, and in the granularity of day. All Key types should have score-based data.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Inclusive start time aligned to a day (UTC).' }),
    ),
  },
  { ref: 'GoogleCloudRecaptchaenterpriseV1Metrics', description: 'Metrics for a single Key.' },
)

export type GoogleCloudRecaptchaenterpriseV1Metrics = Static<
  typeof GoogleCloudRecaptchaenterpriseV1MetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema = Type.Object(
  {
    skipBillingCheck: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1MigrateKeyRequest',
    description: 'The migrate key request message.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1MigrateKeyRequest = Static<
  typeof GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema
>

export const GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema = Type.Object(
  {
    legacySecretKey: Type.Optional(
      Type.String({
        description:
          'The secret key (also known as shared secret) authorizes communication between your application backend and the reCAPTCHA Enterprise server to create an assessment. The secret key needs to be kept safe for security purposes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponse',
    description:
      'Secret key is used only in legacy reCAPTCHA. It must be used in a 3rd party integration with legacy reCAPTCHA.',
  },
)

export type GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponse = Static<
  typeof GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema =
  Type.Object(
    {
      hashedAccountId: Type.Optional(
        Type.String({
          description:
            'Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
        }),
      ),
      pageSize: Type.Optional(
        Type.Integer({
          description:
            'Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.',
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description:
            'Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequest',
      description: 'The request message to search related account group memberships.',
    },
  )

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequest = Static<
  typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema
>

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({
          description:
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        }),
      ),
      relatedAccountGroupMemberships: Type.Optional(
        Type.Array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema, {
          description: 'The queried memberships.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponse',
      description: 'The response to a `SearchRelatedAccountGroupMemberships` call.',
    },
  )

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponse = Static<
  typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema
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
