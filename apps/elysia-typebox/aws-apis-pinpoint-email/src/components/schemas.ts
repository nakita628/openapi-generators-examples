import { t } from 'elysia'

export const CreateConfigurationSetResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const CustomRedirectDomainSchema = t.String({
  description: 'The domain that you want to use for tracking open and click events.',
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
      "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your AWS account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified AWS Region for your AWS account.</p> </li> </ul>",
  },
)

export const AlreadyExistsExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const CreateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const EventTypeSchema = t.UnionEnum(
  ['SEND', 'REJECT', 'BOUNCE', 'COMPLAINT', 'DELIVERY', 'OPEN', 'CLICK', 'RENDERING_FAILURE'],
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
    'The location where Amazon Pinpoint finds the value of a dimension to publish to Amazon CloudWatch. If you want Amazon Pinpoint to use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, choose <code>messageTag</code>. If you want Amazon Pinpoint to use your own email headers, choose <code>emailHeader</code>. If you want Amazon Pinpoint to use link tags, choose <code>linkTags</code>.',
  default: undefined,
})

export const DefaultDimensionValueSchema = t.String({
  description:
    "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
})

export const CloudWatchDimensionConfigurationSchema = t.Object(
  {
    DimensionName: t.Intersect([DimensionNameSchema, t.Unknown()]),
    DimensionValueSource: t.Intersect([DimensionValueSourceSchema, t.Unknown()]),
    DefaultDimensionValue: t.Intersect([DefaultDimensionValueSchema, t.Unknown()]),
  },
  {
    description:
      'An object that defines the dimension configuration to use when you send Amazon Pinpoint email events to Amazon CloudWatch.',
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
      'An object that defines a Amazon Pinpoint destination for email events. You can use Amazon Pinpoint events to create attributes in Amazon Pinpoint projects. You can use these attributes to create segments for your campaigns.',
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
    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that Amazon Pinpoint supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
})

export const RawMessageSchema = t.Object(
  { Data: t.Intersect([RawMessageDataSchema, t.Unknown()]) },
  { description: 'The raw email message.' },
)

export const TemplateArnSchema = t.String()

export const TemplateDataSchema = t.String({ maxLength: 262144 })

export const TemplateSchema = t.Object({
  TemplateArn: t.Optional(t.Intersect([TemplateArnSchema, t.Unknown()])),
  TemplateData: t.Optional(t.Intersect([TemplateDataSchema, t.Unknown()])),
})

export const AccountSuspendedExceptionSchema = t.Unknown()

export const SendingPausedExceptionSchema = t.Unknown()

export const MessageRejectedSchema = t.Unknown()

export const MailFromDomainNotVerifiedExceptionSchema = t.Unknown()

export const IdentityTypeSchema = t.UnionEnum(['EMAIL_ADDRESS', 'DOMAIN', 'MANAGED_DOMAIN'], {
  description:
    '<p>The email identity type. The identity type can be one of the following:</p> <ul> <li> <p> <code>EMAIL_ADDRESS</code> – The identity is an email address.</p> </li> <li> <p> <code>DOMAIN</code> – The identity is a domain.</p> </li> </ul>',
  default: undefined,
})

export const DkimStatusSchema = t.UnionEnum(
  ['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE', 'NOT_STARTED'],
  {
    description:
      "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The DKIM verification process was initiated, and Amazon Pinpoint is still waiting for the required CNAME records to appear in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The DKIM authentication process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The DKIM authentication process failed. This can happen when Amazon Pinpoint fails to find the required CNAME records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon Pinpoint from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
    default: undefined,
  },
)

export const DnsTokenSchema = t.String()

export const DnsTokenListSchema = t.Array(DnsTokenSchema)

export const DkimAttributesSchema = t.Object(
  {
    SigningEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DkimStatusSchema, t.Unknown()])),
    Tokens: t.Optional(t.Intersect([DnsTokenListSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information about the DKIM configuration for an email identity.',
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
      '<p>If the email identity is a domain, this object contains tokens that you can use to create a set of CNAME records. To sucessfully verify your domain, you have to add these records to the DNS configuration for your domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  },
)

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
      'An object that contains information about the per-day and per-second sending limits for your Amazon Pinpoint account in the current AWS Region.',
  },
)

export const GeneralEnforcementStatusSchema = t.String()

export const GetAccountResponseSchema = t.Object(
  {
    SendQuota: t.Optional(t.Intersect([SendQuotaSchema, t.Unknown()])),
    SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    DedicatedIpAutoWarmupEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    EnforcementStatus: t.Optional(t.Intersect([GeneralEnforcementStatusSchema, t.Unknown()])),
    ProductionAccessEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
  },
  {
    description:
      'A list of details about the email-sending capabilities of your Amazon Pinpoint account in the current AWS Region.',
  },
)

export const RblNameSchema = t.String({
  description: 'The name of a blacklist that an IP address was found on.',
})

export const TimestampSchema = t.Date()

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
    '<p>The name of a configuration set.</p> <p>In Amazon Pinpoint, <i>configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
})

export const TrackingOptionsSchema = t.Object(
  { CustomRedirectDomain: t.Intersect([CustomRedirectDomainSchema, t.Unknown()]) },
  {
    description:
      "<p>An object that defines the tracking options for a configuration set. When you use Amazon Pinpoint to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by AWS. You can optionally configure Amazon Pinpoint to use a domain that you operate for these images and links.</p>",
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
      'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current AWS Region. ',
  },
)

export const SendingOptionsSchema = t.Object(
  { SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    description:
      'Used to enable or disable email sending for messages that use this configuration set in the current AWS Region.',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const GetConfigurationSetResponseSchema = t.Object(
  {
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
    TrackingOptions: t.Optional(t.Intersect([TrackingOptionsSchema, t.Unknown()])),
    DeliveryOptions: t.Optional(t.Intersect([DeliveryOptionsSchema, t.Unknown()])),
    ReputationOptions: t.Optional(t.Intersect([ReputationOptionsSchema, t.Unknown()])),
    SendingOptions: t.Optional(t.Intersect([SendingOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Information about a configuration set.' },
)

export const EventDestinationNameSchema = t.String({
  description:
    '<p>The name of an event destination.</p> <p>In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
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
      'In Amazon Pinpoint, <i>events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  },
)

export const EventDestinationsSchema = t.Array(EventDestinationSchema)

export const GetConfigurationSetEventDestinationsResponseSchema = t.Object(
  { EventDestinations: t.Optional(t.Intersect([EventDestinationsSchema, t.Unknown()])) },
  { description: 'Information about an event destination for a configuration set.' },
)

export const IpSchema = t.String({
  description: 'A dedicated IP address that is associated with your Amazon Pinpoint account.',
})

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
      '<p>Contains information about a dedicated IP address that is associated with your Amazon Pinpoint account.</p> <p/>',
  },
)

export const GetDedicatedIpResponseSchema = t.Object(
  { DedicatedIp: t.Optional(t.Intersect([DedicatedIpSchema, t.Unknown()])) },
  { description: 'Information about a dedicated IP address.' },
)

export const DedicatedIpListSchema = t.Array(DedicatedIpSchema, {
  description:
    'A list of dedicated IP addresses that are associated with your Amazon Pinpoint account.',
})

export const NextTokenSchema = t.String()

export const GetDedicatedIpsResponseSchema = t.Object(
  {
    DedicatedIps: t.Optional(t.Intersect([DedicatedIpListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the dedicated IP addresses that are associated with your Amazon Pinpoint account.',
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
      'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your AWS account. This data is available only if you enabled the Deliverability dashboard for the domain (<code>PutDeliverabilityDashboardOption</code> operation).',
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
  {
    description:
      'An object that shows the status of the Deliverability dashboard for your Amazon Pinpoint account.',
  },
)

export const ReportNameSchema = t.String({
  description: 'A name that helps you identify a report generated by the Deliverability dashboard.',
})

export const DeliverabilityTestSubjectSchema = t.String({
  description:
    'The subject line for an email that you submitted in a predictive inbox placement test.',
})

export const EmailAddressSchema = t.String()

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

export const IdentitySchema = t.String()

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
      'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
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
  description: 'The domain that you want to use as a MAIL FROM domain.',
})

export const MailFromDomainStatusSchema = t.UnionEnum(
  ['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE'],
  {
    description:
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon Pinpoint hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon Pinpoint detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon Pinpoint can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon Pinpoint from determining the status of the MAIL FROM domain.</p> </li> </ul>",
    default: undefined,
  },
)

export const BehaviorOnMxFailureSchema = t.UnionEnum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'], {
  description:
    "<p>The action that you want Amazon Pinpoint to take if it can't read the required MX record for a custom MAIL FROM domain. When you set this value to <code>UseDefaultValue</code>, Amazon Pinpoint uses <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, Amazon Pinpoint returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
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

export const GetEmailIdentityResponseSchema = t.Object(
  {
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    FeedbackForwardingStatus: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    VerifiedForSendingStatus: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    DkimAttributes: t.Optional(t.Intersect([DkimAttributesSchema, t.Unknown()])),
    MailFromAttributes: t.Optional(t.Intersect([MailFromAttributesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Details about an email identity.' },
)

export const ConfigurationSetNameListSchema = t.Array(ConfigurationSetNameSchema)

export const ListConfigurationSetsResponseSchema = t.Object(
  {
    ConfigurationSets: t.Optional(t.Intersect([ConfigurationSetNameListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'A list of configuration sets in your Amazon Pinpoint account in the current AWS Region.',
  },
)

export const ListOfDedicatedIpPoolsSchema = t.Array(PoolNameSchema, {
  description:
    'A list of dedicated IP pools that are associated with your Amazon Pinpoint account.',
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
      'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  },
)

export const IdentityInfoSchema = t.Object(
  {
    IdentityType: t.Optional(t.Intersect([IdentityTypeSchema, t.Unknown()])),
    IdentityName: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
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
      "A list of all of the identities that you've attempted to verify for use with Amazon Pinpoint, regardless of whether or not those identities were successfully verified.",
  },
)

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

export const PutAccountSendingAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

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

export const PutConfigurationSetTrackingOptionsResponseSchema = t.Object(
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

export const PutDedicatedIpWarmupAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const PutDeliverabilityDashboardOptionResponseSchema = t.Object(
  {},
  {
    description:
      'A response that indicates whether the Deliverability dashboard is enabled for your Amazon Pinpoint account.',
  },
)

export const PutEmailIdentityDkimAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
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

export const OutboundMessageIdSchema = t.String()

export const SendEmailResponseSchema = t.Object(
  { MessageId: t.Optional(t.Intersect([OutboundMessageIdSchema, t.Unknown()])) },
  {
    description:
      'A unique message ID that you receive when Amazon Pinpoint accepts an email for sending.',
  },
)

export const EmailAddressListSchema = t.Array(EmailAddressSchema)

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

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateConfigurationSetEventDestinationResponseSchema = t.Object(
  {},
  {
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export const BlacklistItemNamesSchema = t.Array(BlacklistItemNameSchema)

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
  },
  {
    title: 'CreateConfigurationSetRequest',
    description: 'A request to create a configuration set.',
  },
)

export const CreateDedicatedIpPoolRequestSchema = t.Object(
  {
    PoolName: t.Intersect([PoolNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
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
      'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  },
)

export const CreateEmailIdentityRequestSchema = t.Object(
  {
    EmailIdentity: t.Intersect([IdentitySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateEmailIdentityRequest',
    description:
      'A request to begin the verification process for an email identity (an email address or domain).',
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

export const DeleteDedicatedIpPoolRequestSchema = t.Object(
  {},
  {
    title: 'DeleteDedicatedIpPoolRequest',
    description: 'A request to delete a dedicated IP pool.',
  },
)

export const DeleteEmailIdentityRequestSchema = t.Object(
  {},
  {
    title: 'DeleteEmailIdentityRequest',
    description:
      'A request to delete an existing email identity. When you delete an identity, you lose the ability to use Amazon Pinpoint to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  },
)

export const DestinationSchema = t.Object(
  {
    ToAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
    CcAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
    BccAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
  },
  { description: 'An object that describes the recipients for an email.' },
)

export const GetAccountRequestSchema = t.Object(
  {},
  {
    title: 'GetAccountRequest',
    description:
      'A request to obtain information about the email-sending capabilities of your Amazon Pinpoint account.',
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
      '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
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

export const GetEmailIdentityRequestSchema = t.Object(
  {},
  {
    title: 'GetEmailIdentityRequest',
    description: 'A request to return details about an email identity.',
  },
)

export const ListConfigurationSetsRequestSchema = t.Object(
  {},
  {
    title: 'ListConfigurationSetsRequest',
    description:
      'A request to obtain a list of configuration sets for your Amazon Pinpoint account in the current AWS Region.',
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
      'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (<code>PutDeliverabilityDashboardOption</code> operation) for the domain.',
  },
)

export const ListEmailIdentitiesRequestSchema = t.Object(
  {},
  {
    title: 'ListEmailIdentitiesRequest',
    description:
      "A request to list all of the email identities associated with your Amazon Pinpoint account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const MessageTagListSchema = t.Array(MessageTagSchema, {
  description: 'A list of message tags.',
})

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = t.Object(
  { AutoWarmupEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutAccountDedicatedIpWarmupAttributesRequest',
    description: 'A request to enable or disable the automatic IP address warm-up feature.',
  },
)

export const PutAccountSendingAttributesRequestSchema = t.Object(
  { SendingEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  {
    title: 'PutAccountSendingAttributesRequest',
    description: 'A request to change the ability of your account to send email.',
  },
)

export const SendingPoolNameSchema = t.String({
  description:
    'The name of the dedicated IP pool that you want to associate with the configuration set.',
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
      'A request to enable or disable the ability of Amazon Pinpoint to send emails that use a specific configuration set.',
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

export const PutDedicatedIpInPoolRequestSchema = t.Object(
  { DestinationPoolName: t.Intersect([PoolNameSchema, t.Unknown()]) },
  {
    title: 'PutDedicatedIpInPoolRequest',
    description: 'A request to move a dedicated IP address to a dedicated IP pool.',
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
      '<p>Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon Pinpoint. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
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

export const SendEmailRequestSchema = t.Object(
  {
    FromEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    Destination: t.Intersect([DestinationSchema, t.Unknown()]),
    ReplyToAddresses: t.Optional(t.Intersect([EmailAddressListSchema, t.Unknown()])),
    FeedbackForwardingEmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    Content: t.Intersect([EmailContentSchema, t.Unknown()]),
    EmailTags: t.Optional(t.Intersect([MessageTagListSchema, t.Unknown()])),
    ConfigurationSetName: t.Optional(t.Intersect([ConfigurationSetNameSchema, t.Unknown()])),
  },
  { title: 'SendEmailRequest', description: 'A request to send an email message.' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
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
