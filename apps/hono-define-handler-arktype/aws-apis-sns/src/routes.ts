import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DelegateSchema = type('string')

export type Delegate = typeof DelegateSchema.infer

export const ActionSchema = type('string')

export type Action = typeof ActionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const AuthorizationErrorExceptionSchema = type('unknown')

export type AuthorizationErrorException = typeof AuthorizationErrorExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CheckIfPhoneNumberIsOptedOutResponseSchema = type({
  'isOptedOut?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the phone number is opted out:</p> <ul> <li> <p> <code>true</code> – The phone number is opted out, meaning you cannot publish SMS messages to it.</p> </li> <li> <p> <code>false</code> – The phone number is opted in, meaning you can publish SMS messages to it.</p> </li> </ul>',
    ),
  ),
}).describe('The response from the <code>CheckIfPhoneNumberIsOptedOut</code> action.')

export type CheckIfPhoneNumberIsOptedOutResponse =
  typeof CheckIfPhoneNumberIsOptedOutResponseSchema.infer

export const ThrottledExceptionSchema = type('unknown')

export type ThrottledException = typeof ThrottledExceptionSchema.infer

export const SubscriptionARNSchema = type('string')

export type SubscriptionARN = typeof SubscriptionARNSchema.infer

export const ConfirmSubscriptionResponseSchema = type({
  'SubscriptionArn?': type(SubscriptionARNSchema).and(
    type('unknown').describe('The ARN of the created subscription.'),
  ),
}).describe('Response for ConfirmSubscriptions action.')

export type ConfirmSubscriptionResponse = typeof ConfirmSubscriptionResponseSchema.infer

export const SubscriptionLimitExceededExceptionSchema = type('unknown')

export type SubscriptionLimitExceededException =
  typeof SubscriptionLimitExceededExceptionSchema.infer

export const FilterPolicyLimitExceededExceptionSchema = type('unknown')

export type FilterPolicyLimitExceededException =
  typeof FilterPolicyLimitExceededExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CreatePlatformApplicationResponseSchema = type({
  'PlatformApplicationArn?': type(StringSchema).and(
    type('unknown').describe('PlatformApplicationArn is returned.'),
  ),
}).describe('Response from CreatePlatformApplication action.')

export type CreatePlatformApplicationResponse = typeof CreatePlatformApplicationResponseSchema.infer

export const CreateEndpointResponseSchema = type({
  'EndpointArn?': type(StringSchema).and(
    type('unknown').describe('EndpointArn returned from CreateEndpoint action.'),
  ),
}).describe('Response from CreateEndpoint action.')

export type CreateEndpointResponse = typeof CreateEndpointResponseSchema.infer

export const CreateSMSSandboxPhoneNumberResultSchema = type({})

export type CreateSMSSandboxPhoneNumberResult = typeof CreateSMSSandboxPhoneNumberResultSchema.infer

export const OptedOutExceptionSchema = type('unknown')

export type OptedOutException = typeof OptedOutExceptionSchema.infer

export const UserErrorExceptionSchema = type('unknown')

export type UserErrorException = typeof UserErrorExceptionSchema.infer

export const TopicARNSchema = type('string')

export type TopicARN = typeof TopicARNSchema.infer

export const CreateTopicResponseSchema = type({
  'TopicArn?': type(TopicARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the created topic.'),
  ),
}).describe('Response from CreateTopic action.')

export type CreateTopicResponse = typeof CreateTopicResponseSchema.infer

export const AttributeValueSchema = type('string')

export type AttributeValue = typeof AttributeValueSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The required key portion of the tag.')),
  Value: type(TagValueSchema).and(
    type('unknown').describe('The optional value portion of the tag.'),
  ),
}).describe('The list of tags to be added to the specified topic.')

export type Tag = typeof TagSchema.infer

export const TopicLimitExceededExceptionSchema = type('unknown')

export type TopicLimitExceededException = typeof TopicLimitExceededExceptionSchema.infer

export const InvalidSecurityExceptionSchema = type('unknown')

export type InvalidSecurityException = typeof InvalidSecurityExceptionSchema.infer

export const TagLimitExceededExceptionSchema = type('unknown')

export type TagLimitExceededException = typeof TagLimitExceededExceptionSchema.infer

export const StaleTagExceptionSchema = type('unknown')

export type StaleTagException = typeof StaleTagExceptionSchema.infer

export const TagPolicyExceptionSchema = type('unknown')

export type TagPolicyException = typeof TagPolicyExceptionSchema.infer

export const ConcurrentAccessExceptionSchema = type('unknown')

export type ConcurrentAccessException = typeof ConcurrentAccessExceptionSchema.infer

export const DeleteSMSSandboxPhoneNumberResultSchema = type({})

export type DeleteSMSSandboxPhoneNumberResult = typeof DeleteSMSSandboxPhoneNumberResultSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const GetDataProtectionPolicyResponseSchema = type({
  'DataProtectionPolicy?': type(AttributeValueSchema).and(
    type('unknown').describe(
      'Retrieves the <code>DataProtectionPolicy</code> in JSON string format.',
    ),
  ),
})

export type GetDataProtectionPolicyResponse = typeof GetDataProtectionPolicyResponseSchema.infer

export const MapStringToStringSchema = type({ '[string]': StringSchema })

export type MapStringToString = typeof MapStringToStringSchema.infer

export const GetEndpointAttributesResponseSchema = type({
  'Attributes?': type(MapStringToStringSchema).and(
    type('unknown').describe(
      '<p>Attributes include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> <note> <p>The device token for the iOS platform is returned in lowercase.</p> </note> </li> </ul>',
    ),
  ),
}).describe('Response from GetEndpointAttributes of the EndpointArn.')

export type GetEndpointAttributesResponse = typeof GetEndpointAttributesResponseSchema.infer

export const GetPlatformApplicationAttributesResponseSchema = type({
  'Attributes?': type(MapStringToStringSchema).and(
    type('unknown').describe(
      "<p>Attributes include the following:</p> <ul> <li> <p> <code>AppleCertificateExpiryDate</code> – The expiry date of the SSL certificate used to configure certificate-based authentication.</p> </li> <li> <p> <code>ApplePlatformTeamID</code> – The Apple developer account ID used to configure token-based authentication.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The app identifier used to configure token-based authentication.</p> </li> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which EndpointCreated event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which EndpointDeleted event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which EndpointUpdate event notifications should be sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which DeliveryFailure event notifications should be sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> </ul>",
    ),
  ),
}).describe('Response for GetPlatformApplicationAttributes action.')

export type GetPlatformApplicationAttributesResponse =
  typeof GetPlatformApplicationAttributesResponseSchema.infer

export const GetSMSAttributesResponseSchema = type({
  'attributes?': type(MapStringToStringSchema).and(
    type('unknown').describe('The SMS attribute names and their values.'),
  ),
}).describe('The response from the <code>GetSMSAttributes</code> request.')

export type GetSMSAttributesResponse = typeof GetSMSAttributesResponseSchema.infer

export const GetSMSSandboxAccountStatusResultSchema = type({
  IsInSandbox: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the calling Amazon Web Services account is in the SMS sandbox.',
    ),
  ),
})

export type GetSMSSandboxAccountStatusResult = typeof GetSMSSandboxAccountStatusResultSchema.infer

export const SubscriptionAttributesMapSchema = type({ '[string]': AttributeValueSchema })

export type SubscriptionAttributesMap = typeof SubscriptionAttributesMapSchema.infer

export const GetSubscriptionAttributesResponseSchema = type({
  'Attributes?': type(SubscriptionAttributesMapSchema).and(
    type('unknown').describe(
      "<p>A map of the subscription's attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>ConfirmationWasAuthenticated</code> – <code>true</code> if the subscription confirmation request was authenticated.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the subscription's delivery policy.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy that takes into account the topic delivery policy and account system defaults.</p> </li> <li> <p> <code>FilterPolicy</code> – The filter policy JSON that is assigned to the subscription. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html\">Amazon SNS Message Filtering</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the subscription's owner.</p> </li> <li> <p> <code>PendingConfirmation</code> – <code>true</code> if the subscription hasn't been confirmed. To confirm a pending subscription, call the <code>ConfirmSubscription</code> action with a confirmation token.</p> </li> <li> <p> <code>RawMessageDelivery</code> – <code>true</code> if raw message delivery is enabled for the subscription. Raw messages are free of JSON formatting and can be sent to HTTP/S and Amazon SQS endpoints.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> <li> <p> <code>SubscriptionArn</code> – The subscription's ARN.</p> </li> <li> <p> <code>TopicArn</code> – The topic ARN that the subscription is associated with.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html\">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>",
    ),
  ),
}).describe('Response for GetSubscriptionAttributes action.')

export type GetSubscriptionAttributesResponse = typeof GetSubscriptionAttributesResponseSchema.infer

export const TopicAttributesMapSchema = type({ '[string]': AttributeValueSchema })

export type TopicAttributesMap = typeof TopicAttributesMapSchema.infer

export const GetTopicAttributesResponseSchema = type({
  'Attributes?': type(TopicAttributesMapSchema).and(
    type('unknown').describe(
      '<p>A map of the topic\'s attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the topic\'s delivery policy.</p> </li> <li> <p> <code>DisplayName</code> – The human-readable name used in the <code>From</code> field for notifications to <code>email</code> and <code>email-json</code> endpoints.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy, taking system defaults into account.</p> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the topic\'s owner.</p> </li> <li> <p> <code>Policy</code> – The JSON serialization of the topic\'s access control policy.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS.</p> <ul> <li> <p>By default, <code>SignatureVersion</code> is set to <b>1</b>. The signature is a Base64-encoded <b>SHA1withRSA</b> signature.</p> </li> <li> <p>When you set <code>SignatureVersion</code> to <b>2</b>. Amazon SNS uses a Base64-encoded <b>SHA256withRSA</b> signature. </p> <note> <p>If the API response does not include the <code>SignatureVersion</code> attribute, it means that the <code>SignatureVersion</code> for the topic has value <b>1</b>.</p> </note> </li> </ul> </li> <li> <p> <code>SubscriptionsConfirmed</code> – The number of confirmed subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsDeleted</code> – The number of deleted subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsPending</code> – The number of subscriptions pending confirmation for the topic.</p> </li> <li> <p> <code>TopicArn</code> – The topic\'s ARN.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> - The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>.</p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
    ),
  ),
}).describe('Response for GetTopicAttributes action.')

export type GetTopicAttributesResponse = typeof GetTopicAttributesResponseSchema.infer

export const EndpointSchema = type({
  'EndpointArn?': type(StringSchema).and(
    type('unknown').describe('The <code>EndpointArn</code> for mobile app and device.'),
  ),
  'Attributes?': type(MapStringToStringSchema).and(
    type('unknown').describe('Attributes for endpoint.'),
  ),
}).describe('The endpoint for mobile app and device.')

export type Endpoint = typeof EndpointSchema.infer

export const ListOfEndpointsSchema = type(EndpointSchema).array()

export type ListOfEndpoints = typeof ListOfEndpointsSchema.infer

export const ListEndpointsByPlatformApplicationResponseSchema = type({
  'Endpoints?': type(ListOfEndpointsSchema).and(
    type('unknown').describe('Endpoints returned for ListEndpointsByPlatformApplication action.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'NextToken string is returned when calling ListEndpointsByPlatformApplication action if additional records are available after the first page results.',
    ),
  ),
}).describe('Response for ListEndpointsByPlatformApplication action.')

export type ListEndpointsByPlatformApplicationResponse =
  typeof ListEndpointsByPlatformApplicationResponseSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const Iso2CountryCodeSchema = type('string')
  .and(/^[A-Za-z]{2}$/)
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
  .describe(
    'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region. For example, GB or US.',
  )

export type Iso2CountryCode = typeof Iso2CountryCodeSchema.infer

export const RouteTypeSchema = type("'Transactional' | 'Promotional' | 'Premium'").describe(
  'Enum listing out all supported route types. The following enum values are supported. 1. Transactional : Non-marketing traffic 2. Promotional : Marketing 3. Premium : Premium routes for OTP delivery to the carriers',
)

export type RouteType = typeof RouteTypeSchema.infer

export const NumberCapabilitySchema = type("'SMS' | 'MMS' | 'VOICE'").describe(
  'Enum listing out all supported number capabilities.',
)

export type NumberCapability = typeof NumberCapabilitySchema.infer

export const NumberCapabilityListSchema = type(NumberCapabilitySchema)
  .array()
  .describe('List of number capability (SMS,MMS,Voice).')

export type NumberCapabilityList = typeof NumberCapabilityListSchema.infer

export const PhoneNumberInformationSchema = type({
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the phone number was created.'),
  ),
  'PhoneNumber?': type(StringSchema).and(type('unknown').describe('The phone number.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The status of the phone number.')),
  'Iso2CountryCode?': type(Iso2CountryCodeSchema).and(
    type('unknown').describe(
      'The two-character code for the country or region, in ISO 3166-1 alpha-2 format.',
    ),
  ),
  'RouteType?': type(RouteTypeSchema).and(
    type('unknown').describe('The list of supported routes.'),
  ),
  'NumberCapabilities?': type(NumberCapabilityListSchema).and(
    type('unknown').describe('The capabilities of each phone number.'),
  ),
}).describe('A list of phone numbers and their metadata.')

export type PhoneNumberInformation = typeof PhoneNumberInformationSchema.infer

export const PhoneNumberInformationListSchema = type(PhoneNumberInformationSchema)
  .array()
  .describe('List of customer owned phone numbers.')

export type PhoneNumberInformationList = typeof PhoneNumberInformationListSchema.infer

export const ListOriginationNumbersResultSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A <code>NextToken</code> string is returned when you call the <code>ListOriginationNumbers</code> operation if additional pages of records are available.',
    ),
  ),
  'PhoneNumbers?': type(PhoneNumberInformationListSchema).and(
    type('unknown').describe(
      "A list of the calling account's verified and pending origination numbers.",
    ),
  ),
})

export type ListOriginationNumbersResult = typeof ListOriginationNumbersResultSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const PhoneNumberSchema = type('string')

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const PhoneNumberListSchema = type(PhoneNumberSchema).array()

export type PhoneNumberList = typeof PhoneNumberListSchema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const ListPhoneNumbersOptedOutResponseSchema = type({
  'phoneNumbers?': type(PhoneNumberListSchema).and(
    type('unknown').describe(
      'A list of phone numbers that are opted out of receiving SMS messages. The list is paginated, and each page can contain up to 100 phone numbers.',
    ),
  ),
  'nextToken?': type(String2Schema).and(
    type('unknown').describe(
      'A <code>NextToken</code> string is returned when you call the <code>ListPhoneNumbersOptedOut</code> action if additional records are available after the first page of results.',
    ),
  ),
}).describe('The response from the <code>ListPhoneNumbersOptedOut</code> action.')

export type ListPhoneNumbersOptedOutResponse = typeof ListPhoneNumbersOptedOutResponseSchema.infer

export const PlatformApplicationSchema = type({
  'PlatformApplicationArn?': type(StringSchema).and(
    type('unknown').describe('PlatformApplicationArn for platform application object.'),
  ),
  'Attributes?': type(MapStringToStringSchema).and(
    type('unknown').describe('Attributes for platform application object.'),
  ),
}).describe('Platform application object.')

export type PlatformApplication = typeof PlatformApplicationSchema.infer

export const ListOfPlatformApplicationsSchema = type(PlatformApplicationSchema).array()

export type ListOfPlatformApplications = typeof ListOfPlatformApplicationsSchema.infer

export const ListPlatformApplicationsResponseSchema = type({
  'PlatformApplications?': type(ListOfPlatformApplicationsSchema).and(
    type('unknown').describe(
      'Platform applications returned when calling ListPlatformApplications action.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'NextToken string is returned when calling ListPlatformApplications action if additional records are available after the first page results.',
    ),
  ),
}).describe('Response for ListPlatformApplications action.')

export type ListPlatformApplicationsResponse = typeof ListPlatformApplicationsResponseSchema.infer

export const PhoneNumberStringSchema = type('string')
  .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type PhoneNumberString = typeof PhoneNumberStringSchema.infer

export const SMSSandboxPhoneNumberVerificationStatusSchema = type(
  "'Pending' | 'Verified'",
).describe(
  'Enum listing out all supported destination phone number verification statuses. The following enum values are supported. 1. PENDING : The destination phone number is pending verification. 2. VERIFIED : The destination phone number is verified.',
)

export type SMSSandboxPhoneNumberVerificationStatus =
  typeof SMSSandboxPhoneNumberVerificationStatusSchema.infer

export const SMSSandboxPhoneNumberSchema = type({
  'PhoneNumber?': type(PhoneNumberStringSchema).and(
    type('unknown').describe('The destination phone number.'),
  ),
  'Status?': type(SMSSandboxPhoneNumberVerificationStatusSchema).and(
    type('unknown').describe("The destination phone number's verification status."),
  ),
}).describe(
  '<p>A verified or pending destination phone number in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
)

export type SMSSandboxPhoneNumber = typeof SMSSandboxPhoneNumberSchema.infer

export const SMSSandboxPhoneNumberListSchema = type(SMSSandboxPhoneNumberSchema).array()

export type SMSSandboxPhoneNumberList = typeof SMSSandboxPhoneNumberListSchema.infer

export const ListSMSSandboxPhoneNumbersResultSchema = type({
  PhoneNumbers: type(SMSSandboxPhoneNumberListSchema).and(
    type('unknown').describe("A list of the calling account's pending and verified phone numbers."),
  ),
  'NextToken?': type(String2Schema).and(
    type('unknown').describe(
      'A <code>NextToken</code> string is returned when you call the <code>ListSMSSandboxPhoneNumbersInput</code> operation if additional pages of records are available.',
    ),
  ),
})

export type ListSMSSandboxPhoneNumbersResult = typeof ListSMSSandboxPhoneNumbersResultSchema.infer

export const AccountSchema = type('string')

export type Account = typeof AccountSchema.infer

export const ProtocolSchema = type('string')

export type Protocol = typeof ProtocolSchema.infer

export const Endpoint2Schema = type('string')

export type Endpoint2 = typeof Endpoint2Schema.infer

export const SubscriptionSchema = type({
  'SubscriptionArn?': type(SubscriptionARNSchema).and(
    type('unknown').describe("The subscription's ARN."),
  ),
  'Owner?': type(AccountSchema).and(type('unknown').describe("The subscription's owner.")),
  'Protocol?': type(ProtocolSchema).and(type('unknown').describe("The subscription's protocol.")),
  'Endpoint?': type(Endpoint2Schema).and(
    type('unknown').describe("The subscription's endpoint (format depends on the protocol)."),
  ),
  'TopicArn?': type(TopicARNSchema).and(
    type('unknown').describe("The ARN of the subscription's topic."),
  ),
}).describe('A wrapper type for the attributes of an Amazon SNS subscription.')

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionsListSchema = type(SubscriptionSchema).array()

export type SubscriptionsList = typeof SubscriptionsListSchema.infer

export const ListSubscriptionsResponseSchema = type({
  'Subscriptions?': type(SubscriptionsListSchema).and(
    type('unknown').describe('A list of subscriptions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token to pass along to the next <code>ListSubscriptions</code> request. This element is returned if there are more subscriptions to retrieve.',
    ),
  ),
}).describe('Response for ListSubscriptions action')

export type ListSubscriptionsResponse = typeof ListSubscriptionsResponseSchema.infer

export const ListSubscriptionsByTopicResponseSchema = type({
  'Subscriptions?': type(SubscriptionsListSchema).and(
    type('unknown').describe('A list of subscriptions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token to pass along to the next <code>ListSubscriptionsByTopic</code> request. This element is returned if there are more subscriptions to retrieve.',
    ),
  ),
}).describe('Response for ListSubscriptionsByTopic action.')

export type ListSubscriptionsByTopicResponse = typeof ListSubscriptionsByTopicResponseSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the specified topic.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TopicSchema = type({
  'TopicArn?': type(TopicARNSchema).and(type('unknown').describe("The topic's ARN.")),
}).describe(
  "A wrapper type for the topic's Amazon Resource Name (ARN). To retrieve a topic's attributes, use <code>GetTopicAttributes</code>.",
)

export type Topic = typeof TopicSchema.infer

export const TopicsListSchema = type(TopicSchema).array()

export type TopicsList = typeof TopicsListSchema.infer

export const ListTopicsResponseSchema = type({
  'Topics?': type(TopicsListSchema).and(type('unknown').describe('A list of topic ARNs.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token to pass along to the next <code>ListTopics</code> request. This element is returned if there are additional topics to retrieve.',
    ),
  ),
}).describe('Response for ListTopics action.')

export type ListTopicsResponse = typeof ListTopicsResponseSchema.infer

export const OptInPhoneNumberResponseSchema = type({}).describe(
  'The response for the OptInPhoneNumber action.',
)

export type OptInPhoneNumberResponse = typeof OptInPhoneNumberResponseSchema.infer

export const MessageIdSchema = type('string')

export type MessageId = typeof MessageIdSchema.infer

export const PublishResponseSchema = type({
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      '<p>Unique identifier assigned to the published message.</p> <p>Length Constraint: Maximum 100 characters</p>',
    ),
  ),
  'SequenceNumber?': type(StringSchema).and(
    type('unknown').describe(
      '<p>This response element applies only to FIFO (first-in-first-out) topics. </p> <p>The sequence number is a large, non-consecutive number that Amazon SNS assigns to each message. The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for each <code>MessageGroupId</code>.</p>',
    ),
  ),
}).describe('Response for Publish action.')

export type PublishResponse = typeof PublishResponseSchema.infer

export const BinarySchema = type('string')

export type Binary = typeof BinarySchema.infer

export const MessageAttributeValueSchema = type({
  DataType: type(StringSchema).and(
    type('unknown').describe(
      'Amazon SNS supports the following logical data types: String, String.Array, Number, and Binary. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html#SNSMessageAttributes.DataTypes">Message Attribute Data Types</a>.',
    ),
  ),
  'StringValue?': type(StringSchema).and(
    type('unknown').describe(
      'Strings are Unicode with UTF8 binary encoding. For a list of code values, see <a href="https://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
    ),
  ),
  'BinaryValue?': type(BinarySchema).and(
    type('unknown').describe(
      'Binary type attributes can store any binary data, for example, compressed data, encrypted data, or images.',
    ),
  ),
}).describe(
  '<p>The user-specified message attribute value. For string data types, the value attribute has the same restrictions on the content as the message body. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a>.</p> <p>Name, type, and value must not be empty or null. In addition, the message body should not be empty or null. All parts of the message attribute, including name, type, and value, are included in the message size restriction, which is currently 256 KB (262,144 bytes). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html">Amazon SNS message attributes</a> and <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide.</i> </p>',
)

export type MessageAttributeValue = typeof MessageAttributeValueSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const EndpointDisabledExceptionSchema = type('unknown')

export type EndpointDisabledException = typeof EndpointDisabledExceptionSchema.infer

export const PlatformApplicationDisabledExceptionSchema = type('unknown')

export type PlatformApplicationDisabledException =
  typeof PlatformApplicationDisabledExceptionSchema.infer

export const KMSDisabledExceptionSchema = type('unknown')

export type KMSDisabledException = typeof KMSDisabledExceptionSchema.infer

export const KMSInvalidStateExceptionSchema = type('unknown')

export type KMSInvalidStateException = typeof KMSInvalidStateExceptionSchema.infer

export const KMSNotFoundExceptionSchema = type('unknown')

export type KMSNotFoundException = typeof KMSNotFoundExceptionSchema.infer

export const KMSOptInRequiredSchema = type('unknown')

export type KMSOptInRequired = typeof KMSOptInRequiredSchema.infer

export const KMSThrottlingExceptionSchema = type('unknown')

export type KMSThrottlingException = typeof KMSThrottlingExceptionSchema.infer

export const KMSAccessDeniedExceptionSchema = type('unknown')

export type KMSAccessDeniedException = typeof KMSAccessDeniedExceptionSchema.infer

export const PublishBatchResultEntrySchema = type({
  'Id?': type(StringSchema).and(
    type('unknown').describe('The <code>Id</code> of an entry in a batch request.'),
  ),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('An identifier for the message.'),
  ),
  'SequenceNumber?': type(StringSchema).and(
    type('unknown').describe(
      '<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The large, non-consecutive number that Amazon SNS assigns to each message.</p> <p>The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for a particular <code>MessageGroupId</code>.</p>',
    ),
  ),
}).describe('Encloses data related to a successful message in a batch request for topic.')

export type PublishBatchResultEntry = typeof PublishBatchResultEntrySchema.infer

export const PublishBatchResultEntryListSchema = type(PublishBatchResultEntrySchema).array()

export type PublishBatchResultEntryList = typeof PublishBatchResultEntryListSchema.infer

export const BatchResultErrorEntrySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The <code>Id</code> of an entry in a batch request'),
  ),
  Code: type(StringSchema).and(
    type('unknown').describe('An error code representing why the action failed on this entry.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message explaining why the action failed on this entry.'),
  ),
  SenderFault: type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the error happened due to the caller of the batch API action.',
    ),
  ),
}).describe('Gives a detailed description of failed messages in the batch.')

export type BatchResultErrorEntry = typeof BatchResultErrorEntrySchema.infer

export const BatchResultErrorEntryListSchema = type(BatchResultErrorEntrySchema).array()

export type BatchResultErrorEntryList = typeof BatchResultErrorEntryListSchema.infer

export const PublishBatchResponseSchema = type({
  'Successful?': type(PublishBatchResultEntryListSchema).and(
    type('unknown').describe('A list of successful <code>PublishBatch</code> responses.'),
  ),
  'Failed?': type(BatchResultErrorEntryListSchema).and(
    type('unknown').describe('A list of failed <code>PublishBatch</code> responses. '),
  ),
})

export type PublishBatchResponse = typeof PublishBatchResponseSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const SubjectSchema = type('string')

export type Subject = typeof SubjectSchema.infer

export const MessageStructureSchema = type('string')

export type MessageStructure = typeof MessageStructureSchema.infer

export const MessageAttributeMapSchema = type({ '[string]': MessageAttributeValueSchema })

export type MessageAttributeMap = typeof MessageAttributeMapSchema.infer

export const PublishBatchRequestEntrySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      '<p>An identifier for the message in this batch.</p> <note> <p>The <code>Ids</code> of a batch request must be unique within a request. </p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_). </p> </note>',
    ),
  ),
  Message: type(MessageSchema).and(type('unknown').describe('The body of the message.')),
  'Subject?': type(SubjectSchema).and(
    type('unknown').describe('The subject of the batch message.'),
  ),
  'MessageStructure?': type(MessageStructureSchema).and(
    type('unknown').describe(
      '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g. http). </p>',
    ),
  ),
  'MessageAttributes?': type(MessageAttributeMapSchema).and(
    type('unknown').describe(
      'Each message attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-message-attributes.html">Amazon SNS message attributes</a> in the Amazon SNS Developer Guide.',
    ),
  ),
  'MessageDeduplicationId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The token used for deduplication of messages within a 5-minute minimum deduplication interval. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, subsequent messages with the same <code>MessageDeduplicationId</code> are accepted successfully but aren't delivered.</p> <ul> <li> <p>Every message must have a unique <code>MessageDeduplicationId</code>.</p> <ul> <li> <p>You may provide a <code>MessageDeduplicationId</code> explicitly.</p> </li> <li> <p>If you aren't able to provide a <code>MessageDeduplicationId</code> and you enable <code>ContentBasedDeduplication</code> for your topic, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> </li> <li> <p>If you don't provide a <code>MessageDeduplicationId</code> and the topic doesn't have <code>ContentBasedDeduplication</code> set, the action fails with an error.</p> </li> <li> <p>If the topic has a <code>ContentBasedDeduplication</code> set, your <code>MessageDeduplicationId</code> overrides the generated one. </p> </li> </ul> </li> <li> <p>When <code>ContentBasedDeduplication</code> is in effect, messages with identical content sent within the deduplication interval are treated as duplicates and only one copy of the message is delivered.</p> </li> <li> <p>If you send one message with <code>ContentBasedDeduplication</code> enabled, and then another message with a <code>MessageDeduplicationId</code> that is the same as the one generated for the first <code>MessageDeduplicationId</code>, the two messages are treated as duplicates and only one copy of the message is delivered. </p> </li> </ul> <note> <p>The <code>MessageDeduplicationId</code> is available to the consumer of the message (this can be useful for troubleshooting delivery issues).</p> <p>If a message is sent successfully but the acknowledgement is lost and the message is resent with the same <code>MessageDeduplicationId</code> after the deduplication interval, Amazon SNS can't detect duplicate messages. </p> <p>Amazon SNS continues to keep track of the message deduplication ID even after the message is received and deleted. </p> </note> <p>The length of <code>MessageDeduplicationId</code> is 128 characters.</p> <p> <code>MessageDeduplicationId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p>",
    ),
  ),
  'MessageGroupId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). To interleave multiple ordered streams within a single topic, use <code>MessageGroupId</code> values (for example, session data for multiple users). In this scenario, multiple consumers can process the topic, but the session data of each user is processed in a FIFO fashion. </p> <p>You must associate a non-empty <code>MessageGroupId</code> with a message. If you don't provide a <code>MessageGroupId</code>, the action fails. </p> <p>The length of <code>MessageGroupId</code> is 128 characters.</p> <p> <code>MessageGroupId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <important> <p> <code>MessageGroupId</code> is required for FIFO topics. You can't use it for standard topics. </p> </important>",
    ),
  ),
}).describe(
  'Contains the details of a single Amazon SNS message along with an <code>Id</code> that identifies a message within the batch. ',
)

export type PublishBatchRequestEntry = typeof PublishBatchRequestEntrySchema.infer

export const BatchEntryIdsNotDistinctExceptionSchema = type('unknown')

export type BatchEntryIdsNotDistinctException = typeof BatchEntryIdsNotDistinctExceptionSchema.infer

export const BatchRequestTooLongExceptionSchema = type('unknown')

export type BatchRequestTooLongException = typeof BatchRequestTooLongExceptionSchema.infer

export const EmptyBatchRequestExceptionSchema = type('unknown')

export type EmptyBatchRequestException = typeof EmptyBatchRequestExceptionSchema.infer

export const InvalidBatchEntryIdExceptionSchema = type('unknown')

export type InvalidBatchEntryIdException = typeof InvalidBatchEntryIdExceptionSchema.infer

export const TooManyEntriesInBatchRequestExceptionSchema = type('unknown')

export type TooManyEntriesInBatchRequestException =
  typeof TooManyEntriesInBatchRequestExceptionSchema.infer

export const SetSMSAttributesResponseSchema = type({}).describe(
  'The response for the SetSMSAttributes action.',
)

export type SetSMSAttributesResponse = typeof SetSMSAttributesResponseSchema.infer

export const SubscribeResponseSchema = type({
  'SubscriptionArn?': type(SubscriptionARNSchema).and(
    type('unknown').describe(
      'The ARN of the subscription if it is confirmed, or the string "pending confirmation" if the subscription requires confirmation. However, if the API request parameter <code>ReturnSubscriptionArn</code> is true, then the value is always the subscription ARN, even if the subscription requires confirmation.',
    ),
  ),
}).describe('Response for Subscribe action.')

export type SubscribeResponse = typeof SubscribeResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const VerifySMSSandboxPhoneNumberResultSchema = type({}).describe(
  "The destination phone number's verification status.",
)

export type VerifySMSSandboxPhoneNumberResult = typeof VerifySMSSandboxPhoneNumberResultSchema.infer

export const VerificationExceptionSchema = type('unknown')

export type VerificationException = typeof VerificationExceptionSchema.infer

export const ActionsListSchema = type(ActionSchema).array()

export type ActionsList = typeof ActionsListSchema.infer

export const LabelSchema = type('string')

export type Label = typeof LabelSchema.infer

export const DelegatesListSchema = type(DelegateSchema).array()

export type DelegatesList = typeof DelegatesListSchema.infer

export const AddPermissionInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe(
      'The ARN of the topic whose access control policy you wish to modify.',
    ),
  ),
  Label: type(LabelSchema).and(
    type('unknown').describe('A unique identifier for the new policy statement.'),
  ),
  AWSAccountId: type(DelegatesListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account IDs of the users (principals) who will be given access to the specified actions. The users must have Amazon Web Services account, but do not need to be signed up for this service.',
    ),
  ),
  ActionName: type(ActionsListSchema).and(
    type('unknown').describe(
      '<p>The action you want to allow for the specified principal(s).</p> <p>Valid values: Any Amazon SNS action name, for example <code>Publish</code>.</p>',
    ),
  ),
})

export type AddPermissionInput = typeof AddPermissionInputSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const CheckIfPhoneNumberIsOptedOutInputSchema = type({
  phoneNumber: type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number for which you want to check the opt out status.'),
  ),
}).describe('The input for the <code>CheckIfPhoneNumberIsOptedOut</code> action.')

export type CheckIfPhoneNumberIsOptedOutInput = typeof CheckIfPhoneNumberIsOptedOutInputSchema.infer

export const TokenSchema = type('string')

export type Token = typeof TokenSchema.infer

export const AuthenticateOnUnsubscribeSchema = type('string')

export type AuthenticateOnUnsubscribe = typeof AuthenticateOnUnsubscribeSchema.infer

export const ConfirmSubscriptionInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe('The ARN of the topic for which you wish to confirm a subscription.'),
  ),
  Token: type(TokenSchema).and(
    type('unknown').describe(
      'Short-lived token sent to an endpoint during the <code>Subscribe</code> action.',
    ),
  ),
  'AuthenticateOnUnsubscribe?': type(AuthenticateOnUnsubscribeSchema).and(
    type('unknown').describe(
      'Disallows unauthenticated unsubscribes of the subscription. If the value of this parameter is <code>true</code> and the request has an Amazon Web Services signature, then only the topic owner and the subscription owner can unsubscribe the endpoint. The unsubscribe action requires Amazon Web Services authentication. ',
    ),
  ),
}).describe('Input for ConfirmSubscription action.')

export type ConfirmSubscriptionInput = typeof ConfirmSubscriptionInputSchema.infer

export const CreatePlatformApplicationInputSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'Application names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, hyphens, and periods, and must be between 1 and 256 characters long.',
    ),
  ),
  Platform: type(StringSchema).and(
    type('unknown').describe(
      'The following platforms are supported: ADM (Amazon Device Messaging), APNS (Apple Push Notification Service), APNS_SANDBOX, and GCM (Firebase Cloud Messaging).',
    ),
  ),
  Attributes: type(MapStringToStringSchema).and(
    type('unknown').describe(
      'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetPlatformApplicationAttributes.html">SetPlatformApplicationAttributes</a>.',
    ),
  ),
}).describe('Input for CreatePlatformApplication action.')

export type CreatePlatformApplicationInput = typeof CreatePlatformApplicationInputSchema.infer

export const CreatePlatformEndpointInputSchema = type({
  PlatformApplicationArn: type(StringSchema).and(
    type('unknown').describe(
      'PlatformApplicationArn returned from CreatePlatformApplication is used to create a an endpoint.',
    ),
  ),
  Token: type(StringSchema).and(
    type('unknown').describe(
      'Unique identifier created by the notification service for an app on a device. The specific name for Token will vary, depending on which notification service is being used. For example, when using APNS as the notification service, you need the device token. Alternatively, when using GCM (Firebase Cloud Messaging) or ADM, the device token equivalent is called the registration ID.',
    ),
  ),
  'CustomUserData?': type(StringSchema).and(
    type('unknown').describe(
      'Arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.',
    ),
  ),
  'Attributes?': type(MapStringToStringSchema).and(
    type('unknown').describe(
      'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetEndpointAttributes.html">SetEndpointAttributes</a>.',
    ),
  ),
}).describe('Input for CreatePlatformEndpoint action.')

export type CreatePlatformEndpointInput = typeof CreatePlatformEndpointInputSchema.infer

export const LanguageCodeStringSchema = type(
  "'en-US' | 'en-GB' | 'es-419' | 'es-ES' | 'de-DE' | 'fr-CA' | 'fr-FR' | 'it-IT' | 'ja-JP' | 'pt-BR' | 'kr-KR' | 'zh-CN' | 'zh-TW'",
).describe('Supported language code for sending OTP message')

export type LanguageCodeString = typeof LanguageCodeStringSchema.infer

export const CreateSMSSandboxPhoneNumberInputSchema = type({
  PhoneNumber: type(PhoneNumberStringSchema).and(
    type('unknown').describe(
      'The destination phone number to verify. On verification, Amazon SNS adds this phone number to the list of verified phone numbers that you can send SMS messages to.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      'The language to use for sending the OTP. The default value is <code>en-US</code>.',
    ),
  ),
})

export type CreateSMSSandboxPhoneNumberInput = typeof CreateSMSSandboxPhoneNumberInputSchema.infer

export const TopicNameSchema = type('string')

export type TopicName = typeof TopicNameSchema.infer

export const CreateTopicInputSchema = type({
  Name: type(TopicNameSchema).and(
    type('unknown').describe(
      '<p>The name of the topic you want to create.</p> <p>Constraints: Topic names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 256 characters long.</p> <p>For a FIFO (first-in-first-out) topic, the name must end with the <code>.fifo</code> suffix. </p>',
    ),
  ),
  'Attributes?': type(TopicAttributesMapSchema).and(
    type('unknown').describe(
      '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>CreateTopic</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>FifoTopic</code> – Set to true to create a FIFO topic.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>The list of tags to add to a new topic.</p> <note> <p>To be able to tag a topic on creation, you must have the <code>sns:CreateTopic</code> and <code>sns:TagResource</code> permissions.</p> </note>',
    ),
  ),
  'DataProtectionPolicy?': type(AttributeValueSchema).and(
    type('unknown').describe(
      '<p>The body of the policy document you want to use for this topic.</p> <p>You can only add one policy per topic.</p> <p>The policy must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>',
    ),
  ),
}).describe('Input for CreateTopic action.')

export type CreateTopicInput = typeof CreateTopicInputSchema.infer

export const DeleteEndpointInputSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe('EndpointArn of endpoint to delete.'),
  ),
}).describe('Input for DeleteEndpoint action.')

export type DeleteEndpointInput = typeof DeleteEndpointInputSchema.infer

export const DeletePlatformApplicationInputSchema = type({
  PlatformApplicationArn: type(StringSchema).and(
    type('unknown').describe('PlatformApplicationArn of platform application object to delete.'),
  ),
}).describe('Input for DeletePlatformApplication action.')

export type DeletePlatformApplicationInput = typeof DeletePlatformApplicationInputSchema.infer

export const DeleteSMSSandboxPhoneNumberInputSchema = type({
  PhoneNumber: type(PhoneNumberStringSchema).and(
    type('unknown').describe('The destination phone number to delete.'),
  ),
})

export type DeleteSMSSandboxPhoneNumberInput = typeof DeleteSMSSandboxPhoneNumberInputSchema.infer

export const DeleteTopicInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe('The ARN of the topic you want to delete.'),
  ),
})

export type DeleteTopicInput = typeof DeleteTopicInputSchema.infer

export const GetDataProtectionPolicyInputSchema = type({
  ResourceArn: type(TopicARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to get.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
    ),
  ),
})

export type GetDataProtectionPolicyInput = typeof GetDataProtectionPolicyInputSchema.infer

export const GetEndpointAttributesInputSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe('EndpointArn for GetEndpointAttributes input.'),
  ),
}).describe('Input for GetEndpointAttributes action.')

export type GetEndpointAttributesInput = typeof GetEndpointAttributesInputSchema.infer

export const GetPlatformApplicationAttributesInputSchema = type({
  PlatformApplicationArn: type(StringSchema).and(
    type('unknown').describe('PlatformApplicationArn for GetPlatformApplicationAttributesInput.'),
  ),
}).describe('Input for GetPlatformApplicationAttributes action.')

export type GetPlatformApplicationAttributesInput =
  typeof GetPlatformApplicationAttributesInputSchema.infer

export const ListStringSchema = type(StringSchema).array()

export type ListString = typeof ListStringSchema.infer

export const GetSMSAttributesInputSchema = type({
  'attributes?': type(ListStringSchema).and(
    type('unknown').describe(
      '<p>A list of the individual attribute names, such as <code>MonthlySpendLimit</code>, for which you want values.</p> <p>For all attribute names, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetSMSAttributes.html">SetSMSAttributes</a>.</p> <p>If you don\'t use this parameter, Amazon SNS returns all SMS attributes.</p>',
    ),
  ),
}).describe('The input for the <code>GetSMSAttributes</code> request.')

export type GetSMSAttributesInput = typeof GetSMSAttributesInputSchema.infer

export const GetSMSSandboxAccountStatusInputSchema = type({})

export type GetSMSSandboxAccountStatusInput = typeof GetSMSSandboxAccountStatusInputSchema.infer

export const GetSubscriptionAttributesInputSchema = type({
  SubscriptionArn: type(SubscriptionARNSchema).and(
    type('unknown').describe('The ARN of the subscription whose properties you want to get.'),
  ),
}).describe('Input for GetSubscriptionAttributes.')

export type GetSubscriptionAttributesInput = typeof GetSubscriptionAttributesInputSchema.infer

export const GetTopicAttributesInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe('The ARN of the topic whose properties you want to get.'),
  ),
}).describe('Input for GetTopicAttributes action.')

export type GetTopicAttributesInput = typeof GetTopicAttributesInputSchema.infer

export const ListEndpointsByPlatformApplicationInputSchema = type({
  PlatformApplicationArn: type(StringSchema).and(
    type('unknown').describe(
      'PlatformApplicationArn for ListEndpointsByPlatformApplicationInput action.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'NextToken string is used when calling ListEndpointsByPlatformApplication action to retrieve additional records that are available after the first page results.',
    ),
  ),
}).describe('Input for ListEndpointsByPlatformApplication action.')

export type ListEndpointsByPlatformApplicationInput =
  typeof ListEndpointsByPlatformApplicationInputSchema.infer

export const MaxItemsListOriginationNumbersSchema = type(
  'number.integer >= 1 & number.integer <= 30',
)

export type MaxItemsListOriginationNumbers = typeof MaxItemsListOriginationNumbersSchema.infer

export const ListOriginationNumbersRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token that the previous <code>ListOriginationNumbers</code> request returns.',
    ),
  ),
  'MaxResults?': type(MaxItemsListOriginationNumbersSchema).and(
    type('unknown').describe('The maximum number of origination numbers to return.'),
  ),
})

export type ListOriginationNumbersRequest = typeof ListOriginationNumbersRequestSchema.infer

export const ListPhoneNumbersOptedOutInputSchema = type({
  'nextToken?': type(String2Schema).and(
    type('unknown').describe(
      'A <code>NextToken</code> string is used when you call the <code>ListPhoneNumbersOptedOut</code> action to retrieve additional records that are available after the first page of results.',
    ),
  ),
}).describe('The input for the <code>ListPhoneNumbersOptedOut</code> action.')

export type ListPhoneNumbersOptedOutInput = typeof ListPhoneNumbersOptedOutInputSchema.infer

export const ListPlatformApplicationsInputSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'NextToken string is used when calling ListPlatformApplications action to retrieve additional records that are available after the first page results.',
    ),
  ),
}).describe('Input for ListPlatformApplications action.')

export type ListPlatformApplicationsInput = typeof ListPlatformApplicationsInputSchema.infer

export const MaxItemsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxItems = typeof MaxItemsSchema.infer

export const ListSMSSandboxPhoneNumbersInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token that the previous <code>ListSMSSandboxPhoneNumbersInput</code> request returns.',
    ),
  ),
  'MaxResults?': type(MaxItemsSchema).and(
    type('unknown').describe('The maximum number of phone numbers to return.'),
  ),
})

export type ListSMSSandboxPhoneNumbersInput = typeof ListSMSSandboxPhoneNumbersInputSchema.infer

export const ListSubscriptionsByTopicInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe('The ARN of the topic for which you wish to find subscriptions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token returned by the previous <code>ListSubscriptionsByTopic</code> request.',
    ),
  ),
}).describe('Input for ListSubscriptionsByTopic action.')

export type ListSubscriptionsByTopicInput = typeof ListSubscriptionsByTopicInputSchema.infer

export const ListSubscriptionsInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token returned by the previous <code>ListSubscriptions</code> request.',
    ),
  ),
}).describe('Input for ListSubscriptions action.')

export type ListSubscriptionsInput = typeof ListSubscriptionsInputSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the topic for which to list tags.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTopicsInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Token returned by the previous <code>ListTopics</code> request.'),
  ),
})

export type ListTopicsInput = typeof ListTopicsInputSchema.infer

export const OTPCodeSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
  .describe('String of Origination/Destination address including phone numbers and email addresses')

export type OTPCode = typeof OTPCodeSchema.infer

export const OptInPhoneNumberInputSchema = type({
  phoneNumber: type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number to opt in. Use E.164 format.'),
  ),
}).describe('Input for the OptInPhoneNumber action.')

export type OptInPhoneNumberInput = typeof OptInPhoneNumberInputSchema.infer

export const PublishBatchRequestEntryListSchema = type(PublishBatchRequestEntrySchema).array()

export type PublishBatchRequestEntryList = typeof PublishBatchRequestEntryListSchema.infer

export const PublishBatchInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) of the topic you want to batch publish to.',
    ),
  ),
  PublishBatchRequestEntries: type(PublishBatchRequestEntryListSchema).and(
    type('unknown').describe(
      'A list of <code>PublishBatch</code> request entries to be sent to the SNS topic.',
    ),
  ),
})

export type PublishBatchInput = typeof PublishBatchInputSchema.infer

export const PublishInputSchema = type({
  'TopicArn?': type(TopicARNSchema).and(
    type('unknown').describe(
      "<p>The topic you want to publish to.</p> <p>If you don't specify a value for the <code>TopicArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TargetArn</code> parameters.</p>",
    ),
  ),
  'TargetArn?': type(StringSchema).and(
    type('unknown').describe(
      "If you don't specify a value for the <code>TargetArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TopicArn</code> parameters.",
    ),
  ),
  'PhoneNumber?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The phone number to which you want to deliver an SMS message. Use E.164 format.</p> <p>If you don't specify a value for the <code>PhoneNumber</code> parameter, you must specify a value for the <code>TargetArn</code> or <code>TopicArn</code> parameters.</p>",
    ),
  ),
  Message: type(MessageSchema).and(
    type('unknown').describe(
      '<p>The message you want to send.</p> <p>If you are publishing to a topic and you want to send the same message to all transport protocols, include the text of the message as a String value. If you want to send different messages for each transport protocol, set the value of the <code>MessageStructure</code> parameter to <code>json</code> and use a JSON object for the <code>Message</code> parameter. </p> <p/> <p>Constraints:</p> <ul> <li> <p>With the exception of SMS, messages must be UTF-8 encoded strings and at most 256 KB in size (262,144 bytes, not 262,144 characters).</p> </li> <li> <p>For SMS, each message can contain up to 140 characters. This character limit depends on the encoding schema. For example, an SMS message can contain 160 GSM characters, 140 ASCII characters, or 70 UCS-2 characters.</p> <p>If you publish a message that exceeds this size limit, Amazon SNS sends the message as multiple messages, each fitting within the size limit. Messages aren\'t truncated mid-word but are cut off at whole-word boundaries.</p> <p>The total size limit for a single SMS <code>Publish</code> action is 1,600 characters.</p> </li> </ul> <p>JSON-specific constraints:</p> <ul> <li> <p>Keys in the JSON object that correspond to supported transport protocols must have simple JSON string values.</p> </li> <li> <p>The values will be parsed (unescaped) before they are used in outgoing messages.</p> </li> <li> <p>Outbound notifications are JSON encoded (meaning that the characters will be reescaped for sending).</p> </li> <li> <p>Values have a minimum length of 0 (the empty string, "", is allowed).</p> </li> <li> <p>Values have a maximum length bounded by the overall message size (so, including multiple protocols may limit message sizes).</p> </li> <li> <p>Non-string values will cause the key to be ignored.</p> </li> <li> <p>Keys that do not correspond to supported transport protocols are ignored.</p> </li> <li> <p>Duplicate keys are not allowed.</p> </li> <li> <p>Failure to parse or validate any key or value in the message will cause the <code>Publish</code> call to return an error (no partial delivery).</p> </li> </ul>',
    ),
  ),
  'Subject?': type(SubjectSchema).and(
    type('unknown').describe(
      '<p>Optional parameter to be used as the "Subject" line when the message is delivered to email endpoints. This field will also be included, if present, in the standard JSON messages delivered to other endpoints.</p> <p>Constraints: Subjects must be ASCII text that begins with a letter, number, or punctuation mark; must not include line breaks or control characters; and must be less than 100 characters long.</p>',
    ),
  ),
  'MessageStructure?': type(MessageStructureSchema).and(
    type('unknown').describe(
      '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g., "http").</p> <p>Valid value: <code>json</code> </p>',
    ),
  ),
  'MessageAttributes?': type(MessageAttributeMapSchema).and(
    type('unknown').describe('Message attributes for Publish action.'),
  ),
  'MessageDeduplicationId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageDeduplicationId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>Every message must have a unique <code>MessageDeduplicationId</code>, which is a token used for deduplication of sent messages. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, any message sent with the same <code>MessageDeduplicationId</code> during the 5-minute deduplication interval is treated as a duplicate. </p> <p>If the topic has <code>ContentBasedDeduplication</code> set, the system generates a <code>MessageDeduplicationId</code> based on the contents of the message. Your <code>MessageDeduplicationId</code> overrides the generated one.</p>',
    ),
  ),
  'MessageGroupId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageGroupId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>The <code>MessageGroupId</code> is a tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). Every message must include a <code>MessageGroupId</code>.</p>',
    ),
  ),
}).describe('Input for Publish action.')

export type PublishInput = typeof PublishInputSchema.infer

export const PutDataProtectionPolicyInputSchema = type({
  ResourceArn: type(TopicARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to add or update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
    ),
  ),
  DataProtectionPolicy: type(AttributeValueSchema).and(
    type('unknown').describe(
      "<p>The JSON serialization of the topic's <code>DataProtectionPolicy</code>.</p> <p>The <code>DataProtectionPolicy</code> must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>",
    ),
  ),
})

export type PutDataProtectionPolicyInput = typeof PutDataProtectionPolicyInputSchema.infer

export const RemovePermissionInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe(
      'The ARN of the topic whose access control policy you wish to modify.',
    ),
  ),
  Label: type(LabelSchema).and(
    type('unknown').describe('The unique label of the statement you want to remove.'),
  ),
}).describe('Input for RemovePermission action.')

export type RemovePermissionInput = typeof RemovePermissionInputSchema.infer

export const SetEndpointAttributesInputSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe('EndpointArn used for SetEndpointAttributes action.'),
  ),
  Attributes: type(MapStringToStringSchema).and(
    type('unknown').describe(
      '<p>A map of the endpoint attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> </li> </ul>',
    ),
  ),
}).describe('Input for SetEndpointAttributes action.')

export type SetEndpointAttributesInput = typeof SetEndpointAttributesInputSchema.infer

export const SetPlatformApplicationAttributesInputSchema = type({
  PlatformApplicationArn: type(StringSchema).and(
    type('unknown').describe('PlatformApplicationArn for SetPlatformApplicationAttributes action.'),
  ),
  Attributes: type(MapStringToStringSchema).and(
    type('unknown').describe(
      "<p>A map of the platform application attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>PlatformCredential</code> – The credential received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformCredential</code>is client secret.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformCredential</code> is private key.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformCredential</code> is signing key.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), <code>PlatformCredential</code> is API key. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>PlatformPrincipal</code> – The principal received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformPrincipal</code>is client id.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformPrincipal</code> is SSL certificate.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformPrincipal</code> is signing key ID.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), there is no <code>PlatformPrincipal</code>. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which <code>EndpointCreated</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which <code>EndpointDeleted</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which <code>EndpointUpdate</code> event notifications are sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which <code>DeliveryFailure</code> event notifications are sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> <li> <p> <code>SuccessFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>FailureFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>SuccessFeedbackSampleRate</code> – Sample rate percentage (0-100) of successfully delivered messages.</p> </li> </ul> <p>The following attributes only apply to <code>APNs</code> token-based authentication:</p> <ul> <li> <p> <code>ApplePlatformTeamID</code> – The identifier that's assigned to your Apple developer account team.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The bundle identifier that's assigned to your iOS app.</p> </li> </ul>",
    ),
  ),
}).describe('Input for SetPlatformApplicationAttributes action.')

export type SetPlatformApplicationAttributesInput =
  typeof SetPlatformApplicationAttributesInputSchema.infer

export const SetSMSAttributesInputSchema = type({
  attributes: type(MapStringToStringSchema).and(
    type('unknown').describe(
      '<p>The default settings for sending SMS messages from your Amazon Web Services account. You can set values for the following attribute names:</p> <p> <code>MonthlySpendLimit</code> – The maximum amount in USD that you are willing to spend each month to send SMS messages. When Amazon SNS determines that sending an SMS message would incur a cost that exceeds this limit, it stops sending SMS messages within minutes.</p> <important> <p>Amazon SNS stops sending SMS messages within minutes of the limit being crossed. During that interval, if you continue to send SMS messages, you will incur costs that exceed your limit.</p> </important> <p>By default, the spend limit is set to the maximum allowed by Amazon SNS. If you want to raise the limit, submit an <a href="https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-sns">SNS Limit Increase case</a>. For <b>New limit value</b>, enter your desired monthly spend limit. In the <b>Use Case Description</b> field, explain that you are requesting an SMS monthly spend limit increase.</p> <p> <code>DeliveryStatusIAMRole</code> – The ARN of the IAM role that allows Amazon SNS to write logs about SMS deliveries in CloudWatch Logs. For each SMS message that you send, Amazon SNS writes a log that includes the message price, the success or failure status, the reason for failure (if the message failed), the message dwell time, and other information.</p> <p> <code>DeliveryStatusSuccessSamplingRate</code> – The percentage of successful SMS deliveries for which Amazon SNS will write logs in CloudWatch Logs. The value can be an integer from 0 - 100. For example, to write logs only for failed deliveries, set this value to <code>0</code>. To write logs for 10% of your successful deliveries, set it to <code>10</code>.</p> <p> <code>DefaultSenderID</code> – A string, such as your business brand, that is displayed as the sender on the receiving device. Support for sender IDs varies by country. The sender ID can be 1 - 11 alphanumeric characters, and it must contain at least one letter.</p> <p> <code>DefaultSMSType</code> – The type of SMS message that you will send by default. You can assign the following values:</p> <ul> <li> <p> <code>Promotional</code> – (Default) Noncritical messages, such as marketing messages. Amazon SNS optimizes the message delivery to incur the lowest cost.</p> </li> <li> <p> <code>Transactional</code> – Critical messages that support customer transactions, such as one-time passcodes for multi-factor authentication. Amazon SNS optimizes the message delivery to achieve the highest reliability.</p> </li> </ul> <p> <code>UsageReportS3Bucket</code> – The name of the Amazon S3 bucket to receive daily SMS usage reports from Amazon SNS. Each day, Amazon SNS will deliver a usage report as a CSV file to the bucket. The report includes the following information for each SMS message that was successfully delivered by your Amazon Web Services account:</p> <ul> <li> <p>Time that the message was published (in UTC)</p> </li> <li> <p>Message ID</p> </li> <li> <p>Destination phone number</p> </li> <li> <p>Message type</p> </li> <li> <p>Delivery status</p> </li> <li> <p>Message price (in USD)</p> </li> <li> <p>Part number (a message is split into multiple parts if it is too long for a single message)</p> </li> <li> <p>Total number of parts</p> </li> </ul> <p>To receive the report, the bucket must have a policy that allows the Amazon SNS service principal to perform the <code>s3:PutObject</code> and <code>s3:GetBucketLocation</code> actions.</p> <p>For an example bucket policy and usage report, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_stats.html">Monitoring SMS Activity</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
    ),
  ),
}).describe('The input for the SetSMSAttributes action.')

export type SetSMSAttributesInput = typeof SetSMSAttributesInputSchema.infer

export const AttributeNameSchema = type('string')

export type AttributeName = typeof AttributeNameSchema.infer

export const SetSubscriptionAttributesInputSchema = type({
  SubscriptionArn: type(SubscriptionARNSchema).and(
    type('unknown').describe('The ARN of the subscription to modify.'),
  ),
  AttributeName: type(AttributeNameSchema).and(
    type('unknown').describe(
      '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that this action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
    ),
  ),
  'AttributeValue?': type(AttributeValueSchema).and(
    type('unknown').describe('The new value for the attribute in JSON format.'),
  ),
}).describe('Input for SetSubscriptionAttributes action.')

export type SetSubscriptionAttributesInput = typeof SetSubscriptionAttributesInputSchema.infer

export const SetTopicAttributesInputSchema = type({
  TopicArn: type(TopicARNSchema).and(type('unknown').describe('The ARN of the topic to modify.')),
  AttributeName: type(AttributeNameSchema).and(
    type('unknown').describe(
      '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>SetTopicAttributes</code> action uses:</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to a platform application endpoint.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> <li> <p>HTTP</p> <ul> <li> <p> <code>HTTPSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint. </p> </li> <li> <p> <code>HTTPSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> <li> <p> <code>HTTPFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> </ul> </li> <li> <p>Amazon Kinesis Data Firehose</p> <ul> <li> <p> <code>FirehoseSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint. </p> </li> </ul> </li> <li> <p>Lambda</p> <ul> <li> <p> <code>LambdaSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint. </p> </li> </ul> </li> <li> <p>Platform application endpoint</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> </ul> <note> <p>In addition to being able to configure topic attributes for message delivery status of notification messages sent to Amazon SNS application endpoints, you can also configure application attributes for the delivery status of push notification messages sent to push notification services.</p> <p>For example, For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. </p> </note> </li> <li> <p>Amazon SQS</p> <ul> <li> <p> <code>SQSSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> </ul> </li> </ul> <note> <p>The &lt;ENDPOINT&gt;SuccessFeedbackRoleArn and &lt;ENDPOINT&gt;FailureFeedbackRoleArn attributes are used to give Amazon SNS write access to use CloudWatch Logs on your behalf. The &lt;ENDPOINT&gt;SuccessFeedbackSampleRate attribute is for specifying the sample rate percentage (0-100) of successfully delivered messages. After you configure the &lt;ENDPOINT&gt;FailureFeedbackRoleArn attribute, then all failed message deliveries generate CloudWatch Logs. </p> </note> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
    ),
  ),
  'AttributeValue?': type(AttributeValueSchema).and(
    type('unknown').describe('The new value for the attribute.'),
  ),
}).describe('Input for SetTopicAttributes action.')

export type SetTopicAttributesInput = typeof SetTopicAttributesInputSchema.infer

export const SubscribeInputSchema = type({
  TopicArn: type(TopicARNSchema).and(
    type('unknown').describe('The ARN of the topic you want to subscribe to.'),
  ),
  Protocol: type(ProtocolSchema).and(
    type('unknown').describe(
      '<p>The protocol that you want to use. Supported protocols include:</p> <ul> <li> <p> <code>http</code> – delivery of JSON-encoded message via HTTP POST</p> </li> <li> <p> <code>https</code> – delivery of JSON-encoded message via HTTPS POST</p> </li> <li> <p> <code>email</code> – delivery of message via SMTP</p> </li> <li> <p> <code>email-json</code> – delivery of JSON-encoded message via SMTP</p> </li> <li> <p> <code>sms</code> – delivery of message via SMS</p> </li> <li> <p> <code>sqs</code> – delivery of JSON-encoded message to an Amazon SQS queue</p> </li> <li> <p> <code>application</code> – delivery of JSON-encoded message to an EndpointArn for a mobile app and device</p> </li> <li> <p> <code>lambda</code> – delivery of JSON-encoded message to an Lambda function</p> </li> <li> <p> <code>firehose</code> – delivery of JSON-encoded message to an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
    ),
  ),
  'Endpoint?': type(Endpoint2Schema).and(
    type('unknown').describe(
      '<p>The endpoint that you want to receive notifications. Endpoints vary by protocol:</p> <ul> <li> <p>For the <code>http</code> protocol, the (public) endpoint is a URL beginning with <code>http://</code>.</p> </li> <li> <p>For the <code>https</code> protocol, the (public) endpoint is a URL beginning with <code>https://</code>.</p> </li> <li> <p>For the <code>email</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>email-json</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>sms</code> protocol, the endpoint is a phone number of an SMS-enabled device.</p> </li> <li> <p>For the <code>sqs</code> protocol, the endpoint is the ARN of an Amazon SQS queue.</p> </li> <li> <p>For the <code>application</code> protocol, the endpoint is the EndpointArn of a mobile app and device.</p> </li> <li> <p>For the <code>lambda</code> protocol, the endpoint is the ARN of an Lambda function.</p> </li> <li> <p>For the <code>firehose</code> protocol, the endpoint is the ARN of an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
    ),
  ),
  'Attributes?': type(SubscriptionAttributesMapSchema).and(
    type('unknown').describe(
      '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>Subscribe</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
    ),
  ),
  'ReturnSubscriptionArn?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Sets whether the response from the <code>Subscribe</code> request includes the subscription ARN, even if the subscription is not yet confirmed.</p> <p>If you set this parameter to <code>true</code>, the response includes the ARN in all cases, even if the subscription is not yet confirmed. In addition to the ARN for confirmed subscriptions, the response also includes the <code>pending subscription</code> ARN value for subscriptions that aren't yet confirmed. A subscription becomes confirmed when the subscriber calls the <code>ConfirmSubscription</code> action with a confirmation token.</p> <p/> <p>The default value is <code>false</code>.</p>",
    ),
  ),
}).describe('Input for Subscribe action.')

export type SubscribeInput = typeof SubscribeInputSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the topic to which to add tags.'),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified topic. A tag consists of a required key and an optional value.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UnsubscribeInputSchema = type({
  SubscriptionArn: type(SubscriptionARNSchema).and(
    type('unknown').describe('The ARN of the subscription to be deleted.'),
  ),
}).describe('Input for Unsubscribe action.')

export type UnsubscribeInput = typeof UnsubscribeInputSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the topic from which to remove tags.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The list of tag keys to remove from the specified topic.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const VerifySMSSandboxPhoneNumberInputSchema = type({
  PhoneNumber: type(PhoneNumberStringSchema).and(
    type('unknown').describe('The destination phone number to verify.'),
  ),
  OneTimePassword: type(OTPCodeSchema).and(
    type('unknown').describe(
      'The OTP sent to the destination number from the <code>CreateSMSSandBoxPhoneNumber</code> call.',
    ),
  ),
})

export type VerifySMSSandboxPhoneNumberInput = typeof VerifySMSSandboxPhoneNumberInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddPermissionHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      Label: 'string',
      AWSAccountId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DelegateSchema).array(),
      ),
      ActionName: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ActionSchema).array(),
      ),
      Action: "'AddPermission'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAddPermissionHandler = defineHandler({
  query: { '~standard': type({ Action: "'AddPermission'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: {
    '~standard': type({
      phoneNumber: 'string',
      Action: "'CheckIfPhoneNumberIsOptedOut'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CheckIfPhoneNumberIsOptedOut'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionConfirmSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      Token: 'string',
      'AuthenticateOnUnsubscribe?': 'string',
      Action: "'ConfirmSubscription'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionConfirmSubscriptionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ConfirmSubscription'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreatePlatformApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      Name: 'string',
      Platform: 'string',
      Attributes: type({ '[string]': StringSchema }),
      Action: "'CreatePlatformApplication'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreatePlatformApplicationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreatePlatformApplication'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreatePlatformEndpointHandler = defineHandler({
  query: {
    '~standard': type({
      PlatformApplicationArn: 'string',
      Token: 'string',
      'CustomUserData?': 'string',
      'Attributes?': type({ '[string]': StringSchema }),
      Action: "'CreatePlatformEndpoint'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreatePlatformEndpointHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreatePlatformEndpoint'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({
      PhoneNumber: type('string')
        .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'LanguageCode?': type(
        "'en-US' | 'en-GB' | 'es-419' | 'es-ES' | 'de-DE' | 'fr-CA' | 'fr-FR' | 'it-IT' | 'ja-JP' | 'pt-BR' | 'kr-KR' | 'zh-CN' | 'zh-TW'",
      ).describe('Supported language code for sending OTP message'),
      Action: "'CreateSMSSandboxPhoneNumber'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateSMSSandboxPhoneNumber'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateTopicHandler = defineHandler({
  query: {
    '~standard': type({
      Name: 'string',
      'Attributes?': type({ '[string]': AttributeValueSchema }),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      'DataProtectionPolicy?': 'string',
      Action: "'CreateTopic'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateTopicHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateTopic'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteEndpointHandler = defineHandler({
  query: {
    '~standard': type({
      EndpointArn: 'string',
      Action: "'DeleteEndpoint'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteEndpointHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteEndpoint'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeletePlatformApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      PlatformApplicationArn: 'string',
      Action: "'DeletePlatformApplication'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeletePlatformApplicationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeletePlatformApplication'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({
      PhoneNumber: type('string')
        .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      Action: "'DeleteSMSSandboxPhoneNumber'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteSMSSandboxPhoneNumber'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteTopicHandler = defineHandler({
  query: {
    '~standard': type({ TopicArn: 'string', Action: "'DeleteTopic'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteTopicHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteTopic'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetDataProtectionPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: 'string',
      Action: "'GetDataProtectionPolicy'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetDataProtectionPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetDataProtectionPolicy'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetEndpointAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      EndpointArn: 'string',
      Action: "'GetEndpointAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetEndpointAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetEndpointAttributes'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      PlatformApplicationArn: 'string',
      Action: "'GetPlatformApplicationAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetPlatformApplicationAttributes'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetSMSAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      'attributes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: "'GetSMSAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetSMSAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSMSAttributes'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSMSSandboxAccountStatus'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSMSSandboxAccountStatus'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetSubscriptionAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionArn: 'string',
      Action: "'GetSubscriptionAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetSubscriptionAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSubscriptionAttributes'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionGetTopicAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      Action: "'GetTopicAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionGetTopicAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetTopicAttributes'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      PlatformApplicationArn: 'string',
      'NextToken?': 'string',
      Action: "'ListEndpointsByPlatformApplication'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListEndpointsByPlatformApplication'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListOriginationNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      Action: "'ListOriginationNumbers'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListOriginationNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListOriginationNumbers'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      Action: "'ListPhoneNumbersOptedOut'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      Action: "'ListPhoneNumbersOptedOut'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListPlatformApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListPlatformApplications'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListPlatformApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListPlatformApplications'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      Action: "'ListSMSSandboxPhoneNumbers'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListSMSSandboxPhoneNumbers'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListSubscriptions'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListSubscriptions'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListSubscriptionsByTopicHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      'NextToken?': 'string',
      Action: "'ListSubscriptionsByTopic'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListSubscriptionsByTopicHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListSubscriptionsByTopic'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      Action: "'ListTagsForResource'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListTagsForResource'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListTopicsHandler = defineHandler({
  query: {
    '~standard': type({ 'NextToken?': 'string', Action: "'ListTopics'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListTopicsHandler = defineHandler({
  query: {
    '~standard': type({ 'NextToken?': 'string', Action: "'ListTopics'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionOptInPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({
      phoneNumber: 'string',
      Action: "'OptInPhoneNumber'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionOptInPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'OptInPhoneNumber'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPublishHandler = defineHandler({
  query: {
    '~standard': type({
      'TopicArn?': 'string',
      'TargetArn?': 'string',
      'PhoneNumber?': 'string',
      Message: 'string',
      'Subject?': 'string',
      'MessageStructure?': 'string',
      'MessageAttributes?': type({ '[string]': MessageAttributeValueSchema }),
      'MessageDeduplicationId?': 'string',
      'MessageGroupId?': 'string',
      Action: "'Publish'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPublishHandler = defineHandler({
  query: { '~standard': type({ Action: "'Publish'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPublishBatchHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      PublishBatchRequestEntries: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PublishBatchRequestEntrySchema).array(),
      ),
      Action: "'PublishBatch'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPublishBatchHandler = defineHandler({
  query: { '~standard': type({ Action: "'PublishBatch'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionPutDataProtectionPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: 'string',
      DataProtectionPolicy: 'string',
      Action: "'PutDataProtectionPolicy'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionPutDataProtectionPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutDataProtectionPolicy'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRemovePermissionHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      Label: 'string',
      Action: "'RemovePermission'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRemovePermissionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemovePermission'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetEndpointAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      EndpointArn: 'string',
      Attributes: type({ '[string]': StringSchema }),
      Action: "'SetEndpointAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetEndpointAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetEndpointAttributes'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      PlatformApplicationArn: 'string',
      Attributes: type({ '[string]': StringSchema }),
      Action: "'SetPlatformApplicationAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetPlatformApplicationAttributes'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetSMSAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      attributes: type({ '[string]': StringSchema }),
      Action: "'SetSMSAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetSMSAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetSMSAttributes'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetSubscriptionAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionArn: 'string',
      AttributeName: 'string',
      'AttributeValue?': 'string',
      Action: "'SetSubscriptionAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetSubscriptionAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetSubscriptionAttributes'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetTopicAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      AttributeName: 'string',
      'AttributeValue?': 'string',
      Action: "'SetTopicAttributes'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetTopicAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetTopicAttributes'", Version: "'2010-03-31'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSubscribeHandler = defineHandler({
  query: {
    '~standard': type({
      TopicArn: 'string',
      Protocol: 'string',
      'Endpoint?': 'string',
      'Attributes?': type({ '[string]': AttributeValueSchema }),
      'ReturnSubscriptionArn?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'Subscribe'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSubscribeHandler = defineHandler({
  query: { '~standard': type({ Action: "'Subscribe'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionTagResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: "'TagResource'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionTagResourceHandler = defineHandler({
  query: { '~standard': type({ Action: "'TagResource'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUnsubscribeHandler = defineHandler({
  query: {
    '~standard': type({
      SubscriptionArn: 'string',
      Action: "'Unsubscribe'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUnsubscribeHandler = defineHandler({
  query: { '~standard': type({ Action: "'Unsubscribe'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUntagResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
      Action: "'UntagResource'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUntagResourceHandler = defineHandler({
  query: { '~standard': type({ Action: "'UntagResource'", Version: "'2010-03-31'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({
      PhoneNumber: type('string')
        .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      OneTimePassword: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
        .describe(
          'String of Origination/Destination address including phone numbers and email addresses',
        ),
      Action: "'VerifySMSSandboxPhoneNumber'",
      Version: "'2010-03-31'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'VerifySMSSandboxPhoneNumber'", Version: "'2010-03-31'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
