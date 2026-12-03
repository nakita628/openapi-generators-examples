import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DelegateSchema = v.string()

export type Delegate = v.InferOutput<typeof DelegateSchema>

export const ActionSchema = v.string()

export type Action = v.InferOutput<typeof ActionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const AuthorizationErrorExceptionSchema = v.any()

export type AuthorizationErrorException = v.InferOutput<typeof AuthorizationErrorExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CheckIfPhoneNumberIsOptedOutResponseSchema = v.pipe(
  v.partial(
    v.object({
      isOptedOut: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the phone number is opted out:</p> <ul> <li> <p> <code>true</code> – The phone number is opted out, meaning you cannot publish SMS messages to it.</p> </li> <li> <p> <code>false</code> – The phone number is opted in, meaning you can publish SMS messages to it.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response from the <code>CheckIfPhoneNumberIsOptedOut</code> action.'),
)

export type CheckIfPhoneNumberIsOptedOutResponse = v.InferOutput<
  typeof CheckIfPhoneNumberIsOptedOutResponseSchema
>

export const ThrottledExceptionSchema = v.any()

export type ThrottledException = v.InferOutput<typeof ThrottledExceptionSchema>

export const SubscriptionARNSchema = v.string()

export type SubscriptionARN = v.InferOutput<typeof SubscriptionARNSchema>

export const ConfirmSubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionArn: v.intersect([
        SubscriptionARNSchema,
        v.pipe(v.any(), v.description('The ARN of the created subscription.')),
      ]),
    }),
  ),
  v.description('Response for ConfirmSubscriptions action.'),
)

export type ConfirmSubscriptionResponse = v.InferOutput<typeof ConfirmSubscriptionResponseSchema>

export const SubscriptionLimitExceededExceptionSchema = v.any()

export type SubscriptionLimitExceededException = v.InferOutput<
  typeof SubscriptionLimitExceededExceptionSchema
>

export const FilterPolicyLimitExceededExceptionSchema = v.any()

export type FilterPolicyLimitExceededException = v.InferOutput<
  typeof FilterPolicyLimitExceededExceptionSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const CreatePlatformApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      PlatformApplicationArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('PlatformApplicationArn is returned.')),
      ]),
    }),
  ),
  v.description('Response from CreatePlatformApplication action.'),
)

export type CreatePlatformApplicationResponse = v.InferOutput<
  typeof CreatePlatformApplicationResponseSchema
>

export const CreateEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('EndpointArn returned from CreateEndpoint action.')),
      ]),
    }),
  ),
  v.description('Response from CreateEndpoint action.'),
)

export type CreateEndpointResponse = v.InferOutput<typeof CreateEndpointResponseSchema>

export const CreateSMSSandboxPhoneNumberResultSchema = v.partial(v.object({}))

export type CreateSMSSandboxPhoneNumberResult = v.InferOutput<
  typeof CreateSMSSandboxPhoneNumberResultSchema
>

export const OptedOutExceptionSchema = v.any()

export type OptedOutException = v.InferOutput<typeof OptedOutExceptionSchema>

export const UserErrorExceptionSchema = v.any()

export type UserErrorException = v.InferOutput<typeof UserErrorExceptionSchema>

export const TopicARNSchema = v.string()

export type TopicARN = v.InferOutput<typeof TopicARNSchema>

export const CreateTopicResponseSchema = v.pipe(
  v.partial(
    v.object({
      TopicArn: v.intersect([
        TopicARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) assigned to the created topic.'),
        ),
      ]),
    }),
  ),
  v.description('Response from CreateTopic action.'),
)

export type CreateTopicResponse = v.InferOutput<typeof CreateTopicResponseSchema>

export const AttributeValueSchema = v.string()

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('The required key portion of the tag.')),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('The optional value portion of the tag.')),
    ]),
  }),
  v.description('The list of tags to be added to the specified topic.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TopicLimitExceededExceptionSchema = v.any()

export type TopicLimitExceededException = v.InferOutput<typeof TopicLimitExceededExceptionSchema>

export const InvalidSecurityExceptionSchema = v.any()

export type InvalidSecurityException = v.InferOutput<typeof InvalidSecurityExceptionSchema>

export const TagLimitExceededExceptionSchema = v.any()

export type TagLimitExceededException = v.InferOutput<typeof TagLimitExceededExceptionSchema>

export const StaleTagExceptionSchema = v.any()

export type StaleTagException = v.InferOutput<typeof StaleTagExceptionSchema>

export const TagPolicyExceptionSchema = v.any()

export type TagPolicyException = v.InferOutput<typeof TagPolicyExceptionSchema>

export const ConcurrentAccessExceptionSchema = v.any()

export type ConcurrentAccessException = v.InferOutput<typeof ConcurrentAccessExceptionSchema>

export const DeleteSMSSandboxPhoneNumberResultSchema = v.partial(v.object({}))

export type DeleteSMSSandboxPhoneNumberResult = v.InferOutput<
  typeof DeleteSMSSandboxPhoneNumberResultSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const GetDataProtectionPolicyResponseSchema = v.partial(
  v.object({
    DataProtectionPolicy: v.intersect([
      AttributeValueSchema,
      v.pipe(
        v.any(),
        v.description('Retrieves the <code>DataProtectionPolicy</code> in JSON string format.'),
      ),
    ]),
  }),
)

export type GetDataProtectionPolicyResponse = v.InferOutput<
  typeof GetDataProtectionPolicyResponseSchema
>

export const MapStringToStringSchema = v.record(v.string(), StringSchema)

export type MapStringToString = v.InferOutput<typeof MapStringToStringSchema>

export const GetEndpointAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        MapStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Attributes include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> <note> <p>The device token for the iOS platform is returned in lowercase.</p> </note> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response from GetEndpointAttributes of the EndpointArn.'),
)

export type GetEndpointAttributesResponse = v.InferOutput<
  typeof GetEndpointAttributesResponseSchema
>

export const GetPlatformApplicationAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        MapStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Attributes include the following:</p> <ul> <li> <p> <code>AppleCertificateExpiryDate</code> – The expiry date of the SSL certificate used to configure certificate-based authentication.</p> </li> <li> <p> <code>ApplePlatformTeamID</code> – The Apple developer account ID used to configure token-based authentication.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The app identifier used to configure token-based authentication.</p> </li> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which EndpointCreated event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which EndpointDeleted event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which EndpointUpdate event notifications should be sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which DeliveryFailure event notifications should be sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for GetPlatformApplicationAttributes action.'),
)

export type GetPlatformApplicationAttributesResponse = v.InferOutput<
  typeof GetPlatformApplicationAttributesResponseSchema
>

export const GetSMSAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        MapStringToStringSchema,
        v.pipe(v.any(), v.description('The SMS attribute names and their values.')),
      ]),
    }),
  ),
  v.description('The response from the <code>GetSMSAttributes</code> request.'),
)

export type GetSMSAttributesResponse = v.InferOutput<typeof GetSMSAttributesResponseSchema>

export const GetSMSSandboxAccountStatusResultSchema = v.object({
  IsInSandbox: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether the calling Amazon Web Services account is in the SMS sandbox.',
      ),
    ),
  ]),
})

export type GetSMSSandboxAccountStatusResult = v.InferOutput<
  typeof GetSMSSandboxAccountStatusResultSchema
>

export const SubscriptionAttributesMapSchema = v.record(v.string(), AttributeValueSchema)

export type SubscriptionAttributesMap = v.InferOutput<typeof SubscriptionAttributesMapSchema>

export const GetSubscriptionAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        SubscriptionAttributesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of the subscription's attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>ConfirmationWasAuthenticated</code> – <code>true</code> if the subscription confirmation request was authenticated.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the subscription's delivery policy.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy that takes into account the topic delivery policy and account system defaults.</p> </li> <li> <p> <code>FilterPolicy</code> – The filter policy JSON that is assigned to the subscription. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html\">Amazon SNS Message Filtering</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the subscription's owner.</p> </li> <li> <p> <code>PendingConfirmation</code> – <code>true</code> if the subscription hasn't been confirmed. To confirm a pending subscription, call the <code>ConfirmSubscription</code> action with a confirmation token.</p> </li> <li> <p> <code>RawMessageDelivery</code> – <code>true</code> if raw message delivery is enabled for the subscription. Raw messages are free of JSON formatting and can be sent to HTTP/S and Amazon SQS endpoints.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> <li> <p> <code>SubscriptionArn</code> – The subscription's ARN.</p> </li> <li> <p> <code>TopicArn</code> – The topic ARN that the subscription is associated with.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html\">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for GetSubscriptionAttributes action.'),
)

export type GetSubscriptionAttributesResponse = v.InferOutput<
  typeof GetSubscriptionAttributesResponseSchema
>

export const TopicAttributesMapSchema = v.record(v.string(), AttributeValueSchema)

export type TopicAttributesMap = v.InferOutput<typeof TopicAttributesMapSchema>

export const GetTopicAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        TopicAttributesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of the topic\'s attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the topic\'s delivery policy.</p> </li> <li> <p> <code>DisplayName</code> – The human-readable name used in the <code>From</code> field for notifications to <code>email</code> and <code>email-json</code> endpoints.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy, taking system defaults into account.</p> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the topic\'s owner.</p> </li> <li> <p> <code>Policy</code> – The JSON serialization of the topic\'s access control policy.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS.</p> <ul> <li> <p>By default, <code>SignatureVersion</code> is set to <b>1</b>. The signature is a Base64-encoded <b>SHA1withRSA</b> signature.</p> </li> <li> <p>When you set <code>SignatureVersion</code> to <b>2</b>. Amazon SNS uses a Base64-encoded <b>SHA256withRSA</b> signature. </p> <note> <p>If the API response does not include the <code>SignatureVersion</code> attribute, it means that the <code>SignatureVersion</code> for the topic has value <b>1</b>.</p> </note> </li> </ul> </li> <li> <p> <code>SubscriptionsConfirmed</code> – The number of confirmed subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsDeleted</code> – The number of deleted subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsPending</code> – The number of subscriptions pending confirmation for the topic.</p> </li> <li> <p> <code>TopicArn</code> – The topic\'s ARN.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> - The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>.</p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for GetTopicAttributes action.'),
)

export type GetTopicAttributesResponse = v.InferOutput<typeof GetTopicAttributesResponseSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      EndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The <code>EndpointArn</code> for mobile app and device.')),
      ]),
      Attributes: v.intersect([
        MapStringToStringSchema,
        v.pipe(v.any(), v.description('Attributes for endpoint.')),
      ]),
    }),
  ),
  v.description('The endpoint for mobile app and device.'),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const ListOfEndpointsSchema = v.array(EndpointSchema)

export type ListOfEndpoints = v.InferOutput<typeof ListOfEndpointsSchema>

export const ListEndpointsByPlatformApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Endpoints: v.intersect([
        ListOfEndpointsSchema,
        v.pipe(
          v.any(),
          v.description('Endpoints returned for ListEndpointsByPlatformApplication action.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'NextToken string is returned when calling ListEndpointsByPlatformApplication action if additional records are available after the first page results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for ListEndpointsByPlatformApplication action.'),
)

export type ListEndpointsByPlatformApplicationResponse = v.InferOutput<
  typeof ListEndpointsByPlatformApplicationResponseSchema
>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const Iso2CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z]{2}$/), v.maxCodePoints(2)),
  v.description(
    'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region. For example, GB or US.',
  ),
)

export type Iso2CountryCode = v.InferOutput<typeof Iso2CountryCodeSchema>

export const RouteTypeSchema = v.pipe(
  v.picklist(['Transactional', 'Promotional', 'Premium']),
  v.description(
    'Enum listing out all supported route types. The following enum values are supported. 1. Transactional : Non-marketing traffic 2. Promotional : Marketing 3. Premium : Premium routes for OTP delivery to the carriers',
  ),
)

export type RouteType = v.InferOutput<typeof RouteTypeSchema>

export const NumberCapabilitySchema = v.pipe(
  v.picklist(['SMS', 'MMS', 'VOICE']),
  v.description('Enum listing out all supported number capabilities.'),
)

export type NumberCapability = v.InferOutput<typeof NumberCapabilitySchema>

export const NumberCapabilityListSchema = v.pipe(
  v.array(NumberCapabilitySchema),
  v.description('List of number capability (SMS,MMS,Voice).'),
)

export type NumberCapabilityList = v.InferOutput<typeof NumberCapabilityListSchema>

export const PhoneNumberInformationSchema = v.pipe(
  v.partial(
    v.object({
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the phone number was created.')),
      ]),
      PhoneNumber: v.intersect([StringSchema, v.pipe(v.any(), v.description('The phone number.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the phone number.')),
      ]),
      Iso2CountryCode: v.intersect([
        Iso2CountryCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The two-character code for the country or region, in ISO 3166-1 alpha-2 format.',
          ),
        ),
      ]),
      RouteType: v.intersect([
        RouteTypeSchema,
        v.pipe(v.any(), v.description('The list of supported routes.')),
      ]),
      NumberCapabilities: v.intersect([
        NumberCapabilityListSchema,
        v.pipe(v.any(), v.description('The capabilities of each phone number.')),
      ]),
    }),
  ),
  v.description('A list of phone numbers and their metadata.'),
)

export type PhoneNumberInformation = v.InferOutput<typeof PhoneNumberInformationSchema>

export const PhoneNumberInformationListSchema = v.pipe(
  v.array(PhoneNumberInformationSchema),
  v.description('List of customer owned phone numbers.'),
)

export type PhoneNumberInformationList = v.InferOutput<typeof PhoneNumberInformationListSchema>

export const ListOriginationNumbersResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>NextToken</code> string is returned when you call the <code>ListOriginationNumbers</code> operation if additional pages of records are available.',
        ),
      ),
    ]),
    PhoneNumbers: v.intersect([
      PhoneNumberInformationListSchema,
      v.pipe(
        v.any(),
        v.description("A list of the calling account's verified and pending origination numbers."),
      ),
    ]),
  }),
)

export type ListOriginationNumbersResult = v.InferOutput<typeof ListOriginationNumbersResultSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const PhoneNumberSchema = v.string()

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = v.array(PhoneNumberSchema)

export type PhoneNumberList = v.InferOutput<typeof PhoneNumberListSchema>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const ListPhoneNumbersOptedOutResponseSchema = v.pipe(
  v.partial(
    v.object({
      phoneNumbers: v.intersect([
        PhoneNumberListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of phone numbers that are opted out of receiving SMS messages. The list is paginated, and each page can contain up to 100 phone numbers.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        String2Schema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>NextToken</code> string is returned when you call the <code>ListPhoneNumbersOptedOut</code> action if additional records are available after the first page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response from the <code>ListPhoneNumbersOptedOut</code> action.'),
)

export type ListPhoneNumbersOptedOutResponse = v.InferOutput<
  typeof ListPhoneNumbersOptedOutResponseSchema
>

export const PlatformApplicationSchema = v.pipe(
  v.partial(
    v.object({
      PlatformApplicationArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('PlatformApplicationArn for platform application object.')),
      ]),
      Attributes: v.intersect([
        MapStringToStringSchema,
        v.pipe(v.any(), v.description('Attributes for platform application object.')),
      ]),
    }),
  ),
  v.description('Platform application object.'),
)

export type PlatformApplication = v.InferOutput<typeof PlatformApplicationSchema>

export const ListOfPlatformApplicationsSchema = v.array(PlatformApplicationSchema)

export type ListOfPlatformApplications = v.InferOutput<typeof ListOfPlatformApplicationsSchema>

export const ListPlatformApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PlatformApplications: v.intersect([
        ListOfPlatformApplicationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Platform applications returned when calling ListPlatformApplications action.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'NextToken string is returned when calling ListPlatformApplications action if additional records are available after the first page results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for ListPlatformApplications action.'),
)

export type ListPlatformApplicationsResponse = v.InferOutput<
  typeof ListPlatformApplicationsResponseSchema
>

export const PhoneNumberStringSchema = v.pipe(
  v.string(),
  v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
  v.maxCodePoints(20),
)

export type PhoneNumberString = v.InferOutput<typeof PhoneNumberStringSchema>

export const SMSSandboxPhoneNumberVerificationStatusSchema = v.pipe(
  v.picklist(['Pending', 'Verified']),
  v.description(
    'Enum listing out all supported destination phone number verification statuses. The following enum values are supported. 1. PENDING : The destination phone number is pending verification. 2. VERIFIED : The destination phone number is verified.',
  ),
)

export type SMSSandboxPhoneNumberVerificationStatus = v.InferOutput<
  typeof SMSSandboxPhoneNumberVerificationStatusSchema
>

export const SMSSandboxPhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumber: v.intersect([
        PhoneNumberStringSchema,
        v.pipe(v.any(), v.description('The destination phone number.')),
      ]),
      Status: v.intersect([
        SMSSandboxPhoneNumberVerificationStatusSchema,
        v.pipe(v.any(), v.description("The destination phone number's verification status.")),
      ]),
    }),
  ),
  v.description(
    '<p>A verified or pending destination phone number in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
  ),
)

export type SMSSandboxPhoneNumber = v.InferOutput<typeof SMSSandboxPhoneNumberSchema>

export const SMSSandboxPhoneNumberListSchema = v.array(SMSSandboxPhoneNumberSchema)

export type SMSSandboxPhoneNumberList = v.InferOutput<typeof SMSSandboxPhoneNumberListSchema>

export const ListSMSSandboxPhoneNumbersResultSchema = v.object({
  PhoneNumbers: v.intersect([
    SMSSandboxPhoneNumberListSchema,
    v.pipe(
      v.any(),
      v.description("A list of the calling account's pending and verified phone numbers."),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      String2Schema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>NextToken</code> string is returned when you call the <code>ListSMSSandboxPhoneNumbersInput</code> operation if additional pages of records are available.',
        ),
      ),
    ]),
  ),
})

export type ListSMSSandboxPhoneNumbersResult = v.InferOutput<
  typeof ListSMSSandboxPhoneNumbersResultSchema
>

export const AccountSchema = v.string()

export type Account = v.InferOutput<typeof AccountSchema>

export const ProtocolSchema = v.string()

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const Endpoint2Schema = v.string()

export type Endpoint2 = v.InferOutput<typeof Endpoint2Schema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionArn: v.intersect([
        SubscriptionARNSchema,
        v.pipe(v.any(), v.description("The subscription's ARN.")),
      ]),
      Owner: v.intersect([
        AccountSchema,
        v.pipe(v.any(), v.description("The subscription's owner.")),
      ]),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(v.any(), v.description("The subscription's protocol.")),
      ]),
      Endpoint: v.intersect([
        Endpoint2Schema,
        v.pipe(
          v.any(),
          v.description("The subscription's endpoint (format depends on the protocol)."),
        ),
      ]),
      TopicArn: v.intersect([
        TopicARNSchema,
        v.pipe(v.any(), v.description("The ARN of the subscription's topic.")),
      ]),
    }),
  ),
  v.description('A wrapper type for the attributes of an Amazon SNS subscription.'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionsListSchema = v.array(SubscriptionSchema)

export type SubscriptionsList = v.InferOutput<typeof SubscriptionsListSchema>

export const ListSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Subscriptions: v.intersect([
        SubscriptionsListSchema,
        v.pipe(v.any(), v.description('A list of subscriptions.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Token to pass along to the next <code>ListSubscriptions</code> request. This element is returned if there are more subscriptions to retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for ListSubscriptions action'),
)

export type ListSubscriptionsResponse = v.InferOutput<typeof ListSubscriptionsResponseSchema>

export const ListSubscriptionsByTopicResponseSchema = v.pipe(
  v.partial(
    v.object({
      Subscriptions: v.intersect([
        SubscriptionsListSchema,
        v.pipe(v.any(), v.description('A list of subscriptions.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Token to pass along to the next <code>ListSubscriptionsByTopic</code> request. This element is returned if there are more subscriptions to retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for ListSubscriptionsByTopic action.'),
)

export type ListSubscriptionsByTopicResponse = v.InferOutput<
  typeof ListSubscriptionsByTopicResponseSchema
>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the specified topic.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TopicSchema = v.pipe(
  v.partial(
    v.object({
      TopicArn: v.intersect([TopicARNSchema, v.pipe(v.any(), v.description("The topic's ARN."))]),
    }),
  ),
  v.description(
    "A wrapper type for the topic's Amazon Resource Name (ARN). To retrieve a topic's attributes, use <code>GetTopicAttributes</code>.",
  ),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const TopicsListSchema = v.array(TopicSchema)

export type TopicsList = v.InferOutput<typeof TopicsListSchema>

export const ListTopicsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Topics: v.intersect([
        TopicsListSchema,
        v.pipe(v.any(), v.description('A list of topic ARNs.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Token to pass along to the next <code>ListTopics</code> request. This element is returned if there are additional topics to retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for ListTopics action.'),
)

export type ListTopicsResponse = v.InferOutput<typeof ListTopicsResponseSchema>

export const OptInPhoneNumberResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response for the OptInPhoneNumber action.'),
)

export type OptInPhoneNumberResponse = v.InferOutput<typeof OptInPhoneNumberResponseSchema>

export const MessageIdSchema = v.string()

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const PublishResponseSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Unique identifier assigned to the published message.</p> <p>Length Constraint: Maximum 100 characters</p>',
          ),
        ),
      ]),
      SequenceNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This response element applies only to FIFO (first-in-first-out) topics. </p> <p>The sequence number is a large, non-consecutive number that Amazon SNS assigns to each message. The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for each <code>MessageGroupId</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for Publish action.'),
)

export type PublishResponse = v.InferOutput<typeof PublishResponseSchema>

export const BinarySchema = v.string()

export type Binary = v.InferOutput<typeof BinarySchema>

export const MessageAttributeValueSchema = v.pipe(
  v.object({
    DataType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon SNS supports the following logical data types: String, String.Array, Number, and Binary. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html#SNSMessageAttributes.DataTypes">Message Attribute Data Types</a>.',
        ),
      ),
    ]),
    StringValue: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Strings are Unicode with UTF8 binary encoding. For a list of code values, see <a href="https://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
          ),
        ),
      ]),
    ),
    BinaryValue: v.optional(
      v.intersect([
        BinarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Binary type attributes can store any binary data, for example, compressed data, encrypted data, or images.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The user-specified message attribute value. For string data types, the value attribute has the same restrictions on the content as the message body. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a>.</p> <p>Name, type, and value must not be empty or null. In addition, the message body should not be empty or null. All parts of the message attribute, including name, type, and value, are included in the message size restriction, which is currently 256 KB (262,144 bytes). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html">Amazon SNS message attributes</a> and <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide.</i> </p>',
  ),
)

export type MessageAttributeValue = v.InferOutput<typeof MessageAttributeValueSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const EndpointDisabledExceptionSchema = v.any()

export type EndpointDisabledException = v.InferOutput<typeof EndpointDisabledExceptionSchema>

export const PlatformApplicationDisabledExceptionSchema = v.any()

export type PlatformApplicationDisabledException = v.InferOutput<
  typeof PlatformApplicationDisabledExceptionSchema
>

export const KMSDisabledExceptionSchema = v.any()

export type KMSDisabledException = v.InferOutput<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = v.any()

export type KMSInvalidStateException = v.InferOutput<typeof KMSInvalidStateExceptionSchema>

export const KMSNotFoundExceptionSchema = v.any()

export type KMSNotFoundException = v.InferOutput<typeof KMSNotFoundExceptionSchema>

export const KMSOptInRequiredSchema = v.any()

export type KMSOptInRequired = v.InferOutput<typeof KMSOptInRequiredSchema>

export const KMSThrottlingExceptionSchema = v.any()

export type KMSThrottlingException = v.InferOutput<typeof KMSThrottlingExceptionSchema>

export const KMSAccessDeniedExceptionSchema = v.any()

export type KMSAccessDeniedException = v.InferOutput<typeof KMSAccessDeniedExceptionSchema>

export const PublishBatchResultEntrySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The <code>Id</code> of an entry in a batch request.')),
      ]),
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('An identifier for the message.')),
      ]),
      SequenceNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The large, non-consecutive number that Amazon SNS assigns to each message.</p> <p>The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for a particular <code>MessageGroupId</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Encloses data related to a successful message in a batch request for topic.'),
)

export type PublishBatchResultEntry = v.InferOutput<typeof PublishBatchResultEntrySchema>

export const PublishBatchResultEntryListSchema = v.array(PublishBatchResultEntrySchema)

export type PublishBatchResultEntryList = v.InferOutput<typeof PublishBatchResultEntryListSchema>

export const BatchResultErrorEntrySchema = v.pipe(
  v.object({
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The <code>Id</code> of an entry in a batch request')),
    ]),
    Code: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('An error code representing why the action failed on this entry.'),
      ),
    ]),
    Message: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message explaining why the action failed on this entry.')),
      ]),
    ),
    SenderFault: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the error happened due to the caller of the batch API action.',
        ),
      ),
    ]),
  }),
  v.description('Gives a detailed description of failed messages in the batch.'),
)

export type BatchResultErrorEntry = v.InferOutput<typeof BatchResultErrorEntrySchema>

export const BatchResultErrorEntryListSchema = v.array(BatchResultErrorEntrySchema)

export type BatchResultErrorEntryList = v.InferOutput<typeof BatchResultErrorEntryListSchema>

export const PublishBatchResponseSchema = v.partial(
  v.object({
    Successful: v.intersect([
      PublishBatchResultEntryListSchema,
      v.pipe(v.any(), v.description('A list of successful <code>PublishBatch</code> responses.')),
    ]),
    Failed: v.intersect([
      BatchResultErrorEntryListSchema,
      v.pipe(v.any(), v.description('A list of failed <code>PublishBatch</code> responses. ')),
    ]),
  }),
)

export type PublishBatchResponse = v.InferOutput<typeof PublishBatchResponseSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const SubjectSchema = v.string()

export type Subject = v.InferOutput<typeof SubjectSchema>

export const MessageStructureSchema = v.string()

export type MessageStructure = v.InferOutput<typeof MessageStructureSchema>

export const MessageAttributeMapSchema = v.record(v.string(), MessageAttributeValueSchema)

export type MessageAttributeMap = v.InferOutput<typeof MessageAttributeMapSchema>

export const PublishBatchRequestEntrySchema = v.pipe(
  v.object({
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An identifier for the message in this batch.</p> <note> <p>The <code>Ids</code> of a batch request must be unique within a request. </p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_). </p> </note>',
        ),
      ),
    ]),
    Message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The body of the message.')),
    ]),
    Subject: v.optional(
      v.intersect([
        SubjectSchema,
        v.pipe(v.any(), v.description('The subject of the batch message.')),
      ]),
    ),
    MessageStructure: v.optional(
      v.intersect([
        MessageStructureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g. http). </p>',
          ),
        ),
      ]),
    ),
    MessageAttributes: v.optional(
      v.intersect([
        MessageAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each message attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-message-attributes.html">Amazon SNS message attributes</a> in the Amazon SNS Developer Guide.',
          ),
        ),
      ]),
    ),
    MessageDeduplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The token used for deduplication of messages within a 5-minute minimum deduplication interval. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, subsequent messages with the same <code>MessageDeduplicationId</code> are accepted successfully but aren't delivered.</p> <ul> <li> <p>Every message must have a unique <code>MessageDeduplicationId</code>.</p> <ul> <li> <p>You may provide a <code>MessageDeduplicationId</code> explicitly.</p> </li> <li> <p>If you aren't able to provide a <code>MessageDeduplicationId</code> and you enable <code>ContentBasedDeduplication</code> for your topic, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> </li> <li> <p>If you don't provide a <code>MessageDeduplicationId</code> and the topic doesn't have <code>ContentBasedDeduplication</code> set, the action fails with an error.</p> </li> <li> <p>If the topic has a <code>ContentBasedDeduplication</code> set, your <code>MessageDeduplicationId</code> overrides the generated one. </p> </li> </ul> </li> <li> <p>When <code>ContentBasedDeduplication</code> is in effect, messages with identical content sent within the deduplication interval are treated as duplicates and only one copy of the message is delivered.</p> </li> <li> <p>If you send one message with <code>ContentBasedDeduplication</code> enabled, and then another message with a <code>MessageDeduplicationId</code> that is the same as the one generated for the first <code>MessageDeduplicationId</code>, the two messages are treated as duplicates and only one copy of the message is delivered. </p> </li> </ul> <note> <p>The <code>MessageDeduplicationId</code> is available to the consumer of the message (this can be useful for troubleshooting delivery issues).</p> <p>If a message is sent successfully but the acknowledgement is lost and the message is resent with the same <code>MessageDeduplicationId</code> after the deduplication interval, Amazon SNS can't detect duplicate messages. </p> <p>Amazon SNS continues to keep track of the message deduplication ID even after the message is received and deleted. </p> </note> <p>The length of <code>MessageDeduplicationId</code> is 128 characters.</p> <p> <code>MessageDeduplicationId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p>",
          ),
        ),
      ]),
    ),
    MessageGroupId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). To interleave multiple ordered streams within a single topic, use <code>MessageGroupId</code> values (for example, session data for multiple users). In this scenario, multiple consumers can process the topic, but the session data of each user is processed in a FIFO fashion. </p> <p>You must associate a non-empty <code>MessageGroupId</code> with a message. If you don't provide a <code>MessageGroupId</code>, the action fails. </p> <p>The length of <code>MessageGroupId</code> is 128 characters.</p> <p> <code>MessageGroupId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <important> <p> <code>MessageGroupId</code> is required for FIFO topics. You can't use it for standard topics. </p> </important>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains the details of a single Amazon SNS message along with an <code>Id</code> that identifies a message within the batch. ',
  ),
)

export type PublishBatchRequestEntry = v.InferOutput<typeof PublishBatchRequestEntrySchema>

export const BatchEntryIdsNotDistinctExceptionSchema = v.any()

export type BatchEntryIdsNotDistinctException = v.InferOutput<
  typeof BatchEntryIdsNotDistinctExceptionSchema
>

export const BatchRequestTooLongExceptionSchema = v.any()

export type BatchRequestTooLongException = v.InferOutput<typeof BatchRequestTooLongExceptionSchema>

export const EmptyBatchRequestExceptionSchema = v.any()

export type EmptyBatchRequestException = v.InferOutput<typeof EmptyBatchRequestExceptionSchema>

export const InvalidBatchEntryIdExceptionSchema = v.any()

export type InvalidBatchEntryIdException = v.InferOutput<typeof InvalidBatchEntryIdExceptionSchema>

export const TooManyEntriesInBatchRequestExceptionSchema = v.any()

export type TooManyEntriesInBatchRequestException = v.InferOutput<
  typeof TooManyEntriesInBatchRequestExceptionSchema
>

export const SetSMSAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response for the SetSMSAttributes action.'),
)

export type SetSMSAttributesResponse = v.InferOutput<typeof SetSMSAttributesResponseSchema>

export const SubscribeResponseSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionArn: v.intersect([
        SubscriptionARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the subscription if it is confirmed, or the string "pending confirmation" if the subscription requires confirmation. However, if the API request parameter <code>ReturnSubscriptionArn</code> is true, then the value is always the subscription ARN, even if the subscription requires confirmation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for Subscribe action.'),
)

export type SubscribeResponse = v.InferOutput<typeof SubscribeResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const VerifySMSSandboxPhoneNumberResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description("The destination phone number's verification status."),
)

export type VerifySMSSandboxPhoneNumberResult = v.InferOutput<
  typeof VerifySMSSandboxPhoneNumberResultSchema
>

export const VerificationExceptionSchema = v.any()

export type VerificationException = v.InferOutput<typeof VerificationExceptionSchema>

export const ActionsListSchema = v.array(ActionSchema)

export type ActionsList = v.InferOutput<typeof ActionsListSchema>

export const LabelSchema = v.string()

export type Label = v.InferOutput<typeof LabelSchema>

export const DelegatesListSchema = v.array(DelegateSchema)

export type DelegatesList = v.InferOutput<typeof DelegatesListSchema>

export const AddPermissionInputSchema = v.object({
  TopicArn: v.intersect([
    TopicARNSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the topic whose access control policy you wish to modify.'),
    ),
  ]),
  Label: v.intersect([
    LabelSchema,
    v.pipe(v.any(), v.description('A unique identifier for the new policy statement.')),
  ]),
  AWSAccountId: v.intersect([
    DelegatesListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account IDs of the users (principals) who will be given access to the specified actions. The users must have Amazon Web Services account, but do not need to be signed up for this service.',
      ),
    ),
  ]),
  ActionName: v.intersect([
    ActionsListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The action you want to allow for the specified principal(s).</p> <p>Valid values: Any Amazon SNS action name, for example <code>Publish</code>.</p>',
      ),
    ),
  ]),
})

export type AddPermissionInput = v.InferOutput<typeof AddPermissionInputSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const CheckIfPhoneNumberIsOptedOutInputSchema = v.pipe(
  v.object({
    phoneNumber: v.intersect([
      PhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description('The phone number for which you want to check the opt out status.'),
      ),
    ]),
  }),
  v.description('The input for the <code>CheckIfPhoneNumberIsOptedOut</code> action.'),
)

export type CheckIfPhoneNumberIsOptedOutInput = v.InferOutput<
  typeof CheckIfPhoneNumberIsOptedOutInputSchema
>

export const TokenSchema = v.string()

export type Token = v.InferOutput<typeof TokenSchema>

export const AuthenticateOnUnsubscribeSchema = v.string()

export type AuthenticateOnUnsubscribe = v.InferOutput<typeof AuthenticateOnUnsubscribeSchema>

export const ConfirmSubscriptionInputSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      TopicARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the topic for which you wish to confirm a subscription.'),
      ),
    ]),
    Token: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Short-lived token sent to an endpoint during the <code>Subscribe</code> action.',
        ),
      ),
    ]),
    AuthenticateOnUnsubscribe: v.optional(
      v.intersect([
        AuthenticateOnUnsubscribeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Disallows unauthenticated unsubscribes of the subscription. If the value of this parameter is <code>true</code> and the request has an Amazon Web Services signature, then only the topic owner and the subscription owner can unsubscribe the endpoint. The unsubscribe action requires Amazon Web Services authentication. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input for ConfirmSubscription action.'),
)

export type ConfirmSubscriptionInput = v.InferOutput<typeof ConfirmSubscriptionInputSchema>

export const CreatePlatformApplicationInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Application names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, hyphens, and periods, and must be between 1 and 256 characters long.',
        ),
      ),
    ]),
    Platform: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The following platforms are supported: ADM (Amazon Device Messaging), APNS (Apple Push Notification Service), APNS_SANDBOX, and GCM (Firebase Cloud Messaging).',
        ),
      ),
    ]),
    Attributes: v.intersect([
      MapStringToStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetPlatformApplicationAttributes.html">SetPlatformApplicationAttributes</a>.',
        ),
      ),
    ]),
  }),
  v.description('Input for CreatePlatformApplication action.'),
)

export type CreatePlatformApplicationInput = v.InferOutput<
  typeof CreatePlatformApplicationInputSchema
>

export const CreatePlatformEndpointInputSchema = v.pipe(
  v.object({
    PlatformApplicationArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'PlatformApplicationArn returned from CreatePlatformApplication is used to create a an endpoint.',
        ),
      ),
    ]),
    Token: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique identifier created by the notification service for an app on a device. The specific name for Token will vary, depending on which notification service is being used. For example, when using APNS as the notification service, you need the device token. Alternatively, when using GCM (Firebase Cloud Messaging) or ADM, the device token equivalent is called the registration ID.',
        ),
      ),
    ]),
    CustomUserData: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.',
          ),
        ),
      ]),
    ),
    Attributes: v.optional(
      v.intersect([
        MapStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetEndpointAttributes.html">SetEndpointAttributes</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input for CreatePlatformEndpoint action.'),
)

export type CreatePlatformEndpointInput = v.InferOutput<typeof CreatePlatformEndpointInputSchema>

export const LanguageCodeStringSchema = v.pipe(
  v.picklist([
    'en-US',
    'en-GB',
    'es-419',
    'es-ES',
    'de-DE',
    'fr-CA',
    'fr-FR',
    'it-IT',
    'ja-JP',
    'pt-BR',
    'kr-KR',
    'zh-CN',
    'zh-TW',
  ]),
  v.description('Supported language code for sending OTP message'),
)

export type LanguageCodeString = v.InferOutput<typeof LanguageCodeStringSchema>

export const CreateSMSSandboxPhoneNumberInputSchema = v.object({
  PhoneNumber: v.intersect([
    PhoneNumberStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The destination phone number to verify. On verification, Amazon SNS adds this phone number to the list of verified phone numbers that you can send SMS messages to.',
      ),
    ),
  ]),
  LanguageCode: v.optional(
    v.intersect([
      LanguageCodeStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language to use for sending the OTP. The default value is <code>en-US</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateSMSSandboxPhoneNumberInput = v.InferOutput<
  typeof CreateSMSSandboxPhoneNumberInputSchema
>

export const TopicNameSchema = v.string()

export type TopicName = v.InferOutput<typeof TopicNameSchema>

export const CreateTopicInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      TopicNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the topic you want to create.</p> <p>Constraints: Topic names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 256 characters long.</p> <p>For a FIFO (first-in-first-out) topic, the name must end with the <code>.fifo</code> suffix. </p>',
        ),
      ),
    ]),
    Attributes: v.optional(
      v.intersect([
        TopicAttributesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>CreateTopic</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>FifoTopic</code> – Set to true to create a FIFO topic.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of tags to add to a new topic.</p> <note> <p>To be able to tag a topic on creation, you must have the <code>sns:CreateTopic</code> and <code>sns:TagResource</code> permissions.</p> </note>',
          ),
        ),
      ]),
    ),
    DataProtectionPolicy: v.optional(
      v.intersect([
        AttributeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The body of the policy document you want to use for this topic.</p> <p>You can only add one policy per topic.</p> <p>The policy must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input for CreateTopic action.'),
)

export type CreateTopicInput = v.InferOutput<typeof CreateTopicInputSchema>

export const DeleteEndpointInputSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('EndpointArn of endpoint to delete.')),
    ]),
  }),
  v.description('Input for DeleteEndpoint action.'),
)

export type DeleteEndpointInput = v.InferOutput<typeof DeleteEndpointInputSchema>

export const DeletePlatformApplicationInputSchema = v.pipe(
  v.object({
    PlatformApplicationArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('PlatformApplicationArn of platform application object to delete.'),
      ),
    ]),
  }),
  v.description('Input for DeletePlatformApplication action.'),
)

export type DeletePlatformApplicationInput = v.InferOutput<
  typeof DeletePlatformApplicationInputSchema
>

export const DeleteSMSSandboxPhoneNumberInputSchema = v.object({
  PhoneNumber: v.intersect([
    PhoneNumberStringSchema,
    v.pipe(v.any(), v.description('The destination phone number to delete.')),
  ]),
})

export type DeleteSMSSandboxPhoneNumberInput = v.InferOutput<
  typeof DeleteSMSSandboxPhoneNumberInputSchema
>

export const DeleteTopicInputSchema = v.object({
  TopicArn: v.intersect([
    TopicARNSchema,
    v.pipe(v.any(), v.description('The ARN of the topic you want to delete.')),
  ]),
})

export type DeleteTopicInput = v.InferOutput<typeof DeleteTopicInputSchema>

export const GetDataProtectionPolicyInputSchema = v.object({
  ResourceArn: v.intersect([
    TopicARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to get.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
      ),
    ),
  ]),
})

export type GetDataProtectionPolicyInput = v.InferOutput<typeof GetDataProtectionPolicyInputSchema>

export const GetEndpointAttributesInputSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('EndpointArn for GetEndpointAttributes input.')),
    ]),
  }),
  v.description('Input for GetEndpointAttributes action.'),
)

export type GetEndpointAttributesInput = v.InferOutput<typeof GetEndpointAttributesInputSchema>

export const GetPlatformApplicationAttributesInputSchema = v.pipe(
  v.object({
    PlatformApplicationArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('PlatformApplicationArn for GetPlatformApplicationAttributesInput.'),
      ),
    ]),
  }),
  v.description('Input for GetPlatformApplicationAttributes action.'),
)

export type GetPlatformApplicationAttributesInput = v.InferOutput<
  typeof GetPlatformApplicationAttributesInputSchema
>

export const ListStringSchema = v.array(StringSchema)

export type ListString = v.InferOutput<typeof ListStringSchema>

export const GetSMSAttributesInputSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        ListStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the individual attribute names, such as <code>MonthlySpendLimit</code>, for which you want values.</p> <p>For all attribute names, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetSMSAttributes.html">SetSMSAttributes</a>.</p> <p>If you don\'t use this parameter, Amazon SNS returns all SMS attributes.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for the <code>GetSMSAttributes</code> request.'),
)

export type GetSMSAttributesInput = v.InferOutput<typeof GetSMSAttributesInputSchema>

export const GetSMSSandboxAccountStatusInputSchema = v.partial(v.object({}))

export type GetSMSSandboxAccountStatusInput = v.InferOutput<
  typeof GetSMSSandboxAccountStatusInputSchema
>

export const GetSubscriptionAttributesInputSchema = v.pipe(
  v.object({
    SubscriptionArn: v.intersect([
      SubscriptionARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the subscription whose properties you want to get.'),
      ),
    ]),
  }),
  v.description('Input for GetSubscriptionAttributes.'),
)

export type GetSubscriptionAttributesInput = v.InferOutput<
  typeof GetSubscriptionAttributesInputSchema
>

export const GetTopicAttributesInputSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      TopicARNSchema,
      v.pipe(v.any(), v.description('The ARN of the topic whose properties you want to get.')),
    ]),
  }),
  v.description('Input for GetTopicAttributes action.'),
)

export type GetTopicAttributesInput = v.InferOutput<typeof GetTopicAttributesInputSchema>

export const ListEndpointsByPlatformApplicationInputSchema = v.pipe(
  v.object({
    PlatformApplicationArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('PlatformApplicationArn for ListEndpointsByPlatformApplicationInput action.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'NextToken string is used when calling ListEndpointsByPlatformApplication action to retrieve additional records that are available after the first page results.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input for ListEndpointsByPlatformApplication action.'),
)

export type ListEndpointsByPlatformApplicationInput = v.InferOutput<
  typeof ListEndpointsByPlatformApplicationInputSchema
>

export const MaxItemsListOriginationNumbersSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(30),
)

export type MaxItemsListOriginationNumbers = v.InferOutput<
  typeof MaxItemsListOriginationNumbersSchema
>

export const ListOriginationNumbersRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token that the previous <code>ListOriginationNumbers</code> request returns.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxItemsListOriginationNumbersSchema,
      v.pipe(v.any(), v.description('The maximum number of origination numbers to return.')),
    ]),
  }),
)

export type ListOriginationNumbersRequest = v.InferOutput<
  typeof ListOriginationNumbersRequestSchema
>

export const ListPhoneNumbersOptedOutInputSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        String2Schema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>NextToken</code> string is used when you call the <code>ListPhoneNumbersOptedOut</code> action to retrieve additional records that are available after the first page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for the <code>ListPhoneNumbersOptedOut</code> action.'),
)

export type ListPhoneNumbersOptedOutInput = v.InferOutput<
  typeof ListPhoneNumbersOptedOutInputSchema
>

export const ListPlatformApplicationsInputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'NextToken string is used when calling ListPlatformApplications action to retrieve additional records that are available after the first page results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Input for ListPlatformApplications action.'),
)

export type ListPlatformApplicationsInput = v.InferOutput<
  typeof ListPlatformApplicationsInputSchema
>

export const MaxItemsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxItems = v.InferOutput<typeof MaxItemsSchema>

export const ListSMSSandboxPhoneNumbersInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token that the previous <code>ListSMSSandboxPhoneNumbersInput</code> request returns.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxItemsSchema,
      v.pipe(v.any(), v.description('The maximum number of phone numbers to return.')),
    ]),
  }),
)

export type ListSMSSandboxPhoneNumbersInput = v.InferOutput<
  typeof ListSMSSandboxPhoneNumbersInputSchema
>

export const ListSubscriptionsByTopicInputSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      TopicARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the topic for which you wish to find subscriptions.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Token returned by the previous <code>ListSubscriptionsByTopic</code> request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input for ListSubscriptionsByTopic action.'),
)

export type ListSubscriptionsByTopicInput = v.InferOutput<
  typeof ListSubscriptionsByTopicInputSchema
>

export const ListSubscriptionsInputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('Token returned by the previous <code>ListSubscriptions</code> request.'),
        ),
      ]),
    }),
  ),
  v.description('Input for ListSubscriptions action.'),
)

export type ListSubscriptionsInput = v.InferOutput<typeof ListSubscriptionsInputSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The ARN of the topic for which to list tags.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTopicsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('Token returned by the previous <code>ListTopics</code> request.'),
      ),
    ]),
  }),
)

export type ListTopicsInput = v.InferOutput<typeof ListTopicsInputSchema>

export const OTPCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(5), v.maxCodePoints(8)),
  v.description(
    'String of Origination/Destination address including phone numbers and email addresses',
  ),
)

export type OTPCode = v.InferOutput<typeof OTPCodeSchema>

export const OptInPhoneNumberInputSchema = v.pipe(
  v.object({
    phoneNumber: v.intersect([
      PhoneNumberSchema,
      v.pipe(v.any(), v.description('The phone number to opt in. Use E.164 format.')),
    ]),
  }),
  v.description('Input for the OptInPhoneNumber action.'),
)

export type OptInPhoneNumberInput = v.InferOutput<typeof OptInPhoneNumberInputSchema>

export const PublishBatchRequestEntryListSchema = v.array(PublishBatchRequestEntrySchema)

export type PublishBatchRequestEntryList = v.InferOutput<typeof PublishBatchRequestEntryListSchema>

export const PublishBatchInputSchema = v.object({
  TopicArn: v.intersect([
    TopicARNSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon resource name (ARN) of the topic you want to batch publish to.'),
    ),
  ]),
  PublishBatchRequestEntries: v.intersect([
    PublishBatchRequestEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of <code>PublishBatch</code> request entries to be sent to the SNS topic.',
      ),
    ),
  ]),
})

export type PublishBatchInput = v.InferOutput<typeof PublishBatchInputSchema>

export const PublishInputSchema = v.pipe(
  v.object({
    TopicArn: v.optional(
      v.intersect([
        TopicARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The topic you want to publish to.</p> <p>If you don't specify a value for the <code>TopicArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TargetArn</code> parameters.</p>",
          ),
        ),
      ]),
    ),
    TargetArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "If you don't specify a value for the <code>TargetArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TopicArn</code> parameters.",
          ),
        ),
      ]),
    ),
    PhoneNumber: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The phone number to which you want to deliver an SMS message. Use E.164 format.</p> <p>If you don't specify a value for the <code>PhoneNumber</code> parameter, you must specify a value for the <code>TargetArn</code> or <code>TopicArn</code> parameters.</p>",
          ),
        ),
      ]),
    ),
    Message: v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The message you want to send.</p> <p>If you are publishing to a topic and you want to send the same message to all transport protocols, include the text of the message as a String value. If you want to send different messages for each transport protocol, set the value of the <code>MessageStructure</code> parameter to <code>json</code> and use a JSON object for the <code>Message</code> parameter. </p> <p/> <p>Constraints:</p> <ul> <li> <p>With the exception of SMS, messages must be UTF-8 encoded strings and at most 256 KB in size (262,144 bytes, not 262,144 characters).</p> </li> <li> <p>For SMS, each message can contain up to 140 characters. This character limit depends on the encoding schema. For example, an SMS message can contain 160 GSM characters, 140 ASCII characters, or 70 UCS-2 characters.</p> <p>If you publish a message that exceeds this size limit, Amazon SNS sends the message as multiple messages, each fitting within the size limit. Messages aren\'t truncated mid-word but are cut off at whole-word boundaries.</p> <p>The total size limit for a single SMS <code>Publish</code> action is 1,600 characters.</p> </li> </ul> <p>JSON-specific constraints:</p> <ul> <li> <p>Keys in the JSON object that correspond to supported transport protocols must have simple JSON string values.</p> </li> <li> <p>The values will be parsed (unescaped) before they are used in outgoing messages.</p> </li> <li> <p>Outbound notifications are JSON encoded (meaning that the characters will be reescaped for sending).</p> </li> <li> <p>Values have a minimum length of 0 (the empty string, "", is allowed).</p> </li> <li> <p>Values have a maximum length bounded by the overall message size (so, including multiple protocols may limit message sizes).</p> </li> <li> <p>Non-string values will cause the key to be ignored.</p> </li> <li> <p>Keys that do not correspond to supported transport protocols are ignored.</p> </li> <li> <p>Duplicate keys are not allowed.</p> </li> <li> <p>Failure to parse or validate any key or value in the message will cause the <code>Publish</code> call to return an error (no partial delivery).</p> </li> </ul>',
        ),
      ),
    ]),
    Subject: v.optional(
      v.intersect([
        SubjectSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional parameter to be used as the "Subject" line when the message is delivered to email endpoints. This field will also be included, if present, in the standard JSON messages delivered to other endpoints.</p> <p>Constraints: Subjects must be ASCII text that begins with a letter, number, or punctuation mark; must not include line breaks or control characters; and must be less than 100 characters long.</p>',
          ),
        ),
      ]),
    ),
    MessageStructure: v.optional(
      v.intersect([
        MessageStructureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g., "http").</p> <p>Valid value: <code>json</code> </p>',
          ),
        ),
      ]),
    ),
    MessageAttributes: v.optional(
      v.intersect([
        MessageAttributeMapSchema,
        v.pipe(v.any(), v.description('Message attributes for Publish action.')),
      ]),
    ),
    MessageDeduplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageDeduplicationId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>Every message must have a unique <code>MessageDeduplicationId</code>, which is a token used for deduplication of sent messages. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, any message sent with the same <code>MessageDeduplicationId</code> during the 5-minute deduplication interval is treated as a duplicate. </p> <p>If the topic has <code>ContentBasedDeduplication</code> set, the system generates a <code>MessageDeduplicationId</code> based on the contents of the message. Your <code>MessageDeduplicationId</code> overrides the generated one.</p>',
          ),
        ),
      ]),
    ),
    MessageGroupId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageGroupId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>The <code>MessageGroupId</code> is a tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). Every message must include a <code>MessageGroupId</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input for Publish action.'),
)

export type PublishInput = v.InferOutput<typeof PublishInputSchema>

export const PutDataProtectionPolicyInputSchema = v.object({
  ResourceArn: v.intersect([
    TopicARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to add or update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
      ),
    ),
  ]),
  DataProtectionPolicy: v.intersect([
    AttributeValueSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The JSON serialization of the topic's <code>DataProtectionPolicy</code>.</p> <p>The <code>DataProtectionPolicy</code> must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>",
      ),
    ),
  ]),
})

export type PutDataProtectionPolicyInput = v.InferOutput<typeof PutDataProtectionPolicyInputSchema>

export const RemovePermissionInputSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      TopicARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the topic whose access control policy you wish to modify.'),
      ),
    ]),
    Label: v.intersect([
      LabelSchema,
      v.pipe(v.any(), v.description('The unique label of the statement you want to remove.')),
    ]),
  }),
  v.description('Input for RemovePermission action.'),
)

export type RemovePermissionInput = v.InferOutput<typeof RemovePermissionInputSchema>

export const SetEndpointAttributesInputSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('EndpointArn used for SetEndpointAttributes action.')),
    ]),
    Attributes: v.intersect([
      MapStringToStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of the endpoint attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Input for SetEndpointAttributes action.'),
)

export type SetEndpointAttributesInput = v.InferOutput<typeof SetEndpointAttributesInputSchema>

export const SetPlatformApplicationAttributesInputSchema = v.pipe(
  v.object({
    PlatformApplicationArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('PlatformApplicationArn for SetPlatformApplicationAttributes action.'),
      ),
    ]),
    Attributes: v.intersect([
      MapStringToStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A map of the platform application attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>PlatformCredential</code> – The credential received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformCredential</code>is client secret.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformCredential</code> is private key.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformCredential</code> is signing key.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), <code>PlatformCredential</code> is API key. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>PlatformPrincipal</code> – The principal received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformPrincipal</code>is client id.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformPrincipal</code> is SSL certificate.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformPrincipal</code> is signing key ID.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), there is no <code>PlatformPrincipal</code>. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which <code>EndpointCreated</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which <code>EndpointDeleted</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which <code>EndpointUpdate</code> event notifications are sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which <code>DeliveryFailure</code> event notifications are sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> <li> <p> <code>SuccessFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>FailureFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>SuccessFeedbackSampleRate</code> – Sample rate percentage (0-100) of successfully delivered messages.</p> </li> </ul> <p>The following attributes only apply to <code>APNs</code> token-based authentication:</p> <ul> <li> <p> <code>ApplePlatformTeamID</code> – The identifier that's assigned to your Apple developer account team.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The bundle identifier that's assigned to your iOS app.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('Input for SetPlatformApplicationAttributes action.'),
)

export type SetPlatformApplicationAttributesInput = v.InferOutput<
  typeof SetPlatformApplicationAttributesInputSchema
>

export const SetSMSAttributesInputSchema = v.pipe(
  v.object({
    attributes: v.intersect([
      MapStringToStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The default settings for sending SMS messages from your Amazon Web Services account. You can set values for the following attribute names:</p> <p> <code>MonthlySpendLimit</code> – The maximum amount in USD that you are willing to spend each month to send SMS messages. When Amazon SNS determines that sending an SMS message would incur a cost that exceeds this limit, it stops sending SMS messages within minutes.</p> <important> <p>Amazon SNS stops sending SMS messages within minutes of the limit being crossed. During that interval, if you continue to send SMS messages, you will incur costs that exceed your limit.</p> </important> <p>By default, the spend limit is set to the maximum allowed by Amazon SNS. If you want to raise the limit, submit an <a href="https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-sns">SNS Limit Increase case</a>. For <b>New limit value</b>, enter your desired monthly spend limit. In the <b>Use Case Description</b> field, explain that you are requesting an SMS monthly spend limit increase.</p> <p> <code>DeliveryStatusIAMRole</code> – The ARN of the IAM role that allows Amazon SNS to write logs about SMS deliveries in CloudWatch Logs. For each SMS message that you send, Amazon SNS writes a log that includes the message price, the success or failure status, the reason for failure (if the message failed), the message dwell time, and other information.</p> <p> <code>DeliveryStatusSuccessSamplingRate</code> – The percentage of successful SMS deliveries for which Amazon SNS will write logs in CloudWatch Logs. The value can be an integer from 0 - 100. For example, to write logs only for failed deliveries, set this value to <code>0</code>. To write logs for 10% of your successful deliveries, set it to <code>10</code>.</p> <p> <code>DefaultSenderID</code> – A string, such as your business brand, that is displayed as the sender on the receiving device. Support for sender IDs varies by country. The sender ID can be 1 - 11 alphanumeric characters, and it must contain at least one letter.</p> <p> <code>DefaultSMSType</code> – The type of SMS message that you will send by default. You can assign the following values:</p> <ul> <li> <p> <code>Promotional</code> – (Default) Noncritical messages, such as marketing messages. Amazon SNS optimizes the message delivery to incur the lowest cost.</p> </li> <li> <p> <code>Transactional</code> – Critical messages that support customer transactions, such as one-time passcodes for multi-factor authentication. Amazon SNS optimizes the message delivery to achieve the highest reliability.</p> </li> </ul> <p> <code>UsageReportS3Bucket</code> – The name of the Amazon S3 bucket to receive daily SMS usage reports from Amazon SNS. Each day, Amazon SNS will deliver a usage report as a CSV file to the bucket. The report includes the following information for each SMS message that was successfully delivered by your Amazon Web Services account:</p> <ul> <li> <p>Time that the message was published (in UTC)</p> </li> <li> <p>Message ID</p> </li> <li> <p>Destination phone number</p> </li> <li> <p>Message type</p> </li> <li> <p>Delivery status</p> </li> <li> <p>Message price (in USD)</p> </li> <li> <p>Part number (a message is split into multiple parts if it is too long for a single message)</p> </li> <li> <p>Total number of parts</p> </li> </ul> <p>To receive the report, the bucket must have a policy that allows the Amazon SNS service principal to perform the <code>s3:PutObject</code> and <code>s3:GetBucketLocation</code> actions.</p> <p>For an example bucket policy and usage report, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_stats.html">Monitoring SMS Activity</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
        ),
      ),
    ]),
  }),
  v.description('The input for the SetSMSAttributes action.'),
)

export type SetSMSAttributesInput = v.InferOutput<typeof SetSMSAttributesInputSchema>

export const AttributeNameSchema = v.string()

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const SetSubscriptionAttributesInputSchema = v.pipe(
  v.object({
    SubscriptionArn: v.intersect([
      SubscriptionARNSchema,
      v.pipe(v.any(), v.description('The ARN of the subscription to modify.')),
    ]),
    AttributeName: v.intersect([
      AttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that this action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
    AttributeValue: v.optional(
      v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description('The new value for the attribute in JSON format.')),
      ]),
    ),
  }),
  v.description('Input for SetSubscriptionAttributes action.'),
)

export type SetSubscriptionAttributesInput = v.InferOutput<
  typeof SetSubscriptionAttributesInputSchema
>

export const SetTopicAttributesInputSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      TopicARNSchema,
      v.pipe(v.any(), v.description('The ARN of the topic to modify.')),
    ]),
    AttributeName: v.intersect([
      AttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>SetTopicAttributes</code> action uses:</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to a platform application endpoint.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> <li> <p>HTTP</p> <ul> <li> <p> <code>HTTPSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint. </p> </li> <li> <p> <code>HTTPSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> <li> <p> <code>HTTPFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> </ul> </li> <li> <p>Amazon Kinesis Data Firehose</p> <ul> <li> <p> <code>FirehoseSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint. </p> </li> </ul> </li> <li> <p>Lambda</p> <ul> <li> <p> <code>LambdaSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint. </p> </li> </ul> </li> <li> <p>Platform application endpoint</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> </ul> <note> <p>In addition to being able to configure topic attributes for message delivery status of notification messages sent to Amazon SNS application endpoints, you can also configure application attributes for the delivery status of push notification messages sent to push notification services.</p> <p>For example, For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. </p> </note> </li> <li> <p>Amazon SQS</p> <ul> <li> <p> <code>SQSSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> </ul> </li> </ul> <note> <p>The &lt;ENDPOINT&gt;SuccessFeedbackRoleArn and &lt;ENDPOINT&gt;FailureFeedbackRoleArn attributes are used to give Amazon SNS write access to use CloudWatch Logs on your behalf. The &lt;ENDPOINT&gt;SuccessFeedbackSampleRate attribute is for specifying the sample rate percentage (0-100) of successfully delivered messages. After you configure the &lt;ENDPOINT&gt;FailureFeedbackRoleArn attribute, then all failed message deliveries generate CloudWatch Logs. </p> </note> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
    AttributeValue: v.optional(
      v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description('The new value for the attribute.')),
      ]),
    ),
  }),
  v.description('Input for SetTopicAttributes action.'),
)

export type SetTopicAttributesInput = v.InferOutput<typeof SetTopicAttributesInputSchema>

export const SubscribeInputSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      TopicARNSchema,
      v.pipe(v.any(), v.description('The ARN of the topic you want to subscribe to.')),
    ]),
    Protocol: v.intersect([
      ProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The protocol that you want to use. Supported protocols include:</p> <ul> <li> <p> <code>http</code> – delivery of JSON-encoded message via HTTP POST</p> </li> <li> <p> <code>https</code> – delivery of JSON-encoded message via HTTPS POST</p> </li> <li> <p> <code>email</code> – delivery of message via SMTP</p> </li> <li> <p> <code>email-json</code> – delivery of JSON-encoded message via SMTP</p> </li> <li> <p> <code>sms</code> – delivery of message via SMS</p> </li> <li> <p> <code>sqs</code> – delivery of JSON-encoded message to an Amazon SQS queue</p> </li> <li> <p> <code>application</code> – delivery of JSON-encoded message to an EndpointArn for a mobile app and device</p> </li> <li> <p> <code>lambda</code> – delivery of JSON-encoded message to an Lambda function</p> </li> <li> <p> <code>firehose</code> – delivery of JSON-encoded message to an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
        ),
      ),
    ]),
    Endpoint: v.optional(
      v.intersect([
        Endpoint2Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The endpoint that you want to receive notifications. Endpoints vary by protocol:</p> <ul> <li> <p>For the <code>http</code> protocol, the (public) endpoint is a URL beginning with <code>http://</code>.</p> </li> <li> <p>For the <code>https</code> protocol, the (public) endpoint is a URL beginning with <code>https://</code>.</p> </li> <li> <p>For the <code>email</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>email-json</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>sms</code> protocol, the endpoint is a phone number of an SMS-enabled device.</p> </li> <li> <p>For the <code>sqs</code> protocol, the endpoint is the ARN of an Amazon SQS queue.</p> </li> <li> <p>For the <code>application</code> protocol, the endpoint is the EndpointArn of a mobile app and device.</p> </li> <li> <p>For the <code>lambda</code> protocol, the endpoint is the ARN of an Lambda function.</p> </li> <li> <p>For the <code>firehose</code> protocol, the endpoint is the ARN of an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Attributes: v.optional(
      v.intersect([
        SubscriptionAttributesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>Subscribe</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ReturnSubscriptionArn: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Sets whether the response from the <code>Subscribe</code> request includes the subscription ARN, even if the subscription is not yet confirmed.</p> <p>If you set this parameter to <code>true</code>, the response includes the ARN in all cases, even if the subscription is not yet confirmed. In addition to the ARN for confirmed subscriptions, the response also includes the <code>pending subscription</code> ARN value for subscriptions that aren't yet confirmed. A subscription becomes confirmed when the subscriber calls the <code>ConfirmSubscription</code> action with a confirmation token.</p> <p/> <p>The default value is <code>false</code>.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Input for Subscribe action.'),
)

export type SubscribeInput = v.InferOutput<typeof SubscribeInputSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The ARN of the topic to which to add tags.')),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags to be added to the specified topic. A tag consists of a required key and an optional value.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnsubscribeInputSchema = v.pipe(
  v.object({
    SubscriptionArn: v.intersect([
      SubscriptionARNSchema,
      v.pipe(v.any(), v.description('The ARN of the subscription to be deleted.')),
    ]),
  }),
  v.description('Input for Unsubscribe action.'),
)

export type UnsubscribeInput = v.InferOutput<typeof UnsubscribeInputSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The ARN of the topic from which to remove tags.')),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The list of tag keys to remove from the specified topic.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const VerifySMSSandboxPhoneNumberInputSchema = v.object({
  PhoneNumber: v.intersect([
    PhoneNumberStringSchema,
    v.pipe(v.any(), v.description('The destination phone number to verify.')),
  ]),
  OneTimePassword: v.intersect([
    OTPCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The OTP sent to the destination number from the <code>CreateSMSSandBoxPhoneNumber</code> call.',
      ),
    ),
  ]),
})

export type VerifySMSSandboxPhoneNumberInput = v.InferOutput<
  typeof VerifySMSSandboxPhoneNumberInputSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddPermissionHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    Label: v.string(),
    AWSAccountId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(DelegateSchema),
    ),
    ActionName: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ActionSchema),
    ),
    Action: v.literal('AddPermission'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddPermissionHandler = defineHandler({
  query: v.object({ Action: v.literal('AddPermission'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: v.object({
    phoneNumber: v.string(),
    Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: v.object({
    Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionConfirmSubscriptionHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    Token: v.string(),
    AuthenticateOnUnsubscribe: v.optional(v.string()),
    Action: v.literal('ConfirmSubscription'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionConfirmSubscriptionHandler = defineHandler({
  query: v.object({ Action: v.literal('ConfirmSubscription'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreatePlatformApplicationHandler = defineHandler({
  query: v.object({
    Name: v.string(),
    Platform: v.string(),
    Attributes: v.record(v.string(), StringSchema),
    Action: v.literal('CreatePlatformApplication'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreatePlatformApplicationHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreatePlatformApplication'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreatePlatformEndpointHandler = defineHandler({
  query: v.object({
    PlatformApplicationArn: v.string(),
    Token: v.string(),
    CustomUserData: v.optional(v.string()),
    Attributes: v.optional(v.record(v.string(), StringSchema)),
    Action: v.literal('CreatePlatformEndpoint'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreatePlatformEndpointHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreatePlatformEndpoint'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: v.object({
    PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
    LanguageCode: v.optional(
      v.pipe(
        v.picklist([
          'en-US',
          'en-GB',
          'es-419',
          'es-ES',
          'de-DE',
          'fr-CA',
          'fr-FR',
          'it-IT',
          'ja-JP',
          'pt-BR',
          'kr-KR',
          'zh-CN',
          'zh-TW',
        ]),
        v.description('Supported language code for sending OTP message'),
      ),
    ),
    Action: v.literal('CreateSMSSandboxPhoneNumber'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateSMSSandboxPhoneNumber'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateTopicHandler = defineHandler({
  query: v.object({
    Name: v.string(),
    Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    DataProtectionPolicy: v.optional(v.string()),
    Action: v.literal('CreateTopic'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateTopicHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateTopic'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteEndpointHandler = defineHandler({
  query: v.object({
    EndpointArn: v.string(),
    Action: v.literal('DeleteEndpoint'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteEndpointHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteEndpoint'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeletePlatformApplicationHandler = defineHandler({
  query: v.object({
    PlatformApplicationArn: v.string(),
    Action: v.literal('DeletePlatformApplication'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeletePlatformApplicationHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeletePlatformApplication'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: v.object({
    PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
    Action: v.literal('DeleteSMSSandboxPhoneNumber'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteSMSSandboxPhoneNumber'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteTopicHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    Action: v.literal('DeleteTopic'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteTopicHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteTopic'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetDataProtectionPolicyHandler = defineHandler({
  query: v.object({
    ResourceArn: v.string(),
    Action: v.literal('GetDataProtectionPolicy'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetDataProtectionPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetDataProtectionPolicy'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetEndpointAttributesHandler = defineHandler({
  query: v.object({
    EndpointArn: v.string(),
    Action: v.literal('GetEndpointAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetEndpointAttributesHandler = defineHandler({
  query: v.object({ Action: v.literal('GetEndpointAttributes'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: v.object({
    PlatformApplicationArn: v.string(),
    Action: v.literal('GetPlatformApplicationAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetPlatformApplicationAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetSMSAttributesHandler = defineHandler({
  query: v.object({
    attributes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    Action: v.literal('GetSMSAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetSMSAttributesHandler = defineHandler({
  query: v.object({ Action: v.literal('GetSMSAttributes'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetSMSSandboxAccountStatus'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetSMSSandboxAccountStatus'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetSubscriptionAttributesHandler = defineHandler({
  query: v.object({
    SubscriptionArn: v.string(),
    Action: v.literal('GetSubscriptionAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetSubscriptionAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetSubscriptionAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetTopicAttributesHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    Action: v.literal('GetTopicAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetTopicAttributesHandler = defineHandler({
  query: v.object({ Action: v.literal('GetTopicAttributes'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: v.object({
    PlatformApplicationArn: v.string(),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListEndpointsByPlatformApplication'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListEndpointsByPlatformApplication'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListOriginationNumbersHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(30),
      ),
    ),
    Action: v.literal('ListOriginationNumbers'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListOriginationNumbersHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListOriginationNumbers'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: v.object({
    nextToken: v.optional(v.string()),
    Action: v.literal('ListPhoneNumbersOptedOut'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: v.object({
    nextToken: v.optional(v.string()),
    Action: v.literal('ListPhoneNumbersOptedOut'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListPlatformApplicationsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListPlatformApplications'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListPlatformApplicationsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListPlatformApplications'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    Action: v.literal('ListSMSSandboxPhoneNumbers'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListSMSSandboxPhoneNumbers'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListSubscriptionsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListSubscriptions'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListSubscriptionsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListSubscriptions'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListSubscriptionsByTopicHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListSubscriptionsByTopic'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListSubscriptionsByTopicHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListSubscriptionsByTopic'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: v.object({
    ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
    Action: v.literal('ListTagsForResource'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListTopicsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListTopics'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListTopicsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListTopics'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionOptInPhoneNumberHandler = defineHandler({
  query: v.object({
    phoneNumber: v.string(),
    Action: v.literal('OptInPhoneNumber'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionOptInPhoneNumberHandler = defineHandler({
  query: v.object({ Action: v.literal('OptInPhoneNumber'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPublishHandler = defineHandler({
  query: v.object({
    TopicArn: v.optional(v.string()),
    TargetArn: v.optional(v.string()),
    PhoneNumber: v.optional(v.string()),
    Message: v.string(),
    Subject: v.optional(v.string()),
    MessageStructure: v.optional(v.string()),
    MessageAttributes: v.optional(v.record(v.string(), MessageAttributeValueSchema)),
    MessageDeduplicationId: v.optional(v.string()),
    MessageGroupId: v.optional(v.string()),
    Action: v.literal('Publish'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPublishHandler = defineHandler({
  query: v.object({ Action: v.literal('Publish'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPublishBatchHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    PublishBatchRequestEntries: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(PublishBatchRequestEntrySchema),
    ),
    Action: v.literal('PublishBatch'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPublishBatchHandler = defineHandler({
  query: v.object({ Action: v.literal('PublishBatch'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutDataProtectionPolicyHandler = defineHandler({
  query: v.object({
    ResourceArn: v.string(),
    DataProtectionPolicy: v.string(),
    Action: v.literal('PutDataProtectionPolicy'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutDataProtectionPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('PutDataProtectionPolicy'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemovePermissionHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    Label: v.string(),
    Action: v.literal('RemovePermission'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemovePermissionHandler = defineHandler({
  query: v.object({ Action: v.literal('RemovePermission'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetEndpointAttributesHandler = defineHandler({
  query: v.object({
    EndpointArn: v.string(),
    Attributes: v.record(v.string(), StringSchema),
    Action: v.literal('SetEndpointAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetEndpointAttributesHandler = defineHandler({
  query: v.object({ Action: v.literal('SetEndpointAttributes'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: v.object({
    PlatformApplicationArn: v.string(),
    Attributes: v.record(v.string(), StringSchema),
    Action: v.literal('SetPlatformApplicationAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetPlatformApplicationAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetSMSAttributesHandler = defineHandler({
  query: v.object({
    attributes: v.record(v.string(), StringSchema),
    Action: v.literal('SetSMSAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetSMSAttributesHandler = defineHandler({
  query: v.object({ Action: v.literal('SetSMSAttributes'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetSubscriptionAttributesHandler = defineHandler({
  query: v.object({
    SubscriptionArn: v.string(),
    AttributeName: v.string(),
    AttributeValue: v.optional(v.string()),
    Action: v.literal('SetSubscriptionAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetSubscriptionAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetSubscriptionAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetTopicAttributesHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    AttributeName: v.string(),
    AttributeValue: v.optional(v.string()),
    Action: v.literal('SetTopicAttributes'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetTopicAttributesHandler = defineHandler({
  query: v.object({ Action: v.literal('SetTopicAttributes'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSubscribeHandler = defineHandler({
  query: v.object({
    TopicArn: v.string(),
    Protocol: v.string(),
    Endpoint: v.optional(v.string()),
    Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
    ReturnSubscriptionArn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('Subscribe'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSubscribeHandler = defineHandler({
  query: v.object({ Action: v.literal('Subscribe'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagResourceHandler = defineHandler({
  query: v.object({
    ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
    ),
    Action: v.literal('TagResource'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('TagResource'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUnsubscribeHandler = defineHandler({
  query: v.object({
    SubscriptionArn: v.string(),
    Action: v.literal('Unsubscribe'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUnsubscribeHandler = defineHandler({
  query: v.object({ Action: v.literal('Unsubscribe'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagResourceHandler = defineHandler({
  query: v.object({
    ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
    Action: v.literal('UntagResource'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagResource'), Version: v.literal('2010-03-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: v.object({
    PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
    OneTimePassword: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(5), v.maxCodePoints(8)),
      v.description(
        'String of Origination/Destination address including phone numbers and email addresses',
      ),
    ),
    Action: v.literal('VerifySMSSandboxPhoneNumber'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: v.object({
    Action: v.literal('VerifySMSSandboxPhoneNumber'),
    Version: v.literal('2010-03-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
