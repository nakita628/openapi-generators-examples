import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const DelegateSchema = Type.String({ ref: 'delegate' })

export type Delegate = Static<typeof DelegateSchema>

export const ActionSchema = Type.String({ ref: 'action' })

export type Action = Static<typeof ActionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const AuthorizationErrorExceptionSchema = Type.Any({ ref: 'AuthorizationErrorException' })

export type AuthorizationErrorException = Static<typeof AuthorizationErrorExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CheckIfPhoneNumberIsOptedOutResponseSchema = Type.Object(
  {
    isOptedOut: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the phone number is opted out:</p> <ul> <li> <p> <code>true</code> – The phone number is opted out, meaning you cannot publish SMS messages to it.</p> </li> <li> <p> <code>false</code> – The phone number is opted in, meaning you can publish SMS messages to it.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'CheckIfPhoneNumberIsOptedOutResponse',
    description: 'The response from the <code>CheckIfPhoneNumberIsOptedOut</code> action.',
  },
)

export type CheckIfPhoneNumberIsOptedOutResponse = Static<
  typeof CheckIfPhoneNumberIsOptedOutResponseSchema
>

export const ThrottledExceptionSchema = Type.Any({ ref: 'ThrottledException' })

export type ThrottledException = Static<typeof ThrottledExceptionSchema>

export const SubscriptionARNSchema = Type.String({ ref: 'subscriptionARN' })

export type SubscriptionARN = Static<typeof SubscriptionARNSchema>

export const ConfirmSubscriptionResponseSchema = Type.Object(
  {
    SubscriptionArn: Type.Optional(
      Type.Intersect([
        SubscriptionARNSchema,
        Type.Any({ description: 'The ARN of the created subscription.' }),
      ]),
    ),
  },
  { ref: 'ConfirmSubscriptionResponse', description: 'Response for ConfirmSubscriptions action.' },
)

export type ConfirmSubscriptionResponse = Static<typeof ConfirmSubscriptionResponseSchema>

export const SubscriptionLimitExceededExceptionSchema = Type.Any({
  ref: 'SubscriptionLimitExceededException',
})

export type SubscriptionLimitExceededException = Static<
  typeof SubscriptionLimitExceededExceptionSchema
>

export const FilterPolicyLimitExceededExceptionSchema = Type.Any({
  ref: 'FilterPolicyLimitExceededException',
})

export type FilterPolicyLimitExceededException = Static<
  typeof FilterPolicyLimitExceededExceptionSchema
>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const CreatePlatformApplicationResponseSchema = Type.Object(
  {
    PlatformApplicationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'PlatformApplicationArn is returned.' }),
      ]),
    ),
  },
  {
    ref: 'CreatePlatformApplicationResponse',
    description: 'Response from CreatePlatformApplication action.',
  },
)

export type CreatePlatformApplicationResponse = Static<
  typeof CreatePlatformApplicationResponseSchema
>

export const CreateEndpointResponseSchema = Type.Object(
  {
    EndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'EndpointArn returned from CreateEndpoint action.' }),
      ]),
    ),
  },
  { ref: 'CreateEndpointResponse', description: 'Response from CreateEndpoint action.' },
)

export type CreateEndpointResponse = Static<typeof CreateEndpointResponseSchema>

export const CreateSMSSandboxPhoneNumberResultSchema = Type.Object(
  {},
  { ref: 'CreateSMSSandboxPhoneNumberResult' },
)

export type CreateSMSSandboxPhoneNumberResult = Static<
  typeof CreateSMSSandboxPhoneNumberResultSchema
>

export const OptedOutExceptionSchema = Type.Any({ ref: 'OptedOutException' })

export type OptedOutException = Static<typeof OptedOutExceptionSchema>

export const UserErrorExceptionSchema = Type.Any({ ref: 'UserErrorException' })

export type UserErrorException = Static<typeof UserErrorExceptionSchema>

export const TopicARNSchema = Type.String({ ref: 'topicARN' })

export type TopicARN = Static<typeof TopicARNSchema>

export const CreateTopicResponseSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        TopicARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the created topic.' }),
      ]),
    ),
  },
  { ref: 'CreateTopicResponse', description: 'Response from CreateTopic action.' },
)

export type CreateTopicResponse = Static<typeof CreateTopicResponseSchema>

export const AttributeValueSchema = Type.String({ ref: 'attributeValue' })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The required key portion of the tag.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The optional value portion of the tag.' }),
    ]),
  },
  { ref: 'Tag', description: 'The list of tags to be added to the specified topic.' },
)

export type Tag = Static<typeof TagSchema>

export const TopicLimitExceededExceptionSchema = Type.Any({ ref: 'TopicLimitExceededException' })

export type TopicLimitExceededException = Static<typeof TopicLimitExceededExceptionSchema>

export const InvalidSecurityExceptionSchema = Type.Any({ ref: 'InvalidSecurityException' })

export type InvalidSecurityException = Static<typeof InvalidSecurityExceptionSchema>

export const TagLimitExceededExceptionSchema = Type.Any({ ref: 'TagLimitExceededException' })

export type TagLimitExceededException = Static<typeof TagLimitExceededExceptionSchema>

export const StaleTagExceptionSchema = Type.Any({ ref: 'StaleTagException' })

export type StaleTagException = Static<typeof StaleTagExceptionSchema>

export const TagPolicyExceptionSchema = Type.Any({ ref: 'TagPolicyException' })

export type TagPolicyException = Static<typeof TagPolicyExceptionSchema>

export const ConcurrentAccessExceptionSchema = Type.Any({ ref: 'ConcurrentAccessException' })

export type ConcurrentAccessException = Static<typeof ConcurrentAccessExceptionSchema>

export const DeleteSMSSandboxPhoneNumberResultSchema = Type.Object(
  {},
  { ref: 'DeleteSMSSandboxPhoneNumberResult' },
)

export type DeleteSMSSandboxPhoneNumberResult = Static<
  typeof DeleteSMSSandboxPhoneNumberResultSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const GetDataProtectionPolicyResponseSchema = Type.Object(
  {
    DataProtectionPolicy: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({
          description: 'Retrieves the <code>DataProtectionPolicy</code> in JSON string format.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataProtectionPolicyResponse' },
)

export type GetDataProtectionPolicyResponse = Static<typeof GetDataProtectionPolicyResponseSchema>

export const MapStringToStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'MapStringToString',
})

export type MapStringToString = Static<typeof MapStringToStringSchema>

export const GetEndpointAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MapStringToStringSchema,
        Type.Any({
          description:
            '<p>Attributes include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> <note> <p>The device token for the iOS platform is returned in lowercase.</p> </note> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetEndpointAttributesResponse',
    description: 'Response from GetEndpointAttributes of the EndpointArn.',
  },
)

export type GetEndpointAttributesResponse = Static<typeof GetEndpointAttributesResponseSchema>

export const GetPlatformApplicationAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MapStringToStringSchema,
        Type.Any({
          description:
            "<p>Attributes include the following:</p> <ul> <li> <p> <code>AppleCertificateExpiryDate</code> – The expiry date of the SSL certificate used to configure certificate-based authentication.</p> </li> <li> <p> <code>ApplePlatformTeamID</code> – The Apple developer account ID used to configure token-based authentication.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The app identifier used to configure token-based authentication.</p> </li> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which EndpointCreated event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which EndpointDeleted event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which EndpointUpdate event notifications should be sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which DeliveryFailure event notifications should be sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'GetPlatformApplicationAttributesResponse',
    description: 'Response for GetPlatformApplicationAttributes action.',
  },
)

export type GetPlatformApplicationAttributesResponse = Static<
  typeof GetPlatformApplicationAttributesResponseSchema
>

export const GetSMSAttributesResponseSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        MapStringToStringSchema,
        Type.Any({ description: 'The SMS attribute names and their values.' }),
      ]),
    ),
  },
  {
    ref: 'GetSMSAttributesResponse',
    description: 'The response from the <code>GetSMSAttributes</code> request.',
  },
)

export type GetSMSAttributesResponse = Static<typeof GetSMSAttributesResponseSchema>

export const GetSMSSandboxAccountStatusResultSchema = Type.Object(
  {
    IsInSandbox: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether the calling Amazon Web Services account is in the SMS sandbox.',
      }),
    ]),
  },
  { ref: 'GetSMSSandboxAccountStatusResult' },
)

export type GetSMSSandboxAccountStatusResult = Static<typeof GetSMSSandboxAccountStatusResultSchema>

export const SubscriptionAttributesMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'SubscriptionAttributesMap',
})

export type SubscriptionAttributesMap = Static<typeof SubscriptionAttributesMapSchema>

export const GetSubscriptionAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        SubscriptionAttributesMapSchema,
        Type.Any({
          description:
            "<p>A map of the subscription's attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>ConfirmationWasAuthenticated</code> – <code>true</code> if the subscription confirmation request was authenticated.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the subscription's delivery policy.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy that takes into account the topic delivery policy and account system defaults.</p> </li> <li> <p> <code>FilterPolicy</code> – The filter policy JSON that is assigned to the subscription. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html\">Amazon SNS Message Filtering</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the subscription's owner.</p> </li> <li> <p> <code>PendingConfirmation</code> – <code>true</code> if the subscription hasn't been confirmed. To confirm a pending subscription, call the <code>ConfirmSubscription</code> action with a confirmation token.</p> </li> <li> <p> <code>RawMessageDelivery</code> – <code>true</code> if raw message delivery is enabled for the subscription. Raw messages are free of JSON formatting and can be sent to HTTP/S and Amazon SQS endpoints.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> <li> <p> <code>SubscriptionArn</code> – The subscription's ARN.</p> </li> <li> <p> <code>TopicArn</code> – The topic ARN that the subscription is associated with.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html\">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'GetSubscriptionAttributesResponse',
    description: 'Response for GetSubscriptionAttributes action.',
  },
)

export type GetSubscriptionAttributesResponse = Static<
  typeof GetSubscriptionAttributesResponseSchema
>

export const TopicAttributesMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'TopicAttributesMap',
})

export type TopicAttributesMap = Static<typeof TopicAttributesMapSchema>

export const GetTopicAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        TopicAttributesMapSchema,
        Type.Any({
          description:
            '<p>A map of the topic\'s attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the topic\'s delivery policy.</p> </li> <li> <p> <code>DisplayName</code> – The human-readable name used in the <code>From</code> field for notifications to <code>email</code> and <code>email-json</code> endpoints.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy, taking system defaults into account.</p> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the topic\'s owner.</p> </li> <li> <p> <code>Policy</code> – The JSON serialization of the topic\'s access control policy.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS.</p> <ul> <li> <p>By default, <code>SignatureVersion</code> is set to <b>1</b>. The signature is a Base64-encoded <b>SHA1withRSA</b> signature.</p> </li> <li> <p>When you set <code>SignatureVersion</code> to <b>2</b>. Amazon SNS uses a Base64-encoded <b>SHA256withRSA</b> signature. </p> <note> <p>If the API response does not include the <code>SignatureVersion</code> attribute, it means that the <code>SignatureVersion</code> for the topic has value <b>1</b>.</p> </note> </li> </ul> </li> <li> <p> <code>SubscriptionsConfirmed</code> – The number of confirmed subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsDeleted</code> – The number of deleted subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsPending</code> – The number of subscriptions pending confirmation for the topic.</p> </li> <li> <p> <code>TopicArn</code> – The topic\'s ARN.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> - The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>.</p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetTopicAttributesResponse', description: 'Response for GetTopicAttributes action.' },
)

export type GetTopicAttributesResponse = Static<typeof GetTopicAttributesResponseSchema>

export const EndpointSchema = Type.Object(
  {
    EndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The <code>EndpointArn</code> for mobile app and device.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapStringToStringSchema,
        Type.Any({ description: 'Attributes for endpoint.' }),
      ]),
    ),
  },
  { ref: 'Endpoint', description: 'The endpoint for mobile app and device.' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const ListOfEndpointsSchema = Type.Array(EndpointSchema, { ref: 'ListOfEndpoints' })

export type ListOfEndpoints = Static<typeof ListOfEndpointsSchema>

export const ListEndpointsByPlatformApplicationResponseSchema = Type.Object(
  {
    Endpoints: Type.Optional(
      Type.Intersect([
        ListOfEndpointsSchema,
        Type.Any({
          description: 'Endpoints returned for ListEndpointsByPlatformApplication action.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'NextToken string is returned when calling ListEndpointsByPlatformApplication action if additional records are available after the first page results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListEndpointsByPlatformApplicationResponse',
    description: 'Response for ListEndpointsByPlatformApplication action.',
  },
)

export type ListEndpointsByPlatformApplicationResponse = Static<
  typeof ListEndpointsByPlatformApplicationResponseSchema
>

export const NextTokenSchema = Type.String({ ref: 'nextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const Iso2CountryCodeSchema = Type.String({
  ref: 'Iso2CountryCode',
  pattern: '^[A-Za-z]{2}$',
  maxLength: 2,
  description:
    'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region. For example, GB or US.',
})

export type Iso2CountryCode = Static<typeof Iso2CountryCodeSchema>

export const RouteTypeSchema = Type.Union(
  [Type.Literal('Transactional'), Type.Literal('Promotional'), Type.Literal('Premium')],
  {
    ref: 'RouteType',
    description:
      'Enum listing out all supported route types. The following enum values are supported. 1. Transactional : Non-marketing traffic 2. Promotional : Marketing 3. Premium : Premium routes for OTP delivery to the carriers',
  },
)

export type RouteType = Static<typeof RouteTypeSchema>

export const NumberCapabilitySchema = Type.Union(
  [Type.Literal('SMS'), Type.Literal('MMS'), Type.Literal('VOICE')],
  { ref: 'NumberCapability', description: 'Enum listing out all supported number capabilities.' },
)

export type NumberCapability = Static<typeof NumberCapabilitySchema>

export const NumberCapabilityListSchema = Type.Array(NumberCapabilitySchema, {
  ref: 'NumberCapabilityList',
  description: 'List of number capability (SMS,MMS,Voice).',
})

export type NumberCapabilityList = Static<typeof NumberCapabilityListSchema>

export const PhoneNumberInformationSchema = Type.Object(
  {
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the phone number was created.' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The phone number.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the phone number.' })]),
    ),
    Iso2CountryCode: Type.Optional(
      Type.Intersect([
        Iso2CountryCodeSchema,
        Type.Any({
          description:
            'The two-character code for the country or region, in ISO 3166-1 alpha-2 format.',
        }),
      ]),
    ),
    RouteType: Type.Optional(
      Type.Intersect([RouteTypeSchema, Type.Any({ description: 'The list of supported routes.' })]),
    ),
    NumberCapabilities: Type.Optional(
      Type.Intersect([
        NumberCapabilityListSchema,
        Type.Any({ description: 'The capabilities of each phone number.' }),
      ]),
    ),
  },
  { ref: 'PhoneNumberInformation', description: 'A list of phone numbers and their metadata.' },
)

export type PhoneNumberInformation = Static<typeof PhoneNumberInformationSchema>

export const PhoneNumberInformationListSchema = Type.Array(PhoneNumberInformationSchema, {
  ref: 'PhoneNumberInformationList',
  description: 'List of customer owned phone numbers.',
})

export type PhoneNumberInformationList = Static<typeof PhoneNumberInformationListSchema>

export const ListOriginationNumbersResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A <code>NextToken</code> string is returned when you call the <code>ListOriginationNumbers</code> operation if additional pages of records are available.',
        }),
      ]),
    ),
    PhoneNumbers: Type.Optional(
      Type.Intersect([
        PhoneNumberInformationListSchema,
        Type.Any({
          description: "A list of the calling account's verified and pending origination numbers.",
        }),
      ]),
    ),
  },
  { ref: 'ListOriginationNumbersResult' },
)

export type ListOriginationNumbersResult = Static<typeof ListOriginationNumbersResultSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const PhoneNumberSchema = Type.String({ ref: 'PhoneNumber' })

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = Type.Array(PhoneNumberSchema, { ref: 'PhoneNumberList' })

export type PhoneNumberList = Static<typeof PhoneNumberListSchema>

export const String2Schema = Type.String({ ref: 'string' })

export type String2 = Static<typeof String2Schema>

export const ListPhoneNumbersOptedOutResponseSchema = Type.Object(
  {
    phoneNumbers: Type.Optional(
      Type.Intersect([
        PhoneNumberListSchema,
        Type.Any({
          description:
            'A list of phone numbers that are opted out of receiving SMS messages. The list is paginated, and each page can contain up to 100 phone numbers.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        String2Schema,
        Type.Any({
          description:
            'A <code>NextToken</code> string is returned when you call the <code>ListPhoneNumbersOptedOut</code> action if additional records are available after the first page of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPhoneNumbersOptedOutResponse',
    description: 'The response from the <code>ListPhoneNumbersOptedOut</code> action.',
  },
)

export type ListPhoneNumbersOptedOutResponse = Static<typeof ListPhoneNumbersOptedOutResponseSchema>

export const PlatformApplicationSchema = Type.Object(
  {
    PlatformApplicationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'PlatformApplicationArn for platform application object.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapStringToStringSchema,
        Type.Any({ description: 'Attributes for platform application object.' }),
      ]),
    ),
  },
  { ref: 'PlatformApplication', description: 'Platform application object.' },
)

export type PlatformApplication = Static<typeof PlatformApplicationSchema>

export const ListOfPlatformApplicationsSchema = Type.Array(PlatformApplicationSchema, {
  ref: 'ListOfPlatformApplications',
})

export type ListOfPlatformApplications = Static<typeof ListOfPlatformApplicationsSchema>

export const ListPlatformApplicationsResponseSchema = Type.Object(
  {
    PlatformApplications: Type.Optional(
      Type.Intersect([
        ListOfPlatformApplicationsSchema,
        Type.Any({
          description:
            'Platform applications returned when calling ListPlatformApplications action.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'NextToken string is returned when calling ListPlatformApplications action if additional records are available after the first page results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPlatformApplicationsResponse',
    description: 'Response for ListPlatformApplications action.',
  },
)

export type ListPlatformApplicationsResponse = Static<typeof ListPlatformApplicationsResponseSchema>

export const PhoneNumberStringSchema = Type.String({
  ref: 'PhoneNumberString',
  pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$',
  maxLength: 20,
})

export type PhoneNumberString = Static<typeof PhoneNumberStringSchema>

export const SMSSandboxPhoneNumberVerificationStatusSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Verified')],
  {
    ref: 'SMSSandboxPhoneNumberVerificationStatus',
    description:
      'Enum listing out all supported destination phone number verification statuses. The following enum values are supported. 1. PENDING : The destination phone number is pending verification. 2. VERIFIED : The destination phone number is verified.',
  },
)

export type SMSSandboxPhoneNumberVerificationStatus = Static<
  typeof SMSSandboxPhoneNumberVerificationStatusSchema
>

export const SMSSandboxPhoneNumberSchema = Type.Object(
  {
    PhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberStringSchema,
        Type.Any({ description: 'The destination phone number.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SMSSandboxPhoneNumberVerificationStatusSchema,
        Type.Any({ description: "The destination phone number's verification status." }),
      ]),
    ),
  },
  {
    ref: 'SMSSandboxPhoneNumber',
    description:
      '<p>A verified or pending destination phone number in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
  },
)

export type SMSSandboxPhoneNumber = Static<typeof SMSSandboxPhoneNumberSchema>

export const SMSSandboxPhoneNumberListSchema = Type.Array(SMSSandboxPhoneNumberSchema, {
  ref: 'SMSSandboxPhoneNumberList',
})

export type SMSSandboxPhoneNumberList = Static<typeof SMSSandboxPhoneNumberListSchema>

export const ListSMSSandboxPhoneNumbersResultSchema = Type.Object(
  {
    PhoneNumbers: Type.Intersect([
      SMSSandboxPhoneNumberListSchema,
      Type.Any({
        description: "A list of the calling account's pending and verified phone numbers.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        String2Schema,
        Type.Any({
          description:
            'A <code>NextToken</code> string is returned when you call the <code>ListSMSSandboxPhoneNumbersInput</code> operation if additional pages of records are available.',
        }),
      ]),
    ),
  },
  { ref: 'ListSMSSandboxPhoneNumbersResult' },
)

export type ListSMSSandboxPhoneNumbersResult = Static<typeof ListSMSSandboxPhoneNumbersResultSchema>

export const AccountSchema = Type.String({ ref: 'account' })

export type Account = Static<typeof AccountSchema>

export const ProtocolSchema = Type.String({ ref: 'protocol' })

export type Protocol = Static<typeof ProtocolSchema>

export const Endpoint2Schema = Type.String({ ref: 'endpoint' })

export type Endpoint2 = Static<typeof Endpoint2Schema>

export const SubscriptionSchema = Type.Object(
  {
    SubscriptionArn: Type.Optional(
      Type.Intersect([SubscriptionARNSchema, Type.Any({ description: "The subscription's ARN." })]),
    ),
    Owner: Type.Optional(
      Type.Intersect([AccountSchema, Type.Any({ description: "The subscription's owner." })]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([ProtocolSchema, Type.Any({ description: "The subscription's protocol." })]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        Endpoint2Schema,
        Type.Any({ description: "The subscription's endpoint (format depends on the protocol)." }),
      ]),
    ),
    TopicArn: Type.Optional(
      Type.Intersect([
        TopicARNSchema,
        Type.Any({ description: "The ARN of the subscription's topic." }),
      ]),
    ),
  },
  {
    ref: 'Subscription',
    description: 'A wrapper type for the attributes of an Amazon SNS subscription.',
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionsListSchema = Type.Array(SubscriptionSchema, { ref: 'SubscriptionsList' })

export type SubscriptionsList = Static<typeof SubscriptionsListSchema>

export const ListSubscriptionsResponseSchema = Type.Object(
  {
    Subscriptions: Type.Optional(
      Type.Intersect([
        SubscriptionsListSchema,
        Type.Any({ description: 'A list of subscriptions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token to pass along to the next <code>ListSubscriptions</code> request. This element is returned if there are more subscriptions to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListSubscriptionsResponse', description: 'Response for ListSubscriptions action' },
)

export type ListSubscriptionsResponse = Static<typeof ListSubscriptionsResponseSchema>

export const ListSubscriptionsByTopicResponseSchema = Type.Object(
  {
    Subscriptions: Type.Optional(
      Type.Intersect([
        SubscriptionsListSchema,
        Type.Any({ description: 'A list of subscriptions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token to pass along to the next <code>ListSubscriptionsByTopic</code> request. This element is returned if there are more subscriptions to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSubscriptionsByTopicResponse',
    description: 'Response for ListSubscriptionsByTopic action.',
  },
)

export type ListSubscriptionsByTopicResponse = Static<typeof ListSubscriptionsByTopicResponseSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the specified topic.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TopicSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([TopicARNSchema, Type.Any({ description: "The topic's ARN." })]),
    ),
  },
  {
    ref: 'Topic',
    description:
      "A wrapper type for the topic's Amazon Resource Name (ARN). To retrieve a topic's attributes, use <code>GetTopicAttributes</code>.",
  },
)

export type Topic = Static<typeof TopicSchema>

export const TopicsListSchema = Type.Array(TopicSchema, { ref: 'TopicsList' })

export type TopicsList = Static<typeof TopicsListSchema>

export const ListTopicsResponseSchema = Type.Object(
  {
    Topics: Type.Optional(
      Type.Intersect([TopicsListSchema, Type.Any({ description: 'A list of topic ARNs.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token to pass along to the next <code>ListTopics</code> request. This element is returned if there are additional topics to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListTopicsResponse', description: 'Response for ListTopics action.' },
)

export type ListTopicsResponse = Static<typeof ListTopicsResponseSchema>

export const OptInPhoneNumberResponseSchema = Type.Object(
  {},
  { ref: 'OptInPhoneNumberResponse', description: 'The response for the OptInPhoneNumber action.' },
)

export type OptInPhoneNumberResponse = Static<typeof OptInPhoneNumberResponseSchema>

export const MessageIdSchema = Type.String({ ref: 'messageId' })

export type MessageId = Static<typeof MessageIdSchema>

export const PublishResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            '<p>Unique identifier assigned to the published message.</p> <p>Length Constraint: Maximum 100 characters</p>',
        }),
      ]),
    ),
    SequenceNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>This response element applies only to FIFO (first-in-first-out) topics. </p> <p>The sequence number is a large, non-consecutive number that Amazon SNS assigns to each message. The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for each <code>MessageGroupId</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PublishResponse', description: 'Response for Publish action.' },
)

export type PublishResponse = Static<typeof PublishResponseSchema>

export const BinarySchema = Type.String({ ref: 'Binary' })

export type Binary = Static<typeof BinarySchema>

export const MessageAttributeValueSchema = Type.Object(
  {
    DataType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Amazon SNS supports the following logical data types: String, String.Array, Number, and Binary. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html#SNSMessageAttributes.DataTypes">Message Attribute Data Types</a>.',
      }),
    ]),
    StringValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Strings are Unicode with UTF8 binary encoding. For a list of code values, see <a href="https://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
        }),
      ]),
    ),
    BinaryValue: Type.Optional(
      Type.Intersect([
        BinarySchema,
        Type.Any({
          description:
            'Binary type attributes can store any binary data, for example, compressed data, encrypted data, or images.',
        }),
      ]),
    ),
  },
  {
    ref: 'MessageAttributeValue',
    description:
      '<p>The user-specified message attribute value. For string data types, the value attribute has the same restrictions on the content as the message body. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a>.</p> <p>Name, type, and value must not be empty or null. In addition, the message body should not be empty or null. All parts of the message attribute, including name, type, and value, are included in the message size restriction, which is currently 256 KB (262,144 bytes). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html">Amazon SNS message attributes</a> and <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide.</i> </p>',
  },
)

export type MessageAttributeValue = Static<typeof MessageAttributeValueSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const EndpointDisabledExceptionSchema = Type.Any({ ref: 'EndpointDisabledException' })

export type EndpointDisabledException = Static<typeof EndpointDisabledExceptionSchema>

export const PlatformApplicationDisabledExceptionSchema = Type.Any({
  ref: 'PlatformApplicationDisabledException',
})

export type PlatformApplicationDisabledException = Static<
  typeof PlatformApplicationDisabledExceptionSchema
>

export const KMSDisabledExceptionSchema = Type.Any({ ref: 'KMSDisabledException' })

export type KMSDisabledException = Static<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = Type.Any({ ref: 'KMSInvalidStateException' })

export type KMSInvalidStateException = Static<typeof KMSInvalidStateExceptionSchema>

export const KMSNotFoundExceptionSchema = Type.Any({ ref: 'KMSNotFoundException' })

export type KMSNotFoundException = Static<typeof KMSNotFoundExceptionSchema>

export const KMSOptInRequiredSchema = Type.Any({ ref: 'KMSOptInRequired' })

export type KMSOptInRequired = Static<typeof KMSOptInRequiredSchema>

export const KMSThrottlingExceptionSchema = Type.Any({ ref: 'KMSThrottlingException' })

export type KMSThrottlingException = Static<typeof KMSThrottlingExceptionSchema>

export const KMSAccessDeniedExceptionSchema = Type.Any({ ref: 'KMSAccessDeniedException' })

export type KMSAccessDeniedException = Static<typeof KMSAccessDeniedExceptionSchema>

export const PublishBatchResultEntrySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The <code>Id</code> of an entry in a batch request.' }),
      ]),
    ),
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({ description: 'An identifier for the message.' }),
      ]),
    ),
    SequenceNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The large, non-consecutive number that Amazon SNS assigns to each message.</p> <p>The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for a particular <code>MessageGroupId</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PublishBatchResultEntry',
    description: 'Encloses data related to a successful message in a batch request for topic.',
  },
)

export type PublishBatchResultEntry = Static<typeof PublishBatchResultEntrySchema>

export const PublishBatchResultEntryListSchema = Type.Array(PublishBatchResultEntrySchema, {
  ref: 'PublishBatchResultEntryList',
})

export type PublishBatchResultEntryList = Static<typeof PublishBatchResultEntryListSchema>

export const BatchResultErrorEntrySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The <code>Id</code> of an entry in a batch request' }),
    ]),
    Code: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'An error code representing why the action failed on this entry.' }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message explaining why the action failed on this entry.' }),
      ]),
    ),
    SenderFault: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Specifies whether the error happened due to the caller of the batch API action.',
      }),
    ]),
  },
  {
    ref: 'BatchResultErrorEntry',
    description: 'Gives a detailed description of failed messages in the batch.',
  },
)

export type BatchResultErrorEntry = Static<typeof BatchResultErrorEntrySchema>

export const BatchResultErrorEntryListSchema = Type.Array(BatchResultErrorEntrySchema, {
  ref: 'BatchResultErrorEntryList',
})

export type BatchResultErrorEntryList = Static<typeof BatchResultErrorEntryListSchema>

export const PublishBatchResponseSchema = Type.Object(
  {
    Successful: Type.Optional(
      Type.Intersect([
        PublishBatchResultEntryListSchema,
        Type.Any({ description: 'A list of successful <code>PublishBatch</code> responses.' }),
      ]),
    ),
    Failed: Type.Optional(
      Type.Intersect([
        BatchResultErrorEntryListSchema,
        Type.Any({ description: 'A list of failed <code>PublishBatch</code> responses. ' }),
      ]),
    ),
  },
  { ref: 'PublishBatchResponse' },
)

export type PublishBatchResponse = Static<typeof PublishBatchResponseSchema>

export const MessageSchema = Type.String({ ref: 'message' })

export type Message = Static<typeof MessageSchema>

export const SubjectSchema = Type.String({ ref: 'subject' })

export type Subject = Static<typeof SubjectSchema>

export const MessageStructureSchema = Type.String({ ref: 'messageStructure' })

export type MessageStructure = Static<typeof MessageStructureSchema>

export const MessageAttributeMapSchema = Type.Record(Type.String(), MessageAttributeValueSchema, {
  ref: 'MessageAttributeMap',
})

export type MessageAttributeMap = Static<typeof MessageAttributeMapSchema>

export const PublishBatchRequestEntrySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>An identifier for the message in this batch.</p> <note> <p>The <code>Ids</code> of a batch request must be unique within a request. </p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_). </p> </note>',
      }),
    ]),
    Message: Type.Intersect([MessageSchema, Type.Any({ description: 'The body of the message.' })]),
    Subject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({ description: 'The subject of the batch message.' }),
      ]),
    ),
    MessageStructure: Type.Optional(
      Type.Intersect([
        MessageStructureSchema,
        Type.Any({
          description:
            '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g. http). </p>',
        }),
      ]),
    ),
    MessageAttributes: Type.Optional(
      Type.Intersect([
        MessageAttributeMapSchema,
        Type.Any({
          description:
            'Each message attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-message-attributes.html">Amazon SNS message attributes</a> in the Amazon SNS Developer Guide.',
        }),
      ]),
    ),
    MessageDeduplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The token used for deduplication of messages within a 5-minute minimum deduplication interval. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, subsequent messages with the same <code>MessageDeduplicationId</code> are accepted successfully but aren't delivered.</p> <ul> <li> <p>Every message must have a unique <code>MessageDeduplicationId</code>.</p> <ul> <li> <p>You may provide a <code>MessageDeduplicationId</code> explicitly.</p> </li> <li> <p>If you aren't able to provide a <code>MessageDeduplicationId</code> and you enable <code>ContentBasedDeduplication</code> for your topic, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> </li> <li> <p>If you don't provide a <code>MessageDeduplicationId</code> and the topic doesn't have <code>ContentBasedDeduplication</code> set, the action fails with an error.</p> </li> <li> <p>If the topic has a <code>ContentBasedDeduplication</code> set, your <code>MessageDeduplicationId</code> overrides the generated one. </p> </li> </ul> </li> <li> <p>When <code>ContentBasedDeduplication</code> is in effect, messages with identical content sent within the deduplication interval are treated as duplicates and only one copy of the message is delivered.</p> </li> <li> <p>If you send one message with <code>ContentBasedDeduplication</code> enabled, and then another message with a <code>MessageDeduplicationId</code> that is the same as the one generated for the first <code>MessageDeduplicationId</code>, the two messages are treated as duplicates and only one copy of the message is delivered. </p> </li> </ul> <note> <p>The <code>MessageDeduplicationId</code> is available to the consumer of the message (this can be useful for troubleshooting delivery issues).</p> <p>If a message is sent successfully but the acknowledgement is lost and the message is resent with the same <code>MessageDeduplicationId</code> after the deduplication interval, Amazon SNS can't detect duplicate messages. </p> <p>Amazon SNS continues to keep track of the message deduplication ID even after the message is received and deleted. </p> </note> <p>The length of <code>MessageDeduplicationId</code> is 128 characters.</p> <p> <code>MessageDeduplicationId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p>",
        }),
      ]),
    ),
    MessageGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). To interleave multiple ordered streams within a single topic, use <code>MessageGroupId</code> values (for example, session data for multiple users). In this scenario, multiple consumers can process the topic, but the session data of each user is processed in a FIFO fashion. </p> <p>You must associate a non-empty <code>MessageGroupId</code> with a message. If you don't provide a <code>MessageGroupId</code>, the action fails. </p> <p>The length of <code>MessageGroupId</code> is 128 characters.</p> <p> <code>MessageGroupId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <important> <p> <code>MessageGroupId</code> is required for FIFO topics. You can't use it for standard topics. </p> </important>",
        }),
      ]),
    ),
  },
  {
    ref: 'PublishBatchRequestEntry',
    description:
      'Contains the details of a single Amazon SNS message along with an <code>Id</code> that identifies a message within the batch. ',
  },
)

export type PublishBatchRequestEntry = Static<typeof PublishBatchRequestEntrySchema>

export const BatchEntryIdsNotDistinctExceptionSchema = Type.Any({
  ref: 'BatchEntryIdsNotDistinctException',
})

export type BatchEntryIdsNotDistinctException = Static<
  typeof BatchEntryIdsNotDistinctExceptionSchema
>

export const BatchRequestTooLongExceptionSchema = Type.Any({ ref: 'BatchRequestTooLongException' })

export type BatchRequestTooLongException = Static<typeof BatchRequestTooLongExceptionSchema>

export const EmptyBatchRequestExceptionSchema = Type.Any({ ref: 'EmptyBatchRequestException' })

export type EmptyBatchRequestException = Static<typeof EmptyBatchRequestExceptionSchema>

export const InvalidBatchEntryIdExceptionSchema = Type.Any({ ref: 'InvalidBatchEntryIdException' })

export type InvalidBatchEntryIdException = Static<typeof InvalidBatchEntryIdExceptionSchema>

export const TooManyEntriesInBatchRequestExceptionSchema = Type.Any({
  ref: 'TooManyEntriesInBatchRequestException',
})

export type TooManyEntriesInBatchRequestException = Static<
  typeof TooManyEntriesInBatchRequestExceptionSchema
>

export const SetSMSAttributesResponseSchema = Type.Object(
  {},
  { ref: 'SetSMSAttributesResponse', description: 'The response for the SetSMSAttributes action.' },
)

export type SetSMSAttributesResponse = Static<typeof SetSMSAttributesResponseSchema>

export const SubscribeResponseSchema = Type.Object(
  {
    SubscriptionArn: Type.Optional(
      Type.Intersect([
        SubscriptionARNSchema,
        Type.Any({
          description:
            'The ARN of the subscription if it is confirmed, or the string "pending confirmation" if the subscription requires confirmation. However, if the API request parameter <code>ReturnSubscriptionArn</code> is true, then the value is always the subscription ARN, even if the subscription requires confirmation.',
        }),
      ]),
    ),
  },
  { ref: 'SubscribeResponse', description: 'Response for Subscribe action.' },
)

export type SubscribeResponse = Static<typeof SubscribeResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const VerifySMSSandboxPhoneNumberResultSchema = Type.Object(
  {},
  {
    ref: 'VerifySMSSandboxPhoneNumberResult',
    description: "The destination phone number's verification status.",
  },
)

export type VerifySMSSandboxPhoneNumberResult = Static<
  typeof VerifySMSSandboxPhoneNumberResultSchema
>

export const VerificationExceptionSchema = Type.Any({ ref: 'VerificationException' })

export type VerificationException = Static<typeof VerificationExceptionSchema>

export const ActionsListSchema = Type.Array(ActionSchema, { ref: 'ActionsList' })

export type ActionsList = Static<typeof ActionsListSchema>

export const LabelSchema = Type.String({ ref: 'label' })

export type Label = Static<typeof LabelSchema>

export const DelegatesListSchema = Type.Array(DelegateSchema, { ref: 'DelegatesList' })

export type DelegatesList = Static<typeof DelegatesListSchema>

export const AddPermissionInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({
        description: 'The ARN of the topic whose access control policy you wish to modify.',
      }),
    ]),
    Label: Type.Intersect([
      LabelSchema,
      Type.Any({ description: 'A unique identifier for the new policy statement.' }),
    ]),
    AWSAccountId: Type.Intersect([
      DelegatesListSchema,
      Type.Any({
        description:
          'The Amazon Web Services account IDs of the users (principals) who will be given access to the specified actions. The users must have Amazon Web Services account, but do not need to be signed up for this service.',
      }),
    ]),
    ActionName: Type.Intersect([
      ActionsListSchema,
      Type.Any({
        description:
          '<p>The action you want to allow for the specified principal(s).</p> <p>Valid values: Any Amazon SNS action name, for example <code>Publish</code>.</p>',
      }),
    ]),
  },
  { ref: 'AddPermissionInput' },
)

export type AddPermissionInput = Static<typeof AddPermissionInputSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const CheckIfPhoneNumberIsOptedOutInputSchema = Type.Object(
  {
    phoneNumber: Type.Intersect([
      PhoneNumberSchema,
      Type.Any({ description: 'The phone number for which you want to check the opt out status.' }),
    ]),
  },
  {
    ref: 'CheckIfPhoneNumberIsOptedOutInput',
    description: 'The input for the <code>CheckIfPhoneNumberIsOptedOut</code> action.',
  },
)

export type CheckIfPhoneNumberIsOptedOutInput = Static<
  typeof CheckIfPhoneNumberIsOptedOutInputSchema
>

export const TokenSchema = Type.String({ ref: 'token' })

export type Token = Static<typeof TokenSchema>

export const AuthenticateOnUnsubscribeSchema = Type.String({ ref: 'authenticateOnUnsubscribe' })

export type AuthenticateOnUnsubscribe = Static<typeof AuthenticateOnUnsubscribeSchema>

export const ConfirmSubscriptionInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({
        description: 'The ARN of the topic for which you wish to confirm a subscription.',
      }),
    ]),
    Token: Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'Short-lived token sent to an endpoint during the <code>Subscribe</code> action.',
      }),
    ]),
    AuthenticateOnUnsubscribe: Type.Optional(
      Type.Intersect([
        AuthenticateOnUnsubscribeSchema,
        Type.Any({
          description:
            'Disallows unauthenticated unsubscribes of the subscription. If the value of this parameter is <code>true</code> and the request has an Amazon Web Services signature, then only the topic owner and the subscription owner can unsubscribe the endpoint. The unsubscribe action requires Amazon Web Services authentication. ',
        }),
      ]),
    ),
  },
  { ref: 'ConfirmSubscriptionInput', description: 'Input for ConfirmSubscription action.' },
)

export type ConfirmSubscriptionInput = Static<typeof ConfirmSubscriptionInputSchema>

export const CreatePlatformApplicationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Application names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, hyphens, and periods, and must be between 1 and 256 characters long.',
      }),
    ]),
    Platform: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The following platforms are supported: ADM (Amazon Device Messaging), APNS (Apple Push Notification Service), APNS_SANDBOX, and GCM (Firebase Cloud Messaging).',
      }),
    ]),
    Attributes: Type.Intersect([
      MapStringToStringSchema,
      Type.Any({
        description:
          'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetPlatformApplicationAttributes.html">SetPlatformApplicationAttributes</a>.',
      }),
    ]),
  },
  {
    ref: 'CreatePlatformApplicationInput',
    description: 'Input for CreatePlatformApplication action.',
  },
)

export type CreatePlatformApplicationInput = Static<typeof CreatePlatformApplicationInputSchema>

export const CreatePlatformEndpointInputSchema = Type.Object(
  {
    PlatformApplicationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'PlatformApplicationArn returned from CreatePlatformApplication is used to create a an endpoint.',
      }),
    ]),
    Token: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Unique identifier created by the notification service for an app on a device. The specific name for Token will vary, depending on which notification service is being used. For example, when using APNS as the notification service, you need the device token. Alternatively, when using GCM (Firebase Cloud Messaging) or ADM, the device token equivalent is called the registration ID.',
      }),
    ]),
    CustomUserData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        MapStringToStringSchema,
        Type.Any({
          description:
            'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetEndpointAttributes.html">SetEndpointAttributes</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePlatformEndpointInput', description: 'Input for CreatePlatformEndpoint action.' },
)

export type CreatePlatformEndpointInput = Static<typeof CreatePlatformEndpointInputSchema>

export const LanguageCodeStringSchema = Type.Union(
  [
    Type.Literal('en-US'),
    Type.Literal('en-GB'),
    Type.Literal('es-419'),
    Type.Literal('es-ES'),
    Type.Literal('de-DE'),
    Type.Literal('fr-CA'),
    Type.Literal('fr-FR'),
    Type.Literal('it-IT'),
    Type.Literal('ja-JP'),
    Type.Literal('pt-BR'),
    Type.Literal('kr-KR'),
    Type.Literal('zh-CN'),
    Type.Literal('zh-TW'),
  ],
  { ref: 'LanguageCodeString', description: 'Supported language code for sending OTP message' },
)

export type LanguageCodeString = Static<typeof LanguageCodeStringSchema>

export const CreateSMSSandboxPhoneNumberInputSchema = Type.Object(
  {
    PhoneNumber: Type.Intersect([
      PhoneNumberStringSchema,
      Type.Any({
        description:
          'The destination phone number to verify. On verification, Amazon SNS adds this phone number to the list of verified phone numbers that you can send SMS messages to.',
      }),
    ]),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeStringSchema,
        Type.Any({
          description:
            'The language to use for sending the OTP. The default value is <code>en-US</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSMSSandboxPhoneNumberInput' },
)

export type CreateSMSSandboxPhoneNumberInput = Static<typeof CreateSMSSandboxPhoneNumberInputSchema>

export const TopicNameSchema = Type.String({ ref: 'topicName' })

export type TopicName = Static<typeof TopicNameSchema>

export const CreateTopicInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      TopicNameSchema,
      Type.Any({
        description:
          '<p>The name of the topic you want to create.</p> <p>Constraints: Topic names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 256 characters long.</p> <p>For a FIFO (first-in-first-out) topic, the name must end with the <code>.fifo</code> suffix. </p>',
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        TopicAttributesMapSchema,
        Type.Any({
          description:
            '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>CreateTopic</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>FifoTopic</code> – Set to true to create a FIFO topic.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>The list of tags to add to a new topic.</p> <note> <p>To be able to tag a topic on creation, you must have the <code>sns:CreateTopic</code> and <code>sns:TagResource</code> permissions.</p> </note>',
        }),
      ]),
    ),
    DataProtectionPolicy: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({
          description:
            '<p>The body of the policy document you want to use for this topic.</p> <p>You can only add one policy per topic.</p> <p>The policy must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateTopicInput', description: 'Input for CreateTopic action.' },
)

export type CreateTopicInput = Static<typeof CreateTopicInputSchema>

export const DeleteEndpointInputSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'EndpointArn of endpoint to delete.' }),
    ]),
  },
  { ref: 'DeleteEndpointInput', description: 'Input for DeleteEndpoint action.' },
)

export type DeleteEndpointInput = Static<typeof DeleteEndpointInputSchema>

export const DeletePlatformApplicationInputSchema = Type.Object(
  {
    PlatformApplicationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'PlatformApplicationArn of platform application object to delete.' }),
    ]),
  },
  {
    ref: 'DeletePlatformApplicationInput',
    description: 'Input for DeletePlatformApplication action.',
  },
)

export type DeletePlatformApplicationInput = Static<typeof DeletePlatformApplicationInputSchema>

export const DeleteSMSSandboxPhoneNumberInputSchema = Type.Object(
  {
    PhoneNumber: Type.Intersect([
      PhoneNumberStringSchema,
      Type.Any({ description: 'The destination phone number to delete.' }),
    ]),
  },
  { ref: 'DeleteSMSSandboxPhoneNumberInput' },
)

export type DeleteSMSSandboxPhoneNumberInput = Static<typeof DeleteSMSSandboxPhoneNumberInputSchema>

export const DeleteTopicInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({ description: 'The ARN of the topic you want to delete.' }),
    ]),
  },
  { ref: 'DeleteTopicInput' },
)

export type DeleteTopicInput = Static<typeof DeleteTopicInputSchema>

export const GetDataProtectionPolicyInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({
        description:
          '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to get.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
      }),
    ]),
  },
  { ref: 'GetDataProtectionPolicyInput' },
)

export type GetDataProtectionPolicyInput = Static<typeof GetDataProtectionPolicyInputSchema>

export const GetEndpointAttributesInputSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'EndpointArn for GetEndpointAttributes input.' }),
    ]),
  },
  { ref: 'GetEndpointAttributesInput', description: 'Input for GetEndpointAttributes action.' },
)

export type GetEndpointAttributesInput = Static<typeof GetEndpointAttributesInputSchema>

export const GetPlatformApplicationAttributesInputSchema = Type.Object(
  {
    PlatformApplicationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'PlatformApplicationArn for GetPlatformApplicationAttributesInput.',
      }),
    ]),
  },
  {
    ref: 'GetPlatformApplicationAttributesInput',
    description: 'Input for GetPlatformApplicationAttributes action.',
  },
)

export type GetPlatformApplicationAttributesInput = Static<
  typeof GetPlatformApplicationAttributesInputSchema
>

export const ListStringSchema = Type.Array(StringSchema, { ref: 'ListString' })

export type ListString = Static<typeof ListStringSchema>

export const GetSMSAttributesInputSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        ListStringSchema,
        Type.Any({
          description:
            '<p>A list of the individual attribute names, such as <code>MonthlySpendLimit</code>, for which you want values.</p> <p>For all attribute names, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetSMSAttributes.html">SetSMSAttributes</a>.</p> <p>If you don\'t use this parameter, Amazon SNS returns all SMS attributes.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetSMSAttributesInput',
    description: 'The input for the <code>GetSMSAttributes</code> request.',
  },
)

export type GetSMSAttributesInput = Static<typeof GetSMSAttributesInputSchema>

export const GetSMSSandboxAccountStatusInputSchema = Type.Object(
  {},
  { ref: 'GetSMSSandboxAccountStatusInput' },
)

export type GetSMSSandboxAccountStatusInput = Static<typeof GetSMSSandboxAccountStatusInputSchema>

export const GetSubscriptionAttributesInputSchema = Type.Object(
  {
    SubscriptionArn: Type.Intersect([
      SubscriptionARNSchema,
      Type.Any({ description: 'The ARN of the subscription whose properties you want to get.' }),
    ]),
  },
  { ref: 'GetSubscriptionAttributesInput', description: 'Input for GetSubscriptionAttributes.' },
)

export type GetSubscriptionAttributesInput = Static<typeof GetSubscriptionAttributesInputSchema>

export const GetTopicAttributesInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({ description: 'The ARN of the topic whose properties you want to get.' }),
    ]),
  },
  { ref: 'GetTopicAttributesInput', description: 'Input for GetTopicAttributes action.' },
)

export type GetTopicAttributesInput = Static<typeof GetTopicAttributesInputSchema>

export const ListEndpointsByPlatformApplicationInputSchema = Type.Object(
  {
    PlatformApplicationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'PlatformApplicationArn for ListEndpointsByPlatformApplicationInput action.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'NextToken string is used when calling ListEndpointsByPlatformApplication action to retrieve additional records that are available after the first page results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListEndpointsByPlatformApplicationInput',
    description: 'Input for ListEndpointsByPlatformApplication action.',
  },
)

export type ListEndpointsByPlatformApplicationInput = Static<
  typeof ListEndpointsByPlatformApplicationInputSchema
>

export const MaxItemsListOriginationNumbersSchema = Type.Integer({
  ref: 'MaxItemsListOriginationNumbers',
  minimum: 1,
  maximum: 30,
})

export type MaxItemsListOriginationNumbers = Static<typeof MaxItemsListOriginationNumbersSchema>

export const ListOriginationNumbersRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token that the previous <code>ListOriginationNumbers</code> request returns.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxItemsListOriginationNumbersSchema,
        Type.Any({ description: 'The maximum number of origination numbers to return.' }),
      ]),
    ),
  },
  { ref: 'ListOriginationNumbersRequest' },
)

export type ListOriginationNumbersRequest = Static<typeof ListOriginationNumbersRequestSchema>

export const ListPhoneNumbersOptedOutInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        String2Schema,
        Type.Any({
          description:
            'A <code>NextToken</code> string is used when you call the <code>ListPhoneNumbersOptedOut</code> action to retrieve additional records that are available after the first page of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPhoneNumbersOptedOutInput',
    description: 'The input for the <code>ListPhoneNumbersOptedOut</code> action.',
  },
)

export type ListPhoneNumbersOptedOutInput = Static<typeof ListPhoneNumbersOptedOutInputSchema>

export const ListPlatformApplicationsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'NextToken string is used when calling ListPlatformApplications action to retrieve additional records that are available after the first page results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPlatformApplicationsInput',
    description: 'Input for ListPlatformApplications action.',
  },
)

export type ListPlatformApplicationsInput = Static<typeof ListPlatformApplicationsInputSchema>

export const MaxItemsSchema = Type.Integer({ ref: 'MaxItems', minimum: 1, maximum: 100 })

export type MaxItems = Static<typeof MaxItemsSchema>

export const ListSMSSandboxPhoneNumbersInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token that the previous <code>ListSMSSandboxPhoneNumbersInput</code> request returns.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxItemsSchema,
        Type.Any({ description: 'The maximum number of phone numbers to return.' }),
      ]),
    ),
  },
  { ref: 'ListSMSSandboxPhoneNumbersInput' },
)

export type ListSMSSandboxPhoneNumbersInput = Static<typeof ListSMSSandboxPhoneNumbersInputSchema>

export const ListSubscriptionsByTopicInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({ description: 'The ARN of the topic for which you wish to find subscriptions.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token returned by the previous <code>ListSubscriptionsByTopic</code> request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSubscriptionsByTopicInput',
    description: 'Input for ListSubscriptionsByTopic action.',
  },
)

export type ListSubscriptionsByTopicInput = Static<typeof ListSubscriptionsByTopicInputSchema>

export const ListSubscriptionsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'Token returned by the previous <code>ListSubscriptions</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'ListSubscriptionsInput', description: 'Input for ListSubscriptions action.' },
)

export type ListSubscriptionsInput = Static<typeof ListSubscriptionsInputSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the topic for which to list tags.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTopicsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'Token returned by the previous <code>ListTopics</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'ListTopicsInput' },
)

export type ListTopicsInput = Static<typeof ListTopicsInputSchema>

export const OTPCodeSchema = Type.String({
  ref: 'OTPCode',
  pattern: '^[0-9]+$',
  minLength: 5,
  maxLength: 8,
  description:
    'String of Origination/Destination address including phone numbers and email addresses',
})

export type OTPCode = Static<typeof OTPCodeSchema>

export const OptInPhoneNumberInputSchema = Type.Object(
  {
    phoneNumber: Type.Intersect([
      PhoneNumberSchema,
      Type.Any({ description: 'The phone number to opt in. Use E.164 format.' }),
    ]),
  },
  { ref: 'OptInPhoneNumberInput', description: 'Input for the OptInPhoneNumber action.' },
)

export type OptInPhoneNumberInput = Static<typeof OptInPhoneNumberInputSchema>

export const PublishBatchRequestEntryListSchema = Type.Array(PublishBatchRequestEntrySchema, {
  ref: 'PublishBatchRequestEntryList',
})

export type PublishBatchRequestEntryList = Static<typeof PublishBatchRequestEntryListSchema>

export const PublishBatchInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({
        description: 'The Amazon resource name (ARN) of the topic you want to batch publish to.',
      }),
    ]),
    PublishBatchRequestEntries: Type.Intersect([
      PublishBatchRequestEntryListSchema,
      Type.Any({
        description:
          'A list of <code>PublishBatch</code> request entries to be sent to the SNS topic.',
      }),
    ]),
  },
  { ref: 'PublishBatchInput' },
)

export type PublishBatchInput = Static<typeof PublishBatchInputSchema>

export const PublishInputSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        TopicARNSchema,
        Type.Any({
          description:
            "<p>The topic you want to publish to.</p> <p>If you don't specify a value for the <code>TopicArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TargetArn</code> parameters.</p>",
        }),
      ]),
    ),
    TargetArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "If you don't specify a value for the <code>TargetArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TopicArn</code> parameters.",
        }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The phone number to which you want to deliver an SMS message. Use E.164 format.</p> <p>If you don't specify a value for the <code>PhoneNumber</code> parameter, you must specify a value for the <code>TargetArn</code> or <code>TopicArn</code> parameters.</p>",
        }),
      ]),
    ),
    Message: Type.Intersect([
      MessageSchema,
      Type.Any({
        description:
          '<p>The message you want to send.</p> <p>If you are publishing to a topic and you want to send the same message to all transport protocols, include the text of the message as a String value. If you want to send different messages for each transport protocol, set the value of the <code>MessageStructure</code> parameter to <code>json</code> and use a JSON object for the <code>Message</code> parameter. </p> <p/> <p>Constraints:</p> <ul> <li> <p>With the exception of SMS, messages must be UTF-8 encoded strings and at most 256 KB in size (262,144 bytes, not 262,144 characters).</p> </li> <li> <p>For SMS, each message can contain up to 140 characters. This character limit depends on the encoding schema. For example, an SMS message can contain 160 GSM characters, 140 ASCII characters, or 70 UCS-2 characters.</p> <p>If you publish a message that exceeds this size limit, Amazon SNS sends the message as multiple messages, each fitting within the size limit. Messages aren\'t truncated mid-word but are cut off at whole-word boundaries.</p> <p>The total size limit for a single SMS <code>Publish</code> action is 1,600 characters.</p> </li> </ul> <p>JSON-specific constraints:</p> <ul> <li> <p>Keys in the JSON object that correspond to supported transport protocols must have simple JSON string values.</p> </li> <li> <p>The values will be parsed (unescaped) before they are used in outgoing messages.</p> </li> <li> <p>Outbound notifications are JSON encoded (meaning that the characters will be reescaped for sending).</p> </li> <li> <p>Values have a minimum length of 0 (the empty string, "", is allowed).</p> </li> <li> <p>Values have a maximum length bounded by the overall message size (so, including multiple protocols may limit message sizes).</p> </li> <li> <p>Non-string values will cause the key to be ignored.</p> </li> <li> <p>Keys that do not correspond to supported transport protocols are ignored.</p> </li> <li> <p>Duplicate keys are not allowed.</p> </li> <li> <p>Failure to parse or validate any key or value in the message will cause the <code>Publish</code> call to return an error (no partial delivery).</p> </li> </ul>',
      }),
    ]),
    Subject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({
          description:
            '<p>Optional parameter to be used as the "Subject" line when the message is delivered to email endpoints. This field will also be included, if present, in the standard JSON messages delivered to other endpoints.</p> <p>Constraints: Subjects must be ASCII text that begins with a letter, number, or punctuation mark; must not include line breaks or control characters; and must be less than 100 characters long.</p>',
        }),
      ]),
    ),
    MessageStructure: Type.Optional(
      Type.Intersect([
        MessageStructureSchema,
        Type.Any({
          description:
            '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g., "http").</p> <p>Valid value: <code>json</code> </p>',
        }),
      ]),
    ),
    MessageAttributes: Type.Optional(
      Type.Intersect([
        MessageAttributeMapSchema,
        Type.Any({ description: 'Message attributes for Publish action.' }),
      ]),
    ),
    MessageDeduplicationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageDeduplicationId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>Every message must have a unique <code>MessageDeduplicationId</code>, which is a token used for deduplication of sent messages. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, any message sent with the same <code>MessageDeduplicationId</code> during the 5-minute deduplication interval is treated as a duplicate. </p> <p>If the topic has <code>ContentBasedDeduplication</code> set, the system generates a <code>MessageDeduplicationId</code> based on the contents of the message. Your <code>MessageDeduplicationId</code> overrides the generated one.</p>',
        }),
      ]),
    ),
    MessageGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageGroupId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>The <code>MessageGroupId</code> is a tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). Every message must include a <code>MessageGroupId</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PublishInput', description: 'Input for Publish action.' },
)

export type PublishInput = Static<typeof PublishInputSchema>

export const PutDataProtectionPolicyInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({
        description:
          '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to add or update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
      }),
    ]),
    DataProtectionPolicy: Type.Intersect([
      AttributeValueSchema,
      Type.Any({
        description:
          "<p>The JSON serialization of the topic's <code>DataProtectionPolicy</code>.</p> <p>The <code>DataProtectionPolicy</code> must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>",
      }),
    ]),
  },
  { ref: 'PutDataProtectionPolicyInput' },
)

export type PutDataProtectionPolicyInput = Static<typeof PutDataProtectionPolicyInputSchema>

export const RemovePermissionInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({
        description: 'The ARN of the topic whose access control policy you wish to modify.',
      }),
    ]),
    Label: Type.Intersect([
      LabelSchema,
      Type.Any({ description: 'The unique label of the statement you want to remove.' }),
    ]),
  },
  { ref: 'RemovePermissionInput', description: 'Input for RemovePermission action.' },
)

export type RemovePermissionInput = Static<typeof RemovePermissionInputSchema>

export const SetEndpointAttributesInputSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'EndpointArn used for SetEndpointAttributes action.' }),
    ]),
    Attributes: Type.Intersect([
      MapStringToStringSchema,
      Type.Any({
        description:
          '<p>A map of the endpoint attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'SetEndpointAttributesInput', description: 'Input for SetEndpointAttributes action.' },
)

export type SetEndpointAttributesInput = Static<typeof SetEndpointAttributesInputSchema>

export const SetPlatformApplicationAttributesInputSchema = Type.Object(
  {
    PlatformApplicationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'PlatformApplicationArn for SetPlatformApplicationAttributes action.',
      }),
    ]),
    Attributes: Type.Intersect([
      MapStringToStringSchema,
      Type.Any({
        description:
          "<p>A map of the platform application attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>PlatformCredential</code> – The credential received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformCredential</code>is client secret.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformCredential</code> is private key.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformCredential</code> is signing key.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), <code>PlatformCredential</code> is API key. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>PlatformPrincipal</code> – The principal received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformPrincipal</code>is client id.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformPrincipal</code> is SSL certificate.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformPrincipal</code> is signing key ID.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), there is no <code>PlatformPrincipal</code>. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which <code>EndpointCreated</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which <code>EndpointDeleted</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which <code>EndpointUpdate</code> event notifications are sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which <code>DeliveryFailure</code> event notifications are sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> <li> <p> <code>SuccessFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>FailureFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>SuccessFeedbackSampleRate</code> – Sample rate percentage (0-100) of successfully delivered messages.</p> </li> </ul> <p>The following attributes only apply to <code>APNs</code> token-based authentication:</p> <ul> <li> <p> <code>ApplePlatformTeamID</code> – The identifier that's assigned to your Apple developer account team.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The bundle identifier that's assigned to your iOS app.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'SetPlatformApplicationAttributesInput',
    description: 'Input for SetPlatformApplicationAttributes action.',
  },
)

export type SetPlatformApplicationAttributesInput = Static<
  typeof SetPlatformApplicationAttributesInputSchema
>

export const SetSMSAttributesInputSchema = Type.Object(
  {
    attributes: Type.Intersect([
      MapStringToStringSchema,
      Type.Any({
        description:
          '<p>The default settings for sending SMS messages from your Amazon Web Services account. You can set values for the following attribute names:</p> <p> <code>MonthlySpendLimit</code> – The maximum amount in USD that you are willing to spend each month to send SMS messages. When Amazon SNS determines that sending an SMS message would incur a cost that exceeds this limit, it stops sending SMS messages within minutes.</p> <important> <p>Amazon SNS stops sending SMS messages within minutes of the limit being crossed. During that interval, if you continue to send SMS messages, you will incur costs that exceed your limit.</p> </important> <p>By default, the spend limit is set to the maximum allowed by Amazon SNS. If you want to raise the limit, submit an <a href="https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-sns">SNS Limit Increase case</a>. For <b>New limit value</b>, enter your desired monthly spend limit. In the <b>Use Case Description</b> field, explain that you are requesting an SMS monthly spend limit increase.</p> <p> <code>DeliveryStatusIAMRole</code> – The ARN of the IAM role that allows Amazon SNS to write logs about SMS deliveries in CloudWatch Logs. For each SMS message that you send, Amazon SNS writes a log that includes the message price, the success or failure status, the reason for failure (if the message failed), the message dwell time, and other information.</p> <p> <code>DeliveryStatusSuccessSamplingRate</code> – The percentage of successful SMS deliveries for which Amazon SNS will write logs in CloudWatch Logs. The value can be an integer from 0 - 100. For example, to write logs only for failed deliveries, set this value to <code>0</code>. To write logs for 10% of your successful deliveries, set it to <code>10</code>.</p> <p> <code>DefaultSenderID</code> – A string, such as your business brand, that is displayed as the sender on the receiving device. Support for sender IDs varies by country. The sender ID can be 1 - 11 alphanumeric characters, and it must contain at least one letter.</p> <p> <code>DefaultSMSType</code> – The type of SMS message that you will send by default. You can assign the following values:</p> <ul> <li> <p> <code>Promotional</code> – (Default) Noncritical messages, such as marketing messages. Amazon SNS optimizes the message delivery to incur the lowest cost.</p> </li> <li> <p> <code>Transactional</code> – Critical messages that support customer transactions, such as one-time passcodes for multi-factor authentication. Amazon SNS optimizes the message delivery to achieve the highest reliability.</p> </li> </ul> <p> <code>UsageReportS3Bucket</code> – The name of the Amazon S3 bucket to receive daily SMS usage reports from Amazon SNS. Each day, Amazon SNS will deliver a usage report as a CSV file to the bucket. The report includes the following information for each SMS message that was successfully delivered by your Amazon Web Services account:</p> <ul> <li> <p>Time that the message was published (in UTC)</p> </li> <li> <p>Message ID</p> </li> <li> <p>Destination phone number</p> </li> <li> <p>Message type</p> </li> <li> <p>Delivery status</p> </li> <li> <p>Message price (in USD)</p> </li> <li> <p>Part number (a message is split into multiple parts if it is too long for a single message)</p> </li> <li> <p>Total number of parts</p> </li> </ul> <p>To receive the report, the bucket must have a policy that allows the Amazon SNS service principal to perform the <code>s3:PutObject</code> and <code>s3:GetBucketLocation</code> actions.</p> <p>For an example bucket policy and usage report, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_stats.html">Monitoring SMS Activity</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'SetSMSAttributesInput', description: 'The input for the SetSMSAttributes action.' },
)

export type SetSMSAttributesInput = Static<typeof SetSMSAttributesInputSchema>

export const AttributeNameSchema = Type.String({ ref: 'attributeName' })

export type AttributeName = Static<typeof AttributeNameSchema>

export const SetSubscriptionAttributesInputSchema = Type.Object(
  {
    SubscriptionArn: Type.Intersect([
      SubscriptionARNSchema,
      Type.Any({ description: 'The ARN of the subscription to modify.' }),
    ]),
    AttributeName: Type.Intersect([
      AttributeNameSchema,
      Type.Any({
        description:
          '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that this action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
      }),
    ]),
    AttributeValue: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The new value for the attribute in JSON format.' }),
      ]),
    ),
  },
  {
    ref: 'SetSubscriptionAttributesInput',
    description: 'Input for SetSubscriptionAttributes action.',
  },
)

export type SetSubscriptionAttributesInput = Static<typeof SetSubscriptionAttributesInputSchema>

export const SetTopicAttributesInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({ description: 'The ARN of the topic to modify.' }),
    ]),
    AttributeName: Type.Intersect([
      AttributeNameSchema,
      Type.Any({
        description:
          '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>SetTopicAttributes</code> action uses:</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to a platform application endpoint.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> <li> <p>HTTP</p> <ul> <li> <p> <code>HTTPSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint. </p> </li> <li> <p> <code>HTTPSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> <li> <p> <code>HTTPFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> </ul> </li> <li> <p>Amazon Kinesis Data Firehose</p> <ul> <li> <p> <code>FirehoseSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint. </p> </li> </ul> </li> <li> <p>Lambda</p> <ul> <li> <p> <code>LambdaSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint. </p> </li> </ul> </li> <li> <p>Platform application endpoint</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> </ul> <note> <p>In addition to being able to configure topic attributes for message delivery status of notification messages sent to Amazon SNS application endpoints, you can also configure application attributes for the delivery status of push notification messages sent to push notification services.</p> <p>For example, For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. </p> </note> </li> <li> <p>Amazon SQS</p> <ul> <li> <p> <code>SQSSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> </ul> </li> </ul> <note> <p>The &lt;ENDPOINT&gt;SuccessFeedbackRoleArn and &lt;ENDPOINT&gt;FailureFeedbackRoleArn attributes are used to give Amazon SNS write access to use CloudWatch Logs on your behalf. The &lt;ENDPOINT&gt;SuccessFeedbackSampleRate attribute is for specifying the sample rate percentage (0-100) of successfully delivered messages. After you configure the &lt;ENDPOINT&gt;FailureFeedbackRoleArn attribute, then all failed message deliveries generate CloudWatch Logs. </p> </note> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
      }),
    ]),
    AttributeValue: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The new value for the attribute.' }),
      ]),
    ),
  },
  { ref: 'SetTopicAttributesInput', description: 'Input for SetTopicAttributes action.' },
)

export type SetTopicAttributesInput = Static<typeof SetTopicAttributesInputSchema>

export const SubscribeInputSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      TopicARNSchema,
      Type.Any({ description: 'The ARN of the topic you want to subscribe to.' }),
    ]),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({
        description:
          '<p>The protocol that you want to use. Supported protocols include:</p> <ul> <li> <p> <code>http</code> – delivery of JSON-encoded message via HTTP POST</p> </li> <li> <p> <code>https</code> – delivery of JSON-encoded message via HTTPS POST</p> </li> <li> <p> <code>email</code> – delivery of message via SMTP</p> </li> <li> <p> <code>email-json</code> – delivery of JSON-encoded message via SMTP</p> </li> <li> <p> <code>sms</code> – delivery of message via SMS</p> </li> <li> <p> <code>sqs</code> – delivery of JSON-encoded message to an Amazon SQS queue</p> </li> <li> <p> <code>application</code> – delivery of JSON-encoded message to an EndpointArn for a mobile app and device</p> </li> <li> <p> <code>lambda</code> – delivery of JSON-encoded message to an Lambda function</p> </li> <li> <p> <code>firehose</code> – delivery of JSON-encoded message to an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
      }),
    ]),
    Endpoint: Type.Optional(
      Type.Intersect([
        Endpoint2Schema,
        Type.Any({
          description:
            '<p>The endpoint that you want to receive notifications. Endpoints vary by protocol:</p> <ul> <li> <p>For the <code>http</code> protocol, the (public) endpoint is a URL beginning with <code>http://</code>.</p> </li> <li> <p>For the <code>https</code> protocol, the (public) endpoint is a URL beginning with <code>https://</code>.</p> </li> <li> <p>For the <code>email</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>email-json</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>sms</code> protocol, the endpoint is a phone number of an SMS-enabled device.</p> </li> <li> <p>For the <code>sqs</code> protocol, the endpoint is the ARN of an Amazon SQS queue.</p> </li> <li> <p>For the <code>application</code> protocol, the endpoint is the EndpointArn of a mobile app and device.</p> </li> <li> <p>For the <code>lambda</code> protocol, the endpoint is the ARN of an Lambda function.</p> </li> <li> <p>For the <code>firehose</code> protocol, the endpoint is the ARN of an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        SubscriptionAttributesMapSchema,
        Type.Any({
          description:
            '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>Subscribe</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    ReturnSubscriptionArn: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Sets whether the response from the <code>Subscribe</code> request includes the subscription ARN, even if the subscription is not yet confirmed.</p> <p>If you set this parameter to <code>true</code>, the response includes the ARN in all cases, even if the subscription is not yet confirmed. In addition to the ARN for confirmed subscriptions, the response also includes the <code>pending subscription</code> ARN value for subscriptions that aren't yet confirmed. A subscription becomes confirmed when the subscriber calls the <code>ConfirmSubscription</code> action with a confirmation token.</p> <p/> <p>The default value is <code>false</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'SubscribeInput', description: 'Input for Subscribe action.' },
)

export type SubscribeInput = Static<typeof SubscribeInputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the topic to which to add tags.' }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'The tags to be added to the specified topic. A tag consists of a required key and an optional value.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UnsubscribeInputSchema = Type.Object(
  {
    SubscriptionArn: Type.Intersect([
      SubscriptionARNSchema,
      Type.Any({ description: 'The ARN of the subscription to be deleted.' }),
    ]),
  },
  { ref: 'UnsubscribeInput', description: 'Input for Unsubscribe action.' },
)

export type UnsubscribeInput = Static<typeof UnsubscribeInputSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the topic from which to remove tags.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The list of tag keys to remove from the specified topic.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const VerifySMSSandboxPhoneNumberInputSchema = Type.Object(
  {
    PhoneNumber: Type.Intersect([
      PhoneNumberStringSchema,
      Type.Any({ description: 'The destination phone number to verify.' }),
    ]),
    OneTimePassword: Type.Intersect([
      OTPCodeSchema,
      Type.Any({
        description:
          'The OTP sent to the destination number from the <code>CreateSMSSandBoxPhoneNumber</code> call.',
      }),
    ]),
  },
  { ref: 'VerifySMSSandboxPhoneNumberInput' },
)

export type VerifySMSSandboxPhoneNumberInput = Static<typeof VerifySMSSandboxPhoneNumberInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
