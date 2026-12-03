import { t } from 'elysia'

export const QueryIdentifierSchema = t.String({ minLength: 1, maxLength: 255 })

export const TimestampSchema = t.Date()

export const TimestampListSchema = t.Array(TimestampSchema)

export const CounterSchema = t.Integer({ maximum: 9007199254740991 })

export const MetricValueListSchema = t.Array(CounterSchema)

export const MetricDataResultSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([QueryIdentifierSchema, t.Unknown()])),
    Timestamps: t.Optional(t.Intersect([TimestampListSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MetricValueListSchema, t.Unknown()])),
  },
  { description: 'The result of a single metric data query.' },
)

export const MetricDataResultListSchema = t.Array(MetricDataResultSchema)

export const QueryErrorCodeSchema = t.UnionEnum(['INTERNAL_FAILURE', 'ACCESS_DENIED'], {
  default: undefined,
})

export const QueryErrorMessageSchema = t.String()

export const MetricDataErrorSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([QueryIdentifierSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([QueryErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([QueryErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'An error corresponding to the unsuccessful processing of a single metric data query.',
  },
)

export const MetricDataErrorListSchema = t.Array(MetricDataErrorSchema)

export const BatchGetMetricDataResponseSchema = t.Object(
  {
    Results: t.Optional(t.Intersect([MetricDataResultListSchema, t.Unknown()])),
    Errors: t.Optional(t.Intersect([MetricDataErrorListSchema, t.Unknown()])),
  },
  { description: 'Represents the result of processing your metric data batch request' },
)

export const MetricNamespaceSchema = t.Literal('VDM')

export const MetricSchema = t.UnionEnum(
  [
    'SEND',
    'COMPLAINT',
    'PERMANENT_BOUNCE',
    'TRANSIENT_BOUNCE',
    'OPEN',
    'CLICK',
    'DELIVERY',
    'DELIVERY_OPEN',
    'DELIVERY_CLICK',
    'DELIVERY_COMPLAINT',
  ],
  { default: undefined },
)

export const MetricDimensionValueSchema = t.String()

export const DimensionsSchema = t.Record(t.String(), MetricDimensionValueSchema, {
  minProperties: 1,
  maxProperties: 3,
})

export const BatchGetMetricDataQuerySchema = t.Object(
  {
    Id: t.Intersect([QueryIdentifierSchema, t.Unknown()]),
    Namespace: t.Intersect([MetricNamespaceSchema, t.Unknown()]),
    Metric: t.Intersect([MetricSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    StartDate: t.Intersect([TimestampSchema, t.Unknown()]),
    EndDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Represents a single metric data query to include in a batch.' },
)

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const CreateConfigurationSetResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const CustomRedirectDomainSchema = t.String({
  description: 'The domain to use for tracking open and click events.',
})

export const TlsPolicySchema = t.UnionEnum(['REQUIRE', 'OPTIONAL'], {
  description:
    "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
  default: undefined,
})

export const PoolNameSchema = t.String({ description: 'The name of a dedicated IP pool.' })

export const EnabledSchema = t.Boolean()

export const LastFreshStartSchema = t.Date({
  description:
    'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
})

export const TagKeySchema = t.String()

export const TagValueSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by Amazon Web Services; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your Amazon Web Services account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified Amazon Web Services Region for your Amazon Web Services account.</p> </li> </ul>",
  },
)

export const SuppressionListReasonSchema = t.UnionEnum(['BOUNCE', 'COMPLAINT'], {
  description:
    '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
  default: undefined,
})

export const SuppressionListReasonsSchema = t.Array(SuppressionListReasonSchema)

export const FeatureStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const DashboardOptionsSchema = t.Object(
  { EngagementMetrics: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])) },
  {
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  },
)

export const GuardianOptionsSchema = t.Object(
  { OptimizedSharedDelivery: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])) },
  {
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  },
)

export const AlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const CreateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const EventTypeSchema = t.UnionEnum(
  [
    'SEND',
    'REJECT',
    'BOUNCE',
    'COMPLAINT',
    'DELIVERY',
    'OPEN',
    'CLICK',
    'RENDERING_FAILURE',
    'DELIVERY_DELAY',
    'SUBSCRIPTION',
  ],
  {
    description:
      'An email sending event type. For example, email sends, opens, and bounces are all email events.',
    default: undefined,
  },
)

export const EventTypesSchema = t.Array(EventTypeSchema)

export const AmazonResourceNameSchema = t.String()

export const KinesisFirehoseDestinationSchema = t.Object(
  {
    IamRoleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    DeliveryStreamArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  },
)

export const DimensionNameSchema = t.String({
  description:
    '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export const DimensionValueSourceSchema = t.UnionEnum(['MESSAGE_TAG', 'EMAIL_HEADER', 'LINK_TAG'], {
  description:
    'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
  default: undefined,
})

export const DefaultDimensionValueSchema = t.String({
  description:
    "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
})

export const CloudWatchDimensionConfigurationSchema = t.Object(
  {
    DimensionName: t.Intersect([DimensionNameSchema, t.Unknown()]),
    DimensionValueSource: t.Intersect([DimensionValueSourceSchema, t.Unknown()]),
    DefaultDimensionValue: t.Intersect([DefaultDimensionValueSchema, t.Unknown()]),
  },
  {
    description:
      'An object that defines the dimension configuration to use when you send email events to Amazon CloudWatch.',
  },
)

export const CloudWatchDimensionConfigurationsSchema = t.Array(
  CloudWatchDimensionConfigurationSchema,
)

export const CloudWatchDestinationSchema = t.Object(
  { DimensionConfigurations: t.Intersect([CloudWatchDimensionConfigurationsSchema, t.Unknown()]) },
  {
    description:
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  },
)

export const SnsDestinationSchema = t.Object(
  { TopicArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    description:
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  },
)

export const PinpointDestinationSchema = t.Object(
  { ApplicationArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])) },
  {
    description:
      'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
  },
)

export const CreateContactResponseSchema = t.Object({})

export const TopicNameSchema = t.String()

export const SubscriptionStatusSchema = t.UnionEnum(['OPT_IN', 'OPT_OUT'], { default: undefined })

export const TopicPreferenceSchema = t.Object(
  {
    TopicName: t.Intersect([TopicNameSchema, t.Unknown()]),
    SubscriptionStatus: t.Intersect([SubscriptionStatusSchema, t.Unknown()]),
  },
  { description: "The contact's preference for being opted-in to or opted-out of a topic." },
)

export const CreateContactListResponseSchema = t.Object({})

export const DisplayNameSchema = t.String()

export const DescriptionSchema = t.String()

export const TopicSchema = t.Object(
  {
    TopicName: t.Intersect([TopicNameSchema, t.Unknown()]),
    DisplayName: t.Intersect([DisplayNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DefaultSubscriptionStatus: t.Intersect([SubscriptionStatusSchema, t.Unknown()]),
  },
  {
    description:
      'An interest group, theme, or label within a list. Lists can have multiple topics.',
  },
)

export const CreateCustomVerificationEmailTemplateResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const CreateDedicatedIpPoolResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const ReportIdSchema = t.String({
  description: 'A unique string that identifies a Deliverability dashboard report.',
})

export const DeliverabilityTestStatusSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETED'], {
  description:
    'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  default: undefined,
})

export const CreateDeliverabilityTestReportResponseSchema = t.Object(
  {
    ReportId: t.Intersect([ReportIdSchema, t.Unknown()]),
    DeliverabilityTestStatus: t.Intersect([DeliverabilityTestStatusSchema, t.Unknown()]),
  },
  { description: 'Information about the predictive inbox placement test that you created.' },
)

export const MessageDataSchema = t.String()

export const CharsetSchema = t.String()

export const ContentSchema = t.Object(
  {
    Data: t.Intersect([MessageDataSchema, t.Unknown()]),
    Charset: t.Optional(t.Intersect([CharsetSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the content of the email, and optionally a character set specification.',
  },
)

export const BodySchema = t.Object(
  {
    Text: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
    Html: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
  },
  { description: 'Represents the body of the email message.' },
)

export const MessageSchema = t.Object(
  {
    Subject: t.Intersect([ContentSchema, t.Unknown()]),
    Body: t.Intersect([BodySchema, t.Unknown()]),
  },
  {
    description:
      "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  },
)

export const RawMessageDataSchema = t.String({
  description:
    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
})

export const RawMessageSchema = t.Object(
  { Data: t.Intersect([RawMessageDataSchema, t.Unknown()]) },
  { description: 'Represents the raw content of an email message.' },
)

export const EmailTemplateNameSchema = t.String({
  minLength: 1,
  description:
    'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
})

export const EmailTemplateDataSchema = t.String({
  maxLength: 262144,
  description:
    'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
})

export const TemplateSchema = t.Object(
  {
    TemplateName: t.Optional(t.Intersect([EmailTemplateNameSchema, t.Unknown()])),
    TemplateArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    TemplateData: t.Optional(t.Intersect([EmailTemplateDataSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines the email template to use for an email message, and the values to use for any message variables in that template. An <i>email template</i> is a type of message template that contains content that you want to define, save, and reuse in email messages that you send.',
  },
)

export const AccountSuspendedExceptionSchema = t.Unknown()

export const SendingPausedExceptionSchema = t.Unknown()

export const MessageRejectedSchema = t.Unknown()

export const MailFromDomainNotVerifiedExceptionSchema = t.Unknown()

export const IdentityTypeSchema = t.UnionEnum(['EMAIL_ADDRESS', 'DOMAIN', 'MANAGED_DOMAIN'], {
  default: undefined,
})

export const DkimStatusSchema = t.UnionEnum(
  ['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE', 'NOT_STARTED'],
  {
    description:
      "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
    default: undefined,
  },
)

export const DnsTokenSchema = t.String()

export const DnsTokenListSchema = t.Array(DnsTokenSchema)

export const DkimSigningAttributesOriginSchema = t.UnionEnum(['AWS_SES', 'EXTERNAL'], {
  default: undefined,
})

export const DkimSigningKeyLengthSchema = t.UnionEnum(['RSA_1024_BIT', 'RSA_2048_BIT'], {
  default: undefined,
})

export const DkimAttributesSchema = t.Object(
  {
    SigningEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DkimStatusSchema, t.Unknown()])),
    Tokens: t.Optional(t.Intersect([DnsTokenListSchema, t.Unknown()])),
    SigningAttributesOrigin: t.Optional(
      t.Intersect([DkimSigningAttributesOriginSchema, t.Unknown()]),
    ),
    NextSigningKeyLength: t.Optional(t.Intersect([DkimSigningKeyLengthSchema, t.Unknown()])),
    CurrentSigningKeyLength: t.Optional(t.Intersect([DkimSigningKeyLengthSchema, t.Unknown()])),
    LastKeyGenerationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that contains information about the DKIM authentication status for an email identity.</p> <p>Amazon SES determines the authentication status by searching for specific records in the DNS configuration for the domain. If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain. If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that\'s paired with the private key that you specified in the process of creating the identity</p>',
  },
)

export const CreateEmailIdentityResponseSchema = t.Object(
  {
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    VerifiedForSendingStatus: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    DkimAttributes: t.Optional(t.Intersect([DkimAttributesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>If the email identity is a domain, this object contains information about the DKIM verification status for the domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  },
)

export const SelectorSchema = t.String({
  pattern: '^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9]))$',
  minLength: 1,
  maxLength: 63,
})

export const PrivateKeySchema = t.String({
  pattern: '^[a-zA-Z0-9+\\/]+={0,2}$',
  minLength: 1,
  maxLength: 20480,
})

export const CreateEmailIdentityPolicyResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const CreateEmailTemplateResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const EmailTemplateSubjectSchema = t.String({
  description: 'The subject line of the email.',
})

export const EmailTemplateTextSchema = t.String({
  description:
    'The email body that will be visible to recipients whose email clients do not display HTML.',
})

export const EmailTemplateHtmlSchema = t.String({ description: 'The HTML body of the email.' })

export const JobIdSchema = t.String({
  minLength: 1,
  description: 'A string that represents the import job ID.',
})

export const CreateImportJobResponseSchema = t.Object(
  { JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])) },
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const SuppressionListImportActionSchema = t.UnionEnum(['DELETE', 'PUT'], {
  description:
    '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list.</p> </li> <li> <p>DELETE: remove the address from the suppression list.</p> </li> </ul>',
  default: undefined,
})

export const SuppressionListDestinationSchema = t.Object(
  { SuppressionListImportAction: t.Intersect([SuppressionListImportActionSchema, t.Unknown()]) },
  { description: 'An object that contains details about the action of suppression list.' },
)

export const ContactListNameSchema = t.String()

export const ContactListImportActionSchema = t.UnionEnum(['DELETE', 'PUT'], { default: undefined })

export const ContactListDestinationSchema = t.Object(
  {
    ContactListName: t.Intersect([ContactListNameSchema, t.Unknown()]),
    ContactListImportAction: t.Intersect([ContactListImportActionSchema, t.Unknown()]),
  },
  { description: 'An object that contains details about the action of a contact list.' },
)

export const S3UrlSchema = t.String({
  pattern: '^s3:\\/\\/([^\\/]+)\\/(.*?([^\\/]+)\\/?)$',
  description:
    'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
})

export const DataFormatSchema = t.UnionEnum(['CSV', 'JSON'], {
  description: "The data format of the import job's data source.",
  default: undefined,
})

export const DeleteConfigurationSetResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const DeleteConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const DeleteContactResponseSchema = t.Object({})

export const DeleteContactListResponseSchema = t.Object({})

export const DeleteCustomVerificationEmailTemplateResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const DeleteDedicatedIpPoolResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const DeleteEmailIdentityResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const DeleteEmailIdentityPolicyResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const DeleteEmailTemplateResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const DeleteSuppressedDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const GeneralEnforcementStatusSchema = t.String()

export const Max24HourSendSchema = t.Number({ format: 'double' })

export const MaxSendRateSchema = t.Number({ format: 'double' })

export const SentLast24HoursSchema = t.Number({ format: 'double' })

export const SendQuotaSchema = t.Object(
  {
    Max24HourSend: t.Optional(t.Intersect([Max24HourSendSchema, t.Unknown()])),
    MaxSendRate: t.Optional(t.Intersect([MaxSendRateSchema, t.Unknown()])),
    SentLast24Hours: t.Optional(t.Intersect([SentLast24HoursSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export const SuppressionAttributesSchema = t.Object(
  { SuppressedReasons: t.Optional(t.Intersect([SuppressionListReasonsSchema, t.Unknown()])) },
  {
    description:
      'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
  },
)

export const MailTypeSchema = t.UnionEnum(['MARKETING', 'TRANSACTIONAL'], { default: undefined })

export const WebsiteURLSchema = t.String({
  pattern: '^(([^:/?#]+):)?(//([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?',
  minLength: 1,
  maxLength: 1000,
})

export const ContactLanguageSchema = t.UnionEnum(['EN', 'JA'], { default: undefined })

export const UseCaseDescriptionSchema = t.String({ minLength: 1, maxLength: 5000 })

export const AdditionalContactEmailAddressSchema = t.String({
  pattern: '^(.+)@(.+)$',
  minLength: 6,
  maxLength: 254,
})

export const AdditionalContactEmailAddressesSchema = t.Array(AdditionalContactEmailAddressSchema, {
  minItems: 1,
  maxItems: 4,
})

export const ReviewStatusSchema = t.UnionEnum(['PENDING', 'FAILED', 'GRANTED', 'DENIED'], {
  default: undefined,
})

export const CaseIdSchema = t.String()

export const ReviewDetailsSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([ReviewStatusSchema, t.Unknown()])),
    CaseId: t.Optional(t.Intersect([CaseIdSchema, t.Unknown()])),
  },
  { description: 'An object that contains information about your account details review.' },
)

export const AccountDetailsSchema = t.Object(
  {
    MailType: t.Optional(t.Intersect([MailTypeSchema, t.Unknown()])),
    WebsiteURL: t.Optional(t.Intersect([WebsiteURLSchema, t.Unknown()])),
    ContactLanguage: t.Optional(t.Intersect([ContactLanguageSchema, t.Unknown()])),
    UseCaseDescription: t.Optional(t.Intersect([UseCaseDescriptionSchema, t.Unknown()])),
    AdditionalContactEmailAddresses: t.Optional(
      t.Intersect([AdditionalContactEmailAddressesSchema, t.Unknown()]),
    ),
    ReviewDetails: t.Optional(t.Intersect([ReviewDetailsSchema, t.Unknown()])),
  },
  { description: 'An object that contains information about your account details.' },
)

export const DashboardAttributesSchema = t.Object(
  { EngagementMetrics: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])) },
  {
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  },
)

export const GuardianAttributesSchema = t.Object(
  { OptimizedSharedDelivery: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])) },
  {
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  },
)

export const VdmAttributesSchema = t.Object(
  {
    VdmEnabled: t.Intersect([FeatureStatusSchema, t.Unknown()]),
    DashboardAttributes: t.Optional(t.Intersect([DashboardAttributesSchema, t.Unknown()])),
    GuardianAttributes: t.Optional(t.Intersect([GuardianAttributesSchema, t.Unknown()])),
  },
  { description: 'The VDM attributes that apply to your Amazon SES account.' },
)

export const GetAccountResponseSchema = t.Object(
  {
    DedicatedIpAutoWarmupEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    EnforcementStatus: t.Optional(t.Intersect([GeneralEnforcementStatusSchema, t.Unknown()])),
    ProductionAccessEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    SendQuota: t.Optional(t.Intersect([SendQuotaSchema, t.Unknown()])),
    SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    SuppressionAttributes: t.Optional(t.Intersect([SuppressionAttributesSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([AccountDetailsSchema, t.Unknown()])),
    VdmAttributes: t.Optional(t.Intersect([VdmAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'A list of details about the email-sending capabilities of your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export const RblNameSchema = t.String({
  description: 'The name of a blacklist that an IP address was found on.',
})

export const BlacklistingDescriptionSchema = t.String({
  description: 'A description of the blacklisting event.',
})

export const BlacklistEntrySchema = t.Object(
  {
    RblName: t.Optional(t.Intersect([RblNameSchema, t.Unknown()])),
    ListingTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([BlacklistingDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  },
)

export const BlacklistEntriesSchema = t.Array(BlacklistEntrySchema)

export const BlacklistReportSchema = t.Record(t.String(), BlacklistEntriesSchema)

export const GetBlacklistReportsResponseSchema = t.Object(
  { BlacklistReport: t.Intersect([BlacklistReportSchema, t.Unknown()]) },
  { description: 'An object that contains information about blacklist events.' },
)

export const BlacklistItemNameSchema = t.String({
  description: 'An IP address that you want to obtain blacklist information for.',
})

export const ConfigurationSetNameSchema = t.String({
  description:
    '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
})

export const TrackingOptionsSchema = t.Object(
  { CustomRedirectDomain: t.Intersect([CustomRedirectDomainSchema, t.Unknown()]) },
  {
    description:
      "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
  },
)

export const DeliveryOptionsSchema = t.Object(
  {
    TlsPolicy: t.Optional(t.Intersect([TlsPolicySchema, t.Unknown()])),
    SendingPoolName: t.Optional(t.Intersect([PoolNameSchema, t.Unknown()])),
  },
  { description: 'Used to associate a configuration set with a dedicated IP pool.' },
)

export const ReputationOptionsSchema = t.Object(
  {
    ReputationMetricsEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    LastFreshStart: t.Optional(t.Intersect([LastFreshStartSchema, t.Unknown()])),
  },
  {
    description:
      'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
  },
)

export const SendingOptionsSchema = t.Object(
  { SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    description:
      'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const SuppressionOptionsSchema = t.Object(
  { SuppressedReasons: t.Optional(t.Intersect([SuppressionListReasonsSchema, t.Unknown()])) },
  {
    description:
      'An object that contains information about the suppression list preferences for your account.',
  },
)

export const VdmOptionsSchema = t.Object(
  {
    DashboardOptions: t.Optional(t.Intersect([DashboardOptionsSchema, t.Unknown()])),
    GuardianOptions: t.Optional(t.Intersect([GuardianOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
  },
)

export const GetConfigurationSetResponseSchema = t.Object(
  {
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
    TrackingOptions: t.Optional(t.Intersect([TrackingOptionsSchema, t.Unknown()])),
    DeliveryOptions: t.Optional(t.Intersect([DeliveryOptionsSchema, t.Unknown()])),
    ReputationOptions: t.Optional(t.Intersect([ReputationOptionsSchema, t.Unknown()])),
    SendingOptions: t.Optional(t.Intersect([SendingOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SuppressionOptions: t.Optional(t.Intersect([SuppressionOptionsSchema, t.Unknown()])),
    VdmOptions: t.Optional(t.Intersect([VdmOptionsSchema, t.Unknown()])),
  },
  { description: 'Information about a configuration set.' },
)

export const EventDestinationNameSchema = t.String({
  description:
    '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
})

export const EventDestinationSchema = t.Object(
  {
    Name: t.Intersect([EventDestinationNameSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    MatchingEventTypes: t.Intersect([EventTypesSchema, t.Unknown()]),
    KinesisFirehoseDestination: t.Optional(
      t.Intersect([KinesisFirehoseDestinationSchema, t.Unknown()]),
    ),
    CloudWatchDestination: t.Optional(t.Intersect([CloudWatchDestinationSchema, t.Unknown()])),
    SnsDestination: t.Optional(t.Intersect([SnsDestinationSchema, t.Unknown()])),
    PinpointDestination: t.Optional(t.Intersect([PinpointDestinationSchema, t.Unknown()])),
  },
  {
    description:
      'In the Amazon SES API v2, <i>events</i> include message sends, deliveries, opens, clicks, bounces, complaints and delivery delays. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  },
)

export const EventDestinationsSchema = t.Array(EventDestinationSchema)

export const GetConfigurationSetEventDestinationsResponseSchema = t.Object(
  { EventDestinations: t.Optional(t.Intersect([EventDestinationsSchema, t.Unknown()])) },
  { description: 'Information about an event destination for a configuration set.' },
)

export const EmailAddressSchema = t.String()

export const TopicPreferenceListSchema = t.Array(TopicPreferenceSchema)

export const UnsubscribeAllSchema = t.Boolean()

export const AttributesDataSchema = t.String()

export const GetContactResponseSchema = t.Object({
  ContactListName: t.Optional(t.Intersect([ContactListNameSchema, t.Unknown()])),
  EmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
  TopicPreferences: t.Optional(t.Intersect([TopicPreferenceListSchema, t.Unknown()])),
  TopicDefaultPreferences: t.Optional(t.Intersect([TopicPreferenceListSchema, t.Unknown()])),
  UnsubscribeAll: t.Optional(t.Intersect([UnsubscribeAllSchema, t.Unknown()])),
  AttributesData: t.Optional(t.Intersect([AttributesDataSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const TopicsSchema = t.Array(TopicSchema)

export const GetContactListResponseSchema = t.Object({
  ContactListName: t.Optional(t.Intersect([ContactListNameSchema, t.Unknown()])),
  Topics: t.Optional(t.Intersect([TopicsSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const TemplateContentSchema = t.String({
  description: 'The content of the custom verification email template.',
})

export const SuccessRedirectionURLSchema = t.String({
  description:
    'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
})

export const FailureRedirectionURLSchema = t.String({
  description:
    'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
})

export const GetCustomVerificationEmailTemplateResponseSchema = t.Object(
  {
    TemplateName: t.Optional(t.Intersect([EmailTemplateNameSchema, t.Unknown()])),
    FromEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    TemplateSubject: t.Optional(t.Intersect([EmailTemplateSubjectSchema, t.Unknown()])),
    TemplateContent: t.Optional(t.Intersect([TemplateContentSchema, t.Unknown()])),
    SuccessRedirectionURL: t.Optional(t.Intersect([SuccessRedirectionURLSchema, t.Unknown()])),
    FailureRedirectionURL: t.Optional(t.Intersect([FailureRedirectionURLSchema, t.Unknown()])),
  },
  { description: 'The following elements are returned by the service.' },
)

export const IpSchema = t.String({ description: 'An IPv4 address.' })

export const WarmupStatusSchema = t.UnionEnum(['IN_PROGRESS', 'DONE'], {
  description: 'The warmup status of a dedicated IP.',
  default: undefined,
})

export const Percentage100WrapperSchema = t.Integer({ maximum: 9007199254740991 })

export const DedicatedIpSchema = t.Object(
  {
    Ip: t.Intersect([IpSchema, t.Unknown()]),
    WarmupStatus: t.Intersect([WarmupStatusSchema, t.Unknown()]),
    WarmupPercentage: t.Intersect([Percentage100WrapperSchema, t.Unknown()]),
    PoolName: t.Optional(t.Intersect([PoolNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a dedicated IP address that is associated with your Amazon SES account.</p> <p>To learn more about requesting dedicated IP addresses, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/dedicated-ip-case.html">Requesting and Relinquishing Dedicated IP Addresses</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  },
)

export const GetDedicatedIpResponseSchema = t.Object(
  { DedicatedIp: t.Optional(t.Intersect([DedicatedIpSchema, t.Unknown()])) },
  { description: 'Information about a dedicated IP address.' },
)

export const ScalingModeSchema = t.UnionEnum(['STANDARD', 'MANAGED'], { default: undefined })

export const DedicatedIpPoolSchema = t.Object(
  {
    PoolName: t.Intersect([PoolNameSchema, t.Unknown()]),
    ScalingMode: t.Intersect([ScalingModeSchema, t.Unknown()]),
  },
  { description: 'Contains information about a dedicated IP pool.' },
)

export const GetDedicatedIpPoolResponseSchema = t.Object(
  { DedicatedIpPool: t.Optional(t.Intersect([DedicatedIpPoolSchema, t.Unknown()])) },
  { description: 'The following element is returned by the service.' },
)

export const DedicatedIpListSchema = t.Array(DedicatedIpSchema, {
  description:
    'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
})

export const NextTokenSchema = t.String()

export const GetDedicatedIpsResponseSchema = t.Object(
  {
    DedicatedIps: t.Optional(t.Intersect([DedicatedIpListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the dedicated IP addresses that are associated with your Amazon Web Services account.',
  },
)

export const DeliverabilityDashboardAccountStatusSchema = t.UnionEnum(
  ['ACTIVE', 'PENDING_EXPIRATION', 'DISABLED'],
  {
    description:
      'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
    default: undefined,
  },
)

export const DomainSchema = t.String()

export const IspNameSchema = t.String({ description: 'The name of an email provider.' })

export const IspNameListSchema = t.Array(IspNameSchema)

export const InboxPlacementTrackingOptionSchema = t.Object(
  {
    Global: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    TrackedIsps: t.Optional(t.Intersect([IspNameListSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your Amazon Web Services account. This data is available only if you enabled the Deliverability dashboard for the domain.',
  },
)

export const DomainDeliverabilityTrackingOptionSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
    SubscriptionStartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InboxPlacementTrackingOption: t.Optional(
      t.Intersect([InboxPlacementTrackingOptionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  },
)

export const DomainDeliverabilityTrackingOptionsSchema = t.Array(
  DomainDeliverabilityTrackingOptionSchema,
  {
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  },
)

export const GetDeliverabilityDashboardOptionsResponseSchema = t.Object(
  {
    DashboardEnabled: t.Intersect([EnabledSchema, t.Unknown()]),
    SubscriptionExpiryDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AccountStatus: t.Optional(
      t.Intersect([DeliverabilityDashboardAccountStatusSchema, t.Unknown()]),
    ),
    ActiveSubscribedDomains: t.Optional(
      t.Intersect([DomainDeliverabilityTrackingOptionsSchema, t.Unknown()]),
    ),
    PendingExpirationSubscribedDomains: t.Optional(
      t.Intersect([DomainDeliverabilityTrackingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'An object that shows the status of the Deliverability dashboard.' },
)

export const ReportNameSchema = t.String({
  description: 'A name that helps you identify a report generated by the Deliverability dashboard.',
})

export const DeliverabilityTestSubjectSchema = t.String({
  description:
    'The subject line for an email that you submitted in a predictive inbox placement test.',
})

export const DeliverabilityTestReportSchema = t.Object(
  {
    ReportId: t.Optional(t.Intersect([ReportIdSchema, t.Unknown()])),
    ReportName: t.Optional(t.Intersect([ReportNameSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([DeliverabilityTestSubjectSchema, t.Unknown()])),
    FromEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeliverabilityTestStatus: t.Optional(
      t.Intersect([DeliverabilityTestStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'An object that contains metadata related to a predictive inbox placement test.' },
)

export const PercentageSchema = t.Number({
  format: 'double',
  description: 'An object that contains information about inbox placement percentages.',
})

export const PlacementStatisticsSchema = t.Object(
  {
    InboxPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    SpamPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    MissingPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    SpfPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    DkimPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  { description: 'An object that contains inbox placement data for an email provider.' },
)

export const IspPlacementSchema = t.Object(
  {
    IspName: t.Optional(t.Intersect([IspNameSchema, t.Unknown()])),
    PlacementStatistics: t.Optional(t.Intersect([PlacementStatisticsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  },
)

export const IspPlacementsSchema = t.Array(IspPlacementSchema)

export const MessageContentSchema = t.String({ description: 'The body of an email message.' })

export const GetDeliverabilityTestReportResponseSchema = t.Object(
  {
    DeliverabilityTestReport: t.Intersect([DeliverabilityTestReportSchema, t.Unknown()]),
    OverallPlacement: t.Intersect([PlacementStatisticsSchema, t.Unknown()]),
    IspPlacements: t.Intersect([IspPlacementsSchema, t.Unknown()]),
    Message: t.Optional(t.Intersect([MessageContentSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'The results of the predictive inbox placement test.' },
)

export const CampaignIdSchema = t.String()

export const ImageUrlSchema = t.String()

export const SubjectSchema = t.String()

export const IdentitySchema = t.String({ minLength: 1 })

export const IpListSchema = t.Array(IpSchema)

export const VolumeSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'An object that contains information about inbox placement volume.',
})

export const EspSchema = t.String()

export const EspsSchema = t.Array(EspSchema)

export const DomainDeliverabilityCampaignSchema = t.Object(
  {
    CampaignId: t.Optional(t.Intersect([CampaignIdSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([ImageUrlSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    FromAddress: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    SendingIps: t.Optional(t.Intersect([IpListSchema, t.Unknown()])),
    FirstSeenDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastSeenDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InboxCount: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    SpamCount: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    ReadRate: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    DeleteRate: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    ReadDeleteRate: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    ProjectedVolume: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    Esps: t.Optional(t.Intersect([EspsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export const GetDomainDeliverabilityCampaignResponseSchema = t.Object(
  { DomainDeliverabilityCampaign: t.Intersect([DomainDeliverabilityCampaignSchema, t.Unknown()]) },
  {
    description:
      'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for.',
  },
)

export const VolumeStatisticsSchema = t.Object(
  {
    InboxRawCount: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    SpamRawCount: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    ProjectedInbox: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    ProjectedSpam: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about the amount of email that was delivered to recipients.',
  },
)

export const DomainIspPlacementSchema = t.Object(
  {
    IspName: t.Optional(t.Intersect([IspNameSchema, t.Unknown()])),
    InboxRawCount: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    SpamRawCount: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
    InboxPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    SpamPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  },
)

export const DomainIspPlacementsSchema = t.Array(DomainIspPlacementSchema)

export const OverallVolumeSchema = t.Object(
  {
    VolumeStatistics: t.Optional(t.Intersect([VolumeStatisticsSchema, t.Unknown()])),
    ReadRatePercent: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    DomainIspPlacements: t.Optional(t.Intersect([DomainIspPlacementsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about email that was sent from the selected domain.',
  },
)

export const DailyVolumeSchema = t.Object(
  {
    StartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    VolumeStatistics: t.Optional(t.Intersect([VolumeStatisticsSchema, t.Unknown()])),
    DomainIspPlacements: t.Optional(t.Intersect([DomainIspPlacementsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about the volume of email sent on each day of the analysis period.',
  },
)

export const DailyVolumesSchema = t.Array(DailyVolumeSchema)

export const GetDomainStatisticsReportResponseSchema = t.Object(
  {
    OverallVolume: t.Intersect([OverallVolumeSchema, t.Unknown()]),
    DailyVolumes: t.Intersect([DailyVolumesSchema, t.Unknown()]),
  },
  {
    description:
      'An object that includes statistics that are related to the domain that you specified.',
  },
)

export const MailFromDomainNameSchema = t.String({
  description: 'The domain to use as a MAIL FROM domain.',
})

export const MailFromDomainStatusSchema = t.UnionEnum(
  ['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE'],
  {
    description:
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
    default: undefined,
  },
)

export const BehaviorOnMxFailureSchema = t.UnionEnum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'], {
  description:
    "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  default: undefined,
})

export const MailFromAttributesSchema = t.Object(
  {
    MailFromDomain: t.Intersect([MailFromDomainNameSchema, t.Unknown()]),
    MailFromDomainStatus: t.Intersect([MailFromDomainStatusSchema, t.Unknown()]),
    BehaviorOnMxFailure: t.Intersect([BehaviorOnMxFailureSchema, t.Unknown()]),
  },
  { description: 'A list of attributes that are associated with a MAIL FROM domain.' },
)

export const PolicySchema = t.String({
  minLength: 1,
  description:
    '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
})

export const PolicyMapSchema = t.Record(t.String(), PolicySchema, {
  description:
    'An object that contains mapping between <code>PolicyName</code> and <code>Policy</code> text.',
})

export const VerificationStatusSchema = t.UnionEnum(
  ['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE', 'NOT_STARTED'],
  { default: undefined },
)

export const GetEmailIdentityResponseSchema = t.Object(
  {
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    FeedbackForwardingStatus: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    VerifiedForSendingStatus: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    DkimAttributes: t.Optional(t.Intersect([DkimAttributesSchema, t.Unknown()])),
    MailFromAttributes: t.Optional(t.Intersect([MailFromAttributesSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([PolicyMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
    VerificationStatus: t.Optional(t.Intersect([VerificationStatusSchema, t.Unknown()])),
  },
  { description: 'Details about an email identity.' },
)

export const GetEmailIdentityPoliciesResponseSchema = t.Object(
  { Policies: t.Optional(t.Intersect([PolicyMapSchema, t.Unknown()])) },
  { description: 'Identity policies associated with email identity.' },
)

export const EmailTemplateContentSchema = t.Object(
  {
    Subject: t.Optional(t.Intersect([EmailTemplateSubjectSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([EmailTemplateTextSchema, t.Unknown()])),
    Html: t.Optional(t.Intersect([EmailTemplateHtmlSchema, t.Unknown()])),
  },
  {
    description:
      'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  },
)

export const GetEmailTemplateResponseSchema = t.Object(
  {
    TemplateName: t.Intersect([EmailTemplateNameSchema, t.Unknown()]),
    TemplateContent: t.Intersect([EmailTemplateContentSchema, t.Unknown()]),
  },
  { description: 'The following element is returned by the service.' },
)

export const ImportDestinationSchema = t.Object(
  {
    SuppressionListDestination: t.Optional(
      t.Intersect([SuppressionListDestinationSchema, t.Unknown()]),
    ),
    ContactListDestination: t.Optional(t.Intersect([ContactListDestinationSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains details about the resource destination the import job is going to target.',
  },
)

export const ImportDataSourceSchema = t.Object(
  {
    S3Url: t.Intersect([S3UrlSchema, t.Unknown()]),
    DataFormat: t.Intersect([DataFormatSchema, t.Unknown()]),
  },
  { description: 'An object that contains details about the data source of the import job.' },
)

export const FailedRecordsS3UrlSchema = t.String()

export const ErrorMessageSchema = t.String()

export const FailureInfoSchema = t.Object(
  {
    FailedRecordsS3Url: t.Optional(t.Intersect([FailedRecordsS3UrlSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'An object that contains the failure details about an import job.' },
)

export const JobStatusSchema = t.UnionEnum(['CREATED', 'PROCESSING', 'COMPLETED', 'FAILED'], {
  description: 'The status of the import job.',
  default: undefined,
})

export const ProcessedRecordsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const FailedRecordsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GetImportJobResponseSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    ImportDestination: t.Optional(t.Intersect([ImportDestinationSchema, t.Unknown()])),
    ImportDataSource: t.Optional(t.Intersect([ImportDataSourceSchema, t.Unknown()])),
    FailureInfo: t.Optional(t.Intersect([FailureInfoSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ProcessedRecordsCount: t.Optional(t.Intersect([ProcessedRecordsCountSchema, t.Unknown()])),
    FailedRecordsCount: t.Optional(t.Intersect([FailedRecordsCountSchema, t.Unknown()])),
  },
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const OutboundMessageIdSchema = t.String()

export const FeedbackIdSchema = t.String()

export const SuppressedDestinationAttributesSchema = t.Object(
  {
    MessageId: t.Optional(t.Intersect([OutboundMessageIdSchema, t.Unknown()])),
    FeedbackId: t.Optional(t.Intersect([FeedbackIdSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains additional attributes that are related an email address that is on the suppression list for your account.',
  },
)

export const SuppressedDestinationSchema = t.Object(
  {
    EmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    Reason: t.Intersect([SuppressionListReasonSchema, t.Unknown()]),
    LastUpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([SuppressedDestinationAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about an email address that is on the suppression list for your account.',
  },
)

export const GetSuppressedDestinationResponseSchema = t.Object(
  { SuppressedDestination: t.Intersect([SuppressedDestinationSchema, t.Unknown()]) },
  { description: 'Information about the suppressed email address.' },
)

export const ConfigurationSetNameListSchema = t.Array(ConfigurationSetNameSchema)

export const ListConfigurationSetsResponseSchema = t.Object(
  {
    ConfigurationSets: t.Optional(t.Intersect([ConfigurationSetNameListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'A list of configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export const ContactListSchema = t.Object(
  {
    ContactListName: t.Optional(t.Intersect([ContactListNameSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A list that contains contacts that have subscribed to a particular topic or topics.',
  },
)

export const ListOfContactListsSchema = t.Array(ContactListSchema)

export const ListContactListsResponseSchema = t.Object({
  ContactLists: t.Optional(t.Intersect([ListOfContactListsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ContactSchema = t.Object(
  {
    EmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    TopicPreferences: t.Optional(t.Intersect([TopicPreferenceListSchema, t.Unknown()])),
    TopicDefaultPreferences: t.Optional(t.Intersect([TopicPreferenceListSchema, t.Unknown()])),
    UnsubscribeAll: t.Optional(t.Intersect([UnsubscribeAllSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A contact is the end-user who is receiving the email.' },
)

export const ListOfContactsSchema = t.Array(ContactSchema)

export const ListContactsResponseSchema = t.Object({
  Contacts: t.Optional(t.Intersect([ListOfContactsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const UseDefaultIfPreferenceUnavailableSchema = t.Boolean()

export const TopicFilterSchema = t.Object(
  {
    TopicName: t.Optional(t.Intersect([TopicNameSchema, t.Unknown()])),
    UseDefaultIfPreferenceUnavailable: t.Optional(
      t.Intersect([UseDefaultIfPreferenceUnavailableSchema, t.Unknown()]),
    ),
  },
  { description: 'Used for filtering by a specific topic preference.' },
)

export const CustomVerificationEmailTemplateMetadataSchema = t.Object(
  {
    TemplateName: t.Optional(t.Intersect([EmailTemplateNameSchema, t.Unknown()])),
    FromEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    TemplateSubject: t.Optional(t.Intersect([EmailTemplateSubjectSchema, t.Unknown()])),
    SuccessRedirectionURL: t.Optional(t.Intersect([SuccessRedirectionURLSchema, t.Unknown()])),
    FailureRedirectionURL: t.Optional(t.Intersect([FailureRedirectionURLSchema, t.Unknown()])),
  },
  { description: 'Contains information about a custom verification email template.' },
)

export const CustomVerificationEmailTemplatesListSchema = t.Array(
  CustomVerificationEmailTemplateMetadataSchema,
  { description: 'A list of the custom verification email templates that exist in your account.' },
)

export const ListCustomVerificationEmailTemplatesResponseSchema = t.Object(
  {
    CustomVerificationEmailTemplates: t.Optional(
      t.Intersect([CustomVerificationEmailTemplatesListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The following elements are returned by the service.' },
)

export const ListOfDedicatedIpPoolsSchema = t.Array(PoolNameSchema, {
  description:
    'A list of dedicated IP pools that are associated with your Amazon Web Services account.',
})

export const ListDedicatedIpPoolsResponseSchema = t.Object(
  {
    DedicatedIpPools: t.Optional(t.Intersect([ListOfDedicatedIpPoolsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'A list of dedicated IP pools.' },
)

export const DeliverabilityTestReportsSchema = t.Array(DeliverabilityTestReportSchema)

export const ListDeliverabilityTestReportsResponseSchema = t.Object(
  {
    DeliverabilityTestReports: t.Intersect([DeliverabilityTestReportsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  },
)

export const DomainDeliverabilityCampaignListSchema = t.Array(DomainDeliverabilityCampaignSchema, {
  description: '<p/>',
})

export const ListDomainDeliverabilityCampaignsResponseSchema = t.Object(
  {
    DomainDeliverabilityCampaigns: t.Intersect([
      DomainDeliverabilityCampaignListSchema,
      t.Unknown(),
    ]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain.',
  },
)

export const IdentityInfoSchema = t.Object(
  {
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    VerificationStatus: t.Optional(t.Intersect([VerificationStatusSchema, t.Unknown()])),
  },
  { description: 'Information about an email identity.' },
)

export const IdentityInfoListSchema = t.Array(IdentityInfoSchema)

export const ListEmailIdentitiesResponseSchema = t.Object(
  {
    EmailIdentities: t.Optional(t.Intersect([IdentityInfoListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      "A list of all of the identities that you've attempted to verify, regardless of whether or not those identities were successfully verified.",
  },
)

export const EmailTemplateMetadataSchema = t.Object(
  {
    TemplateName: t.Optional(t.Intersect([EmailTemplateNameSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about an email template.' },
)

export const EmailTemplateMetadataListSchema = t.Array(EmailTemplateMetadataSchema, {
  description: 'A list of the EmailTemplateMetadata object.',
})

export const ListEmailTemplatesResponseSchema = t.Object(
  {
    TemplatesMetadata: t.Optional(t.Intersect([EmailTemplateMetadataListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The following elements are returned by the service.' },
)

export const ImportJobSummarySchema = t.Object(
  {
    JobId: t.Optional(JobIdSchema),
    ImportDestination: t.Optional(ImportDestinationSchema),
    JobStatus: t.Optional(JobStatusSchema),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ProcessedRecordsCount: t.Optional(t.Intersect([ProcessedRecordsCountSchema, t.Unknown()])),
    FailedRecordsCount: t.Optional(t.Intersect([FailedRecordsCountSchema, t.Unknown()])),
  },
  { description: 'A summary of the import job.' },
)

export const ImportJobSummaryListSchema = t.Array(ImportJobSummarySchema, {
  description: 'A list of the import job summaries.',
})

export const ListImportJobsResponseSchema = t.Object(
  {
    ImportJobs: t.Optional(t.Intersect([ImportJobSummaryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const RecommendationTypeSchema = t.UnionEnum(['DKIM', 'DMARC', 'SPF', 'BIMI'], {
  default: undefined,
})

export const RecommendationDescriptionSchema = t.String()

export const RecommendationStatusSchema = t.UnionEnum(['OPEN', 'FIXED'], { default: undefined })

export const RecommendationImpactSchema = t.UnionEnum(['LOW', 'HIGH'], { default: undefined })

export const RecommendationSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RecommendationTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RecommendationDescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RecommendationStatusSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Impact: t.Optional(t.Intersect([RecommendationImpactSchema, t.Unknown()])),
  },
  { description: 'A recommendation generated for your account.' },
)

export const RecommendationsListSchema = t.Array(RecommendationSchema)

export const ListRecommendationsResponseSchema = t.Object(
  {
    Recommendations: t.Optional(t.Intersect([RecommendationsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the response to your request to retrieve the list of recommendations for your account.',
  },
)

export const ListRecommendationFilterValueSchema = t.String({ minLength: 1, maxLength: 512 })

export const SuppressedDestinationSummarySchema = t.Object(
  {
    EmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    Reason: t.Intersect([SuppressionListReasonSchema, t.Unknown()]),
    LastUpdateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'A summary that describes the suppressed email address.' },
)

export const SuppressedDestinationSummariesSchema = t.Array(SuppressedDestinationSummarySchema)

export const ListSuppressedDestinationsResponseSchema = t.Object(
  {
    SuppressedDestinationSummaries: t.Optional(
      t.Intersect([SuppressedDestinationSummariesSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'A list of suppressed email addresses.' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Intersect([TagListSchema, t.Unknown()]),
})

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutAccountDetailsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const ConflictExceptionSchema = t.Unknown()

export const PutAccountSendingAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutAccountSuppressionAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutAccountVdmAttributesResponseSchema = t.Object({})

export const PutConfigurationSetDeliveryOptionsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutConfigurationSetReputationOptionsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutConfigurationSetSendingOptionsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutConfigurationSetSuppressionOptionsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutConfigurationSetTrackingOptionsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutConfigurationSetVdmOptionsResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutDedicatedIpInPoolResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutDedicatedIpPoolScalingAttributesResponseSchema = t.Object(
  {},
  {
    example: {},
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutDedicatedIpWarmupAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutDeliverabilityDashboardOptionResponseSchema = t.Object(
  {},
  { description: 'A response that indicates whether the Deliverability dashboard is enabled.' },
)

export const PutEmailIdentityConfigurationSetAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const PutEmailIdentityDkimAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutEmailIdentityDkimSigningAttributesResponseSchema = t.Object(
  {
    DkimStatus: t.Optional(t.Intersect([DkimStatusSchema, t.Unknown()])),
    DkimTokens: t.Optional(t.Intersect([DnsTokenListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>If the action is successful, the service sends back an HTTP 200 response.</p> <p>The following data is returned in JSON format by the service.</p>',
  },
)

export const PutEmailIdentityFeedbackAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutEmailIdentityMailFromAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutSuppressedDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const BulkEmailStatusSchema = t.UnionEnum(
  [
    'SUCCESS',
    'MESSAGE_REJECTED',
    'MAIL_FROM_DOMAIN_NOT_VERIFIED',
    'CONFIGURATION_SET_NOT_FOUND',
    'TEMPLATE_NOT_FOUND',
    'ACCOUNT_SUSPENDED',
    'ACCOUNT_THROTTLED',
    'ACCOUNT_DAILY_QUOTA_EXCEEDED',
    'INVALID_SENDING_POOL_NAME',
    'ACCOUNT_SENDING_PAUSED',
    'CONFIGURATION_SET_SENDING_PAUSED',
    'INVALID_PARAMETER',
    'TRANSIENT_FAILURE',
    'FAILED',
  ],
  { default: undefined },
)

export const BulkEmailEntryResultSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([BulkEmailStatusSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    MessageId: t.Optional(t.Intersect([OutboundMessageIdSchema, t.Unknown()])),
  },
  {
    description:
      'The result of the <code>SendBulkEmail</code> operation of each specified <code>BulkEmailEntry</code>.',
  },
)

export const BulkEmailEntryResultListSchema = t.Array(BulkEmailEntryResultSchema, {
  description: 'A list of <code>BulkMailEntry</code> objects.',
})

export const SendBulkEmailResponseSchema = t.Object(
  { BulkEmailEntryResults: t.Intersect([BulkEmailEntryResultListSchema, t.Unknown()]) },
  { description: 'The following data is returned in JSON format by the service.' },
)

export const MessageTagNameSchema = t.String({
  description:
    '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export const MessageTagValueSchema = t.String({
  description:
    '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export const MessageTagSchema = t.Object(
  {
    Name: t.Intersect([MessageTagNameSchema, t.Unknown()]),
    Value: t.Intersect([MessageTagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  },
)

export const EmailAddressListSchema = t.Array(EmailAddressSchema)

export const DestinationSchema = t.Object(
  {
    ToAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
    CcAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
    BccAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  },
)

export const MessageTagListSchema = t.Array(MessageTagSchema, {
  description: 'A list of message tags.',
})

export const ReplacementTemplateSchema = t.Object(
  { ReplacementTemplateData: t.Optional(t.Intersect([EmailTemplateDataSchema, t.Unknown()])) },
  {
    description:
      'An object which contains <code>ReplacementTemplateData</code> to be used for a specific <code>BulkEmailEntry</code>.',
  },
)

export const ReplacementEmailContentSchema = t.Object(
  { ReplacementTemplate: t.Optional(t.Intersect([ReplacementTemplateSchema, t.Unknown()])) },
  {
    description:
      'The <code>ReplaceEmailContent</code> object to be used for a specific <code>BulkEmailEntry</code>. The <code>ReplacementTemplate</code> can be specified within this object.',
  },
)

export const BulkEmailEntrySchema = t.Object({
  Destination: t.Intersect([DestinationSchema, t.Unknown()]),
  ReplacementTags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
  ReplacementEmailContent: t.Optional(t.Intersect([ReplacementEmailContentSchema, t.Unknown()])),
})

export const SendCustomVerificationEmailResponseSchema = t.Object(
  { MessageId: t.Optional(t.Intersect([OutboundMessageIdSchema, t.Unknown()])) },
  { description: 'The following element is returned by the service.' },
)

export const SendEmailResponseSchema = t.Object(
  { MessageId: t.Optional(t.Intersect([OutboundMessageIdSchema, t.Unknown()])) },
  { description: 'A unique message ID that you receive when an email is accepted for sending.' },
)

export const TagResourceResponseSchema = t.Object({})

export const RenderedEmailTemplateSchema = t.String({
  description:
    'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
})

export const TestRenderEmailTemplateResponseSchema = t.Object(
  { RenderedTemplate: t.Intersect([RenderedEmailTemplateSchema, t.Unknown()]) },
  { description: 'The following element is returned by the service.' },
)

export const UntagResourceResponseSchema = t.Object({})

export const UpdateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const UpdateContactResponseSchema = t.Object({})

export const UpdateContactListResponseSchema = t.Object({})

export const UpdateCustomVerificationEmailTemplateResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const UpdateEmailIdentityPolicyResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const UpdateEmailTemplateResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const BatchGetMetricDataQueriesSchema = t.Array(BatchGetMetricDataQuerySchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchGetMetricDataRequestSchema = t.Object(
  { Queries: t.Intersect([BatchGetMetricDataQueriesSchema, t.Unknown()]) },
  {
    title: 'BatchGetMetricDataRequest',
    description: 'Represents a request to retrieve a batch of metric data.',
  },
)

export const BlacklistItemNamesSchema = t.Array(BlacklistItemNameSchema)

export const BulkEmailContentSchema = t.Object(
  { Template: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])) },
  {
    description:
      'An object that contains the body of the message. You can specify a template message.',
  },
)

export const BulkEmailEntryListSchema = t.Array(BulkEmailEntrySchema, {
  description: 'A list of <code>BulkEmailEntry</code> objects.',
})

export const EventDestinationDefinitionSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    MatchingEventTypes: t.Optional(t.Intersect([EventTypesSchema, t.Unknown()])),
    KinesisFirehoseDestination: t.Optional(
      t.Intersect([KinesisFirehoseDestinationSchema, t.Unknown()]),
    ),
    CloudWatchDestination: t.Optional(t.Intersect([CloudWatchDestinationSchema, t.Unknown()])),
    SnsDestination: t.Optional(t.Intersect([SnsDestinationSchema, t.Unknown()])),
    PinpointDestination: t.Optional(t.Intersect([PinpointDestinationSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  },
)

export const CreateConfigurationSetEventDestinationRequestSchema = t.Object(
  {
    EventDestinationName: t.Intersect([EventDestinationNameSchema, t.Unknown()]),
    EventDestination: t.Intersect([EventDestinationDefinitionSchema, t.Unknown()]),
  },
  {
    title: 'CreateConfigurationSetEventDestinationRequest',
    description: 'A request to add an event destination to a configuration set.',
  },
)

export const CreateConfigurationSetRequestSchema = t.Object(
  {
    ConfigurationSetName: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]),
    TrackingOptions: t.Optional(t.Intersect([TrackingOptionsSchema, t.Unknown()])),
    DeliveryOptions: t.Optional(t.Intersect([DeliveryOptionsSchema, t.Unknown()])),
    ReputationOptions: t.Optional(t.Intersect([ReputationOptionsSchema, t.Unknown()])),
    SendingOptions: t.Optional(t.Intersect([SendingOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SuppressionOptions: t.Optional(SuppressionOptionsSchema),
    VdmOptions: t.Optional(t.Intersect([VdmOptionsSchema, t.Unknown()])),
  },
  {
    title: 'CreateConfigurationSetRequest',
    description: 'A request to create a configuration set.',
  },
)

export const CreateContactListRequestSchema = t.Object(
  {
    ContactListName: t.Intersect([ContactListNameSchema, t.Unknown()]),
    Topics: t.Optional(t.Intersect([TopicsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateContactListRequest' },
)

export const CreateContactRequestSchema = t.Object(
  {
    EmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    TopicPreferences: t.Optional(t.Intersect([TopicPreferenceListSchema, t.Unknown()])),
    UnsubscribeAll: t.Optional(t.Intersect([UnsubscribeAllSchema, t.Unknown()])),
    AttributesData: t.Optional(t.Intersect([AttributesDataSchema, t.Unknown()])),
  },
  { title: 'CreateContactRequest' },
)

export const CreateCustomVerificationEmailTemplateRequestSchema = t.Object(
  {
    TemplateName: t.Intersect([EmailTemplateNameSchema, t.Unknown()]),
    FromEmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    TemplateSubject: t.Intersect([EmailTemplateSubjectSchema, t.Unknown()]),
    TemplateContent: t.Intersect([TemplateContentSchema, t.Unknown()]),
    SuccessRedirectionURL: t.Intersect([SuccessRedirectionURLSchema, t.Unknown()]),
    FailureRedirectionURL: t.Intersect([FailureRedirectionURLSchema, t.Unknown()]),
  },
  {
    title: 'CreateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to create a custom verification email template.',
  },
)

export const CreateDedicatedIpPoolRequestSchema = t.Object(
  {
    PoolName: t.Intersect([PoolNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ScalingMode: t.Optional(t.Intersect([ScalingModeSchema, t.Unknown()])),
  },
  {
    title: 'CreateDedicatedIpPoolRequest',
    description: 'A request to create a new dedicated IP pool.',
  },
)

export const EmailContentSchema = t.Object(
  {
    Simple: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    Raw: t.Optional(t.Intersect([RawMessageSchema, t.Unknown()])),
    Template: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  },
)

export const CreateDeliverabilityTestReportRequestSchema = t.Object(
  {
    ReportName: t.Optional(t.Intersect([ReportNameSchema, t.Unknown()])),
    FromEmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    Content: t.Intersect([EmailContentSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateDeliverabilityTestReportRequest',
    description:
      'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. We send that message to special email addresses spread across several major email providers around the world. The test takes about 24 hours to complete. When the test is complete, you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  },
)

export const PolicyNameSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description:
    '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
})

export const CreateEmailIdentityPolicyRequestSchema = t.Object(
  { Policy: t.Intersect([PolicySchema, t.Unknown()]) },
  {
    title: 'CreateEmailIdentityPolicyRequest',
    description:
      'Represents a request to create a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  },
)

export const DkimSigningAttributesSchema = t.Object(
  {
    DomainSigningSelector: t.Optional(t.Intersect([SelectorSchema, t.Unknown()])),
    DomainSigningPrivateKey: t.Optional(t.Intersect([PrivateKeySchema, t.Unknown()])),
    NextSigningKeyLength: t.Optional(t.Intersect([DkimSigningKeyLengthSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
  },
)

export const CreateEmailIdentityRequestSchema = t.Object(
  {
    EmailIdentity: t.Intersect([IdentitySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DkimSigningAttributes: t.Optional(t.Intersect([DkimSigningAttributesSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
  },
  {
    title: 'CreateEmailIdentityRequest',
    description:
      'A request to begin the verification process for an email identity (an email address or domain).',
  },
)

export const CreateEmailTemplateRequestSchema = t.Object(
  {
    TemplateName: t.Intersect([EmailTemplateNameSchema, t.Unknown()]),
    TemplateContent: t.Intersect([EmailTemplateContentSchema, t.Unknown()]),
  },
  {
    title: 'CreateEmailTemplateRequest',
    description:
      'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const CreateImportJobRequestSchema = t.Object(
  {
    ImportDestination: t.Intersect([ImportDestinationSchema, t.Unknown()]),
    ImportDataSource: t.Intersect([ImportDataSourceSchema, t.Unknown()]),
  },
  {
    title: 'CreateImportJobRequest',
    description:
      'Represents a request to create an import job from a data source for a data destination.',
  },
)

export const DeleteConfigurationSetEventDestinationRequestSchema = t.Object(
  {},
  {
    title: 'DeleteConfigurationSetEventDestinationRequest',
    description: 'A request to delete an event destination from a configuration set.',
  },
)

export const DeleteConfigurationSetRequestSchema = t.Object(
  {},
  {
    title: 'DeleteConfigurationSetRequest',
    description: 'A request to delete a configuration set.',
  },
)

export const DeleteContactListRequestSchema = t.Object({}, { title: 'DeleteContactListRequest' })

export const DeleteContactRequestSchema = t.Object({}, { title: 'DeleteContactRequest' })

export const DeleteCustomVerificationEmailTemplateRequestSchema = t.Object(
  {},
  {
    title: 'DeleteCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to delete an existing custom verification email template.',
  },
)

export const DeleteDedicatedIpPoolRequestSchema = t.Object(
  {},
  {
    title: 'DeleteDedicatedIpPoolRequest',
    description: 'A request to delete a dedicated IP pool.',
  },
)

export const DeleteEmailIdentityPolicyRequestSchema = t.Object(
  {},
  {
    title: 'DeleteEmailIdentityPolicyRequest',
    description:
      'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteEmailIdentityRequestSchema = t.Object(
  {},
  {
    title: 'DeleteEmailIdentityRequest',
    description:
      'A request to delete an existing email identity. When you delete an identity, you lose the ability to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  },
)

export const DeleteEmailTemplateRequestSchema = t.Object(
  {},
  {
    title: 'DeleteEmailTemplateRequest',
    description:
      'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const DeleteSuppressedDestinationRequestSchema = t.Object(
  {},
  {
    title: 'DeleteSuppressedDestinationRequest',
    description: 'A request to remove an email address from the suppression list for your account.',
  },
)

export const EnabledWrapperSchema = t.Boolean()

export const GetAccountRequestSchema = t.Object(
  {},
  {
    title: 'GetAccountRequest',
    description:
      'A request to obtain information about the email-sending capabilities of your Amazon SES account.',
  },
)

export const GetBlacklistReportsRequestSchema = t.Object(
  {},
  {
    title: 'GetBlacklistReportsRequest',
    description:
      'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  },
)

export const GetConfigurationSetEventDestinationsRequestSchema = t.Object(
  {},
  {
    title: 'GetConfigurationSetEventDestinationsRequest',
    description:
      'A request to obtain information about the event destinations for a configuration set.',
  },
)

export const GetConfigurationSetRequestSchema = t.Object(
  {},
  {
    title: 'GetConfigurationSetRequest',
    description: 'A request to obtain information about a configuration set.',
  },
)

export const GetContactListRequestSchema = t.Object({}, { title: 'GetContactListRequest' })

export const GetContactRequestSchema = t.Object({}, { title: 'GetContactRequest' })

export const GetCustomVerificationEmailTemplateRequestSchema = t.Object(
  {},
  {
    title: 'GetCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to retrieve an existing custom verification email template.',
  },
)

export const GetDedicatedIpPoolRequestSchema = t.Object(
  {},
  {
    title: 'GetDedicatedIpPoolRequest',
    description: 'A request to obtain more information about a dedicated IP pool.',
  },
)

export const GetDedicatedIpRequestSchema = t.Object(
  {},
  {
    title: 'GetDedicatedIpRequest',
    description: 'A request to obtain more information about a dedicated IP address.',
  },
)

export const MaxItemsSchema = t.Integer({ maximum: 9007199254740991 })

export const GetDedicatedIpsRequestSchema = t.Object(
  {},
  {
    title: 'GetDedicatedIpsRequest',
    description: 'A request to obtain more information about dedicated IP pools.',
  },
)

export const GetDeliverabilityDashboardOptionsRequestSchema = t.Object(
  {},
  {
    title: 'GetDeliverabilityDashboardOptionsRequest',
    description:
      '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Web Services account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for your domains. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  },
)

export const GetDeliverabilityTestReportRequestSchema = t.Object(
  {},
  {
    title: 'GetDeliverabilityTestReportRequest',
    description: 'A request to retrieve the results of a predictive inbox placement test.',
  },
)

export const GetDomainDeliverabilityCampaignRequestSchema = t.Object(
  {},
  {
    title: 'GetDomainDeliverabilityCampaignRequest',
    description:
      'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export const GetDomainStatisticsReportRequestSchema = t.Object(
  {},
  {
    title: 'GetDomainStatisticsReportRequest',
    description: 'A request to obtain deliverability metrics for a domain.',
  },
)

export const GetEmailIdentityPoliciesRequestSchema = t.Object(
  {},
  {
    title: 'GetEmailIdentityPoliciesRequest',
    description: 'A request to return the policies of an email identity.',
  },
)

export const GetEmailIdentityRequestSchema = t.Object(
  {},
  {
    title: 'GetEmailIdentityRequest',
    description: 'A request to return details about an email identity.',
  },
)

export const GetEmailTemplateRequestSchema = t.Object(
  {},
  {
    title: 'GetEmailTemplateRequest',
    description:
      'Represents a request to display the template object (which includes the subject line, HTML part and text part) for the template you specify.',
  },
)

export const GetImportJobRequestSchema = t.Object(
  {},
  {
    title: 'GetImportJobRequest',
    description:
      'Represents a request for information about an import job using the import job ID.',
  },
)

export const GetSuppressedDestinationRequestSchema = t.Object(
  {},
  {
    title: 'GetSuppressedDestinationRequest',
    description:
      "A request to retrieve information about an email address that's on the suppression list for your account.",
  },
)

export const ImportDestinationTypeSchema = t.UnionEnum(['SUPPRESSION_LIST', 'CONTACT_LIST'], {
  description:
    'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
  default: undefined,
})

export const ListConfigurationSetsRequestSchema = t.Object(
  {},
  {
    title: 'ListConfigurationSetsRequest',
    description:
      'A request to obtain a list of configuration sets for your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export const ListContactListsRequestSchema = t.Object({}, { title: 'ListContactListsRequest' })

export const ListContactsFilterSchema = t.Object(
  {
    FilteredStatus: t.Optional(t.Intersect([SubscriptionStatusSchema, t.Unknown()])),
    TopicFilter: t.Optional(t.Intersect([TopicFilterSchema, t.Unknown()])),
  },
  { description: 'A filter that can be applied to a list of contacts.' },
)

export const ListContactsRequestSchema = t.Object(
  { Filter: t.Optional(t.Intersect([ListContactsFilterSchema, t.Unknown()])) },
  { title: 'ListContactsRequest' },
)

export const ListCustomVerificationEmailTemplatesRequestSchema = t.Object(
  {},
  {
    title: 'ListCustomVerificationEmailTemplatesRequest',
    description:
      'Represents a request to list the existing custom verification email templates for your account.',
  },
)

export const ListDedicatedIpPoolsRequestSchema = t.Object(
  {},
  {
    title: 'ListDedicatedIpPoolsRequest',
    description: 'A request to obtain a list of dedicated IP pools.',
  },
)

export const ListDeliverabilityTestReportsRequestSchema = t.Object(
  {},
  {
    title: 'ListDeliverabilityTestReportsRequest',
    description:
      "A request to list all of the predictive inbox placement tests that you've performed.",
  },
)

export const ListDomainDeliverabilityCampaignsRequestSchema = t.Object(
  {},
  {
    title: 'ListDomainDeliverabilityCampaignsRequest',
    description:
      'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard.',
  },
)

export const ListEmailIdentitiesRequestSchema = t.Object(
  {},
  {
    title: 'ListEmailIdentitiesRequest',
    description:
      "A request to list all of the email identities associated with your Amazon Web Services account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  },
)

export const ListEmailTemplatesRequestSchema = t.Object(
  {},
  {
    title: 'ListEmailTemplatesRequest',
    description:
      'Represents a request to list the email templates present in your Amazon SES account in the current Amazon Web Services Region. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const ListImportJobsRequestSchema = t.Object(
  { ImportDestinationType: t.Optional(t.Intersect([ImportDestinationTypeSchema, t.Unknown()])) },
  {
    title: 'ListImportJobsRequest',
    description:
      'Represents a request to list all of the import jobs for a data destination within the specified maximum number of import jobs.',
  },
)

export const ListManagementOptionsSchema = t.Object(
  {
    ContactListName: t.Intersect([ContactListNameSchema, t.Unknown()]),
    TopicName: t.Optional(t.Intersect([TopicNameSchema, t.Unknown()])),
  },
  {
    description:
      'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
  },
)

export const ListRecommendationsFilterSchema = t.Record(
  t.String(),
  ListRecommendationFilterValueSchema,
  {
    minProperties: 1,
    maxProperties: 2,
    description:
      'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
  },
)

export const ListRecommendationsFilterKeySchema = t.UnionEnum(
  ['TYPE', 'IMPACT', 'STATUS', 'RESOURCE_ARN'],
  {
    description:
      '<p>The <code>ListRecommendations</code> filter type. This can be one of the following:</p> <ul> <li> <p> <code>TYPE</code> – The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.</p> </li> <li> <p> <code>IMPACT</code> – The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.</p> </li> <li> <p> <code>STATUS</code> – The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.</p> </li> <li> <p> <code>RESOURCE_ARN</code> – The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> </li> </ul>',
    default: undefined,
  },
)

export const ListRecommendationsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([ListRecommendationsFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([MaxItemsSchema, t.Unknown()])),
  },
  {
    title: 'ListRecommendationsRequest',
    description: 'Represents a request to list the existing recommendations for your account.',
  },
)

export const ListSuppressedDestinationsRequestSchema = t.Object(
  {},
  {
    title: 'ListSuppressedDestinationsRequest',
    description:
      'A request to obtain a list of email destinations that are on the suppression list for your account.',
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const MetricDimensionNameSchema = t.UnionEnum(
  ['EMAIL_IDENTITY', 'CONFIGURATION_SET', 'ISP'],
  {
    description:
      '<p>The <code>BatchGetMetricDataQuery</code> dimension name. This can be one of the following:</p> <ul> <li> <p> <code>EMAIL_IDENTITY</code> – The email identity used when sending messages.</p> </li> <li> <p> <code>CONFIGURATION_SET</code> – The configuration set used when sending messages (if one was used).</p> </li> <li> <p> <code>ISP</code> – The recipient ISP (e.g. <code>Gmail</code>, <code>Yahoo</code>, etc.).</p> </li> </ul>',
    default: undefined,
  },
)

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = t.Object(
  { AutoWarmupEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutAccountDedicatedIpWarmupAttributesRequest',
    description: 'A request to enable or disable the automatic IP address warm-up feature.',
  },
)

export const PutAccountDetailsRequestSchema = t.Object(
  {
    MailType: t.Intersect([MailTypeSchema, t.Unknown()]),
    WebsiteURL: t.Intersect([WebsiteURLSchema, t.Unknown()]),
    ContactLanguage: t.Optional(t.Intersect([ContactLanguageSchema, t.Unknown()])),
    UseCaseDescription: t.Intersect([UseCaseDescriptionSchema, t.Unknown()]),
    AdditionalContactEmailAddresses: t.Optional(
      t.Intersect([AdditionalContactEmailAddressesSchema, t.Unknown()]),
    ),
    ProductionAccessEnabled: t.Optional(t.Intersect([EnabledWrapperSchema, t.Unknown()])),
  },
  { title: 'PutAccountDetailsRequest', description: 'A request to submit new account details.' },
)

export const PutAccountSendingAttributesRequestSchema = t.Object(
  { SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutAccountSendingAttributesRequest',
    description: 'A request to change the ability of your account to send email.',
  },
)

export const PutAccountSuppressionAttributesRequestSchema = t.Object(
  { SuppressedReasons: t.Optional(t.Intersect([SuppressionListReasonsSchema, t.Unknown()])) },
  {
    title: 'PutAccountSuppressionAttributesRequest',
    description: "A request to change your account's suppression preferences.",
  },
)

export const PutAccountVdmAttributesRequestSchema = t.Object(
  { VdmAttributes: t.Intersect([VdmAttributesSchema, t.Unknown()]) },
  {
    title: 'PutAccountVdmAttributesRequest',
    description: 'A request to submit new account VDM attributes.',
  },
)

export const SendingPoolNameSchema = t.String({
  description: 'The name of the dedicated IP pool to associate with the configuration set.',
})

export const PutConfigurationSetDeliveryOptionsRequestSchema = t.Object(
  {
    TlsPolicy: t.Optional(t.Intersect([TlsPolicySchema, t.Unknown()])),
    SendingPoolName: t.Optional(t.Intersect([SendingPoolNameSchema, t.Unknown()])),
  },
  {
    title: 'PutConfigurationSetDeliveryOptionsRequest',
    description: 'A request to associate a configuration set with a dedicated IP pool.',
  },
)

export const PutConfigurationSetReputationOptionsRequestSchema = t.Object(
  { ReputationMetricsEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutConfigurationSetReputationOptionsRequest',
    description:
      'A request to enable or disable tracking of reputation metrics for a configuration set.',
  },
)

export const PutConfigurationSetSendingOptionsRequestSchema = t.Object(
  { SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutConfigurationSetSendingOptionsRequest',
    description:
      'A request to enable or disable the ability of Amazon SES to send emails that use a specific configuration set.',
  },
)

export const PutConfigurationSetSuppressionOptionsRequestSchema = t.Object(
  { SuppressedReasons: t.Optional(t.Intersect([SuppressionListReasonsSchema, t.Unknown()])) },
  {
    title: 'PutConfigurationSetSuppressionOptionsRequest',
    description:
      'A request to change the account suppression list preferences for a specific configuration set.',
  },
)

export const PutConfigurationSetTrackingOptionsRequestSchema = t.Object(
  { CustomRedirectDomain: t.Optional(t.Intersect([CustomRedirectDomainSchema, t.Unknown()])) },
  {
    title: 'PutConfigurationSetTrackingOptionsRequest',
    description:
      'A request to add a custom domain for tracking open and click events to a configuration set.',
  },
)

export const PutConfigurationSetVdmOptionsRequestSchema = t.Object(
  { VdmOptions: t.Optional(t.Intersect([VdmOptionsSchema, t.Unknown()])) },
  {
    title: 'PutConfigurationSetVdmOptionsRequest',
    description: 'A request to add specific VDM settings to a configuration set.',
  },
)

export const PutDedicatedIpInPoolRequestSchema = t.Object(
  { DestinationPoolName: t.Intersect([PoolNameSchema, t.Unknown()]) },
  {
    title: 'PutDedicatedIpInPoolRequest',
    description: 'A request to move a dedicated IP address to a dedicated IP pool.',
  },
)

export const PutDedicatedIpPoolScalingAttributesRequestSchema = t.Object(
  { ScalingMode: t.Intersect([ScalingModeSchema, t.Unknown()]) },
  {
    title: 'PutDedicatedIpPoolScalingAttributesRequest',
    description: 'A request to convert a dedicated IP pool to a different scaling mode.',
  },
)

export const PutDedicatedIpWarmupAttributesRequestSchema = t.Object(
  { WarmupPercentage: t.Intersect([Percentage100WrapperSchema, t.Unknown()]) },
  {
    title: 'PutDedicatedIpWarmupAttributesRequest',
    description:
      'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  },
)

export const PutDeliverabilityDashboardOptionRequestSchema = t.Object(
  {
    DashboardEnabled: t.Intersect([EnabledSchema, t.Unknown()]),
    SubscribedDomains: t.Optional(
      t.Intersect([DomainDeliverabilityTrackingOptionsSchema, t.Unknown()]),
    ),
  },
  {
    title: 'PutDeliverabilityDashboardOptionRequest',
    description:
      '<p>Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon SES API v2. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  },
)

export const PutEmailIdentityConfigurationSetAttributesRequestSchema = t.Object(
  { ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])) },
  {
    title: 'PutEmailIdentityConfigurationSetAttributesRequest',
    description: 'A request to associate a configuration set with an email identity.',
  },
)

export const PutEmailIdentityDkimAttributesRequestSchema = t.Object(
  { SigningEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutEmailIdentityDkimAttributesRequest',
    description:
      'A request to enable or disable DKIM signing of email that you send from an email identity.',
  },
)

export const PutEmailIdentityDkimSigningAttributesRequestSchema = t.Object(
  {
    SigningAttributesOrigin: t.Intersect([DkimSigningAttributesOriginSchema, t.Unknown()]),
    SigningAttributes: t.Optional(t.Intersect([DkimSigningAttributesSchema, t.Unknown()])),
  },
  {
    title: 'PutEmailIdentityDkimSigningAttributesRequest',
    description: 'A request to change the DKIM attributes for an email identity.',
  },
)

export const PutEmailIdentityFeedbackAttributesRequestSchema = t.Object(
  { EmailForwardingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutEmailIdentityFeedbackAttributesRequest',
    description:
      'A request to set the attributes that control how bounce and complaint events are processed.',
  },
)

export const PutEmailIdentityMailFromAttributesRequestSchema = t.Object(
  {
    MailFromDomain: t.Optional(t.Intersect([MailFromDomainNameSchema, t.Unknown()])),
    BehaviorOnMxFailure: t.Optional(t.Intersect([BehaviorOnMxFailureSchema, t.Unknown()])),
  },
  {
    title: 'PutEmailIdentityMailFromAttributesRequest',
    description: 'A request to configure the custom MAIL FROM domain for a verified identity.',
  },
)

export const PutSuppressedDestinationRequestSchema = t.Object(
  {
    EmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    Reason: t.Intersect([SuppressionListReasonSchema, t.Unknown()]),
  },
  {
    title: 'PutSuppressedDestinationRequest',
    description: 'A request to add an email destination to the suppression list for your account.',
  },
)

export const SendBulkEmailRequestSchema = t.Object(
  {
    FromEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    FromEmailAddressIdentityArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    ReplyToAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
    FeedbackForwardingEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    FeedbackForwardingEmailAddressIdentityArn: t.Optional(
      t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    ),
    DefaultEmailTags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    DefaultContent: t.Intersect([BulkEmailContentSchema, t.Unknown()]),
    BulkEmailEntries: t.Intersect([BulkEmailEntryListSchema, t.Unknown()]),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
  },
  {
    title: 'SendBulkEmailRequest',
    description:
      'Represents a request to send email messages to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export const SendCustomVerificationEmailRequestSchema = t.Object(
  {
    EmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    TemplateName: t.Intersect([EmailTemplateNameSchema, t.Unknown()]),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
  },
  {
    title: 'SendCustomVerificationEmailRequest',
    description:
      'Represents a request to send a custom verification email to a specified recipient.',
  },
)

export const SendEmailRequestSchema = t.Object(
  {
    FromEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    FromEmailAddressIdentityArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([DestinationSchema, t.Unknown()])),
    ReplyToAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
    FeedbackForwardingEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    FeedbackForwardingEmailAddressIdentityArn: t.Optional(
      t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    ),
    Content: t.Intersect([EmailContentSchema, t.Unknown()]),
    EmailTags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
    ListManagementOptions: t.Optional(t.Intersect([ListManagementOptionsSchema, t.Unknown()])),
  },
  {
    title: 'SendEmailRequest',
    description:
      'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TestRenderEmailTemplateRequestSchema = t.Object(
  { TemplateData: t.Intersect([EmailTemplateDataSchema, t.Unknown()]) },
  {
    title: 'TestRenderEmailTemplateRequest',
    description:
      '&gt;Represents a request to create a preview of the MIME content of an email when provided with a template and a set of replacement data.',
  },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateConfigurationSetEventDestinationRequestSchema = t.Object(
  { EventDestination: t.Intersect([EventDestinationDefinitionSchema, t.Unknown()]) },
  {
    title: 'UpdateConfigurationSetEventDestinationRequest',
    description:
      'A request to change the settings for an event destination for a configuration set.',
  },
)

export const UpdateContactListRequestSchema = t.Object(
  {
    Topics: t.Optional(t.Intersect([TopicsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateContactListRequest' },
)

export const UpdateContactRequestSchema = t.Object(
  {
    TopicPreferences: t.Optional(t.Intersect([TopicPreferenceListSchema, t.Unknown()])),
    UnsubscribeAll: t.Optional(t.Intersect([UnsubscribeAllSchema, t.Unknown()])),
    AttributesData: t.Optional(t.Intersect([AttributesDataSchema, t.Unknown()])),
  },
  { title: 'UpdateContactRequest' },
)

export const UpdateCustomVerificationEmailTemplateRequestSchema = t.Object(
  {
    FromEmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
    TemplateSubject: t.Intersect([EmailTemplateSubjectSchema, t.Unknown()]),
    TemplateContent: t.Intersect([TemplateContentSchema, t.Unknown()]),
    SuccessRedirectionURL: t.Intersect([SuccessRedirectionURLSchema, t.Unknown()]),
    FailureRedirectionURL: t.Intersect([FailureRedirectionURLSchema, t.Unknown()]),
  },
  {
    title: 'UpdateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to update an existing custom verification email template.',
  },
)

export const UpdateEmailIdentityPolicyRequestSchema = t.Object(
  { Policy: t.Intersect([PolicySchema, t.Unknown()]) },
  {
    title: 'UpdateEmailIdentityPolicyRequest',
    description:
      'Represents a request to update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  },
)

export const UpdateEmailTemplateRequestSchema = t.Object(
  { TemplateContent: t.Intersect([EmailTemplateContentSchema, t.Unknown()]) },
  {
    title: 'UpdateEmailTemplateRequest',
    description:
      'Represents a request to update an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)
