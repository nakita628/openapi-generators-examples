import { t } from 'elysia'

export const DelegateSchema = t.String()

export const ActionSchema = t.String()

export const InvalidParameterExceptionSchema = t.Unknown()

export const InternalErrorExceptionSchema = t.Unknown()

export const AuthorizationErrorExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const BooleanSchema = t.Boolean()

export const CheckIfPhoneNumberIsOptedOutResponseSchema = t.Object(
  { isOptedOut: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'The response from the <code>CheckIfPhoneNumberIsOptedOut</code> action.' },
)

export const ThrottledExceptionSchema = t.Unknown()

export const SubscriptionARNSchema = t.String()

export const ConfirmSubscriptionResponseSchema = t.Object(
  { SubscriptionArn: t.Optional(t.Intersect([SubscriptionARNSchema, t.Unknown()])) },
  { description: 'Response for ConfirmSubscriptions action.' },
)

export const SubscriptionLimitExceededExceptionSchema = t.Unknown()

export const FilterPolicyLimitExceededExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const CreatePlatformApplicationResponseSchema = t.Object(
  { PlatformApplicationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Response from CreatePlatformApplication action.' },
)

export const CreateEndpointResponseSchema = t.Object(
  { EndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Response from CreateEndpoint action.' },
)

export const CreateSMSSandboxPhoneNumberResultSchema = t.Object({})

export const OptedOutExceptionSchema = t.Unknown()

export const UserErrorExceptionSchema = t.Unknown()

export const TopicARNSchema = t.String()

export const CreateTopicResponseSchema = t.Object(
  { TopicArn: t.Optional(t.Intersect([TopicARNSchema, t.Unknown()])) },
  { description: 'Response from CreateTopic action.' },
)

export const AttributeValueSchema = t.String()

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'The list of tags to be added to the specified topic.' },
)

export const TopicLimitExceededExceptionSchema = t.Unknown()

export const InvalidSecurityExceptionSchema = t.Unknown()

export const TagLimitExceededExceptionSchema = t.Unknown()

export const StaleTagExceptionSchema = t.Unknown()

export const TagPolicyExceptionSchema = t.Unknown()

export const ConcurrentAccessExceptionSchema = t.Unknown()

export const DeleteSMSSandboxPhoneNumberResultSchema = t.Object({})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const GetDataProtectionPolicyResponseSchema = t.Object({
  DataProtectionPolicy: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
})

export const MapStringToStringSchema = t.Record(t.String(), StringSchema)

export const GetEndpointAttributesResponseSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([MapStringToStringSchema, t.Unknown()])) },
  { description: 'Response from GetEndpointAttributes of the EndpointArn.' },
)

export const GetPlatformApplicationAttributesResponseSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([MapStringToStringSchema, t.Unknown()])) },
  { description: 'Response for GetPlatformApplicationAttributes action.' },
)

export const GetSMSAttributesResponseSchema = t.Object(
  { attributes: t.Optional(t.Intersect([MapStringToStringSchema, t.Unknown()])) },
  { description: 'The response from the <code>GetSMSAttributes</code> request.' },
)

export const GetSMSSandboxAccountStatusResultSchema = t.Object({
  IsInSandbox: t.Intersect([BooleanSchema, t.Unknown()]),
})

export const SubscriptionAttributesMapSchema = t.Record(t.String(), AttributeValueSchema)

export const GetSubscriptionAttributesResponseSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([SubscriptionAttributesMapSchema, t.Unknown()])) },
  { description: 'Response for GetSubscriptionAttributes action.' },
)

export const TopicAttributesMapSchema = t.Record(t.String(), AttributeValueSchema)

export const GetTopicAttributesResponseSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([TopicAttributesMapSchema, t.Unknown()])) },
  { description: 'Response for GetTopicAttributes action.' },
)

export const EndpointSchema = t.Object(
  {
    EndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapStringToStringSchema, t.Unknown()])),
  },
  { description: 'The endpoint for mobile app and device.' },
)

export const ListOfEndpointsSchema = t.Array(EndpointSchema)

export const ListEndpointsByPlatformApplicationResponseSchema = t.Object(
  {
    Endpoints: t.Optional(t.Intersect([ListOfEndpointsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Response for ListEndpointsByPlatformApplication action.' },
)

export const NextTokenSchema = t.String()

export const TimestampSchema = t.Date()

export const Iso2CountryCodeSchema = t.String({
  pattern: '^[A-Za-z]{2}$',
  maxLength: 2,
  description:
    'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region. For example, GB or US.',
})

export const RouteTypeSchema = t.UnionEnum(['Transactional', 'Promotional', 'Premium'], {
  description:
    'Enum listing out all supported route types. The following enum values are supported. 1. Transactional : Non-marketing traffic 2. Promotional : Marketing 3. Premium : Premium routes for OTP delivery to the carriers',
  default: undefined,
})

export const NumberCapabilitySchema = t.UnionEnum(['SMS', 'MMS', 'VOICE'], {
  description: 'Enum listing out all supported number capabilities.',
  default: undefined,
})

export const NumberCapabilityListSchema = t.Array(NumberCapabilitySchema, {
  description: 'List of number capability (SMS,MMS,Voice).',
})

export const PhoneNumberInformationSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iso2CountryCode: t.Optional(t.Intersect([Iso2CountryCodeSchema, t.Unknown()])),
    RouteType: t.Optional(t.Intersect([RouteTypeSchema, t.Unknown()])),
    NumberCapabilities: t.Optional(t.Intersect([NumberCapabilityListSchema, t.Unknown()])),
  },
  { description: 'A list of phone numbers and their metadata.' },
)

export const PhoneNumberInformationListSchema = t.Array(PhoneNumberInformationSchema, {
  description: 'List of customer owned phone numbers.',
})

export const ListOriginationNumbersResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  PhoneNumbers: t.Optional(t.Intersect([PhoneNumberInformationListSchema, t.Unknown()])),
})

export const ValidationExceptionSchema = t.Unknown()

export const PhoneNumberSchema = t.String()

export const PhoneNumberListSchema = t.Array(PhoneNumberSchema)

export const String2Schema = t.String()

export const ListPhoneNumbersOptedOutResponseSchema = t.Object(
  {
    phoneNumbers: t.Optional(t.Intersect([PhoneNumberListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([String2Schema, t.Unknown()])),
  },
  { description: 'The response from the <code>ListPhoneNumbersOptedOut</code> action.' },
)

export const PlatformApplicationSchema = t.Object(
  {
    PlatformApplicationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapStringToStringSchema, t.Unknown()])),
  },
  { description: 'Platform application object.' },
)

export const ListOfPlatformApplicationsSchema = t.Array(PlatformApplicationSchema)

export const ListPlatformApplicationsResponseSchema = t.Object(
  {
    PlatformApplications: t.Optional(t.Intersect([ListOfPlatformApplicationsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Response for ListPlatformApplications action.' },
)

export const PhoneNumberStringSchema = t.String({
  pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$',
  maxLength: 20,
})

export const SMSSandboxPhoneNumberVerificationStatusSchema = t.UnionEnum(['Pending', 'Verified'], {
  description:
    'Enum listing out all supported destination phone number verification statuses. The following enum values are supported. 1. PENDING : The destination phone number is pending verification. 2. VERIFIED : The destination phone number is verified.',
  default: undefined,
})

export const SMSSandboxPhoneNumberSchema = t.Object(
  {
    PhoneNumber: t.Optional(t.Intersect([PhoneNumberStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SMSSandboxPhoneNumberVerificationStatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A verified or pending destination phone number in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
  },
)

export const SMSSandboxPhoneNumberListSchema = t.Array(SMSSandboxPhoneNumberSchema)

export const ListSMSSandboxPhoneNumbersResultSchema = t.Object({
  PhoneNumbers: t.Intersect([SMSSandboxPhoneNumberListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([String2Schema, t.Unknown()])),
})

export const AccountSchema = t.String()

export const ProtocolSchema = t.String()

export const Endpoint2Schema = t.String()

export const SubscriptionSchema = t.Object(
  {
    SubscriptionArn: t.Optional(t.Intersect([SubscriptionARNSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([Endpoint2Schema, t.Unknown()])),
    TopicArn: t.Optional(t.Intersect([TopicARNSchema, t.Unknown()])),
  },
  { description: 'A wrapper type for the attributes of an Amazon SNS subscription.' },
)

export const SubscriptionsListSchema = t.Array(SubscriptionSchema)

export const ListSubscriptionsResponseSchema = t.Object(
  {
    Subscriptions: t.Optional(t.Intersect([SubscriptionsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Response for ListSubscriptions action' },
)

export const ListSubscriptionsByTopicResponseSchema = t.Object(
  {
    Subscriptions: t.Optional(t.Intersect([SubscriptionsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Response for ListSubscriptionsByTopic action.' },
)

export const TagListSchema = t.Array(TagSchema)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const TopicSchema = t.Object(
  { TopicArn: t.Optional(t.Intersect([TopicARNSchema, t.Unknown()])) },
  {
    description:
      "A wrapper type for the topic's Amazon Resource Name (ARN). To retrieve a topic's attributes, use <code>GetTopicAttributes</code>.",
  },
)

export const TopicsListSchema = t.Array(TopicSchema)

export const ListTopicsResponseSchema = t.Object(
  {
    Topics: t.Optional(t.Intersect([TopicsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Response for ListTopics action.' },
)

export const OptInPhoneNumberResponseSchema = t.Object(
  {},
  { description: 'The response for the OptInPhoneNumber action.' },
)

export const MessageIdSchema = t.String()

export const PublishResponseSchema = t.Object(
  {
    MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    SequenceNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Response for Publish action.' },
)

export const BinarySchema = t.String()

export const MessageAttributeValueSchema = t.Object(
  {
    DataType: t.Intersect([StringSchema, t.Unknown()]),
    StringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BinaryValue: t.Optional(t.Intersect([BinarySchema, t.Unknown()])),
  },
  {
    description:
      '<p>The user-specified message attribute value. For string data types, the value attribute has the same restrictions on the content as the message body. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/api/API_Publish.html">Publish</a>.</p> <p>Name, type, and value must not be empty or null. In addition, the message body should not be empty or null. All parts of the message attribute, including name, type, and value, are included in the message size restriction, which is currently 256 KB (262,144 bytes). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMessageAttributes.html">Amazon SNS message attributes</a> and <a href="https://docs.aws.amazon.com/sns/latest/dg/sms_publish-to-phone.html">Publishing to a mobile phone</a> in the <i>Amazon SNS Developer Guide.</i> </p>',
  },
)

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const EndpointDisabledExceptionSchema = t.Unknown()

export const PlatformApplicationDisabledExceptionSchema = t.Unknown()

export const KMSDisabledExceptionSchema = t.Unknown()

export const KMSInvalidStateExceptionSchema = t.Unknown()

export const KMSNotFoundExceptionSchema = t.Unknown()

export const KMSOptInRequiredSchema = t.Unknown()

export const KMSThrottlingExceptionSchema = t.Unknown()

export const KMSAccessDeniedExceptionSchema = t.Unknown()

export const PublishBatchResultEntrySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    SequenceNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Encloses data related to a successful message in a batch request for topic.' },
)

export const PublishBatchResultEntryListSchema = t.Array(PublishBatchResultEntrySchema)

export const BatchResultErrorEntrySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Code: t.Intersect([StringSchema, t.Unknown()]),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SenderFault: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'Gives a detailed description of failed messages in the batch.' },
)

export const BatchResultErrorEntryListSchema = t.Array(BatchResultErrorEntrySchema)

export const PublishBatchResponseSchema = t.Object({
  Successful: t.Optional(t.Intersect([PublishBatchResultEntryListSchema, t.Unknown()])),
  Failed: t.Optional(t.Intersect([BatchResultErrorEntryListSchema, t.Unknown()])),
})

export const MessageSchema = t.String()

export const SubjectSchema = t.String()

export const MessageStructureSchema = t.String()

export const MessageAttributeMapSchema = t.Record(t.String(), MessageAttributeValueSchema)

export const PublishBatchRequestEntrySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Message: t.Intersect([MessageSchema, t.Unknown()]),
    Subject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    MessageStructure: t.Optional(t.Intersect([MessageStructureSchema, t.Unknown()])),
    MessageAttributes: t.Optional(t.Intersect([MessageAttributeMapSchema, t.Unknown()])),
    MessageDeduplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the details of a single Amazon SNS message along with an <code>Id</code> that identifies a message within the batch. ',
  },
)

export const BatchEntryIdsNotDistinctExceptionSchema = t.Unknown()

export const BatchRequestTooLongExceptionSchema = t.Unknown()

export const EmptyBatchRequestExceptionSchema = t.Unknown()

export const InvalidBatchEntryIdExceptionSchema = t.Unknown()

export const TooManyEntriesInBatchRequestExceptionSchema = t.Unknown()

export const SetSMSAttributesResponseSchema = t.Object(
  {},
  { description: 'The response for the SetSMSAttributes action.' },
)

export const SubscribeResponseSchema = t.Object(
  { SubscriptionArn: t.Optional(t.Intersect([SubscriptionARNSchema, t.Unknown()])) },
  { description: 'Response for Subscribe action.' },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const VerifySMSSandboxPhoneNumberResultSchema = t.Object(
  {},
  { description: "The destination phone number's verification status." },
)

export const VerificationExceptionSchema = t.Unknown()

export const ActionsListSchema = t.Array(ActionSchema)

export const LabelSchema = t.String()

export const DelegatesListSchema = t.Array(DelegateSchema)

export const AddPermissionInputSchema = t.Object(
  {
    TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    Label: t.Intersect([LabelSchema, t.Unknown()]),
    AWSAccountId: t.Intersect([DelegatesListSchema, t.Unknown()]),
    ActionName: t.Intersect([ActionsListSchema, t.Unknown()]),
  },
  { title: 'AddPermissionInput' },
)

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const CheckIfPhoneNumberIsOptedOutInputSchema = t.Object(
  { phoneNumber: t.Intersect([PhoneNumberSchema, t.Unknown()]) },
  {
    title: 'CheckIfPhoneNumberIsOptedOutInput',
    description: 'The input for the <code>CheckIfPhoneNumberIsOptedOut</code> action.',
  },
)

export const TokenSchema = t.String()

export const AuthenticateOnUnsubscribeSchema = t.String()

export const ConfirmSubscriptionInputSchema = t.Object(
  {
    TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    Token: t.Intersect([TokenSchema, t.Unknown()]),
    AuthenticateOnUnsubscribe: t.Optional(
      t.Intersect([AuthenticateOnUnsubscribeSchema, t.Unknown()]),
    ),
  },
  { title: 'ConfirmSubscriptionInput', description: 'Input for ConfirmSubscription action.' },
)

export const CreatePlatformApplicationInputSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Platform: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Intersect([MapStringToStringSchema, t.Unknown()]),
  },
  {
    title: 'CreatePlatformApplicationInput',
    description: 'Input for CreatePlatformApplication action.',
  },
)

export const CreatePlatformEndpointInputSchema = t.Object(
  {
    PlatformApplicationArn: t.Intersect([StringSchema, t.Unknown()]),
    Token: t.Intersect([StringSchema, t.Unknown()]),
    CustomUserData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MapStringToStringSchema, t.Unknown()])),
  },
  { title: 'CreatePlatformEndpointInput', description: 'Input for CreatePlatformEndpoint action.' },
)

export const LanguageCodeStringSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Supported language code for sending OTP message', default: undefined },
)

export const CreateSMSSandboxPhoneNumberInputSchema = t.Object(
  {
    PhoneNumber: t.Intersect([PhoneNumberStringSchema, t.Unknown()]),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeStringSchema, t.Unknown()])),
  },
  { title: 'CreateSMSSandboxPhoneNumberInput' },
)

export const TopicNameSchema = t.String()

export const CreateTopicInputSchema = t.Object(
  {
    Name: t.Intersect([TopicNameSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([TopicAttributesMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DataProtectionPolicy: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  { title: 'CreateTopicInput', description: 'Input for CreateTopic action.' },
)

export const DeleteEndpointInputSchema = t.Object(
  { EndpointArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteEndpointInput', description: 'Input for DeleteEndpoint action.' },
)

export const DeletePlatformApplicationInputSchema = t.Object(
  { PlatformApplicationArn: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeletePlatformApplicationInput',
    description: 'Input for DeletePlatformApplication action.',
  },
)

export const DeleteSMSSandboxPhoneNumberInputSchema = t.Object(
  { PhoneNumber: t.Intersect([PhoneNumberStringSchema, t.Unknown()]) },
  { title: 'DeleteSMSSandboxPhoneNumberInput' },
)

export const DeleteTopicInputSchema = t.Object(
  { TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]) },
  { title: 'DeleteTopicInput' },
)

export const GetDataProtectionPolicyInputSchema = t.Object(
  { ResourceArn: t.Intersect([TopicARNSchema, t.Unknown()]) },
  { title: 'GetDataProtectionPolicyInput' },
)

export const GetEndpointAttributesInputSchema = t.Object(
  { EndpointArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetEndpointAttributesInput', description: 'Input for GetEndpointAttributes action.' },
)

export const GetPlatformApplicationAttributesInputSchema = t.Object(
  { PlatformApplicationArn: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'GetPlatformApplicationAttributesInput',
    description: 'Input for GetPlatformApplicationAttributes action.',
  },
)

export const ListStringSchema = t.Array(StringSchema)

export const GetSMSAttributesInputSchema = t.Object(
  { attributes: t.Optional(t.Intersect([ListStringSchema, t.Unknown()])) },
  {
    title: 'GetSMSAttributesInput',
    description: 'The input for the <code>GetSMSAttributes</code> request.',
  },
)

export const GetSMSSandboxAccountStatusInputSchema = t.Object(
  {},
  { title: 'GetSMSSandboxAccountStatusInput' },
)

export const GetSubscriptionAttributesInputSchema = t.Object(
  { SubscriptionArn: t.Intersect([SubscriptionARNSchema, t.Unknown()]) },
  { title: 'GetSubscriptionAttributesInput', description: 'Input for GetSubscriptionAttributes.' },
)

export const GetTopicAttributesInputSchema = t.Object(
  { TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]) },
  { title: 'GetTopicAttributesInput', description: 'Input for GetTopicAttributes action.' },
)

export const ListEndpointsByPlatformApplicationInputSchema = t.Object(
  {
    PlatformApplicationArn: t.Intersect([StringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ListEndpointsByPlatformApplicationInput',
    description: 'Input for ListEndpointsByPlatformApplication action.',
  },
)

export const MaxItemsListOriginationNumbersSchema = t.Integer({ minimum: 1, maximum: 30 })

export const ListOriginationNumbersRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxItemsListOriginationNumbersSchema, t.Unknown()])),
  },
  { title: 'ListOriginationNumbersRequest' },
)

export const ListPhoneNumbersOptedOutInputSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([String2Schema, t.Unknown()])) },
  {
    title: 'ListPhoneNumbersOptedOutInput',
    description: 'The input for the <code>ListPhoneNumbersOptedOut</code> action.',
  },
)

export const ListPlatformApplicationsInputSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    title: 'ListPlatformApplicationsInput',
    description: 'Input for ListPlatformApplications action.',
  },
)

export const MaxItemsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListSMSSandboxPhoneNumbersInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxItemsSchema, t.Unknown()])),
  },
  { title: 'ListSMSSandboxPhoneNumbersInput' },
)

export const ListSubscriptionsByTopicInputSchema = t.Object(
  {
    TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListSubscriptionsByTopicInput',
    description: 'Input for ListSubscriptionsByTopic action.',
  },
)

export const ListSubscriptionsInputSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  { title: 'ListSubscriptionsInput', description: 'Input for ListSubscriptions action.' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ListTopicsInputSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  { title: 'ListTopicsInput' },
)

export const OTPCodeSchema = t.String({
  pattern: '^[0-9]+$',
  minLength: 5,
  maxLength: 8,
  description:
    'String of Origination/Destination address including phone numbers and email addresses',
})

export const OptInPhoneNumberInputSchema = t.Object(
  { phoneNumber: t.Intersect([PhoneNumberSchema, t.Unknown()]) },
  { title: 'OptInPhoneNumberInput', description: 'Input for the OptInPhoneNumber action.' },
)

export const PublishBatchRequestEntryListSchema = t.Array(PublishBatchRequestEntrySchema)

export const PublishBatchInputSchema = t.Object(
  {
    TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    PublishBatchRequestEntries: t.Intersect([PublishBatchRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'PublishBatchInput' },
)

export const PublishInputSchema = t.Object(
  {
    TopicArn: t.Optional(t.Intersect([TopicARNSchema, t.Unknown()])),
    TargetArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Intersect([MessageSchema, t.Unknown()]),
    Subject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    MessageStructure: t.Optional(t.Intersect([MessageStructureSchema, t.Unknown()])),
    MessageAttributes: t.Optional(t.Intersect([MessageAttributeMapSchema, t.Unknown()])),
    MessageDeduplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PublishInput', description: 'Input for Publish action.' },
)

export const PutDataProtectionPolicyInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    DataProtectionPolicy: t.Intersect([AttributeValueSchema, t.Unknown()]),
  },
  { title: 'PutDataProtectionPolicyInput' },
)

export const RemovePermissionInputSchema = t.Object(
  {
    TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    Label: t.Intersect([LabelSchema, t.Unknown()]),
  },
  { title: 'RemovePermissionInput', description: 'Input for RemovePermission action.' },
)

export const SetEndpointAttributesInputSchema = t.Object(
  {
    EndpointArn: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Intersect([MapStringToStringSchema, t.Unknown()]),
  },
  { title: 'SetEndpointAttributesInput', description: 'Input for SetEndpointAttributes action.' },
)

export const SetPlatformApplicationAttributesInputSchema = t.Object(
  {
    PlatformApplicationArn: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Intersect([MapStringToStringSchema, t.Unknown()]),
  },
  {
    title: 'SetPlatformApplicationAttributesInput',
    description: 'Input for SetPlatformApplicationAttributes action.',
  },
)

export const SetSMSAttributesInputSchema = t.Object(
  { attributes: t.Intersect([MapStringToStringSchema, t.Unknown()]) },
  { title: 'SetSMSAttributesInput', description: 'The input for the SetSMSAttributes action.' },
)

export const AttributeNameSchema = t.String()

export const SetSubscriptionAttributesInputSchema = t.Object(
  {
    SubscriptionArn: t.Intersect([SubscriptionARNSchema, t.Unknown()]),
    AttributeName: t.Intersect([AttributeNameSchema, t.Unknown()]),
    AttributeValue: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  {
    title: 'SetSubscriptionAttributesInput',
    description: 'Input for SetSubscriptionAttributes action.',
  },
)

export const SetTopicAttributesInputSchema = t.Object(
  {
    TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    AttributeName: t.Intersect([AttributeNameSchema, t.Unknown()]),
    AttributeValue: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  { title: 'SetTopicAttributesInput', description: 'Input for SetTopicAttributes action.' },
)

export const SubscribeInputSchema = t.Object(
  {
    TopicArn: t.Intersect([TopicARNSchema, t.Unknown()]),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    Endpoint: t.Optional(t.Intersect([Endpoint2Schema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([SubscriptionAttributesMapSchema, t.Unknown()])),
    ReturnSubscriptionArn: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'SubscribeInput', description: 'Input for Subscribe action.' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UnsubscribeInputSchema = t.Object(
  { SubscriptionArn: t.Intersect([SubscriptionARNSchema, t.Unknown()]) },
  { title: 'UnsubscribeInput', description: 'Input for Unsubscribe action.' },
)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const VerifySMSSandboxPhoneNumberInputSchema = t.Object(
  {
    PhoneNumber: t.Intersect([PhoneNumberStringSchema, t.Unknown()]),
    OneTimePassword: t.Intersect([OTPCodeSchema, t.Unknown()]),
  },
  { title: 'VerifySMSSandboxPhoneNumberInput' },
)
