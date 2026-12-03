import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.array(
          v.picklist([
            'ACCOUNT_DEFENDER_LABEL_UNSPECIFIED',
            'PROFILE_MATCH',
            'SUSPICIOUS_LOGIN_ACTIVITY',
            'SUSPICIOUS_ACCOUNT_CREATION',
            'RELATED_ACCOUNTS_NUMBER_HIGH',
          ]),
        ),
        v.description('Labels for this request.'),
      ),
    }),
  ),
  v.description('Account defender risk assessment.'),
)

export type GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessment = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description('Email address for which to trigger a verification request.'),
      ),
      lastVerificationTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp of the last successful verification for the endpoint, if any.',
        ),
        v.metadata({ readOnly: true }),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          'Phone number for which to trigger a verification request. Should be given in E.164 format.',
        ),
      ),
      requestToken: v.pipe(
        v.string(),
        v.description(
          'Output only. Token to provide to the client to trigger endpoint verification. It must be used within 15 minutes.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about a verification endpoint that can be used for 2FA.'),
)

export type GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfo = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema = v.pipe(
  v.partial(
    v.object({
      endpoints: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema),
        v.description('Endpoints that can be used for identity verification.'),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Language code preference for the verification message, set as a IETF BCP 47 language code.',
        ),
      ),
      latestVerificationResult: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. Result of the latest account verification challenge.'),
        v.metadata({ readOnly: true }),
      ),
      username: v.pipe(
        v.string(),
        v.description(
          'Username of the account that is being verified. Deprecated. Customers should now provide the hashed account ID field in Event.',
        ),
      ),
    }),
  ),
  v.description('Information about account verification, used for identity verification.'),
)

export type GoogleCloudRecaptchaenterpriseV1AccountVerificationInfo = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowAllPackageNames: v.pipe(
        v.boolean(),
        v.description('If set to true, allowed_package_names are not enforced.'),
      ),
      allowedPackageNames: v.pipe(
        v.array(v.string()),
        v.description(
          "Android package names of apps allowed to use the key. Example: 'com.companyname.appname'",
        ),
      ),
      supportNonGoogleAppStoreDistribution: v.pipe(
        v.boolean(),
        v.description(
          'Set to true for keys that are used in an Android application that is available for download in app stores in addition to the Google Play Store.',
        ),
      ),
    }),
  ),
  v.description('Settings specific to keys that can be used by Android apps.'),
)

export type GoogleCloudRecaptchaenterpriseV1AndroidKeySettings = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionEventSchema = v.pipe(
  v.partial(
    v.object({
      eventTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Timestamp when this transaction event occurred; otherwise assumed to be the time of the API call.',
        ),
      ),
      eventType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Optional. The type of this transaction event.'),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'Optional. The reason or standardized code that corresponds with this transaction event, if one exists. For example, a CHARGEBACK event with code 6005.',
        ),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'Optional. The value that corresponds with this transaction event, if one exists. For example, a refund event where $5.00 was refunded. Currency is obtained from the original transaction data.',
        ),
      ),
    }),
  ),
  v.description('Describes an event in the lifecycle of a payment transaction.'),
)

export type GoogleCloudRecaptchaenterpriseV1TransactionEvent = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionEventSchema
>

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      annotation: v.pipe(
        v.picklist([
          'ANNOTATION_UNSPECIFIED',
          'LEGITIMATE',
          'FRAUDULENT',
          'PASSWORD_CORRECT',
          'PASSWORD_INCORRECT',
        ]),
        v.description(
          'Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.',
        ),
      ),
      hashedAccountId: v.pipe(
        v.string(),
        v.description(
          'Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.',
        ),
      ),
      reasons: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Optional. Optional reasons for the annotation that will be assigned to the Event.',
        ),
      ),
      transactionEvent: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TransactionEventSchema,
        v.description(
          'Optional. If the assessment is part of a payment transaction, provide details on payment lifecycle events that occur in the transaction.',
        ),
      ),
    }),
  ),
  v.description('The request message to annotate an Assessment.'),
)

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequest = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema
>

export const GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Empty response for AnnotateAssessment.'),
)

export type GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponse = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.array(v.string()),
        v.description(
          'The first lines of the address. The first line generally contains the street name and number, and further lines may include information such as an apartment number.',
        ),
      ),
      administrativeArea: v.pipe(
        v.string(),
        v.description('The state, province, or otherwise administrative area of the address.'),
      ),
      locality: v.pipe(v.string(), v.description('The town/city of the address.')),
      postalCode: v.pipe(v.string(), v.description('The postal or ZIP code of the address.')),
      recipient: v.pipe(
        v.string(),
        v.description('The recipient name, potentially including information such as "care of".'),
      ),
      regionCode: v.pipe(v.string(), v.description('The CLDR country/region of the address.')),
    }),
  ),
  v.description('Structured address format for billing and shipping addresses.'),
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataAddress = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema = v.pipe(
  v.partial(
    v.object({
      avsResponseCode: v.pipe(
        v.string(),
        v.description(
          'AVS response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
        ),
      ),
      cvvResponseCode: v.pipe(
        v.string(),
        v.description(
          'CVV response code from the gateway (available only when reCAPTCHA Enterprise is called after authorization).',
        ),
      ),
      gatewayResponseCode: v.pipe(
        v.string(),
        v.description('Gateway response code describing the state of the transaction.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the gateway service (for example, stripe, square, paypal).'),
      ),
    }),
  ),
  v.description('Details about the transaction from the gateway.'),
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfo = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema = v.pipe(
  v.partial(
    v.object({
      merchantAccountId: v.pipe(
        v.string(),
        v.description(
          'When a merchant is specified, its corresponding account_id. Necessary to populate marketplace-style transactions.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The full name of the item.')),
      quantity: v.pipe(
        v.string(),
        v.description('The quantity of this item that is being purchased.'),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'The value per item that the user is paying, in the transaction currency, after discounts.',
        ),
      ),
    }),
  ),
  v.description('Line items being purchased in this transaction.'),
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataItem = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Unique account identifier for this user. If using account defender, this should match the hashed_account_id field. Otherwise, a unique and persistent identifier for this account.',
        ),
      ),
      creationMs: v.pipe(
        v.string(),
        v.description("The epoch milliseconds of the user's account creation."),
      ),
      email: v.pipe(v.string(), v.description('The email address of the user.')),
      emailVerified: v.pipe(
        v.boolean(),
        v.description(
          'Whether the email has been verified to be accessible by the user (OTP or similar).',
        ),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description('The phone number of the user, with country code.'),
      ),
      phoneVerified: v.pipe(
        v.boolean(),
        v.description(
          'Whether the phone number has been verified to be accessible by the user (OTP or similar).',
        ),
      ),
    }),
  ),
  v.description("Details about a user's account involved in the transaction."),
)

export type GoogleCloudRecaptchaenterpriseV1TransactionDataUser = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema
>

export const GoogleCloudRecaptchaenterpriseV1TransactionDataSchema = v.pipe(
  v.partial(
    v.object({
      billingAddress: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema,
        v.description('Address associated with the payment method when applicable.'),
      ),
      cardBin: v.pipe(
        v.string(),
        v.description(
          'The Bank Identification Number - generally the first 6 or 8 digits of the card.',
        ),
      ),
      cardLastFour: v.pipe(v.string(), v.description('The last four digits of the card.')),
      currencyCode: v.pipe(v.string(), v.description('The currency code in ISO-4217 format.')),
      gatewayInfo: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema,
        v.description("Information about the payment gateway's response to the transaction."),
      ),
      items: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema),
        v.description('Items purchased in this transaction.'),
      ),
      merchants: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema),
        v.description('Information about the user or users fulfilling the transaction.'),
      ),
      paymentMethod: v.pipe(
        v.string(),
        v.description(
          'The payment method for the transaction. The allowed values are: * credit-card * debit-card * gift-card * processor-{name} (If a third-party is used, for example, processor-paypal) * custom-{name} (If an alternative method is used, for example, custom-crypto)',
        ),
      ),
      shippingAddress: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema,
        v.description('Destination address if this transaction involves shipping a physical item.'),
      ),
      shippingValue: v.pipe(
        v.number(),
        v.description(
          'The value of shipping in the specified currency. 0 for free or no shipping.',
        ),
      ),
      transactionId: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the transaction. This custom identifier can be used to reference this transaction in the future, for example, labeling a refund or chargeback event. Two attempts at the same transaction should use the same transaction id.',
        ),
      ),
      user: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema,
        v.description('Information about the user paying/initiating the transaction.'),
      ),
      value: v.pipe(
        v.number(),
        v.description('The decimal value of the transaction in the specified currency.'),
      ),
    }),
  ),
  v.description(
    'Transaction data associated with a payment protected by reCAPTCHA Enterprise. All fields are optional.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1TransactionData = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TransactionDataSchema
>

export const GoogleCloudRecaptchaenterpriseV1EventSchema = v.pipe(
  v.partial(
    v.object({
      expectedAction: v.pipe(
        v.string(),
        v.description(
          'Optional. The expected action for this type of event. This should be the same action provided at token generation time on client-side platforms already integrated with recaptcha enterprise.',
        ),
      ),
      express: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Flag for a reCAPTCHA express request for an assessment without a token. If enabled, `site_key` must reference a SCORE key with WAF feature set to EXPRESS.',
        ),
      ),
      firewallPolicyEvaluation: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Flag for enabling firewall policy config assessment. If this flag is enabled, the firewall policy will be evaluated and a suggested firewall action will be returned in the response.',
        ),
      ),
      hashedAccountId: v.pipe(
        v.string(),
        v.description(
          'Optional. Unique stable hashed user identifier for the request. The identifier must be hashed using hmac-sha256 with stable secret.',
        ),
      ),
      headers: v.pipe(
        v.array(v.string()),
        v.description('Optional. HTTP header information about the request.'),
      ),
      ja3: v.pipe(v.string(), v.description('Optional. Optional JA3 fingerprint for SSL clients.')),
      requestedUri: v.pipe(
        v.string(),
        v.description(
          'Optional. The URI resource the user requested that triggered an assessment.',
        ),
      ),
      siteKey: v.pipe(
        v.string(),
        v.description(
          'Optional. The site key that was used to invoke reCAPTCHA Enterprise on your site and generate the token.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'Optional. The user response token provided by the reCAPTCHA Enterprise client-side integration on your site.',
        ),
      ),
      transactionData: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TransactionDataSchema,
        v.description(
          'Optional. Data describing a payment transaction to be assessed. Sending this data enables reCAPTCHA Enterprise Fraud Prevention and the FraudPreventionAssessment component in the response.',
        ),
      ),
      userAgent: v.pipe(
        v.string(),
        v.description(
          "Optional. The user agent present in the request from the user's device related to this event.",
        ),
      ),
      userIpAddress: v.pipe(
        v.string(),
        v.description(
          "Optional. The IP address in the request from the user's device related to this event.",
        ),
      ),
      wafTokenAssessment: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Flag for running WAF token assessment. If enabled, the token must be specified, and have been created by a WAF-enabled key.',
        ),
      ),
    }),
  ),
  v.description('The event being assessed.'),
)

export type GoogleCloudRecaptchaenterpriseV1Event = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1EventSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An allow action continues processing a request unimpeded.'),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionAllowAction = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A block action serves an HTTP error code a prevents the request from hitting the backend.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionBlockAction = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A redirect action returns a 307 (temporary redirect) response, pointing the user to a ReCaptcha interstitial page to attach a token.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectAction = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('The header key to set in the request to the backend server.'),
      ),
      value: v.pipe(
        v.string(),
        v.description('The header value to set in the request to the backend server.'),
      ),
    }),
  ),
  v.description(
    'A set header action sets a header and forwards the request to the backend. This can be used to trigger custom protection implemented on the backend.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderAction = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          'The address to redirect to. The target is a relative path in the current host. Example: "/blog/404.html".',
        ),
      ),
    }),
  ),
  v.description(
    'A substitute action transparently serves a different page than the one requested.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteAction = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallActionSchema = v.pipe(
  v.partial(
    v.object({
      allow: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema,
        v.description(
          'The user request did not match any policy and should be allowed access to the requested resource.',
        ),
      ),
      block: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema,
        v.description(
          'This action will deny access to a given page. The user will get an HTTP error code.',
        ),
      ),
      redirect: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema,
        v.description(
          'This action will redirect the request to a ReCaptcha interstitial to attach a token.',
        ),
      ),
      setHeader: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema,
        v.description(
          'This action will set a custom header but allow the request to continue to the customer backend.',
        ),
      ),
      substitute: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema,
        v.description(
          'This action will transparently serve a different page to an offending user.',
        ),
      ),
    }),
  ),
  v.description('An individual action. Each action represents what to do if a policy matches.'),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallAction = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallActionSchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1FirewallActionSchema),
        v.description(
          'The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.',
        ),
      ),
      condition: v.pipe(
        v.string(),
        v.description(
          'A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name for the FirewallPolicy in the format "projects/{project}/firewallpolicies/{firewallpolicy}".',
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          'The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.',
        ),
      ),
    }),
  ),
  v.description(
    'A FirewallPolicy represents a single matching pattern and resulting actions to take.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicy = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema
>

export const GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        GoogleRpcStatusSchema,
        v.description(
          'If the processing of a policy config fails, an error will be populated and the firewall_policy will be left empty.',
        ),
      ),
      firewallPolicy: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema,
        v.description(
          'Output only. The policy that matched the request. If more than one policy may match, this is the first match. If no policy matches the incoming request, the policy field will be left empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Policy config assessment.'),
)

export type GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessment = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema =
  v.pipe(
    v.partial(
      v.object({
        trust: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Probability (0-1) of this transaction attempt being executed in a behaviorally trustworthy way.',
          ),
        ),
      }),
    ),
    v.description('Information about behavioral trust of the transaction.'),
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdict =
  v.InferOutput<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema =
  v.pipe(
    v.partial(
      v.object({
        risk: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Probability (0-1) of this transaction attempt being part of a card testing attack.',
          ),
        ),
      }),
    ),
    v.description(
      'Information about card testing fraud, where an adversary is testing fraudulently obtained cards or brute forcing their details.',
    ),
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdict =
  v.InferOutput<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema =
  v.pipe(
    v.partial(
      v.object({
        risk: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Probability (0-1) of this transaction being executed with a stolen instrument.',
          ),
        ),
      }),
    ),
    v.description(
      'Information about stolen instrument fraud, where the user is not the legitimate owner of the instrument being used for the purchase.',
    ),
  )

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdict =
  v.InferOutput<
    typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema
  >

export const GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema = v.pipe(
  v.partial(
    v.object({
      behavioralTrustVerdict: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema,
        v.description('Assessment of this transaction for behavioral trust.'),
      ),
      cardTestingVerdict: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema,
        v.description(
          'Assessment of this transaction for risk of being part of a card testing attack.',
        ),
      ),
      stolenInstrumentVerdict: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema,
        v.description('Assessment of this transaction for risk of a stolen instrument.'),
      ),
      transactionRisk: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Probability (0-1) of this transaction being fraudulent. Summarizes the combined risk of attack vectors below.',
        ),
      ),
    }),
  ),
  v.description('Assessment for Fraud Prevention.'),
)

export type GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessment = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema = v.pipe(
  v.partial(
    v.object({
      encryptedLeakMatchPrefixes: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. List of prefixes of the encrypted potential password leaks that matched the given parameters. They must be compared with the client-side decryption prefix of `reencrypted_user_credentials_hash`',
        ),
        v.metadata({ readOnly: true }),
      ),
      encryptedUserCredentialsHash: v.pipe(
        v.string(),
        v.description(
          'Optional. Encrypted Scrypt hash of the canonicalized username+password. It is re-encrypted by the server and returned through `reencrypted_user_credentials_hash`.',
        ),
      ),
      lookupHashPrefix: v.pipe(
        v.string(),
        v.description(
          'Optional. Exactly 26-bit prefix of the SHA-256 hash of the canonicalized username. It is used to look up password leaks associated with that hash prefix.',
        ),
      ),
      reencryptedUserCredentialsHash: v.pipe(
        v.string(),
        v.description(
          'Output only. Corresponds to the re-encryption of the `encrypted_user_credentials_hash` field. It is used to match potential password leaks within `encrypted_leak_match_prefixes`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Private password leak verification info.'),
)

export type GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerification = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema
>

export const GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema = v.pipe(
  v.partial(
    v.object({
      extendedVerdictReasons: v.pipe(
        v.array(v.string()),
        v.description(
          'Extended verdict reasons to be used for experimentation only. The set of possible reasons is subject to change.',
        ),
      ),
      reasons: v.pipe(
        v.array(
          v.picklist([
            'CLASSIFICATION_REASON_UNSPECIFIED',
            'AUTOMATION',
            'UNEXPECTED_ENVIRONMENT',
            'TOO_MUCH_TRAFFIC',
            'UNEXPECTED_USAGE_PATTERNS',
            'LOW_CONFIDENCE_SCORE',
            'SUSPECTED_CARDING',
            'SUSPECTED_CHARGEBACK',
          ]),
        ),
        v.description('Reasons contributing to the risk analysis verdict.'),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Legitimate event score from 0.0 to 1.0. (1.0 means very likely legitimate traffic while 0.0 means very likely non-legitimate traffic).',
        ),
      ),
    }),
  ),
  v.description('Risk analysis result for an event.'),
)

export type GoogleCloudRecaptchaenterpriseV1RiskAnalysis = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema
>

export const GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(v.string(), v.description('Action name provided at token generation.')),
      androidPackageName: v.pipe(
        v.string(),
        v.description(
          'The name of the Android package with which the token was generated (Android keys only).',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('The timestamp corresponding to the generation of the token.'),
      ),
      hostname: v.pipe(
        v.string(),
        v.description('The hostname of the page on which the token was generated (Web keys only).'),
      ),
      invalidReason: v.pipe(
        v.picklist([
          'INVALID_REASON_UNSPECIFIED',
          'UNKNOWN_INVALID_REASON',
          'MALFORMED',
          'EXPIRED',
          'DUPE',
          'MISSING',
          'BROWSER_ERROR',
        ]),
        v.description('Reason associated with the response when valid = false.'),
      ),
      iosBundleId: v.pipe(
        v.string(),
        v.description(
          'The ID of the iOS bundle with which the token was generated (iOS keys only).',
        ),
      ),
      valid: v.pipe(
        v.boolean(),
        v.description(
          'Whether the provided user response token is valid. When valid = false, the reason could be specified in invalid_reason or it could also be due to a user failing to solve a challenge or a sitekey mismatch (i.e the sitekey used to generate the token was different than the one specified in the assessment).',
        ),
      ),
    }),
  ),
  v.description('Properties of the provided event token.'),
)

export type GoogleCloudRecaptchaenterpriseV1TokenProperties = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema
>

export const GoogleCloudRecaptchaenterpriseV1AssessmentSchema = v.pipe(
  v.partial(
    v.object({
      accountDefenderAssessment: v.pipe(
        GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema,
        v.description(
          'Assessment returned by account defender when a hashed_account_id is provided.',
        ),
      ),
      accountVerification: v.pipe(
        GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema,
        v.description(
          'Account verification information for identity verification. The assessment event must include a token and site key to use this feature.',
        ),
      ),
      event: v.pipe(
        GoogleCloudRecaptchaenterpriseV1EventSchema,
        v.description('The event being assessed.'),
      ),
      firewallPolicyAssessment: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema,
        v.description(
          'Assessment returned when firewall policies belonging to the project are evaluated using the field firewall_policy_evaluation.',
        ),
      ),
      fraudPreventionAssessment: v.pipe(
        GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema,
        v.description('Assessment returned by Fraud Prevention when TransactionData is provided.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
        ),
        v.metadata({ readOnly: true }),
      ),
      privatePasswordLeakVerification: v.pipe(
        GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema,
        v.description(
          'The private password leak verification field contains the parameters that are used to to check for leaks privately without sharing user credentials.',
        ),
      ),
      riskAnalysis: v.pipe(
        GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema,
        v.description('Output only. The risk analysis result for the event being assessed.'),
        v.metadata({ readOnly: true }),
      ),
      tokenProperties: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema,
        v.description('Output only. Properties of the provided event token.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A reCAPTCHA Enterprise assessment resource.'),
)

export type GoogleCloudRecaptchaenterpriseV1Assessment = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1AssessmentSchema
>

export const GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema = v.pipe(
  v.partial(
    v.object({
      failedCount: v.pipe(
        v.string(),
        v.description(
          'Count of submitted challenge solutions that were incorrect or otherwise deemed suspicious such that a subsequent challenge was triggered.',
        ),
      ),
      nocaptchaCount: v.pipe(
        v.string(),
        v.description('Count of nocaptchas (successful verification without a challenge) issued.'),
      ),
      pageloadCount: v.pipe(
        v.string(),
        v.description(
          'Count of reCAPTCHA checkboxes or badges rendered. This is mostly equivalent to a count of pageloads for pages that include reCAPTCHA.',
        ),
      ),
      passedCount: v.pipe(
        v.string(),
        v.description(
          'Count of nocaptchas (successful verification without a challenge) plus submitted challenge solutions that were correct and resulted in verification.',
        ),
      ),
    }),
  ),
  v.description('Metrics related to challenges.'),
)

export type GoogleCloudRecaptchaenterpriseV1ChallengeMetrics = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowAllBundleIds: v.pipe(
        v.boolean(),
        v.description('If set to true, allowed_bundle_ids are not enforced.'),
      ),
      allowedBundleIds: v.pipe(
        v.array(v.string()),
        v.description(
          "iOS bundle ids of apps allowed to use the key. Example: 'com.companyname.productname.appname'",
        ),
      ),
    }),
  ),
  v.description('Settings specific to keys that can be used by iOS apps.'),
)

export type GoogleCloudRecaptchaenterpriseV1IOSKeySettings = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      testingChallenge: v.pipe(
        v.picklist(['TESTING_CHALLENGE_UNSPECIFIED', 'NOCAPTCHA', 'UNSOLVABLE_CHALLENGE']),
        v.description(
          'For challenge-based keys only (CHECKBOX, INVISIBLE), all challenge requests for this site will return nocaptcha if NOCAPTCHA, or an unsolvable challenge if CHALLENGE.',
        ),
      ),
      testingScore: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'All assessments for this Key will return this score. Must be between 0 (likely not legitimate) and 1 (likely legitimate) inclusive.',
        ),
      ),
    }),
  ),
  v.description('Options for user acceptance testing.'),
)

export type GoogleCloudRecaptchaenterpriseV1TestingOptions = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema
>

export const GoogleCloudRecaptchaenterpriseV1WafSettingsSchema = v.pipe(
  v.partial(
    v.object({
      wafFeature: v.pipe(
        v.picklist([
          'WAF_FEATURE_UNSPECIFIED',
          'CHALLENGE_PAGE',
          'SESSION_TOKEN',
          'ACTION_TOKEN',
          'EXPRESS',
        ]),
        v.description('Required. The WAF feature for which this key is enabled.'),
      ),
      wafService: v.pipe(
        v.picklist(['WAF_SERVICE_UNSPECIFIED', 'CA', 'FASTLY']),
        v.description('Required. The WAF service that uses this key.'),
      ),
    }),
  ),
  v.description('Settings specific to keys that can be used for WAF (Web Application Firewall).'),
)

export type GoogleCloudRecaptchaenterpriseV1WafSettings = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1WafSettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowAllDomains: v.pipe(
        v.boolean(),
        v.description('If set to true, it means allowed_domains will not be enforced.'),
      ),
      allowAmpTraffic: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the key can be used on AMP (Accelerated Mobile Pages) websites. This is supported only for the SCORE integration type.',
        ),
      ),
      allowedDomains: v.pipe(
        v.array(v.string()),
        v.description(
          "Domains or subdomains of websites allowed to use the key. All subdomains of an allowed domain are automatically allowed. A valid domain requires a host and must not include any path, port, query or fragment. Examples: 'example.com' or 'subdomain.example.com'",
        ),
      ),
      challengeSecurityPreference: v.pipe(
        v.picklist([
          'CHALLENGE_SECURITY_PREFERENCE_UNSPECIFIED',
          'USABILITY',
          'BALANCE',
          'SECURITY',
        ]),
        v.description(
          'Settings for the frequency and difficulty at which this key triggers captcha challenges. This should only be specified for IntegrationTypes CHECKBOX and INVISIBLE.',
        ),
      ),
      integrationType: v.pipe(
        v.picklist(['INTEGRATION_TYPE_UNSPECIFIED', 'SCORE', 'CHECKBOX', 'INVISIBLE']),
        v.description('Required. Describes how this key is integrated with the website.'),
      ),
    }),
  ),
  v.description('Settings specific to keys that can be used by websites.'),
)

export type GoogleCloudRecaptchaenterpriseV1WebKeySettings = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema
>

export const GoogleCloudRecaptchaenterpriseV1KeySchema = v.pipe(
  v.partial(
    v.object({
      androidSettings: v.pipe(
        GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema,
        v.description('Settings for keys that can be used by Android apps.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp corresponding to the creation of this key.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Human-readable display name of this key. Modifiable by user.'),
      ),
      iosSettings: v.pipe(
        GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema,
        v.description('Settings for keys that can be used by iOS apps.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('See Creating and managing labels.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name for the Key in the format "projects/{project}/keys/{key}".',
        ),
      ),
      testingOptions: v.pipe(
        GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema,
        v.description('Options for user acceptance testing.'),
      ),
      wafSettings: v.pipe(
        GoogleCloudRecaptchaenterpriseV1WafSettingsSchema,
        v.description('Settings for WAF'),
      ),
      webSettings: v.pipe(
        GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema,
        v.description('Settings for keys that can be used by websites.'),
      ),
    }),
  ),
  v.description(
    'A key used to identify and configure applications (web and/or mobile) that use reCAPTCHA Enterprise.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1Key = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1KeySchema
>

export const GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      firewallPolicies: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema),
        v.description('Policy details.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. It is set to empty if no policies remain in results.',
        ),
      ),
    }),
  ),
  v.description('Response to request to list firewall policies belonging to a key.'),
)

export type GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponse = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      keys: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1KeySchema),
        v.description('Key details.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. It is set to empty if no keys remain in results.',
        ),
      ),
    }),
  ),
  v.description('Response to request to list keys in a project.'),
)

export type GoogleCloudRecaptchaenterpriseV1ListKeysResponse = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      hashedAccountId: v.pipe(
        v.string(),
        v.description(
          'The unique stable hashed user identifier of the member. The identifier corresponds to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name for this membership in the format `projects/{project}/relatedaccountgroups/{relatedaccountgroup}/memberships/{membership}`.',
        ),
      ),
    }),
  ),
  v.description('A membership in a group of related accounts.'),
)

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembership = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        relatedAccountGroupMemberships: v.pipe(
          v.array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema),
          v.description('The memberships listed by the query.'),
        ),
      }),
    ),
    v.description('The response to a `ListRelatedAccountGroupMemberships` call.'),
  )

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponse =
  v.InferOutput<
    typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema
  >

export const GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name for the related account group in the format `projects/{project}/relatedaccountgroups/{related_account_group}`.',
        ),
      ),
    }),
  ),
  v.description('A group of related accounts.'),
)

export type GoogleCloudRecaptchaenterpriseV1RelatedAccountGroup = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema
>

export const GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      relatedAccountGroups: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema),
        v.description('The groups of related accounts listed by the query.'),
      ),
    }),
  ),
  v.description('The response to a `ListRelatedAccountGroups` call.'),
)

export type GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponse = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema = v.pipe(
  v.partial(
    v.object({
      scoreBuckets: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Map key is score value multiplied by 100. The scores are discrete values between [0, 1]. The maximum number of buckets is on order of a few dozen, but typically much lower (ie. 10).',
        ),
      ),
    }),
  ),
  v.description('Score distribution.'),
)

export type GoogleCloudRecaptchaenterpriseV1ScoreDistribution = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema
>

export const GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema = v.pipe(
  v.partial(
    v.object({
      actionMetrics: v.pipe(
        v.record(v.string(), GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema),
        v.description(
          'Action-based metrics. The map key is the action name which specified by the site owners at time of the "execute" client-side call.',
        ),
      ),
      overallMetrics: v.pipe(
        GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema,
        v.description('Aggregated score metrics for all traffic.'),
      ),
    }),
  ),
  v.description('Metrics related to scoring.'),
)

export type GoogleCloudRecaptchaenterpriseV1ScoreMetrics = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1MetricsSchema = v.pipe(
  v.partial(
    v.object({
      challengeMetrics: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema),
        v.description(
          'Metrics will be continuous and in order by dates, and in the granularity of day. Only challenge-based keys (CHECKBOX, INVISIBLE), will have challenge-based data.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the metrics, in the format "projects/{project}/keys/{key}/metrics".',
        ),
        v.metadata({ readOnly: true }),
      ),
      scoreMetrics: v.pipe(
        v.array(GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema),
        v.description(
          'Metrics will be continuous and in order by dates, and in the granularity of day. All Key types should have score-based data.',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('Inclusive start time aligned to a day (UTC).')),
    }),
  ),
  v.description('Metrics for a single Key.'),
)

export type GoogleCloudRecaptchaenterpriseV1Metrics = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1MetricsSchema
>

export const GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      skipBillingCheck: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.',
        ),
      ),
    }),
  ),
  v.description('The migrate key request message.'),
)

export type GoogleCloudRecaptchaenterpriseV1MigrateKeyRequest = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema
>

export const GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      legacySecretKey: v.pipe(
        v.string(),
        v.description(
          'The secret key (also known as shared secret) authorizes communication between your application backend and the reCAPTCHA Enterprise server to create an assessment. The secret key needs to be kept safe for security purposes.',
        ),
      ),
    }),
  ),
  v.description(
    'Secret key is used only in legacy reCAPTCHA. It must be used in a 3rd party integration with legacy reCAPTCHA.',
  ),
)

export type GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponse = v.InferOutput<
  typeof GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema
>

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        hashedAccountId: v.pipe(
          v.string(),
          v.description(
            'Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
          ),
        ),
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.',
          ),
        ),
        pageToken: v.pipe(
          v.string(),
          v.description(
            'Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.',
          ),
        ),
      }),
    ),
    v.description('The request message to search related account group memberships.'),
  )

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequest =
  v.InferOutput<
    typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema
  >

export const GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        relatedAccountGroupMemberships: v.pipe(
          v.array(GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema),
          v.description('The queried memberships.'),
        ),
      }),
    ),
    v.description('The response to a `SearchRelatedAccountGroupMemberships` call.'),
  )

export type GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponse =
  v.InferOutput<
    typeof GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema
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
  param: v.object({ key: v.string() }),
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
  response: GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema,
})

export const getV1NameHandler = defineHandler({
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
  response: GoogleCloudRecaptchaenterpriseV1MetricsSchema,
})

export const deleteV1NameHandler = defineHandler({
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

export const patchV1NameHandler = defineHandler({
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
  json: GoogleCloudRecaptchaenterpriseV1KeySchema,
  response: GoogleCloudRecaptchaenterpriseV1KeySchema,
})

export const postV1NameAnnotateHandler = defineHandler({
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
  json: GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentRequestSchema,
  response: GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema,
})

export const postV1NameMigrateHandler = defineHandler({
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
  json: GoogleCloudRecaptchaenterpriseV1MigrateKeyRequestSchema,
  response: GoogleCloudRecaptchaenterpriseV1KeySchema,
})

export const postV1ParentAssessmentsHandler = defineHandler({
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
  json: GoogleCloudRecaptchaenterpriseV1AssessmentSchema,
  response: GoogleCloudRecaptchaenterpriseV1AssessmentSchema,
})

export const getV1ParentFirewallpoliciesHandler = defineHandler({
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
  response: GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema,
})

export const postV1ParentFirewallpoliciesHandler = defineHandler({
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
  json: GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema,
  response: GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema,
})

export const getV1ParentKeysHandler = defineHandler({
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
  response: GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema,
})

export const postV1ParentKeysHandler = defineHandler({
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
  json: GoogleCloudRecaptchaenterpriseV1KeySchema,
  response: GoogleCloudRecaptchaenterpriseV1KeySchema,
})

export const getV1ParentMembershipsHandler = defineHandler({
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
  response: GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema,
})

export const getV1ParentRelatedaccountgroupsHandler = defineHandler({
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
  response: GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema,
})

export const postV1ProjectRelatedaccountgroupmembershipsSearchHandler = defineHandler({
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
  json: GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema,
  response: GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema,
})
