import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DelegateSchema = z.string()

export type Delegate = z.infer<typeof DelegateSchema>

export const ActionSchema = z.string()

export type Action = z.infer<typeof ActionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const AuthorizationErrorExceptionSchema = z.any()

export type AuthorizationErrorException = z.infer<typeof AuthorizationErrorExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const CheckIfPhoneNumberIsOptedOutResponseSchema = z
  .object({
    isOptedOut: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the phone number is opted out:</p> <ul> <li> <p> <code>true</code> – The phone number is opted out, meaning you cannot publish SMS messages to it.</p> </li> <li> <p> <code>false</code> – The phone number is opted in, meaning you can publish SMS messages to it.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from the <code>CheckIfPhoneNumberIsOptedOut</code> action.' })

export type CheckIfPhoneNumberIsOptedOutResponse = z.infer<
  typeof CheckIfPhoneNumberIsOptedOutResponseSchema
>

export const ThrottledExceptionSchema = z.any()

export type ThrottledException = z.infer<typeof ThrottledExceptionSchema>

export const SubscriptionARNSchema = z.string()

export type SubscriptionARN = z.infer<typeof SubscriptionARNSchema>

export const ConfirmSubscriptionResponseSchema = z
  .object({
    SubscriptionArn: z
      .intersection(
        SubscriptionARNSchema,
        z.any().meta({ description: 'The ARN of the created subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for ConfirmSubscriptions action.' })

export type ConfirmSubscriptionResponse = z.infer<typeof ConfirmSubscriptionResponseSchema>

export const SubscriptionLimitExceededExceptionSchema = z.any()

export type SubscriptionLimitExceededException = z.infer<
  typeof SubscriptionLimitExceededExceptionSchema
>

export const FilterPolicyLimitExceededExceptionSchema = z.any()

export type FilterPolicyLimitExceededException = z.infer<
  typeof FilterPolicyLimitExceededExceptionSchema
>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CreatePlatformApplicationResponseSchema = z
  .object({
    PlatformApplicationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'PlatformApplicationArn is returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response from CreatePlatformApplication action.' })

export type CreatePlatformApplicationResponse = z.infer<
  typeof CreatePlatformApplicationResponseSchema
>

export const CreateEndpointResponseSchema = z
  .object({
    EndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'EndpointArn returned from CreateEndpoint action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response from CreateEndpoint action.' })

export type CreateEndpointResponse = z.infer<typeof CreateEndpointResponseSchema>

export const CreateSMSSandboxPhoneNumberResultSchema = z.object({})

export type CreateSMSSandboxPhoneNumberResult = z.infer<
  typeof CreateSMSSandboxPhoneNumberResultSchema
>

export const OptedOutExceptionSchema = z.any()

export type OptedOutException = z.infer<typeof OptedOutExceptionSchema>

export const UserErrorExceptionSchema = z.any()

export type UserErrorException = z.infer<typeof UserErrorExceptionSchema>

export const TopicARNSchema = z.string()

export type TopicARN = z.infer<typeof TopicARNSchema>

export const CreateTopicResponseSchema = z
  .object({
    TopicArn: z
      .intersection(
        TopicARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) assigned to the created topic.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response from CreateTopic action.' })

export type CreateTopicResponse = z.infer<typeof CreateTopicResponseSchema>

export const AttributeValueSchema = z.string()

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The required key portion of the tag.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The optional value portion of the tag.' }),
    ),
  })
  .meta({ description: 'The list of tags to be added to the specified topic.' })

export type Tag = z.infer<typeof TagSchema>

export const TopicLimitExceededExceptionSchema = z.any()

export type TopicLimitExceededException = z.infer<typeof TopicLimitExceededExceptionSchema>

export const InvalidSecurityExceptionSchema = z.any()

export type InvalidSecurityException = z.infer<typeof InvalidSecurityExceptionSchema>

export const TagLimitExceededExceptionSchema = z.any()

export type TagLimitExceededException = z.infer<typeof TagLimitExceededExceptionSchema>

export const StaleTagExceptionSchema = z.any()

export type StaleTagException = z.infer<typeof StaleTagExceptionSchema>

export const TagPolicyExceptionSchema = z.any()

export type TagPolicyException = z.infer<typeof TagPolicyExceptionSchema>

export const ConcurrentAccessExceptionSchema = z.any()

export type ConcurrentAccessException = z.infer<typeof ConcurrentAccessExceptionSchema>

export const DeleteSMSSandboxPhoneNumberResultSchema = z.object({})

export type DeleteSMSSandboxPhoneNumberResult = z.infer<
  typeof DeleteSMSSandboxPhoneNumberResultSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const GetDataProtectionPolicyResponseSchema = z.object({
  DataProtectionPolicy: z
    .intersection(
      AttributeValueSchema,
      z
        .any()
        .meta({
          description: 'Retrieves the <code>DataProtectionPolicy</code> in JSON string format.',
        }),
    )
    .exactOptional(),
})

export type GetDataProtectionPolicyResponse = z.infer<typeof GetDataProtectionPolicyResponseSchema>

export const MapStringToStringSchema = z.record(z.string(), StringSchema)

export type MapStringToString = z.infer<typeof MapStringToStringSchema>

export const GetEndpointAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        MapStringToStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Attributes include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> <note> <p>The device token for the iOS platform is returned in lowercase.</p> </note> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response from GetEndpointAttributes of the EndpointArn.' })

export type GetEndpointAttributesResponse = z.infer<typeof GetEndpointAttributesResponseSchema>

export const GetPlatformApplicationAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        MapStringToStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Attributes include the following:</p> <ul> <li> <p> <code>AppleCertificateExpiryDate</code> – The expiry date of the SSL certificate used to configure certificate-based authentication.</p> </li> <li> <p> <code>ApplePlatformTeamID</code> – The Apple developer account ID used to configure token-based authentication.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The app identifier used to configure token-based authentication.</p> </li> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which EndpointCreated event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which EndpointDeleted event notifications should be sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which EndpointUpdate event notifications should be sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which DeliveryFailure event notifications should be sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for GetPlatformApplicationAttributes action.' })

export type GetPlatformApplicationAttributesResponse = z.infer<
  typeof GetPlatformApplicationAttributesResponseSchema
>

export const GetSMSAttributesResponseSchema = z
  .object({
    attributes: z
      .intersection(
        MapStringToStringSchema,
        z.any().meta({ description: 'The SMS attribute names and their values.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from the <code>GetSMSAttributes</code> request.' })

export type GetSMSAttributesResponse = z.infer<typeof GetSMSAttributesResponseSchema>

export const GetSMSSandboxAccountStatusResultSchema = z.object({
  IsInSandbox: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether the calling Amazon Web Services account is in the SMS sandbox.',
      }),
  ),
})

export type GetSMSSandboxAccountStatusResult = z.infer<
  typeof GetSMSSandboxAccountStatusResultSchema
>

export const SubscriptionAttributesMapSchema = z.record(z.string(), AttributeValueSchema)

export type SubscriptionAttributesMap = z.infer<typeof SubscriptionAttributesMapSchema>

export const GetSubscriptionAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        SubscriptionAttributesMapSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of the subscription's attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>ConfirmationWasAuthenticated</code> – <code>true</code> if the subscription confirmation request was authenticated.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the subscription's delivery policy.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy that takes into account the topic delivery policy and account system defaults.</p> </li> <li> <p> <code>FilterPolicy</code> – The filter policy JSON that is assigned to the subscription. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html\">Amazon SNS Message Filtering</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the subscription's owner.</p> </li> <li> <p> <code>PendingConfirmation</code> – <code>true</code> if the subscription hasn't been confirmed. To confirm a pending subscription, call the <code>ConfirmSubscription</code> action with a confirmation token.</p> </li> <li> <p> <code>RawMessageDelivery</code> – <code>true</code> if raw message delivery is enabled for the subscription. Raw messages are free of JSON formatting and can be sent to HTTP/S and Amazon SQS endpoints.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> <li> <p> <code>SubscriptionArn</code> – The subscription's ARN.</p> </li> <li> <p> <code>TopicArn</code> – The topic ARN that the subscription is associated with.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html\">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for GetSubscriptionAttributes action.' })

export type GetSubscriptionAttributesResponse = z.infer<
  typeof GetSubscriptionAttributesResponseSchema
>

export const TopicAttributesMapSchema = z.record(z.string(), AttributeValueSchema)

export type TopicAttributesMap = z.infer<typeof TopicAttributesMapSchema>

export const GetTopicAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        TopicAttributesMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of the topic\'s attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The JSON serialization of the topic\'s delivery policy.</p> </li> <li> <p> <code>DisplayName</code> – The human-readable name used in the <code>From</code> field for notifications to <code>email</code> and <code>email-json</code> endpoints.</p> </li> <li> <p> <code>EffectiveDeliveryPolicy</code> – The JSON serialization of the effective delivery policy, taking system defaults into account.</p> </li> <li> <p> <code>Owner</code> – The Amazon Web Services account ID of the topic\'s owner.</p> </li> <li> <p> <code>Policy</code> – The JSON serialization of the topic\'s access control policy.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS.</p> <ul> <li> <p>By default, <code>SignatureVersion</code> is set to <b>1</b>. The signature is a Base64-encoded <b>SHA1withRSA</b> signature.</p> </li> <li> <p>When you set <code>SignatureVersion</code> to <b>2</b>. Amazon SNS uses a Base64-encoded <b>SHA256withRSA</b> signature. </p> <note> <p>If the API response does not include the <code>SignatureVersion</code> attribute, it means that the <code>SignatureVersion</code> for the topic has value <b>1</b>.</p> </note> </li> </ul> </li> <li> <p> <code>SubscriptionsConfirmed</code> – The number of confirmed subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsDeleted</code> – The number of deleted subscriptions for the topic.</p> </li> <li> <p> <code>SubscriptionsPending</code> – The number of subscriptions pending confirmation for the topic.</p> </li> <li> <p> <code>TopicArn</code> – The topic\'s ARN.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> - The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>.</p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for GetTopicAttributes action.' })

export type GetTopicAttributesResponse = z.infer<typeof GetTopicAttributesResponseSchema>

export const EndpointSchema = z
  .object({
    EndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The <code>EndpointArn</code> for mobile app and device.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapStringToStringSchema,
        z.any().meta({ description: 'Attributes for endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The endpoint for mobile app and device.' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const ListOfEndpointsSchema = z.array(EndpointSchema)

export type ListOfEndpoints = z.infer<typeof ListOfEndpointsSchema>

export const ListEndpointsByPlatformApplicationResponseSchema = z
  .object({
    Endpoints: z
      .intersection(
        ListOfEndpointsSchema,
        z
          .any()
          .meta({
            description: 'Endpoints returned for ListEndpointsByPlatformApplication action.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'NextToken string is returned when calling ListEndpointsByPlatformApplication action if additional records are available after the first page results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for ListEndpointsByPlatformApplication action.' })

export type ListEndpointsByPlatformApplicationResponse = z.infer<
  typeof ListEndpointsByPlatformApplicationResponseSchema
>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const Iso2CountryCodeSchema = z
  .string()
  .regex(/^[A-Za-z]{2}$/)
  .max(2)
  .meta({
    description:
      'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region. For example, GB or US.',
  })

export type Iso2CountryCode = z.infer<typeof Iso2CountryCodeSchema>

export const RouteTypeSchema = z
  .enum(['Transactional', 'Promotional', 'Premium'])
  .meta({
    description:
      'Enum listing out all supported route types. The following enum values are supported. 1. Transactional : Non-marketing traffic 2. Promotional : Marketing 3. Premium : Premium routes for OTP delivery to the carriers',
  })

export type RouteType = z.infer<typeof RouteTypeSchema>

export const NumberCapabilitySchema = z
  .enum(['SMS', 'MMS', 'VOICE'])
  .meta({ description: 'Enum listing out all supported number capabilities.' })

export type NumberCapability = z.infer<typeof NumberCapabilitySchema>

export const NumberCapabilityListSchema = z
  .array(NumberCapabilitySchema)
  .meta({ description: 'List of number capability (SMS,MMS,Voice).' })

export type NumberCapabilityList = z.infer<typeof NumberCapabilityListSchema>

export const PhoneNumberInformationSchema = z
  .object({
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the phone number was created.' }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(StringSchema, z.any().meta({ description: 'The phone number.' }))
      .exactOptional(),
    Status: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the phone number.' }))
      .exactOptional(),
    Iso2CountryCode: z
      .intersection(
        Iso2CountryCodeSchema,
        z
          .any()
          .meta({
            description:
              'The two-character code for the country or region, in ISO 3166-1 alpha-2 format.',
          }),
      )
      .exactOptional(),
    RouteType: z
      .intersection(RouteTypeSchema, z.any().meta({ description: 'The list of supported routes.' }))
      .exactOptional(),
    NumberCapabilities: z
      .intersection(
        NumberCapabilityListSchema,
        z.any().meta({ description: 'The capabilities of each phone number.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of phone numbers and their metadata.' })

export type PhoneNumberInformation = z.infer<typeof PhoneNumberInformationSchema>

export const PhoneNumberInformationListSchema = z
  .array(PhoneNumberInformationSchema)
  .meta({ description: 'List of customer owned phone numbers.' })

export type PhoneNumberInformationList = z.infer<typeof PhoneNumberInformationListSchema>

export const ListOriginationNumbersResultSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A <code>NextToken</code> string is returned when you call the <code>ListOriginationNumbers</code> operation if additional pages of records are available.',
        }),
    )
    .exactOptional(),
  PhoneNumbers: z
    .intersection(
      PhoneNumberInformationListSchema,
      z
        .any()
        .meta({
          description: "A list of the calling account's verified and pending origination numbers.",
        }),
    )
    .exactOptional(),
})

export type ListOriginationNumbersResult = z.infer<typeof ListOriginationNumbersResultSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const PhoneNumberSchema = z.string()

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = z.array(PhoneNumberSchema)

export type PhoneNumberList = z.infer<typeof PhoneNumberListSchema>

export const String2Schema = z.string()

export type String2 = z.infer<typeof String2Schema>

export const ListPhoneNumbersOptedOutResponseSchema = z
  .object({
    phoneNumbers: z
      .intersection(
        PhoneNumberListSchema,
        z
          .any()
          .meta({
            description:
              'A list of phone numbers that are opted out of receiving SMS messages. The list is paginated, and each page can contain up to 100 phone numbers.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        String2Schema,
        z
          .any()
          .meta({
            description:
              'A <code>NextToken</code> string is returned when you call the <code>ListPhoneNumbersOptedOut</code> action if additional records are available after the first page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from the <code>ListPhoneNumbersOptedOut</code> action.' })

export type ListPhoneNumbersOptedOutResponse = z.infer<
  typeof ListPhoneNumbersOptedOutResponseSchema
>

export const PlatformApplicationSchema = z
  .object({
    PlatformApplicationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'PlatformApplicationArn for platform application object.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapStringToStringSchema,
        z.any().meta({ description: 'Attributes for platform application object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Platform application object.' })

export type PlatformApplication = z.infer<typeof PlatformApplicationSchema>

export const ListOfPlatformApplicationsSchema = z.array(PlatformApplicationSchema)

export type ListOfPlatformApplications = z.infer<typeof ListOfPlatformApplicationsSchema>

export const ListPlatformApplicationsResponseSchema = z
  .object({
    PlatformApplications: z
      .intersection(
        ListOfPlatformApplicationsSchema,
        z
          .any()
          .meta({
            description:
              'Platform applications returned when calling ListPlatformApplications action.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'NextToken string is returned when calling ListPlatformApplications action if additional records are available after the first page results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for ListPlatformApplications action.' })

export type ListPlatformApplicationsResponse = z.infer<
  typeof ListPlatformApplicationsResponseSchema
>

export const PhoneNumberStringSchema = z
  .string()
  .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
  .max(20)

export type PhoneNumberString = z.infer<typeof PhoneNumberStringSchema>

export const SMSSandboxPhoneNumberVerificationStatusSchema = z
  .enum(['Pending', 'Verified'])
  .meta({
    description:
      'Enum listing out all supported destination phone number verification statuses. The following enum values are supported. 1. PENDING : The destination phone number is pending verification. 2. VERIFIED : The destination phone number is verified.',
  })

export type SMSSandboxPhoneNumberVerificationStatus = z.infer<
  typeof SMSSandboxPhoneNumberVerificationStatusSchema
>

export const SMSSandboxPhoneNumberSchema = z
  .object({
    PhoneNumber: z
      .intersection(
        PhoneNumberStringSchema,
        z.any().meta({ description: 'The destination phone number.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        SMSSandboxPhoneNumberVerificationStatusSchema,
        z.any().meta({ description: "The destination phone number's verification status." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A verified or pending destination phone number in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
  })

export type SMSSandboxPhoneNumber = z.infer<typeof SMSSandboxPhoneNumberSchema>

export const SMSSandboxPhoneNumberListSchema = z.array(SMSSandboxPhoneNumberSchema)

export type SMSSandboxPhoneNumberList = z.infer<typeof SMSSandboxPhoneNumberListSchema>

export const ListSMSSandboxPhoneNumbersResultSchema = z.object({
  PhoneNumbers: z.intersection(
    SMSSandboxPhoneNumberListSchema,
    z
      .any()
      .meta({ description: "A list of the calling account's pending and verified phone numbers." }),
  ),
  NextToken: z
    .intersection(
      String2Schema,
      z
        .any()
        .meta({
          description:
            'A <code>NextToken</code> string is returned when you call the <code>ListSMSSandboxPhoneNumbersInput</code> operation if additional pages of records are available.',
        }),
    )
    .exactOptional(),
})

export type ListSMSSandboxPhoneNumbersResult = z.infer<
  typeof ListSMSSandboxPhoneNumbersResultSchema
>

export const AccountSchema = z.string()

export type Account = z.infer<typeof AccountSchema>

export const ProtocolSchema = z.string()

export type Protocol = z.infer<typeof ProtocolSchema>

export const Endpoint2Schema = z.string()

export type Endpoint2 = z.infer<typeof Endpoint2Schema>

export const SubscriptionSchema = z
  .object({
    SubscriptionArn: z
      .intersection(SubscriptionARNSchema, z.any().meta({ description: "The subscription's ARN." }))
      .exactOptional(),
    Owner: z
      .intersection(AccountSchema, z.any().meta({ description: "The subscription's owner." }))
      .exactOptional(),
    Protocol: z
      .intersection(ProtocolSchema, z.any().meta({ description: "The subscription's protocol." }))
      .exactOptional(),
    Endpoint: z
      .intersection(
        Endpoint2Schema,
        z
          .any()
          .meta({ description: "The subscription's endpoint (format depends on the protocol)." }),
      )
      .exactOptional(),
    TopicArn: z
      .intersection(
        TopicARNSchema,
        z.any().meta({ description: "The ARN of the subscription's topic." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A wrapper type for the attributes of an Amazon SNS subscription.' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionsListSchema = z.array(SubscriptionSchema)

export type SubscriptionsList = z.infer<typeof SubscriptionsListSchema>

export const ListSubscriptionsResponseSchema = z
  .object({
    Subscriptions: z
      .intersection(
        SubscriptionsListSchema,
        z.any().meta({ description: 'A list of subscriptions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Token to pass along to the next <code>ListSubscriptions</code> request. This element is returned if there are more subscriptions to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for ListSubscriptions action' })

export type ListSubscriptionsResponse = z.infer<typeof ListSubscriptionsResponseSchema>

export const ListSubscriptionsByTopicResponseSchema = z
  .object({
    Subscriptions: z
      .intersection(
        SubscriptionsListSchema,
        z.any().meta({ description: 'A list of subscriptions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Token to pass along to the next <code>ListSubscriptionsByTopic</code> request. This element is returned if there are more subscriptions to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for ListSubscriptionsByTopic action.' })

export type ListSubscriptionsByTopicResponse = z.infer<
  typeof ListSubscriptionsByTopicResponseSchema
>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the specified topic.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TopicSchema = z
  .object({
    TopicArn: z
      .intersection(TopicARNSchema, z.any().meta({ description: "The topic's ARN." }))
      .exactOptional(),
  })
  .meta({
    description:
      "A wrapper type for the topic's Amazon Resource Name (ARN). To retrieve a topic's attributes, use <code>GetTopicAttributes</code>.",
  })

export type Topic = z.infer<typeof TopicSchema>

export const TopicsListSchema = z.array(TopicSchema)

export type TopicsList = z.infer<typeof TopicsListSchema>

export const ListTopicsResponseSchema = z
  .object({
    Topics: z
      .intersection(TopicsListSchema, z.any().meta({ description: 'A list of topic ARNs.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Token to pass along to the next <code>ListTopics</code> request. This element is returned if there are additional topics to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for ListTopics action.' })

export type ListTopicsResponse = z.infer<typeof ListTopicsResponseSchema>

export const OptInPhoneNumberResponseSchema = z
  .object({})
  .meta({ description: 'The response for the OptInPhoneNumber action.' })

export type OptInPhoneNumberResponse = z.infer<typeof OptInPhoneNumberResponseSchema>

export const MessageIdSchema = z.string()

export type MessageId = z.infer<typeof MessageIdSchema>

export const PublishResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Unique identifier assigned to the published message.</p> <p>Length Constraint: Maximum 100 characters</p>',
          }),
      )
      .exactOptional(),
    SequenceNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>This response element applies only to FIFO (first-in-first-out) topics. </p> <p>The sequence number is a large, non-consecutive number that Amazon SNS assigns to each message. The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for each <code>MessageGroupId</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for Publish action.' })

export type PublishResponse = z.infer<typeof PublishResponseSchema>

export const BinarySchema = z.string()

export type Binary = z.infer<typeof BinarySchema>

export const MessageAttributeValueSchema = z
  .object({
    DataType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon SNS supports the following logical data types: String, String.Array, Number, and Binary. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html#SNSMessageAttributes.DataTypes">Message Attribute Data Types</a>.',
        }),
    ),
    StringValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Strings are Unicode with UTF8 binary encoding. For a list of code values, see <a href="https://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
          }),
      )
      .exactOptional(),
    BinaryValue: z
      .intersection(
        BinarySchema,
        z
          .any()
          .meta({
            description:
              'Binary type attributes can store any binary data, for example, compressed data, encrypted data, or images.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The user-specified message attribute value. For string data types, the value attribute has the same restrictions on the content as the message body. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a>.</p> <p>Name, type, and value must not be empty or null. In addition, the message body should not be empty or null. All parts of the message attribute, including name, type, and value, are included in the message size restriction, which is currently 256 KB (262,144 bytes). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html">Amazon SNS message attributes</a> and <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide.</i> </p>',
  })

export type MessageAttributeValue = z.infer<typeof MessageAttributeValueSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const EndpointDisabledExceptionSchema = z.any()

export type EndpointDisabledException = z.infer<typeof EndpointDisabledExceptionSchema>

export const PlatformApplicationDisabledExceptionSchema = z.any()

export type PlatformApplicationDisabledException = z.infer<
  typeof PlatformApplicationDisabledExceptionSchema
>

export const KMSDisabledExceptionSchema = z.any()

export type KMSDisabledException = z.infer<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = z.any()

export type KMSInvalidStateException = z.infer<typeof KMSInvalidStateExceptionSchema>

export const KMSNotFoundExceptionSchema = z.any()

export type KMSNotFoundException = z.infer<typeof KMSNotFoundExceptionSchema>

export const KMSOptInRequiredSchema = z.any()

export type KMSOptInRequired = z.infer<typeof KMSOptInRequiredSchema>

export const KMSThrottlingExceptionSchema = z.any()

export type KMSThrottlingException = z.infer<typeof KMSThrottlingExceptionSchema>

export const KMSAccessDeniedExceptionSchema = z.any()

export type KMSAccessDeniedException = z.infer<typeof KMSAccessDeniedExceptionSchema>

export const PublishBatchResultEntrySchema = z
  .object({
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The <code>Id</code> of an entry in a batch request.' }),
      )
      .exactOptional(),
    MessageId: z
      .intersection(
        MessageIdSchema,
        z.any().meta({ description: 'An identifier for the message.' }),
      )
      .exactOptional(),
    SequenceNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The large, non-consecutive number that Amazon SNS assigns to each message.</p> <p>The length of <code>SequenceNumber</code> is 128 bits. <code>SequenceNumber</code> continues to increase for a particular <code>MessageGroupId</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Encloses data related to a successful message in a batch request for topic.',
  })

export type PublishBatchResultEntry = z.infer<typeof PublishBatchResultEntrySchema>

export const PublishBatchResultEntryListSchema = z.array(PublishBatchResultEntrySchema)

export type PublishBatchResultEntryList = z.infer<typeof PublishBatchResultEntryListSchema>

export const BatchResultErrorEntrySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The <code>Id</code> of an entry in a batch request' }),
    ),
    Code: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'An error code representing why the action failed on this entry.' }),
    ),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message explaining why the action failed on this entry.' }),
      )
      .exactOptional(),
    SenderFault: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the error happened due to the caller of the batch API action.',
        }),
    ),
  })
  .meta({ description: 'Gives a detailed description of failed messages in the batch.' })

export type BatchResultErrorEntry = z.infer<typeof BatchResultErrorEntrySchema>

export const BatchResultErrorEntryListSchema = z.array(BatchResultErrorEntrySchema)

export type BatchResultErrorEntryList = z.infer<typeof BatchResultErrorEntryListSchema>

export const PublishBatchResponseSchema = z.object({
  Successful: z
    .intersection(
      PublishBatchResultEntryListSchema,
      z.any().meta({ description: 'A list of successful <code>PublishBatch</code> responses.' }),
    )
    .exactOptional(),
  Failed: z
    .intersection(
      BatchResultErrorEntryListSchema,
      z.any().meta({ description: 'A list of failed <code>PublishBatch</code> responses. ' }),
    )
    .exactOptional(),
})

export type PublishBatchResponse = z.infer<typeof PublishBatchResponseSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const SubjectSchema = z.string()

export type Subject = z.infer<typeof SubjectSchema>

export const MessageStructureSchema = z.string()

export type MessageStructure = z.infer<typeof MessageStructureSchema>

export const MessageAttributeMapSchema = z.record(z.string(), MessageAttributeValueSchema)

export type MessageAttributeMap = z.infer<typeof MessageAttributeMapSchema>

export const PublishBatchRequestEntrySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>An identifier for the message in this batch.</p> <note> <p>The <code>Ids</code> of a batch request must be unique within a request. </p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_). </p> </note>',
        }),
    ),
    Message: z.intersection(
      MessageSchema,
      z.any().meta({ description: 'The body of the message.' }),
    ),
    Subject: z
      .intersection(
        SubjectSchema,
        z.any().meta({ description: 'The subject of the batch message.' }),
      )
      .exactOptional(),
    MessageStructure: z
      .intersection(
        MessageStructureSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g. http). </p>',
          }),
      )
      .exactOptional(),
    MessageAttributes: z
      .intersection(
        MessageAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'Each message attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-message-attributes.html">Amazon SNS message attributes</a> in the Amazon SNS Developer Guide.',
          }),
      )
      .exactOptional(),
    MessageDeduplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The token used for deduplication of messages within a 5-minute minimum deduplication interval. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, subsequent messages with the same <code>MessageDeduplicationId</code> are accepted successfully but aren't delivered.</p> <ul> <li> <p>Every message must have a unique <code>MessageDeduplicationId</code>.</p> <ul> <li> <p>You may provide a <code>MessageDeduplicationId</code> explicitly.</p> </li> <li> <p>If you aren't able to provide a <code>MessageDeduplicationId</code> and you enable <code>ContentBasedDeduplication</code> for your topic, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> </li> <li> <p>If you don't provide a <code>MessageDeduplicationId</code> and the topic doesn't have <code>ContentBasedDeduplication</code> set, the action fails with an error.</p> </li> <li> <p>If the topic has a <code>ContentBasedDeduplication</code> set, your <code>MessageDeduplicationId</code> overrides the generated one. </p> </li> </ul> </li> <li> <p>When <code>ContentBasedDeduplication</code> is in effect, messages with identical content sent within the deduplication interval are treated as duplicates and only one copy of the message is delivered.</p> </li> <li> <p>If you send one message with <code>ContentBasedDeduplication</code> enabled, and then another message with a <code>MessageDeduplicationId</code> that is the same as the one generated for the first <code>MessageDeduplicationId</code>, the two messages are treated as duplicates and only one copy of the message is delivered. </p> </li> </ul> <note> <p>The <code>MessageDeduplicationId</code> is available to the consumer of the message (this can be useful for troubleshooting delivery issues).</p> <p>If a message is sent successfully but the acknowledgement is lost and the message is resent with the same <code>MessageDeduplicationId</code> after the deduplication interval, Amazon SNS can't detect duplicate messages. </p> <p>Amazon SNS continues to keep track of the message deduplication ID even after the message is received and deleted. </p> </note> <p>The length of <code>MessageDeduplicationId</code> is 128 characters.</p> <p> <code>MessageDeduplicationId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p>",
          }),
      )
      .exactOptional(),
    MessageGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>This parameter applies only to FIFO (first-in-first-out) topics.</p> <p>The tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). To interleave multiple ordered streams within a single topic, use <code>MessageGroupId</code> values (for example, session data for multiple users). In this scenario, multiple consumers can process the topic, but the session data of each user is processed in a FIFO fashion. </p> <p>You must associate a non-empty <code>MessageGroupId</code> with a message. If you don't provide a <code>MessageGroupId</code>, the action fails. </p> <p>The length of <code>MessageGroupId</code> is 128 characters.</p> <p> <code>MessageGroupId</code> can contain alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <important> <p> <code>MessageGroupId</code> is required for FIFO topics. You can't use it for standard topics. </p> </important>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the details of a single Amazon SNS message along with an <code>Id</code> that identifies a message within the batch. ',
  })

export type PublishBatchRequestEntry = z.infer<typeof PublishBatchRequestEntrySchema>

export const BatchEntryIdsNotDistinctExceptionSchema = z.any()

export type BatchEntryIdsNotDistinctException = z.infer<
  typeof BatchEntryIdsNotDistinctExceptionSchema
>

export const BatchRequestTooLongExceptionSchema = z.any()

export type BatchRequestTooLongException = z.infer<typeof BatchRequestTooLongExceptionSchema>

export const EmptyBatchRequestExceptionSchema = z.any()

export type EmptyBatchRequestException = z.infer<typeof EmptyBatchRequestExceptionSchema>

export const InvalidBatchEntryIdExceptionSchema = z.any()

export type InvalidBatchEntryIdException = z.infer<typeof InvalidBatchEntryIdExceptionSchema>

export const TooManyEntriesInBatchRequestExceptionSchema = z.any()

export type TooManyEntriesInBatchRequestException = z.infer<
  typeof TooManyEntriesInBatchRequestExceptionSchema
>

export const SetSMSAttributesResponseSchema = z
  .object({})
  .meta({ description: 'The response for the SetSMSAttributes action.' })

export type SetSMSAttributesResponse = z.infer<typeof SetSMSAttributesResponseSchema>

export const SubscribeResponseSchema = z
  .object({
    SubscriptionArn: z
      .intersection(
        SubscriptionARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the subscription if it is confirmed, or the string "pending confirmation" if the subscription requires confirmation. However, if the API request parameter <code>ReturnSubscriptionArn</code> is true, then the value is always the subscription ARN, even if the subscription requires confirmation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for Subscribe action.' })

export type SubscribeResponse = z.infer<typeof SubscribeResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const VerifySMSSandboxPhoneNumberResultSchema = z
  .object({})
  .meta({ description: "The destination phone number's verification status." })

export type VerifySMSSandboxPhoneNumberResult = z.infer<
  typeof VerifySMSSandboxPhoneNumberResultSchema
>

export const VerificationExceptionSchema = z.any()

export type VerificationException = z.infer<typeof VerificationExceptionSchema>

export const ActionsListSchema = z.array(ActionSchema)

export type ActionsList = z.infer<typeof ActionsListSchema>

export const LabelSchema = z.string()

export type Label = z.infer<typeof LabelSchema>

export const DelegatesListSchema = z.array(DelegateSchema)

export type DelegatesList = z.infer<typeof DelegatesListSchema>

export const AddPermissionInputSchema = z.object({
  TopicArn: z.intersection(
    TopicARNSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the topic whose access control policy you wish to modify.',
      }),
  ),
  Label: z.intersection(
    LabelSchema,
    z.any().meta({ description: 'A unique identifier for the new policy statement.' }),
  ),
  AWSAccountId: z.intersection(
    DelegatesListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account IDs of the users (principals) who will be given access to the specified actions. The users must have Amazon Web Services account, but do not need to be signed up for this service.',
      }),
  ),
  ActionName: z.intersection(
    ActionsListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The action you want to allow for the specified principal(s).</p> <p>Valid values: Any Amazon SNS action name, for example <code>Publish</code>.</p>',
      }),
  ),
})

export type AddPermissionInput = z.infer<typeof AddPermissionInputSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const CheckIfPhoneNumberIsOptedOutInputSchema = z
  .object({
    phoneNumber: z.intersection(
      PhoneNumberSchema,
      z
        .any()
        .meta({ description: 'The phone number for which you want to check the opt out status.' }),
    ),
  })
  .meta({ description: 'The input for the <code>CheckIfPhoneNumberIsOptedOut</code> action.' })

export type CheckIfPhoneNumberIsOptedOutInput = z.infer<
  typeof CheckIfPhoneNumberIsOptedOutInputSchema
>

export const TokenSchema = z.string()

export type Token = z.infer<typeof TokenSchema>

export const AuthenticateOnUnsubscribeSchema = z.string()

export type AuthenticateOnUnsubscribe = z.infer<typeof AuthenticateOnUnsubscribeSchema>

export const ConfirmSubscriptionInputSchema = z
  .object({
    TopicArn: z.intersection(
      TopicARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the topic for which you wish to confirm a subscription.',
        }),
    ),
    Token: z.intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'Short-lived token sent to an endpoint during the <code>Subscribe</code> action.',
        }),
    ),
    AuthenticateOnUnsubscribe: z
      .intersection(
        AuthenticateOnUnsubscribeSchema,
        z
          .any()
          .meta({
            description:
              'Disallows unauthenticated unsubscribes of the subscription. If the value of this parameter is <code>true</code> and the request has an Amazon Web Services signature, then only the topic owner and the subscription owner can unsubscribe the endpoint. The unsubscribe action requires Amazon Web Services authentication. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for ConfirmSubscription action.' })

export type ConfirmSubscriptionInput = z.infer<typeof ConfirmSubscriptionInputSchema>

export const CreatePlatformApplicationInputSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Application names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, hyphens, and periods, and must be between 1 and 256 characters long.',
        }),
    ),
    Platform: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The following platforms are supported: ADM (Amazon Device Messaging), APNS (Apple Push Notification Service), APNS_SANDBOX, and GCM (Firebase Cloud Messaging).',
        }),
    ),
    Attributes: z.intersection(
      MapStringToStringSchema,
      z
        .any()
        .meta({
          description:
            'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetPlatformApplicationAttributes.html">SetPlatformApplicationAttributes</a>.',
        }),
    ),
  })
  .meta({ description: 'Input for CreatePlatformApplication action.' })

export type CreatePlatformApplicationInput = z.infer<typeof CreatePlatformApplicationInputSchema>

export const CreatePlatformEndpointInputSchema = z
  .object({
    PlatformApplicationArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'PlatformApplicationArn returned from CreatePlatformApplication is used to create a an endpoint.',
        }),
    ),
    Token: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique identifier created by the notification service for an app on a device. The specific name for Token will vary, depending on which notification service is being used. For example, when using APNS as the notification service, you need the device token. Alternatively, when using GCM (Firebase Cloud Messaging) or ADM, the device token equivalent is called the registration ID.',
        }),
    ),
    CustomUserData: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        MapStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'For a list of attributes, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetEndpointAttributes.html">SetEndpointAttributes</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for CreatePlatformEndpoint action.' })

export type CreatePlatformEndpointInput = z.infer<typeof CreatePlatformEndpointInputSchema>

export const LanguageCodeStringSchema = z
  .enum([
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
  ])
  .meta({ description: 'Supported language code for sending OTP message' })

export type LanguageCodeString = z.infer<typeof LanguageCodeStringSchema>

export const CreateSMSSandboxPhoneNumberInputSchema = z.object({
  PhoneNumber: z.intersection(
    PhoneNumberStringSchema,
    z
      .any()
      .meta({
        description:
          'The destination phone number to verify. On verification, Amazon SNS adds this phone number to the list of verified phone numbers that you can send SMS messages to.',
      }),
  ),
  LanguageCode: z
    .intersection(
      LanguageCodeStringSchema,
      z
        .any()
        .meta({
          description:
            'The language to use for sending the OTP. The default value is <code>en-US</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateSMSSandboxPhoneNumberInput = z.infer<
  typeof CreateSMSSandboxPhoneNumberInputSchema
>

export const TopicNameSchema = z.string()

export type TopicName = z.infer<typeof TopicNameSchema>

export const CreateTopicInputSchema = z
  .object({
    Name: z.intersection(
      TopicNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the topic you want to create.</p> <p>Constraints: Topic names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 256 characters long.</p> <p>For a FIFO (first-in-first-out) topic, the name must end with the <code>.fifo</code> suffix. </p>',
        }),
    ),
    Attributes: z
      .intersection(
        TopicAttributesMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>CreateTopic</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>FifoTopic</code> – Set to true to create a FIFO topic.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> </ul> <p>The following attributes apply only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>FifoTopic</code> – When this is set to <code>true</code>, a FIFO topic is created.</p> </li> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of tags to add to a new topic.</p> <note> <p>To be able to tag a topic on creation, you must have the <code>sns:CreateTopic</code> and <code>sns:TagResource</code> permissions.</p> </note>',
          }),
      )
      .exactOptional(),
    DataProtectionPolicy: z
      .intersection(
        AttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The body of the policy document you want to use for this topic.</p> <p>You can only add one policy per topic.</p> <p>The policy must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for CreateTopic action.' })

export type CreateTopicInput = z.infer<typeof CreateTopicInputSchema>

export const DeleteEndpointInputSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'EndpointArn of endpoint to delete.' }),
    ),
  })
  .meta({ description: 'Input for DeleteEndpoint action.' })

export type DeleteEndpointInput = z.infer<typeof DeleteEndpointInputSchema>

export const DeletePlatformApplicationInputSchema = z
  .object({
    PlatformApplicationArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'PlatformApplicationArn of platform application object to delete.' }),
    ),
  })
  .meta({ description: 'Input for DeletePlatformApplication action.' })

export type DeletePlatformApplicationInput = z.infer<typeof DeletePlatformApplicationInputSchema>

export const DeleteSMSSandboxPhoneNumberInputSchema = z.object({
  PhoneNumber: z.intersection(
    PhoneNumberStringSchema,
    z.any().meta({ description: 'The destination phone number to delete.' }),
  ),
})

export type DeleteSMSSandboxPhoneNumberInput = z.infer<
  typeof DeleteSMSSandboxPhoneNumberInputSchema
>

export const DeleteTopicInputSchema = z.object({
  TopicArn: z.intersection(
    TopicARNSchema,
    z.any().meta({ description: 'The ARN of the topic you want to delete.' }),
  ),
})

export type DeleteTopicInput = z.infer<typeof DeleteTopicInputSchema>

export const GetDataProtectionPolicyInputSchema = z.object({
  ResourceArn: z.intersection(
    TopicARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to get.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
      }),
  ),
})

export type GetDataProtectionPolicyInput = z.infer<typeof GetDataProtectionPolicyInputSchema>

export const GetEndpointAttributesInputSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'EndpointArn for GetEndpointAttributes input.' }),
    ),
  })
  .meta({ description: 'Input for GetEndpointAttributes action.' })

export type GetEndpointAttributesInput = z.infer<typeof GetEndpointAttributesInputSchema>

export const GetPlatformApplicationAttributesInputSchema = z
  .object({
    PlatformApplicationArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'PlatformApplicationArn for GetPlatformApplicationAttributesInput.' }),
    ),
  })
  .meta({ description: 'Input for GetPlatformApplicationAttributes action.' })

export type GetPlatformApplicationAttributesInput = z.infer<
  typeof GetPlatformApplicationAttributesInputSchema
>

export const ListStringSchema = z.array(StringSchema)

export type ListString = z.infer<typeof ListStringSchema>

export const GetSMSAttributesInputSchema = z
  .object({
    attributes: z
      .intersection(
        ListStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the individual attribute names, such as <code>MonthlySpendLimit</code>, for which you want values.</p> <p>For all attribute names, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_SetSMSAttributes.html">SetSMSAttributes</a>.</p> <p>If you don\'t use this parameter, Amazon SNS returns all SMS attributes.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <code>GetSMSAttributes</code> request.' })

export type GetSMSAttributesInput = z.infer<typeof GetSMSAttributesInputSchema>

export const GetSMSSandboxAccountStatusInputSchema = z.object({})

export type GetSMSSandboxAccountStatusInput = z.infer<typeof GetSMSSandboxAccountStatusInputSchema>

export const GetSubscriptionAttributesInputSchema = z
  .object({
    SubscriptionArn: z.intersection(
      SubscriptionARNSchema,
      z
        .any()
        .meta({ description: 'The ARN of the subscription whose properties you want to get.' }),
    ),
  })
  .meta({ description: 'Input for GetSubscriptionAttributes.' })

export type GetSubscriptionAttributesInput = z.infer<typeof GetSubscriptionAttributesInputSchema>

export const GetTopicAttributesInputSchema = z
  .object({
    TopicArn: z.intersection(
      TopicARNSchema,
      z.any().meta({ description: 'The ARN of the topic whose properties you want to get.' }),
    ),
  })
  .meta({ description: 'Input for GetTopicAttributes action.' })

export type GetTopicAttributesInput = z.infer<typeof GetTopicAttributesInputSchema>

export const ListEndpointsByPlatformApplicationInputSchema = z
  .object({
    PlatformApplicationArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'PlatformApplicationArn for ListEndpointsByPlatformApplicationInput action.',
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'NextToken string is used when calling ListEndpointsByPlatformApplication action to retrieve additional records that are available after the first page results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for ListEndpointsByPlatformApplication action.' })

export type ListEndpointsByPlatformApplicationInput = z.infer<
  typeof ListEndpointsByPlatformApplicationInputSchema
>

export const MaxItemsListOriginationNumbersSchema = z.int().min(1).max(30)

export type MaxItemsListOriginationNumbers = z.infer<typeof MaxItemsListOriginationNumbersSchema>

export const ListOriginationNumbersRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Token that the previous <code>ListOriginationNumbers</code> request returns.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxItemsListOriginationNumbersSchema,
      z.any().meta({ description: 'The maximum number of origination numbers to return.' }),
    )
    .exactOptional(),
})

export type ListOriginationNumbersRequest = z.infer<typeof ListOriginationNumbersRequestSchema>

export const ListPhoneNumbersOptedOutInputSchema = z
  .object({
    nextToken: z
      .intersection(
        String2Schema,
        z
          .any()
          .meta({
            description:
              'A <code>NextToken</code> string is used when you call the <code>ListPhoneNumbersOptedOut</code> action to retrieve additional records that are available after the first page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <code>ListPhoneNumbersOptedOut</code> action.' })

export type ListPhoneNumbersOptedOutInput = z.infer<typeof ListPhoneNumbersOptedOutInputSchema>

export const ListPlatformApplicationsInputSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'NextToken string is used when calling ListPlatformApplications action to retrieve additional records that are available after the first page results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for ListPlatformApplications action.' })

export type ListPlatformApplicationsInput = z.infer<typeof ListPlatformApplicationsInputSchema>

export const MaxItemsSchema = z.int().min(1).max(100)

export type MaxItems = z.infer<typeof MaxItemsSchema>

export const ListSMSSandboxPhoneNumbersInputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Token that the previous <code>ListSMSSandboxPhoneNumbersInput</code> request returns.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxItemsSchema,
      z.any().meta({ description: 'The maximum number of phone numbers to return.' }),
    )
    .exactOptional(),
})

export type ListSMSSandboxPhoneNumbersInput = z.infer<typeof ListSMSSandboxPhoneNumbersInputSchema>

export const ListSubscriptionsByTopicInputSchema = z
  .object({
    TopicArn: z.intersection(
      TopicARNSchema,
      z
        .any()
        .meta({ description: 'The ARN of the topic for which you wish to find subscriptions.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Token returned by the previous <code>ListSubscriptionsByTopic</code> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for ListSubscriptionsByTopic action.' })

export type ListSubscriptionsByTopicInput = z.infer<typeof ListSubscriptionsByTopicInputSchema>

export const ListSubscriptionsInputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description: 'Token returned by the previous <code>ListSubscriptions</code> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for ListSubscriptions action.' })

export type ListSubscriptionsInput = z.infer<typeof ListSubscriptionsInputSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the topic for which to list tags.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTopicsInputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'Token returned by the previous <code>ListTopics</code> request.' }),
    )
    .exactOptional(),
})

export type ListTopicsInput = z.infer<typeof ListTopicsInputSchema>

export const OTPCodeSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(5)
  .max(8)
  .meta({
    description:
      'String of Origination/Destination address including phone numbers and email addresses',
  })

export type OTPCode = z.infer<typeof OTPCodeSchema>

export const OptInPhoneNumberInputSchema = z
  .object({
    phoneNumber: z.intersection(
      PhoneNumberSchema,
      z.any().meta({ description: 'The phone number to opt in. Use E.164 format.' }),
    ),
  })
  .meta({ description: 'Input for the OptInPhoneNumber action.' })

export type OptInPhoneNumberInput = z.infer<typeof OptInPhoneNumberInputSchema>

export const PublishBatchRequestEntryListSchema = z.array(PublishBatchRequestEntrySchema)

export type PublishBatchRequestEntryList = z.infer<typeof PublishBatchRequestEntryListSchema>

export const PublishBatchInputSchema = z.object({
  TopicArn: z.intersection(
    TopicARNSchema,
    z
      .any()
      .meta({
        description: 'The Amazon resource name (ARN) of the topic you want to batch publish to.',
      }),
  ),
  PublishBatchRequestEntries: z.intersection(
    PublishBatchRequestEntryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of <code>PublishBatch</code> request entries to be sent to the SNS topic.',
      }),
  ),
})

export type PublishBatchInput = z.infer<typeof PublishBatchInputSchema>

export const PublishInputSchema = z
  .object({
    TopicArn: z
      .intersection(
        TopicARNSchema,
        z
          .any()
          .meta({
            description:
              "<p>The topic you want to publish to.</p> <p>If you don't specify a value for the <code>TopicArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TargetArn</code> parameters.</p>",
          }),
      )
      .exactOptional(),
    TargetArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "If you don't specify a value for the <code>TargetArn</code> parameter, you must specify a value for the <code>PhoneNumber</code> or <code>TopicArn</code> parameters.",
          }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The phone number to which you want to deliver an SMS message. Use E.164 format.</p> <p>If you don't specify a value for the <code>PhoneNumber</code> parameter, you must specify a value for the <code>TargetArn</code> or <code>TopicArn</code> parameters.</p>",
          }),
      )
      .exactOptional(),
    Message: z.intersection(
      MessageSchema,
      z
        .any()
        .meta({
          description:
            '<p>The message you want to send.</p> <p>If you are publishing to a topic and you want to send the same message to all transport protocols, include the text of the message as a String value. If you want to send different messages for each transport protocol, set the value of the <code>MessageStructure</code> parameter to <code>json</code> and use a JSON object for the <code>Message</code> parameter. </p> <p/> <p>Constraints:</p> <ul> <li> <p>With the exception of SMS, messages must be UTF-8 encoded strings and at most 256 KB in size (262,144 bytes, not 262,144 characters).</p> </li> <li> <p>For SMS, each message can contain up to 140 characters. This character limit depends on the encoding schema. For example, an SMS message can contain 160 GSM characters, 140 ASCII characters, or 70 UCS-2 characters.</p> <p>If you publish a message that exceeds this size limit, Amazon SNS sends the message as multiple messages, each fitting within the size limit. Messages aren\'t truncated mid-word but are cut off at whole-word boundaries.</p> <p>The total size limit for a single SMS <code>Publish</code> action is 1,600 characters.</p> </li> </ul> <p>JSON-specific constraints:</p> <ul> <li> <p>Keys in the JSON object that correspond to supported transport protocols must have simple JSON string values.</p> </li> <li> <p>The values will be parsed (unescaped) before they are used in outgoing messages.</p> </li> <li> <p>Outbound notifications are JSON encoded (meaning that the characters will be reescaped for sending).</p> </li> <li> <p>Values have a minimum length of 0 (the empty string, "", is allowed).</p> </li> <li> <p>Values have a maximum length bounded by the overall message size (so, including multiple protocols may limit message sizes).</p> </li> <li> <p>Non-string values will cause the key to be ignored.</p> </li> <li> <p>Keys that do not correspond to supported transport protocols are ignored.</p> </li> <li> <p>Duplicate keys are not allowed.</p> </li> <li> <p>Failure to parse or validate any key or value in the message will cause the <code>Publish</code> call to return an error (no partial delivery).</p> </li> </ul>',
        }),
    ),
    Subject: z
      .intersection(
        SubjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Optional parameter to be used as the "Subject" line when the message is delivered to email endpoints. This field will also be included, if present, in the standard JSON messages delivered to other endpoints.</p> <p>Constraints: Subjects must be ASCII text that begins with a letter, number, or punctuation mark; must not include line breaks or control characters; and must be less than 100 characters long.</p>',
          }),
      )
      .exactOptional(),
    MessageStructure: z
      .intersection(
        MessageStructureSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set <code>MessageStructure</code> to <code>json</code> if you want to send a different message for each protocol. For example, using one publish action, you can send a short message to your SMS subscribers and a longer message to your email subscribers. If you set <code>MessageStructure</code> to <code>json</code>, the value of the <code>Message</code> parameter must: </p> <ul> <li> <p>be a syntactically valid JSON object; and</p> </li> <li> <p>contain at least a top-level JSON key of "default" with a value that is a string.</p> </li> </ul> <p>You can define other top-level keys that define the message you want to send to a specific transport protocol (e.g., "http").</p> <p>Valid value: <code>json</code> </p>',
          }),
      )
      .exactOptional(),
    MessageAttributes: z
      .intersection(
        MessageAttributeMapSchema,
        z.any().meta({ description: 'Message attributes for Publish action.' }),
      )
      .exactOptional(),
    MessageDeduplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageDeduplicationId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>Every message must have a unique <code>MessageDeduplicationId</code>, which is a token used for deduplication of sent messages. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, any message sent with the same <code>MessageDeduplicationId</code> during the 5-minute deduplication interval is treated as a duplicate. </p> <p>If the topic has <code>ContentBasedDeduplication</code> set, the system generates a <code>MessageDeduplicationId</code> based on the contents of the message. Your <code>MessageDeduplicationId</code> overrides the generated one.</p>',
          }),
      )
      .exactOptional(),
    MessageGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter applies only to FIFO (first-in-first-out) topics. The <code>MessageGroupId</code> can contain up to 128 alphanumeric characters <code>(a-z, A-Z, 0-9)</code> and punctuation <code>(!"#$%&amp;\'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>The <code>MessageGroupId</code> is a tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). Every message must include a <code>MessageGroupId</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for Publish action.' })

export type PublishInput = z.infer<typeof PublishInputSchema>

export const PutDataProtectionPolicyInputSchema = z.object({
  ResourceArn: z.intersection(
    TopicARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the topic whose <code>DataProtectionPolicy</code> you want to add or update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the Amazon Web Services General Reference.</p>',
      }),
  ),
  DataProtectionPolicy: z.intersection(
    AttributeValueSchema,
    z
      .any()
      .meta({
        description:
          "<p>The JSON serialization of the topic's <code>DataProtectionPolicy</code>.</p> <p>The <code>DataProtectionPolicy</code> must be in JSON string format.</p> <p>Length Constraints: Maximum length of 30,720.</p>",
      }),
  ),
})

export type PutDataProtectionPolicyInput = z.infer<typeof PutDataProtectionPolicyInputSchema>

export const RemovePermissionInputSchema = z
  .object({
    TopicArn: z.intersection(
      TopicARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the topic whose access control policy you wish to modify.',
        }),
    ),
    Label: z.intersection(
      LabelSchema,
      z.any().meta({ description: 'The unique label of the statement you want to remove.' }),
    ),
  })
  .meta({ description: 'Input for RemovePermission action.' })

export type RemovePermissionInput = z.infer<typeof RemovePermissionInputSchema>

export const SetEndpointAttributesInputSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'EndpointArn used for SetEndpointAttributes action.' }),
    ),
    Attributes: z.intersection(
      MapStringToStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of the endpoint attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>CustomUserData</code> – arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p> </li> <li> <p> <code>Enabled</code> – flag that enables/disables delivery to the endpoint. Amazon SNS will set this to false when a notification service indicates to Amazon SNS that the endpoint is invalid. Users can set it back to true, typically after updating Token.</p> </li> <li> <p> <code>Token</code> – device token, also referred to as a registration id, for an app and mobile device. This is returned from the notification service when an app and mobile device are registered with the notification service.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Input for SetEndpointAttributes action.' })

export type SetEndpointAttributesInput = z.infer<typeof SetEndpointAttributesInputSchema>

export const SetPlatformApplicationAttributesInputSchema = z
  .object({
    PlatformApplicationArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'PlatformApplicationArn for SetPlatformApplicationAttributes action.',
        }),
    ),
    Attributes: z.intersection(
      MapStringToStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A map of the platform application attributes. Attributes in this map include the following:</p> <ul> <li> <p> <code>PlatformCredential</code> – The credential received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformCredential</code>is client secret.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformCredential</code> is private key.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformCredential</code> is signing key.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), <code>PlatformCredential</code> is API key. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>PlatformPrincipal</code> – The principal received from the notification service.</p> <ul> <li> <p>For ADM, <code>PlatformPrincipal</code>is client id.</p> </li> <li> <p>For Apple Services using certificate credentials, <code>PlatformPrincipal</code> is SSL certificate.</p> </li> <li> <p>For Apple Services using token credentials, <code>PlatformPrincipal</code> is signing key ID.</p> </li> <li> <p>For GCM (Firebase Cloud Messaging), there is no <code>PlatformPrincipal</code>. </p> </li> </ul> </li> </ul> <ul> <li> <p> <code>EventEndpointCreated</code> – Topic ARN to which <code>EndpointCreated</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointDeleted</code> – Topic ARN to which <code>EndpointDeleted</code> event notifications are sent.</p> </li> <li> <p> <code>EventEndpointUpdated</code> – Topic ARN to which <code>EndpointUpdate</code> event notifications are sent.</p> </li> <li> <p> <code>EventDeliveryFailure</code> – Topic ARN to which <code>DeliveryFailure</code> event notifications are sent upon Direct Publish delivery failure (permanent) to one of the application's endpoints.</p> </li> <li> <p> <code>SuccessFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>FailureFeedbackRoleArn</code> – IAM role ARN used to give Amazon SNS write access to use CloudWatch Logs on your behalf.</p> </li> <li> <p> <code>SuccessFeedbackSampleRate</code> – Sample rate percentage (0-100) of successfully delivered messages.</p> </li> </ul> <p>The following attributes only apply to <code>APNs</code> token-based authentication:</p> <ul> <li> <p> <code>ApplePlatformTeamID</code> – The identifier that's assigned to your Apple developer account team.</p> </li> <li> <p> <code>ApplePlatformBundleID</code> – The bundle identifier that's assigned to your iOS app.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: 'Input for SetPlatformApplicationAttributes action.' })

export type SetPlatformApplicationAttributesInput = z.infer<
  typeof SetPlatformApplicationAttributesInputSchema
>

export const SetSMSAttributesInputSchema = z
  .object({
    attributes: z.intersection(
      MapStringToStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The default settings for sending SMS messages from your Amazon Web Services account. You can set values for the following attribute names:</p> <p> <code>MonthlySpendLimit</code> – The maximum amount in USD that you are willing to spend each month to send SMS messages. When Amazon SNS determines that sending an SMS message would incur a cost that exceeds this limit, it stops sending SMS messages within minutes.</p> <important> <p>Amazon SNS stops sending SMS messages within minutes of the limit being crossed. During that interval, if you continue to send SMS messages, you will incur costs that exceed your limit.</p> </important> <p>By default, the spend limit is set to the maximum allowed by Amazon SNS. If you want to raise the limit, submit an <a href="https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-sns">SNS Limit Increase case</a>. For <b>New limit value</b>, enter your desired monthly spend limit. In the <b>Use Case Description</b> field, explain that you are requesting an SMS monthly spend limit increase.</p> <p> <code>DeliveryStatusIAMRole</code> – The ARN of the IAM role that allows Amazon SNS to write logs about SMS deliveries in CloudWatch Logs. For each SMS message that you send, Amazon SNS writes a log that includes the message price, the success or failure status, the reason for failure (if the message failed), the message dwell time, and other information.</p> <p> <code>DeliveryStatusSuccessSamplingRate</code> – The percentage of successful SMS deliveries for which Amazon SNS will write logs in CloudWatch Logs. The value can be an integer from 0 - 100. For example, to write logs only for failed deliveries, set this value to <code>0</code>. To write logs for 10% of your successful deliveries, set it to <code>10</code>.</p> <p> <code>DefaultSenderID</code> – A string, such as your business brand, that is displayed as the sender on the receiving device. Support for sender IDs varies by country. The sender ID can be 1 - 11 alphanumeric characters, and it must contain at least one letter.</p> <p> <code>DefaultSMSType</code> – The type of SMS message that you will send by default. You can assign the following values:</p> <ul> <li> <p> <code>Promotional</code> – (Default) Noncritical messages, such as marketing messages. Amazon SNS optimizes the message delivery to incur the lowest cost.</p> </li> <li> <p> <code>Transactional</code> – Critical messages that support customer transactions, such as one-time passcodes for multi-factor authentication. Amazon SNS optimizes the message delivery to achieve the highest reliability.</p> </li> </ul> <p> <code>UsageReportS3Bucket</code> – The name of the Amazon S3 bucket to receive daily SMS usage reports from Amazon SNS. Each day, Amazon SNS will deliver a usage report as a CSV file to the bucket. The report includes the following information for each SMS message that was successfully delivered by your Amazon Web Services account:</p> <ul> <li> <p>Time that the message was published (in UTC)</p> </li> <li> <p>Message ID</p> </li> <li> <p>Destination phone number</p> </li> <li> <p>Message type</p> </li> <li> <p>Delivery status</p> </li> <li> <p>Message price (in USD)</p> </li> <li> <p>Part number (a message is split into multiple parts if it is too long for a single message)</p> </li> <li> <p>Total number of parts</p> </li> </ul> <p>To receive the report, the bucket must have a policy that allows the Amazon SNS service principal to perform the <code>s3:PutObject</code> and <code>s3:GetBucketLocation</code> actions.</p> <p>For an example bucket policy and usage report, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_stats.html">Monitoring SMS Activity</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({ description: 'The input for the SetSMSAttributes action.' })

export type SetSMSAttributesInput = z.infer<typeof SetSMSAttributesInputSchema>

export const AttributeNameSchema = z.string()

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const SetSubscriptionAttributesInputSchema = z
  .object({
    SubscriptionArn: z.intersection(
      SubscriptionARNSchema,
      z.any().meta({ description: 'The ARN of the subscription to modify.' }),
    ),
    AttributeName: z.intersection(
      AttributeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that this action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
        }),
    ),
    AttributeValue: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The new value for the attribute in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for SetSubscriptionAttributes action.' })

export type SetSubscriptionAttributesInput = z.infer<typeof SetSubscriptionAttributesInputSchema>

export const SetTopicAttributesInputSchema = z
  .object({
    TopicArn: z.intersection(
      TopicARNSchema,
      z.any().meta({ description: 'The ARN of the topic to modify.' }),
    ),
    AttributeName: z.intersection(
      AttributeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>SetTopicAttributes</code> action uses:</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to a platform application endpoint.</p> </li> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>DisplayName</code> – The display name to use for a topic with SMS subscriptions.</p> </li> <li> <p> <code>Policy</code> – The policy that defines who can access your topic. By default, only the topic owner can publish or subscribe to the topic.</p> </li> <li> <p> <code>TracingConfig</code> – Tracing mode of an Amazon SNS topic. By default <code>TracingConfig</code> is set to <code>PassThrough</code>, and the topic passes through the tracing header it receives from an Amazon SNS publisher to its subscriptions. If set to <code>Active</code>, Amazon SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true. This is only supported on standard topics.</p> </li> <li> <p>HTTP</p> <ul> <li> <p> <code>HTTPSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint. </p> </li> <li> <p> <code>HTTPSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> <li> <p> <code>HTTPFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an HTTP endpoint.</p> </li> </ul> </li> <li> <p>Amazon Kinesis Data Firehose</p> <ul> <li> <p> <code>FirehoseSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint.</p> </li> <li> <p> <code>FirehoseFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Kinesis Data Firehose endpoint. </p> </li> </ul> </li> <li> <p>Lambda</p> <ul> <li> <p> <code>LambdaSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Lambda endpoint.</p> </li> <li> <p> <code>LambdaFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Lambda endpoint. </p> </li> </ul> </li> <li> <p>Platform application endpoint</p> <ul> <li> <p> <code>ApplicationSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> <li> <p> <code>ApplicationFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon Web Services application endpoint.</p> </li> </ul> <note> <p>In addition to being able to configure topic attributes for message delivery status of notification messages sent to Amazon SNS application endpoints, you can also configure application attributes for the delivery status of push notification messages sent to push notification services.</p> <p>For example, For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. </p> </note> </li> <li> <p>Amazon SQS</p> <ul> <li> <p> <code>SQSSuccessFeedbackRoleArn</code> – Indicates successful message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSSuccessFeedbackSampleRate</code> – Indicates percentage of successful messages to sample for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> <li> <p> <code>SQSFailureFeedbackRoleArn</code> – Indicates failed message delivery status for an Amazon SNS topic that is subscribed to an Amazon SQS endpoint. </p> </li> </ul> </li> </ul> <note> <p>The &lt;ENDPOINT&gt;SuccessFeedbackRoleArn and &lt;ENDPOINT&gt;FailureFeedbackRoleArn attributes are used to give Amazon SNS write access to use CloudWatch Logs on your behalf. The &lt;ENDPOINT&gt;SuccessFeedbackSampleRate attribute is for specifying the sample rate percentage (0-100) of successfully delivered messages. After you configure the &lt;ENDPOINT&gt;FailureFeedbackRoleArn attribute, then all failed message deliveries generate CloudWatch Logs. </p> </note> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html">server-side-encryption</a>:</p> <ul> <li> <p> <code>KmsMasterKeyId</code> – The ID of an Amazon Web Services managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms">Key Terms</a>. For more examples, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">KeyId</a> in the <i>Key Management Service API Reference</i>. </p> </li> <li> <p> <code>SignatureVersion</code> – The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, <code>SignatureVersion</code> is set to <code>1</code>.</p> </li> </ul> <p>The following attribute applies only to <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html">FIFO topics</a>:</p> <ul> <li> <p> <code>ContentBasedDeduplication</code> – Enables content-based deduplication for FIFO topics.</p> <ul> <li> <p>By default, <code>ContentBasedDeduplication</code> is set to <code>false</code>. If you create a FIFO topic and this attribute is <code>false</code>, you must specify a value for the <code>MessageDeduplicationId</code> parameter for the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a> action. </p> </li> <li> <p>When you set <code>ContentBasedDeduplication</code> to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message).</p> <p>(Optional) To override the generated value, you can specify a value for the <code>MessageDeduplicationId</code> parameter for the <code>Publish</code> action.</p> </li> </ul> </li> </ul>',
        }),
    ),
    AttributeValue: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The new value for the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for SetTopicAttributes action.' })

export type SetTopicAttributesInput = z.infer<typeof SetTopicAttributesInputSchema>

export const SubscribeInputSchema = z
  .object({
    TopicArn: z.intersection(
      TopicARNSchema,
      z.any().meta({ description: 'The ARN of the topic you want to subscribe to.' }),
    ),
    Protocol: z.intersection(
      ProtocolSchema,
      z
        .any()
        .meta({
          description:
            '<p>The protocol that you want to use. Supported protocols include:</p> <ul> <li> <p> <code>http</code> – delivery of JSON-encoded message via HTTP POST</p> </li> <li> <p> <code>https</code> – delivery of JSON-encoded message via HTTPS POST</p> </li> <li> <p> <code>email</code> – delivery of message via SMTP</p> </li> <li> <p> <code>email-json</code> – delivery of JSON-encoded message via SMTP</p> </li> <li> <p> <code>sms</code> – delivery of message via SMS</p> </li> <li> <p> <code>sqs</code> – delivery of JSON-encoded message to an Amazon SQS queue</p> </li> <li> <p> <code>application</code> – delivery of JSON-encoded message to an EndpointArn for a mobile app and device</p> </li> <li> <p> <code>lambda</code> – delivery of JSON-encoded message to an Lambda function</p> </li> <li> <p> <code>firehose</code> – delivery of JSON-encoded message to an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
        }),
    ),
    Endpoint: z
      .intersection(
        Endpoint2Schema,
        z
          .any()
          .meta({
            description:
              '<p>The endpoint that you want to receive notifications. Endpoints vary by protocol:</p> <ul> <li> <p>For the <code>http</code> protocol, the (public) endpoint is a URL beginning with <code>http://</code>.</p> </li> <li> <p>For the <code>https</code> protocol, the (public) endpoint is a URL beginning with <code>https://</code>.</p> </li> <li> <p>For the <code>email</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>email-json</code> protocol, the endpoint is an email address.</p> </li> <li> <p>For the <code>sms</code> protocol, the endpoint is a phone number of an SMS-enabled device.</p> </li> <li> <p>For the <code>sqs</code> protocol, the endpoint is the ARN of an Amazon SQS queue.</p> </li> <li> <p>For the <code>application</code> protocol, the endpoint is the EndpointArn of a mobile app and device.</p> </li> <li> <p>For the <code>lambda</code> protocol, the endpoint is the ARN of an Lambda function.</p> </li> <li> <p>For the <code>firehose</code> protocol, the endpoint is the ARN of an Amazon Kinesis Data Firehose delivery stream.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        SubscriptionAttributesMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of attributes with their corresponding values.</p> <p>The following lists the names, descriptions, and values of the special request parameters that the <code>Subscribe</code> action uses:</p> <ul> <li> <p> <code>DeliveryPolicy</code> – The policy that defines how Amazon SNS retries failed deliveries to HTTP/S endpoints.</p> </li> <li> <p> <code>FilterPolicy</code> – The simple JSON object that lets your subscriber receive only a subset of messages, rather than receiving every message published to the topic.</p> </li> <li> <p> <code>FilterPolicyScope</code> – This attribute lets you choose the filtering scope by using one of the following string value types:</p> <ul> <li> <p> <code>MessageAttributes</code> (default) – The filter is applied on the message attributes.</p> </li> <li> <p> <code>MessageBody</code> – The filter is applied on the message body.</p> </li> </ul> </li> <li> <p> <code>RawMessageDelivery</code> – When set to <code>true</code>, enables raw message delivery to Amazon SQS or HTTP/S endpoints. This eliminates the need for the endpoints to process JSON formatting, which is otherwise created for Amazon SNS metadata.</p> </li> <li> <p> <code>RedrivePolicy</code> – When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can\'t be delivered due to client errors (for example, when the subscribed endpoint is unreachable) or server errors (for example, when the service that powers the subscribed endpoint becomes unavailable) are held in the dead-letter queue for further analysis or reprocessing.</p> </li> </ul> <p>The following attribute applies only to Amazon Kinesis Data Firehose delivery stream subscriptions:</p> <ul> <li> <p> <code>SubscriptionRoleArn</code> – The ARN of the IAM role that has the following:</p> <ul> <li> <p>Permission to write to the Kinesis Data Firehose delivery stream</p> </li> <li> <p>Amazon SNS listed as a trusted entity</p> </li> </ul> <p>Specifying a valid ARN for this attribute is required for Kinesis Data Firehose delivery stream subscriptions. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-firehose-as-subscriber.html">Fanout to Kinesis Data Firehose delivery streams</a> in the <i>Amazon SNS Developer Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReturnSubscriptionArn: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Sets whether the response from the <code>Subscribe</code> request includes the subscription ARN, even if the subscription is not yet confirmed.</p> <p>If you set this parameter to <code>true</code>, the response includes the ARN in all cases, even if the subscription is not yet confirmed. In addition to the ARN for confirmed subscriptions, the response also includes the <code>pending subscription</code> ARN value for subscriptions that aren't yet confirmed. A subscription becomes confirmed when the subscriber calls the <code>ConfirmSubscription</code> action with a confirmation token.</p> <p/> <p>The default value is <code>false</code>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for Subscribe action.' })

export type SubscribeInput = z.infer<typeof SubscribeInputSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the topic to which to add tags.' }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'The tags to be added to the specified topic. A tag consists of a required key and an optional value.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UnsubscribeInputSchema = z
  .object({
    SubscriptionArn: z.intersection(
      SubscriptionARNSchema,
      z.any().meta({ description: 'The ARN of the subscription to be deleted.' }),
    ),
  })
  .meta({ description: 'Input for Unsubscribe action.' })

export type UnsubscribeInput = z.infer<typeof UnsubscribeInputSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the topic from which to remove tags.' }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The list of tag keys to remove from the specified topic.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const VerifySMSSandboxPhoneNumberInputSchema = z.object({
  PhoneNumber: z.intersection(
    PhoneNumberStringSchema,
    z.any().meta({ description: 'The destination phone number to verify.' }),
  ),
  OneTimePassword: z.intersection(
    OTPCodeSchema,
    z
      .any()
      .meta({
        description:
          'The OTP sent to the destination number from the <code>CreateSMSSandBoxPhoneNumber</code> call.',
      }),
  ),
})

export type VerifySMSSandboxPhoneNumberInput = z.infer<
  typeof VerifySMSSandboxPhoneNumberInputSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddPermissionHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    Label: z.string(),
    AWSAccountId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(DelegateSchema),
    ),
    ActionName: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ActionSchema),
    ),
    Action: z.literal('AddPermission'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAddPermissionHandler = defineHandler({
  query: z.object({ Action: z.literal('AddPermission'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: z.object({
    phoneNumber: z.string(),
    Action: z.literal('CheckIfPhoneNumberIsOptedOut'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCheckIfPhoneNumberIsOptedOutHandler = defineHandler({
  query: z.object({
    Action: z.literal('CheckIfPhoneNumberIsOptedOut'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionConfirmSubscriptionHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    Token: z.string(),
    AuthenticateOnUnsubscribe: z.string().exactOptional(),
    Action: z.literal('ConfirmSubscription'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionConfirmSubscriptionHandler = defineHandler({
  query: z.object({ Action: z.literal('ConfirmSubscription'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreatePlatformApplicationHandler = defineHandler({
  query: z.object({
    Name: z.string(),
    Platform: z.string(),
    Attributes: z.record(z.string(), StringSchema),
    Action: z.literal('CreatePlatformApplication'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreatePlatformApplicationHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreatePlatformApplication'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreatePlatformEndpointHandler = defineHandler({
  query: z.object({
    PlatformApplicationArn: z.string(),
    Token: z.string(),
    CustomUserData: z.string().exactOptional(),
    Attributes: z.record(z.string(), StringSchema).exactOptional(),
    Action: z.literal('CreatePlatformEndpoint'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreatePlatformEndpointHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreatePlatformEndpoint'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: z.object({
    PhoneNumber: z
      .string()
      .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
      .max(20),
    LanguageCode: z
      .enum([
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
      ])
      .meta({ description: 'Supported language code for sending OTP message' })
      .exactOptional(),
    Action: z.literal('CreateSMSSandboxPhoneNumber'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateSMSSandboxPhoneNumberHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateSMSSandboxPhoneNumber'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateTopicHandler = defineHandler({
  query: z.object({
    Name: z.string(),
    Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema),
      )
      .exactOptional(),
    DataProtectionPolicy: z.string().exactOptional(),
    Action: z.literal('CreateTopic'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateTopicHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateTopic'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteEndpointHandler = defineHandler({
  query: z.object({
    EndpointArn: z.string(),
    Action: z.literal('DeleteEndpoint'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteEndpointHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteEndpoint'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeletePlatformApplicationHandler = defineHandler({
  query: z.object({
    PlatformApplicationArn: z.string(),
    Action: z.literal('DeletePlatformApplication'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeletePlatformApplicationHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeletePlatformApplication'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: z.object({
    PhoneNumber: z
      .string()
      .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
      .max(20),
    Action: z.literal('DeleteSMSSandboxPhoneNumber'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteSMSSandboxPhoneNumberHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteSMSSandboxPhoneNumber'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteTopicHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    Action: z.literal('DeleteTopic'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteTopicHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteTopic'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetDataProtectionPolicyHandler = defineHandler({
  query: z.object({
    ResourceArn: z.string(),
    Action: z.literal('GetDataProtectionPolicy'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetDataProtectionPolicyHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetDataProtectionPolicy'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetEndpointAttributesHandler = defineHandler({
  query: z.object({
    EndpointArn: z.string(),
    Action: z.literal('GetEndpointAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetEndpointAttributesHandler = defineHandler({
  query: z.object({ Action: z.literal('GetEndpointAttributes'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: z.object({
    PlatformApplicationArn: z.string(),
    Action: z.literal('GetPlatformApplicationAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetPlatformApplicationAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetPlatformApplicationAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetSMSAttributesHandler = defineHandler({
  query: z.object({
    attributes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    Action: z.literal('GetSMSAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetSMSAttributesHandler = defineHandler({
  query: z.object({ Action: z.literal('GetSMSAttributes'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetSMSSandboxAccountStatus'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetSMSSandboxAccountStatusHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetSMSSandboxAccountStatus'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetSubscriptionAttributesHandler = defineHandler({
  query: z.object({
    SubscriptionArn: z.string(),
    Action: z.literal('GetSubscriptionAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetSubscriptionAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetSubscriptionAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetTopicAttributesHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    Action: z.literal('GetTopicAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionGetTopicAttributesHandler = defineHandler({
  query: z.object({ Action: z.literal('GetTopicAttributes'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: z.object({
    PlatformApplicationArn: z.string(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListEndpointsByPlatformApplication'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListEndpointsByPlatformApplicationHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListEndpointsByPlatformApplication'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListOriginationNumbersHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30),
      )
      .exactOptional(),
    Action: z.literal('ListOriginationNumbers'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListOriginationNumbersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListOriginationNumbers'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    Action: z.literal('ListPhoneNumbersOptedOut'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListPhoneNumbersOptedOutHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    Action: z.literal('ListPhoneNumbersOptedOut'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListPlatformApplicationsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListPlatformApplications'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListPlatformApplicationsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListPlatformApplications'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    Action: z.literal('ListSMSSandboxPhoneNumbers'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListSMSSandboxPhoneNumbersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListSMSSandboxPhoneNumbers'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListSubscriptionsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListSubscriptions'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListSubscriptionsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListSubscriptions'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListSubscriptionsByTopicHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListSubscriptionsByTopic'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListSubscriptionsByTopicHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListSubscriptionsByTopic'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: z.object({
    ResourceArn: z.string().min(1).max(1011),
    Action: z.literal('ListTagsForResource'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListTopicsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListTopics'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListTopicsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListTopics'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionOptInPhoneNumberHandler = defineHandler({
  query: z.object({
    phoneNumber: z.string(),
    Action: z.literal('OptInPhoneNumber'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionOptInPhoneNumberHandler = defineHandler({
  query: z.object({ Action: z.literal('OptInPhoneNumber'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPublishHandler = defineHandler({
  query: z.object({
    TopicArn: z.string().exactOptional(),
    TargetArn: z.string().exactOptional(),
    PhoneNumber: z.string().exactOptional(),
    Message: z.string(),
    Subject: z.string().exactOptional(),
    MessageStructure: z.string().exactOptional(),
    MessageAttributes: z.record(z.string(), MessageAttributeValueSchema).exactOptional(),
    MessageDeduplicationId: z.string().exactOptional(),
    MessageGroupId: z.string().exactOptional(),
    Action: z.literal('Publish'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPublishHandler = defineHandler({
  query: z.object({ Action: z.literal('Publish'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPublishBatchHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    PublishBatchRequestEntries: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PublishBatchRequestEntrySchema),
    ),
    Action: z.literal('PublishBatch'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPublishBatchHandler = defineHandler({
  query: z.object({ Action: z.literal('PublishBatch'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionPutDataProtectionPolicyHandler = defineHandler({
  query: z.object({
    ResourceArn: z.string(),
    DataProtectionPolicy: z.string(),
    Action: z.literal('PutDataProtectionPolicy'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionPutDataProtectionPolicyHandler = defineHandler({
  query: z.object({
    Action: z.literal('PutDataProtectionPolicy'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRemovePermissionHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    Label: z.string(),
    Action: z.literal('RemovePermission'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRemovePermissionHandler = defineHandler({
  query: z.object({ Action: z.literal('RemovePermission'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetEndpointAttributesHandler = defineHandler({
  query: z.object({
    EndpointArn: z.string(),
    Attributes: z.record(z.string(), StringSchema),
    Action: z.literal('SetEndpointAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetEndpointAttributesHandler = defineHandler({
  query: z.object({ Action: z.literal('SetEndpointAttributes'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: z.object({
    PlatformApplicationArn: z.string(),
    Attributes: z.record(z.string(), StringSchema),
    Action: z.literal('SetPlatformApplicationAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetPlatformApplicationAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetPlatformApplicationAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetSMSAttributesHandler = defineHandler({
  query: z.object({
    attributes: z.record(z.string(), StringSchema),
    Action: z.literal('SetSMSAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetSMSAttributesHandler = defineHandler({
  query: z.object({ Action: z.literal('SetSMSAttributes'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetSubscriptionAttributesHandler = defineHandler({
  query: z.object({
    SubscriptionArn: z.string(),
    AttributeName: z.string(),
    AttributeValue: z.string().exactOptional(),
    Action: z.literal('SetSubscriptionAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetSubscriptionAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetSubscriptionAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetTopicAttributesHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    AttributeName: z.string(),
    AttributeValue: z.string().exactOptional(),
    Action: z.literal('SetTopicAttributes'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetTopicAttributesHandler = defineHandler({
  query: z.object({ Action: z.literal('SetTopicAttributes'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSubscribeHandler = defineHandler({
  query: z.object({
    TopicArn: z.string(),
    Protocol: z.string(),
    Endpoint: z.string().exactOptional(),
    Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
    ReturnSubscriptionArn: z.stringbool().exactOptional(),
    Action: z.literal('Subscribe'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSubscribeHandler = defineHandler({
  query: z.object({ Action: z.literal('Subscribe'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionTagResourceHandler = defineHandler({
  query: z.object({
    ResourceArn: z.string().min(1).max(1011),
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagSchema),
    ),
    Action: z.literal('TagResource'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionTagResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('TagResource'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUnsubscribeHandler = defineHandler({
  query: z.object({
    SubscriptionArn: z.string(),
    Action: z.literal('Unsubscribe'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUnsubscribeHandler = defineHandler({
  query: z.object({ Action: z.literal('Unsubscribe'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUntagResourceHandler = defineHandler({
  query: z.object({
    ResourceArn: z.string().min(1).max(1011),
    TagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema),
    ),
    Action: z.literal('UntagResource'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionUntagResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('UntagResource'), Version: z.literal('2010-03-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: z.object({
    PhoneNumber: z
      .string()
      .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
      .max(20),
    OneTimePassword: z
      .string()
      .regex(/^[0-9]+$/)
      .min(5)
      .max(8)
      .meta({
        description:
          'String of Origination/Destination address including phone numbers and email addresses',
      }),
    Action: z.literal('VerifySMSSandboxPhoneNumber'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionVerifySMSSandboxPhoneNumberHandler = defineHandler({
  query: z.object({
    Action: z.literal('VerifySMSSandboxPhoneNumber'),
    Version: z.literal('2010-03-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
