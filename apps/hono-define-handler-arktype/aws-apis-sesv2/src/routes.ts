import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const QueryIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type QueryIdentifier = typeof QueryIdentifierSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TimestampListSchema = type(TimestampSchema).array()

export type TimestampList = typeof TimestampListSchema.infer

export const CounterSchema = type('number.integer')

export type Counter = typeof CounterSchema.infer

export const MetricValueListSchema = type(CounterSchema).array()

export type MetricValueList = typeof MetricValueListSchema.infer

export const MetricDataResultSchema = type({
  'Id?': type(QueryIdentifierSchema).and(type('unknown').describe('The query identifier.')),
  'Timestamps?': type(TimestampListSchema).and(
    type('unknown').describe('A list of timestamps for the metric data results.'),
  ),
  'Values?': type(MetricValueListSchema).and(
    type('unknown').describe('A list of values (cumulative / sum) for the metric data results.'),
  ),
}).describe('The result of a single metric data query.')

export type MetricDataResult = typeof MetricDataResultSchema.infer

export const MetricDataResultListSchema = type(MetricDataResultSchema).array()

export type MetricDataResultList = typeof MetricDataResultListSchema.infer

export const QueryErrorCodeSchema = type("'INTERNAL_FAILURE' | 'ACCESS_DENIED'")

export type QueryErrorCode = typeof QueryErrorCodeSchema.infer

export const QueryErrorMessageSchema = type('string')

export type QueryErrorMessage = typeof QueryErrorMessageSchema.infer

export const MetricDataErrorSchema = type({
  'Id?': type(QueryIdentifierSchema).and(type('unknown').describe('The query identifier.')),
  'Code?': type(QueryErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The query error code. Can be one of:</p> <ul> <li> <p> <code>INTERNAL_FAILURE</code> – Amazon SES has failed to process one of the queries.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – You have insufficient access to retrieve metrics based on the given query.</p> </li> </ul>',
    ),
  ),
  'Message?': type(QueryErrorMessageSchema).and(
    type('unknown').describe('The error message associated with the current query error.'),
  ),
}).describe('An error corresponding to the unsuccessful processing of a single metric data query.')

export type MetricDataError = typeof MetricDataErrorSchema.infer

export const MetricDataErrorListSchema = type(MetricDataErrorSchema).array()

export type MetricDataErrorList = typeof MetricDataErrorListSchema.infer

export const BatchGetMetricDataResponseSchema = type({
  'Results?': type(MetricDataResultListSchema).and(
    type('unknown').describe('A list of successfully retrieved <code>MetricDataResult</code>.'),
  ),
  'Errors?': type(MetricDataErrorListSchema).and(
    type('unknown').describe(
      'A list of <code>MetricDataError</code> encountered while processing your metric data batch request.',
    ),
  ),
}).describe('Represents the result of processing your metric data batch request')

export type BatchGetMetricDataResponse = typeof BatchGetMetricDataResponseSchema.infer

export const MetricNamespaceSchema = type("'VDM'")

export type MetricNamespace = typeof MetricNamespaceSchema.infer

export const MetricSchema = type(
  "'SEND' | 'COMPLAINT' | 'PERMANENT_BOUNCE' | 'TRANSIENT_BOUNCE' | 'OPEN' | 'CLICK' | 'DELIVERY' | 'DELIVERY_OPEN' | 'DELIVERY_CLICK' | 'DELIVERY_COMPLAINT'",
)

export type Metric = typeof MetricSchema.infer

export const MetricDimensionValueSchema = type('string')

export type MetricDimensionValue = typeof MetricDimensionValueSchema.infer

export const DimensionsSchema = type({ '[string]': MetricDimensionValueSchema })

export type Dimensions = typeof DimensionsSchema.infer

export const BatchGetMetricDataQuerySchema = type({
  Id: type(QueryIdentifierSchema).and(type('unknown').describe('The query identifier.')),
  Namespace: type(MetricNamespaceSchema).and(
    type('unknown').describe('The query namespace - e.g. <code>VDM</code> '),
  ),
  Metric: type(MetricSchema).and(
    type('unknown').describe(
      '<p>The queried metric. This can be one of the following:</p> <ul> <li> <p> <code>SEND</code> – Emails sent eligible for tracking in the VDM dashboard. This excludes emails sent to the mailbox simulator and emails addressed to more than one recipient.</p> </li> <li> <p> <code>COMPLAINT</code> – Complaints received for your account. This excludes complaints from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient</p> </li> <li> <p> <code>PERMANENT_BOUNCE</code> – Permanent bounces - i.e. feedback received for emails sent to non-existent mailboxes. Excludes bounces from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>TRANSIENT_BOUNCE</code> – Transient bounces - i.e. feedback received for delivery failures excluding issues with non-existent mailboxes. Excludes bounces from the mailbox simulator, and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>OPEN</code> – Unique open events for emails including open trackers. Excludes opens for emails addressed to more than one recipient.</p> </li> <li> <p> <code>CLICK</code> – Unique click events for emails including wrapped links. Excludes clicks for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator and for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY_OPEN</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without open trackers.</p> </li> <li> <p> <code>DELIVERY_CLICK</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without click trackers.</p> </li> <li> <p> <code>DELIVERY_COMPLAINT</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails addressed to recipients hosted by ISPs with which Amazon SES does not have a feedback loop agreement.</p> </li> </ul>',
    ),
  ),
  'Dimensions?': type(DimensionsSchema).and(
    type('unknown').describe(
      'An object that contains mapping between <code>MetricDimensionName</code> and <code>MetricDimensionValue</code> to filter metrics by.',
    ),
  ),
  StartDate: type(TimestampSchema).and(
    type('unknown').describe('Represents the start date for the query interval.'),
  ),
  EndDate: type(TimestampSchema).and(
    type('unknown').describe('Represents the end date for the query interval.'),
  ),
}).describe('Represents a single metric data query to include in a batch.')

export type BatchGetMetricDataQuery = typeof BatchGetMetricDataQuerySchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown')

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const CreateConfigurationSetResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type CreateConfigurationSetResponse = typeof CreateConfigurationSetResponseSchema.infer

export const CustomRedirectDomainSchema = type('string').describe(
  'The domain to use for tracking open and click events.',
)

export type CustomRedirectDomain = typeof CustomRedirectDomainSchema.infer

export const TlsPolicySchema = type("'REQUIRE' | 'OPTIONAL'").describe(
  "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
)

export type TlsPolicy = typeof TlsPolicySchema.infer

export const PoolNameSchema = type('string').describe('The name of a dedicated IP pool.')

export type PoolName = typeof PoolNameSchema.infer

export const EnabledSchema = type('boolean')

export type Enabled = typeof EnabledSchema.infer

export const LastFreshStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
)

export type LastFreshStart = typeof LastFreshStartSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want a resource to have a specific tag value, don't specify a value for this parameter. If you don't specify a value, Amazon SES sets the value to an empty string.",
    ),
  ),
}).describe(
  "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by Amazon Web Services; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your Amazon Web Services account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified Amazon Web Services Region for your Amazon Web Services account.</p> </li> </ul>",
)

export type Tag = typeof TagSchema.infer

export const SuppressionListReasonSchema = type("'BOUNCE' | 'COMPLAINT'").describe(
  '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
)

export type SuppressionListReason = typeof SuppressionListReasonSchema.infer

export const SuppressionListReasonsSchema = type(SuppressionListReasonSchema).array()

export type SuppressionListReasons = typeof SuppressionListReasonsSchema.infer

export const FeatureStatusSchema = type("'ENABLED' | 'DISABLED'")

export type FeatureStatus = typeof FeatureStatusSchema.infer

export const DashboardOptionsSchema = type({
  'EngagementMetrics?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for the configuration set.</p> </li> </ul>',
    ),
  ),
}).describe(
  'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
)

export type DashboardOptions = typeof DashboardOptionsSchema.infer

export const GuardianOptionsSchema = type({
  'OptimizedSharedDelivery?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for the configuration set.</p> </li> </ul>',
    ),
  ),
}).describe(
  'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
)

export type GuardianOptions = typeof GuardianOptionsSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const CreateConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type CreateConfigurationSetEventDestinationResponse =
  typeof CreateConfigurationSetEventDestinationResponseSchema.infer

export const EventTypeSchema = type(
  "'SEND' | 'REJECT' | 'BOUNCE' | 'COMPLAINT' | 'DELIVERY' | 'OPEN' | 'CLICK' | 'RENDERING_FAILURE' | 'DELIVERY_DELAY' | 'SUBSCRIPTION'",
).describe(
  'An email sending event type. For example, email sends, opens, and bounces are all email events.',
)

export type EventType = typeof EventTypeSchema.infer

export const EventTypesSchema = type(EventTypeSchema).array()

export type EventTypes = typeof EventTypesSchema.infer

export const AmazonResourceNameSchema = type('string')

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const KinesisFirehoseDestinationSchema = type({
  IamRoleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that the Amazon SES API v2 uses to send email events to the Amazon Kinesis Data Firehose stream.',
    ),
  ),
  DeliveryStreamArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that the Amazon SES API v2 sends email events to.',
    ),
  ),
}).describe(
  'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
)

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestinationSchema.infer

export const DimensionNameSchema = type('string').describe(
  '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
)

export type DimensionName = typeof DimensionNameSchema.infer

export const DimensionValueSourceSchema = type(
  "'MESSAGE_TAG' | 'EMAIL_HEADER' | 'LINK_TAG'",
).describe(
  'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
)

export type DimensionValueSource = typeof DimensionValueSourceSchema.infer

export const DefaultDimensionValueSchema = type('string').describe(
  "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
)

export type DefaultDimensionValue = typeof DefaultDimensionValueSchema.infer

export const CloudWatchDimensionConfigurationSchema = type({
  DimensionName: type(DimensionNameSchema).and(
    type('unknown').describe(
      '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
    ),
  ),
  DimensionValueSource: type(DimensionValueSourceSchema).and(
    type('unknown').describe(
      'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
    ),
  ),
  DefaultDimensionValue: type(DefaultDimensionValueSchema).and(
    type('unknown').describe(
      "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>Can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-), at signs (@), and periods (.).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
    ),
  ),
}).describe(
  'An object that defines the dimension configuration to use when you send email events to Amazon CloudWatch.',
)

export type CloudWatchDimensionConfiguration = typeof CloudWatchDimensionConfigurationSchema.infer

export const CloudWatchDimensionConfigurationsSchema = type(
  CloudWatchDimensionConfigurationSchema,
).array()

export type CloudWatchDimensionConfigurations = typeof CloudWatchDimensionConfigurationsSchema.infer

export const CloudWatchDestinationSchema = type({
  DimensionConfigurations: type(CloudWatchDimensionConfigurationsSchema).and(
    type('unknown').describe(
      'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
    ),
  ),
}).describe(
  'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
)

export type CloudWatchDestination = typeof CloudWatchDestinationSchema.infer

export const SnsDestinationSchema = type({
  TopicArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
    ),
  ),
}).describe(
  'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
)

export type SnsDestination = typeof SnsDestinationSchema.infer

export const PinpointDestinationSchema = type({
  'ApplicationArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Pinpoint project to send email events to.',
    ),
  ),
}).describe(
  'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
)

export type PinpointDestination = typeof PinpointDestinationSchema.infer

export const CreateContactResponseSchema = type({})

export type CreateContactResponse = typeof CreateContactResponseSchema.infer

export const TopicNameSchema = type('string')

export type TopicName = typeof TopicNameSchema.infer

export const SubscriptionStatusSchema = type("'OPT_IN' | 'OPT_OUT'")

export type SubscriptionStatus = typeof SubscriptionStatusSchema.infer

export const TopicPreferenceSchema = type({
  TopicName: type(TopicNameSchema).and(type('unknown').describe('The name of the topic.')),
  SubscriptionStatus: type(SubscriptionStatusSchema).and(
    type('unknown').describe(
      "The contact's subscription status to a topic which is either <code>OPT_IN</code> or <code>OPT_OUT</code>.",
    ),
  ),
}).describe("The contact's preference for being opted-in to or opted-out of a topic.")

export type TopicPreference = typeof TopicPreferenceSchema.infer

export const CreateContactListResponseSchema = type({})

export type CreateContactListResponse = typeof CreateContactListResponseSchema.infer

export const DisplayNameSchema = type('string')

export type DisplayName = typeof DisplayNameSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const TopicSchema = type({
  TopicName: type(TopicNameSchema).and(type('unknown').describe('The name of the topic.')),
  DisplayName: type(DisplayNameSchema).and(
    type('unknown').describe('The name of the topic the contact will see.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of what the topic is about, which the contact will see.',
    ),
  ),
  DefaultSubscriptionStatus: type(SubscriptionStatusSchema).and(
    type('unknown').describe(
      'The default subscription status to be applied to a contact if the contact has not noted their preference for subscribing to a topic.',
    ),
  ),
}).describe('An interest group, theme, or label within a list. Lists can have multiple topics.')

export type Topic = typeof TopicSchema.infer

export const CreateCustomVerificationEmailTemplateResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type CreateCustomVerificationEmailTemplateResponse =
  typeof CreateCustomVerificationEmailTemplateResponseSchema.infer

export const CreateDedicatedIpPoolResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type CreateDedicatedIpPoolResponse = typeof CreateDedicatedIpPoolResponseSchema.infer

export const ReportIdSchema = type('string').describe(
  'A unique string that identifies a Deliverability dashboard report.',
)

export type ReportId = typeof ReportIdSchema.infer

export const DeliverabilityTestStatusSchema = type("'IN_PROGRESS' | 'COMPLETED'").describe(
  'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
)

export type DeliverabilityTestStatus = typeof DeliverabilityTestStatusSchema.infer

export const CreateDeliverabilityTestReportResponseSchema = type({
  ReportId: type(ReportIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the predictive inbox placement test.',
    ),
  ),
  DeliverabilityTestStatus: type(DeliverabilityTestStatusSchema).and(
    type('unknown').describe(
      'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
    ),
  ),
}).describe('Information about the predictive inbox placement test that you created.')

export type CreateDeliverabilityTestReportResponse =
  typeof CreateDeliverabilityTestReportResponseSchema.infer

export const MessageDataSchema = type('string')

export type MessageData = typeof MessageDataSchema.infer

export const CharsetSchema = type('string')

export type Charset = typeof CharsetSchema.infer

export const ContentSchema = type({
  Data: type(MessageDataSchema).and(type('unknown').describe('The content of the message itself.')),
  'Charset?': type(CharsetSchema).and(
    type('unknown').describe(
      'The character set for the content. Because of the constraints of the SMTP protocol, Amazon SES uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
    ),
  ),
}).describe(
  'An object that represents the content of the email, and optionally a character set specification.',
)

export type Content = typeof ContentSchema.infer

export const BodySchema = type({
  'Text?': type(ContentSchema).and(
    type('unknown').describe(
      "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
    ),
  ),
  'Html?': type(ContentSchema).and(
    type('unknown').describe(
      'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
    ),
  ),
}).describe('Represents the body of the email message.')

export type Body = typeof BodySchema.infer

export const MessageSchema = type({
  Subject: type(ContentSchema).and(
    type('unknown').describe(
      'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
    ),
  ),
  Body: type(BodySchema).and(
    type('unknown').describe(
      'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
    ),
  ),
}).describe(
  "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
)

export type Message = typeof MessageSchema.infer

export const RawMessageDataSchema = type('string').describe(
  '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
)

export type RawMessageData = typeof RawMessageDataSchema.infer

export const RawMessageSchema = type({
  Data: type(RawMessageDataSchema).and(
    type('unknown').describe(
      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES supports.</p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the raw content of an email message.')

export type RawMessage = typeof RawMessageSchema.infer

export const EmailTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
  )

export type EmailTemplateName = typeof EmailTemplateNameSchema.infer

export const EmailTemplateDataSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))
  .describe(
    'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
  )

export type EmailTemplateData = typeof EmailTemplateDataSchema.infer

export const TemplateSchema = type({
  'TemplateName?': type(EmailTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations. ',
    ),
  ),
  'TemplateArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'TemplateData?': type(EmailTemplateDataSchema).and(
    type('unknown').describe(
      'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
    ),
  ),
}).describe(
  'An object that defines the email template to use for an email message, and the values to use for any message variables in that template. An <i>email template</i> is a type of message template that contains content that you want to define, save, and reuse in email messages that you send.',
)

export type Template = typeof TemplateSchema.infer

export const AccountSuspendedExceptionSchema = type('unknown')

export type AccountSuspendedException = typeof AccountSuspendedExceptionSchema.infer

export const SendingPausedExceptionSchema = type('unknown')

export type SendingPausedException = typeof SendingPausedExceptionSchema.infer

export const MessageRejectedSchema = type('unknown')

export type MessageRejected = typeof MessageRejectedSchema.infer

export const MailFromDomainNotVerifiedExceptionSchema = type('unknown')

export type MailFromDomainNotVerifiedException =
  typeof MailFromDomainNotVerifiedExceptionSchema.infer

export const IdentityTypeSchema = type("'EMAIL_ADDRESS' | 'DOMAIN' | 'MANAGED_DOMAIN'")

export type IdentityType = typeof IdentityTypeSchema.infer

export const DkimStatusSchema = type(
  "'PENDING' | 'SUCCESS' | 'FAILED' | 'TEMPORARY_FAILURE' | 'NOT_STARTED'",
).describe(
  "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
)

export type DkimStatus = typeof DkimStatusSchema.infer

export const DnsTokenSchema = type('string')

export type DnsToken = typeof DnsTokenSchema.infer

export const DnsTokenListSchema = type(DnsTokenSchema).array()

export type DnsTokenList = typeof DnsTokenListSchema.infer

export const DkimSigningAttributesOriginSchema = type("'AWS_SES' | 'EXTERNAL'")

export type DkimSigningAttributesOrigin = typeof DkimSigningAttributesOriginSchema.infer

export const DkimSigningKeyLengthSchema = type("'RSA_1024_BIT' | 'RSA_2048_BIT'")

export type DkimSigningKeyLength = typeof DkimSigningKeyLengthSchema.infer

export const DkimAttributesSchema = type({
  'SigningEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "If the value is <code>true</code>, then the messages that you send from the identity are signed using DKIM. If the value is <code>false</code>, then the messages that you send from the identity aren't DKIM-signed.",
    ),
  ),
  'Status?': type(DkimStatusSchema).and(
    type('unknown').describe(
      "<p>Describes whether or not Amazon SES has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
    ),
  ),
  'Tokens?': type(DnsTokenListSchema).and(
    type('unknown').describe(
      '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector for the public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
    ),
  ),
  'SigningAttributesOrigin?': type(DkimSigningAttributesOriginSchema).and(
    type('unknown').describe(
      '<p>A string that indicates how DKIM was configured for the identity. These are the possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Indicates that DKIM was configured for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Indicates that DKIM was configured for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
    ),
  ),
  'NextSigningKeyLength?': type(DkimSigningKeyLengthSchema).and(
    type('unknown').describe(
      '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
    ),
  ),
  'CurrentSigningKeyLength?': type(DkimSigningKeyLengthSchema).and(
    type('unknown').describe('[Easy DKIM] The key length of the DKIM key pair in use.'),
  ),
  'LastKeyGenerationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      '[Easy DKIM] The last time a key pair was generated for this identity.',
    ),
  ),
}).describe(
  '<p>An object that contains information about the DKIM authentication status for an email identity.</p> <p>Amazon SES determines the authentication status by searching for specific records in the DNS configuration for the domain. If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain. If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that\'s paired with the private key that you specified in the process of creating the identity</p>',
)

export type DkimAttributes = typeof DkimAttributesSchema.infer

export const CreateEmailIdentityResponseSchema = type({
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
    ),
  ),
  'VerifiedForSendingStatus?': type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
    ),
  ),
  'DkimAttributes?': type(DkimAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the DKIM attributes for the identity.',
    ),
  ),
}).describe(
  '<p>If the email identity is a domain, this object contains information about the DKIM verification status for the domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
)

export type CreateEmailIdentityResponse = typeof CreateEmailIdentityResponseSchema.infer

export const SelectorSchema = type('string')
  .and(/^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9]))$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type Selector = typeof SelectorSchema.infer

export const PrivateKeySchema = type('string')
  .and(/^[a-zA-Z0-9+\/]+={0,2}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20480 || ctx.mustBe('at most 20480 characters'))

export type PrivateKey = typeof PrivateKeySchema.infer

export const CreateEmailIdentityPolicyResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type CreateEmailIdentityPolicyResponse = typeof CreateEmailIdentityPolicyResponseSchema.infer

export const CreateEmailTemplateResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type CreateEmailTemplateResponse = typeof CreateEmailTemplateResponseSchema.infer

export const EmailTemplateSubjectSchema = type('string').describe('The subject line of the email.')

export type EmailTemplateSubject = typeof EmailTemplateSubjectSchema.infer

export const EmailTemplateTextSchema = type('string').describe(
  'The email body that will be visible to recipients whose email clients do not display HTML.',
)

export type EmailTemplateText = typeof EmailTemplateTextSchema.infer

export const EmailTemplateHtmlSchema = type('string').describe('The HTML body of the email.')

export type EmailTemplateHtml = typeof EmailTemplateHtmlSchema.infer

export const JobIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('A string that represents the import job ID.')

export type JobId = typeof JobIdSchema.infer

export const CreateImportJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('A string that represents the import job ID.'),
  ),
}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type CreateImportJobResponse = typeof CreateImportJobResponseSchema.infer

export const SuppressionListImportActionSchema = type("'DELETE' | 'PUT'").describe(
  '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list.</p> </li> <li> <p>DELETE: remove the address from the suppression list.</p> </li> </ul>',
)

export type SuppressionListImportAction = typeof SuppressionListImportActionSchema.infer

export const SuppressionListDestinationSchema = type({
  SuppressionListImportAction: type(SuppressionListImportActionSchema).and(
    type('unknown').describe(
      '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the suppression list.</p> </li> </ul>',
    ),
  ),
}).describe('An object that contains details about the action of suppression list.')

export type SuppressionListDestination = typeof SuppressionListDestinationSchema.infer

export const ContactListNameSchema = type('string')

export type ContactListName = typeof ContactListNameSchema.infer

export const ContactListImportActionSchema = type("'DELETE' | 'PUT'")

export type ContactListImportAction = typeof ContactListImportActionSchema.infer

export const ContactListDestinationSchema = type({
  ContactListName: type(ContactListNameSchema).and(
    type('unknown').describe('The name of the contact list.'),
  ),
  ContactListImportAction: type(ContactListImportActionSchema).and(
    type('unknown').describe(
      '<p>&gt;The type of action to perform on the addresses. The following are the possible values:</p> <ul> <li> <p>PUT: add the addresses to the contact list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the contact list.</p> </li> </ul>',
    ),
  ),
}).describe('An object that contains details about the action of a contact list.')

export type ContactListDestination = typeof ContactListDestinationSchema.infer

export const S3UrlSchema = type('string')
  .and(/^s3:\/\/([^\/]+)\/(.*?([^\/]+)\/?)$/)
  .describe('An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.')

export type S3Url = typeof S3UrlSchema.infer

export const DataFormatSchema = type("'CSV' | 'JSON'").describe(
  "The data format of the import job's data source.",
)

export type DataFormat = typeof DataFormatSchema.infer

export const DeleteConfigurationSetResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type DeleteConfigurationSetResponse = typeof DeleteConfigurationSetResponseSchema.infer

export const DeleteConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type DeleteConfigurationSetEventDestinationResponse =
  typeof DeleteConfigurationSetEventDestinationResponseSchema.infer

export const DeleteContactResponseSchema = type({})

export type DeleteContactResponse = typeof DeleteContactResponseSchema.infer

export const DeleteContactListResponseSchema = type({})

export type DeleteContactListResponse = typeof DeleteContactListResponseSchema.infer

export const DeleteCustomVerificationEmailTemplateResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type DeleteCustomVerificationEmailTemplateResponse =
  typeof DeleteCustomVerificationEmailTemplateResponseSchema.infer

export const DeleteDedicatedIpPoolResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type DeleteDedicatedIpPoolResponse = typeof DeleteDedicatedIpPoolResponseSchema.infer

export const DeleteEmailIdentityResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type DeleteEmailIdentityResponse = typeof DeleteEmailIdentityResponseSchema.infer

export const DeleteEmailIdentityPolicyResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type DeleteEmailIdentityPolicyResponse = typeof DeleteEmailIdentityPolicyResponseSchema.infer

export const DeleteEmailTemplateResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type DeleteEmailTemplateResponse = typeof DeleteEmailTemplateResponseSchema.infer

export const DeleteSuppressedDestinationResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type DeleteSuppressedDestinationResponse =
  typeof DeleteSuppressedDestinationResponseSchema.infer

export const GeneralEnforcementStatusSchema = type('string')

export type GeneralEnforcementStatus = typeof GeneralEnforcementStatusSchema.infer

export const Max24HourSendSchema = type('number')

export type Max24HourSend = typeof Max24HourSendSchema.infer

export const MaxSendRateSchema = type('number')

export type MaxSendRate = typeof MaxSendRateSchema.infer

export const SentLast24HoursSchema = type('number')

export type SentLast24Hours = typeof SentLast24HoursSchema.infer

export const SendQuotaSchema = type({
  'Max24HourSend?': type(Max24HourSendSchema).and(
    type('unknown').describe(
      'The maximum number of emails that you can send in the current Amazon Web Services Region over a 24-hour period. A value of -1 signifies an unlimited quota. (This value is also referred to as your <i>sending quota</i>.)',
    ),
  ),
  'MaxSendRate?': type(MaxSendRateSchema).and(
    type('unknown').describe(
      'The maximum number of emails that you can send per second in the current Amazon Web Services Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
    ),
  ),
  'SentLast24Hours?': type(SentLast24HoursSchema).and(
    type('unknown').describe(
      'The number of emails sent from your Amazon SES account in the current Amazon Web Services Region over the past 24 hours.',
    ),
  ),
}).describe(
  'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
)

export type SendQuota = typeof SendQuotaSchema.infer

export const SuppressionAttributesSchema = type({
  'SuppressedReasons?': type(SuppressionListReasonsSchema).and(
    type('unknown').describe(
      '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
    ),
  ),
}).describe(
  'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
)

export type SuppressionAttributes = typeof SuppressionAttributesSchema.infer

export const MailTypeSchema = type("'MARKETING' | 'TRANSACTIONAL'")

export type MailType = typeof MailTypeSchema.infer

export const WebsiteURLSchema = type('string')
  .and(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type WebsiteURL = typeof WebsiteURLSchema.infer

export const ContactLanguageSchema = type("'EN' | 'JA'")

export type ContactLanguage = typeof ContactLanguageSchema.infer

export const UseCaseDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type UseCaseDescription = typeof UseCaseDescriptionSchema.infer

export const AdditionalContactEmailAddressSchema = type('string')
  .and(/^(.+)@(.+)$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))

export type AdditionalContactEmailAddress = typeof AdditionalContactEmailAddressSchema.infer

export const AdditionalContactEmailAddressesSchema = type(
  type(AdditionalContactEmailAddressSchema).array(),
).and(type('1 <= unknown[] <= 4'))

export type AdditionalContactEmailAddresses = typeof AdditionalContactEmailAddressesSchema.infer

export const ReviewStatusSchema = type("'PENDING' | 'FAILED' | 'GRANTED' | 'DENIED'")

export type ReviewStatus = typeof ReviewStatusSchema.infer

export const CaseIdSchema = type('string')

export type CaseId = typeof CaseIdSchema.infer

export const ReviewDetailsSchema = type({
  'Status?': type(ReviewStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the latest review of your account. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – We have received your appeal and are in the process of reviewing it.</p> </li> <li> <p> <code>GRANTED</code> – Your appeal has been reviewed and your production access has been granted.</p> </li> <li> <p> <code>DENIED</code> – Your appeal has been reviewed and your production access has been denied.</p> </li> <li> <p> <code>FAILED</code> – An internal error occurred and we didn't receive your appeal. You can submit your appeal again.</p> </li> </ul>",
    ),
  ),
  'CaseId?': type(CaseIdSchema).and(
    type('unknown').describe('The associated support center case ID (if any).'),
  ),
}).describe('An object that contains information about your account details review.')

export type ReviewDetails = typeof ReviewDetailsSchema.infer

export const AccountDetailsSchema = type({
  'MailType?': type(MailTypeSchema).and(
    type('unknown').describe(
      '<p>The type of email your account is sending. The mail type can be one of the following:</p> <ul> <li> <p> <code>MARKETING</code> – Most of your sending traffic is to keep your customers informed of your latest offering.</p> </li> <li> <p> <code>TRANSACTIONAL</code> – Most of your sending traffic is to communicate during a transaction with a customer.</p> </li> </ul>',
    ),
  ),
  'WebsiteURL?': type(WebsiteURLSchema).and(
    type('unknown').describe(
      'The URL of your website. This information helps us better understand the type of content that you plan to send.',
    ),
  ),
  'ContactLanguage?': type(ContactLanguageSchema).and(
    type('unknown').describe(
      'The language you would prefer for the case. The contact language can be one of <code>ENGLISH</code> or <code>JAPANESE</code>.',
    ),
  ),
  'UseCaseDescription?': type(UseCaseDescriptionSchema).and(
    type('unknown').describe('A description of the types of email that you plan to send.'),
  ),
  'AdditionalContactEmailAddresses?': type(AdditionalContactEmailAddressesSchema).and(
    type('unknown').describe(
      'Additional email addresses where updates are sent about your account review process.',
    ),
  ),
  'ReviewDetails?': type(ReviewDetailsSchema).and(
    type('unknown').describe('Information about the review of the latest details you submitted.'),
  ),
}).describe('An object that contains information about your account details.')

export type AccountDetails = typeof AccountDetailsSchema.infer

export const DashboardAttributesSchema = type({
  'EngagementMetrics?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for your account.</p> </li> </ul>',
    ),
  ),
}).describe(
  'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
)

export type DashboardAttributes = typeof DashboardAttributesSchema.infer

export const GuardianAttributesSchema = type({
  'OptimizedSharedDelivery?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for your account.</p> </li> </ul>',
    ),
  ),
}).describe(
  'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
)

export type GuardianAttributes = typeof GuardianAttributesSchema.infer

export const VdmAttributesSchema = type({
  VdmEnabled: type(FeatureStatusSchema).and(
    type('unknown').describe(
      '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
    ),
  ),
  'DashboardAttributes?': type(DashboardAttributesSchema).and(
    type('unknown').describe(
      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
    ),
  ),
  'GuardianAttributes?': type(GuardianAttributesSchema).and(
    type('unknown').describe(
      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
    ),
  ),
}).describe('The VDM attributes that apply to your Amazon SES account.')

export type VdmAttributes = typeof VdmAttributesSchema.infer

export const GetAccountResponseSchema = type({
  'DedicatedIpAutoWarmupEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
    ),
  ),
  'EnforcementStatus?': type(GeneralEnforcementStatusSchema).and(
    type('unknown').describe(
      "<p>The reputation status of your Amazon SES account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified potential issues with your Amazon SES account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
    ),
  ),
  'ProductionAccessEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>Indicates whether or not your account has production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
    ),
  ),
  'SendQuota?': type(SendQuotaSchema).and(
    type('unknown').describe(
      'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
    ),
  ),
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Indicates whether or not email sending is enabled for your Amazon SES account in the current Amazon Web Services Region.',
    ),
  ),
  'SuppressionAttributes?': type(SuppressionAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
    ),
  ),
  'Details?': type(AccountDetailsSchema).and(
    type('unknown').describe('An object that defines your account details.'),
  ),
  'VdmAttributes?': type(VdmAttributesSchema).and(
    type('unknown').describe('The VDM attributes that apply to your Amazon SES account.'),
  ),
}).describe(
  'A list of details about the email-sending capabilities of your Amazon SES account in the current Amazon Web Services Region.',
)

export type GetAccountResponse = typeof GetAccountResponseSchema.infer

export const RblNameSchema = type('string').describe(
  'The name of a blacklist that an IP address was found on.',
)

export type RblName = typeof RblNameSchema.infer

export const BlacklistingDescriptionSchema = type('string').describe(
  'A description of the blacklisting event.',
)

export type BlacklistingDescription = typeof BlacklistingDescriptionSchema.infer

export const BlacklistEntrySchema = type({
  'RblName?': type(RblNameSchema).and(
    type('unknown').describe('The name of the blacklist that the IP address appears on.'),
  ),
  'ListingTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the blacklisting event occurred.'),
  ),
  'Description?': type(BlacklistingDescriptionSchema).and(
    type('unknown').describe(
      'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
    ),
  ),
}).describe(
  'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
)

export type BlacklistEntry = typeof BlacklistEntrySchema.infer

export const BlacklistEntriesSchema = type(BlacklistEntrySchema).array()

export type BlacklistEntries = typeof BlacklistEntriesSchema.infer

export const BlacklistReportSchema = type({ '[string]': BlacklistEntriesSchema })

export type BlacklistReport = typeof BlacklistReportSchema.infer

export const GetBlacklistReportsResponseSchema = type({
  BlacklistReport: type(BlacklistReportSchema).and(
    type('unknown').describe(
      'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
    ),
  ),
}).describe('An object that contains information about blacklist events.')

export type GetBlacklistReportsResponse = typeof GetBlacklistReportsResponseSchema.infer

export const BlacklistItemNameSchema = type('string').describe(
  'An IP address that you want to obtain blacklist information for.',
)

export type BlacklistItemName = typeof BlacklistItemNameSchema.infer

export const ConfigurationSetNameSchema = type('string').describe(
  '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
)

export type ConfigurationSetName = typeof ConfigurationSetNameSchema.infer

export const TrackingOptionsSchema = type({
  CustomRedirectDomain: type(CustomRedirectDomainSchema).and(
    type('unknown').describe('The domain to use for tracking open and click events.'),
  ),
}).describe(
  "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
)

export type TrackingOptions = typeof TrackingOptionsSchema.infer

export const DeliveryOptionsSchema = type({
  'TlsPolicy?': type(TlsPolicySchema).and(
    type('unknown').describe(
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
    ),
  ),
  'SendingPoolName?': type(PoolNameSchema).and(
    type('unknown').describe(
      'The name of the dedicated IP pool to associate with the configuration set.',
    ),
  ),
}).describe('Used to associate a configuration set with a dedicated IP pool.')

export type DeliveryOptions = typeof DeliveryOptionsSchema.infer

export const ReputationOptionsSchema = type({
  'ReputationMetricsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
    ),
  ),
  'LastFreshStart?': type(LastFreshStartSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
    ),
  ),
}).describe(
  'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
)

export type ReputationOptions = typeof ReputationOptionsSchema.infer

export const SendingOptionsSchema = type({
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
    ),
  ),
}).describe(
  'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
)

export type SendingOptions = typeof SendingOptionsSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const SuppressionOptionsSchema = type({
  'SuppressedReasons?': type(SuppressionListReasonsSchema).and(
    type('unknown').describe(
      '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
    ),
  ),
}).describe(
  'An object that contains information about the suppression list preferences for your account.',
)

export type SuppressionOptions = typeof SuppressionOptionsSchema.infer

export const VdmOptionsSchema = type({
  'DashboardOptions?': type(DashboardOptionsSchema).and(
    type('unknown').describe(
      'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
    ),
  ),
  'GuardianOptions?': type(GuardianOptionsSchema).and(
    type('unknown').describe(
      'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
    ),
  ),
}).describe(
  'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
)

export type VdmOptions = typeof VdmOptionsSchema.infer

export const GetConfigurationSetResponseSchema = type({
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set.'),
  ),
  'TrackingOptions?': type(TrackingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the open and click tracking options for emails that you send using the configuration set.',
    ),
  ),
  'DeliveryOptions?': type(DeliveryOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
    ),
  ),
  'ReputationOptions?': type(ReputationOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
    ),
  ),
  'SendingOptions?': type(SendingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
    ),
  ),
  'SuppressionOptions?': type(SuppressionOptionsSchema).and(
    type('unknown').describe(
      'An object that contains information about the suppression list preferences for your account.',
    ),
  ),
  'VdmOptions?': type(VdmOptionsSchema).and(
    type('unknown').describe(
      'An object that contains information about the VDM preferences for your configuration set.',
    ),
  ),
}).describe('Information about a configuration set.')

export type GetConfigurationSetResponse = typeof GetConfigurationSetResponseSchema.infer

export const EventDestinationNameSchema = type('string').describe(
  '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
)

export type EventDestinationName = typeof EventDestinationNameSchema.infer

export const EventDestinationSchema = type({
  Name: type(EventDestinationNameSchema).and(
    type('unknown').describe('A name that identifies the event destination.'),
  ),
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
    ),
  ),
  MatchingEventTypes: type(EventTypesSchema).and(
    type('unknown').describe(
      '<p>The types of events that Amazon SES sends to the specified event destinations.</p> <ul> <li> <p> <code>SEND</code> - The send request was successful and SES will attempt to deliver the message to the recipient’s mail server. (If account-level or global suppression is being used, SES will still count it as a send, but delivery is suppressed.)</p> </li> <li> <p> <code>REJECT</code> - SES accepted the email, but determined that it contained a virus and didn’t attempt to deliver it to the recipient’s mail server.</p> </li> <li> <p> <code>BOUNCE</code> - (<i>Hard bounce</i>) The recipient\'s mail server permanently rejected the email. (<i>Soft bounces</i> are only included when SES fails to deliver the email after retrying for a period of time.)</p> </li> <li> <p> <code>COMPLAINT</code> - The email was successfully delivered to the recipient’s mail server, but the recipient marked it as spam.</p> </li> <li> <p> <code>DELIVERY</code> - SES successfully delivered the email to the recipient\'s mail server.</p> </li> <li> <p> <code>OPEN</code> - The recipient received the message and opened it in their email client.</p> </li> <li> <p> <code>CLICK</code> - The recipient clicked one or more links in the email.</p> </li> <li> <p> <code>RENDERING_FAILURE</code> - The email wasn\'t sent because of a template rendering issue. This event type can occur when template data is missing, or when there is a mismatch between template parameters and data. (This event type only occurs when you send email using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendTemplatedEmail.html"> <code>SendTemplatedEmail</code> </a> or <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendBulkTemplatedEmail.html"> <code>SendBulkTemplatedEmail</code> </a> API operations.) </p> </li> <li> <p> <code>DELIVERY_DELAY</code> - The email couldn\'t be delivered to the recipient’s mail server because a temporary issue occurred. Delivery delays can occur, for example, when the recipient\'s inbox is full, or when the receiving email server experiences a transient issue.</p> </li> <li> <p> <code>SUBSCRIPTION</code> - The email was successfully delivered, but the recipient updated their subscription preferences by clicking on an <i>unsubscribe</i> link as part of your <a href="https://docs.aws.amazon.com/ses/latest/dg/sending-email-subscription-management.html">subscription management</a>.</p> </li> </ul>',
    ),
  ),
  'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
    ),
  ),
  'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
    ),
  ),
  'SnsDestination?': type(SnsDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
    ),
  ),
  'PinpointDestination?': type(PinpointDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
    ),
  ),
}).describe(
  'In the Amazon SES API v2, <i>events</i> include message sends, deliveries, opens, clicks, bounces, complaints and delivery delays. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
)

export type EventDestination = typeof EventDestinationSchema.infer

export const EventDestinationsSchema = type(EventDestinationSchema).array()

export type EventDestinations = typeof EventDestinationsSchema.infer

export const GetConfigurationSetEventDestinationsResponseSchema = type({
  'EventDestinations?': type(EventDestinationsSchema).and(
    type('unknown').describe(
      'An array that includes all of the events destinations that have been configured for the configuration set.',
    ),
  ),
}).describe('Information about an event destination for a configuration set.')

export type GetConfigurationSetEventDestinationsResponse =
  typeof GetConfigurationSetEventDestinationsResponseSchema.infer

export const EmailAddressSchema = type('string')

export type EmailAddress = typeof EmailAddressSchema.infer

export const TopicPreferenceListSchema = type(TopicPreferenceSchema).array()

export type TopicPreferenceList = typeof TopicPreferenceListSchema.infer

export const UnsubscribeAllSchema = type('boolean')

export type UnsubscribeAll = typeof UnsubscribeAllSchema.infer

export const AttributesDataSchema = type('string')

export type AttributesData = typeof AttributesDataSchema.infer

export const GetContactResponseSchema = type({
  'ContactListName?': type(ContactListNameSchema).and(
    type('unknown').describe('The name of the contact list to which the contact belongs.'),
  ),
  'EmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe("The contact's email address."),
  ),
  'TopicPreferences?': type(TopicPreferenceListSchema).and(
    type('unknown').describe(
      "The contact's preference for being opted-in to or opted-out of a topic.&gt;",
    ),
  ),
  'TopicDefaultPreferences?': type(TopicPreferenceListSchema).and(
    type('unknown').describe('The default topic preferences applied to the contact.'),
  ),
  'UnsubscribeAll?': type(UnsubscribeAllSchema).and(
    type('unknown').describe(
      'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
    ),
  ),
  'AttributesData?': type(AttributesDataSchema).and(
    type('unknown').describe('The attribute data attached to a contact.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp noting when the contact was created.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "A timestamp noting the last time the contact's information was updated.",
    ),
  ),
})

export type GetContactResponse = typeof GetContactResponseSchema.infer

export const TopicsSchema = type(TopicSchema).array()

export type Topics = typeof TopicsSchema.infer

export const GetContactListResponseSchema = type({
  'ContactListName?': type(ContactListNameSchema).and(
    type('unknown').describe('The name of the contact list.'),
  ),
  'Topics?': type(TopicsSchema).and(
    type('unknown').describe(
      'An interest group, theme, or label within a list. A contact list can have multiple topics.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of what the contact list is about.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp noting when the contact list was created.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp noting the last time the contact list was updated.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with a contact list.'),
  ),
})

export type GetContactListResponse = typeof GetContactListResponseSchema.infer

export const TemplateContentSchema = type('string').describe(
  'The content of the custom verification email template.',
)

export type TemplateContent = typeof TemplateContentSchema.infer

export const SuccessRedirectionURLSchema = type('string').describe(
  'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
)

export type SuccessRedirectionURL = typeof SuccessRedirectionURLSchema.infer

export const FailureRedirectionURLSchema = type('string').describe(
  'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
)

export type FailureRedirectionURL = typeof FailureRedirectionURLSchema.infer

export const GetCustomVerificationEmailTemplateResponseSchema = type({
  'TemplateName?': type(EmailTemplateNameSchema).and(
    type('unknown').describe('The name of the custom verification email template.'),
  ),
  'FromEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  'TemplateSubject?': type(EmailTemplateSubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  'TemplateContent?': type(TemplateContentSchema).and(
    type('unknown').describe('The content of the custom verification email.'),
  ),
  'SuccessRedirectionURL?': type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  'FailureRedirectionURL?': type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('The following elements are returned by the service.')

export type GetCustomVerificationEmailTemplateResponse =
  typeof GetCustomVerificationEmailTemplateResponseSchema.infer

export const IpSchema = type('string').describe('An IPv4 address.')

export type Ip = typeof IpSchema.infer

export const WarmupStatusSchema = type("'IN_PROGRESS' | 'DONE'").describe(
  'The warmup status of a dedicated IP.',
)

export type WarmupStatus = typeof WarmupStatusSchema.infer

export const Percentage100WrapperSchema = type('number.integer')

export type Percentage100Wrapper = typeof Percentage100WrapperSchema.infer

export const DedicatedIpSchema = type({
  Ip: type(IpSchema).and(type('unknown').describe('An IPv4 address.')),
  WarmupStatus: type(WarmupStatusSchema).and(
    type('unknown').describe(
      "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
    ),
  ),
  WarmupPercentage: type(Percentage100WrapperSchema).and(
    type('unknown').describe(
      'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
    ),
  ),
  'PoolName?': type(PoolNameSchema).and(
    type('unknown').describe(
      'The name of the dedicated IP pool that the IP address is associated with.',
    ),
  ),
}).describe(
  '<p>Contains information about a dedicated IP address that is associated with your Amazon SES account.</p> <p>To learn more about requesting dedicated IP addresses, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/dedicated-ip-case.html">Requesting and Relinquishing Dedicated IP Addresses</a> in the <i>Amazon SES Developer Guide</i>.</p>',
)

export type DedicatedIp = typeof DedicatedIpSchema.infer

export const GetDedicatedIpResponseSchema = type({
  'DedicatedIp?': type(DedicatedIpSchema).and(
    type('unknown').describe('An object that contains information about a dedicated IP address.'),
  ),
}).describe('Information about a dedicated IP address.')

export type GetDedicatedIpResponse = typeof GetDedicatedIpResponseSchema.infer

export const ScalingModeSchema = type("'STANDARD' | 'MANAGED'")

export type ScalingMode = typeof ScalingModeSchema.infer

export const DedicatedIpPoolSchema = type({
  PoolName: type(PoolNameSchema).and(
    type('unknown').describe('The name of the dedicated IP pool.'),
  ),
  ScalingMode: type(ScalingModeSchema).and(
    type('unknown').describe(
      '<p>The type of the dedicated IP pool.</p> <ul> <li> <p> <code>STANDARD</code> – A dedicated IP pool where you can control which IPs are part of the pool.</p> </li> <li> <p> <code>MANAGED</code> – A dedicated IP pool where the reputation and number of IPs are automatically managed by Amazon SES.</p> </li> </ul>',
    ),
  ),
}).describe('Contains information about a dedicated IP pool.')

export type DedicatedIpPool = typeof DedicatedIpPoolSchema.infer

export const GetDedicatedIpPoolResponseSchema = type({
  'DedicatedIpPool?': type(DedicatedIpPoolSchema).and(
    type('unknown').describe('An object that contains information about a dedicated IP pool.'),
  ),
}).describe('The following element is returned by the service.')

export type GetDedicatedIpPoolResponse = typeof GetDedicatedIpPoolResponseSchema.infer

export const DedicatedIpListSchema = type(DedicatedIpSchema)
  .array()
  .describe(
    'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
  )

export type DedicatedIpList = typeof DedicatedIpListSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const GetDedicatedIpsResponseSchema = type({
  'DedicatedIps?': type(DedicatedIpListSchema).and(
    type('unknown').describe(
      'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
    ),
  ),
}).describe(
  'Information about the dedicated IP addresses that are associated with your Amazon Web Services account.',
)

export type GetDedicatedIpsResponse = typeof GetDedicatedIpsResponseSchema.infer

export const DeliverabilityDashboardAccountStatusSchema = type(
  "'ACTIVE' | 'PENDING_EXPIRATION' | 'DISABLED'",
).describe(
  'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
)

export type DeliverabilityDashboardAccountStatus =
  typeof DeliverabilityDashboardAccountStatusSchema.infer

export const DomainSchema = type('string')

export type Domain = typeof DomainSchema.infer

export const IspNameSchema = type('string').describe('The name of an email provider.')

export type IspName = typeof IspNameSchema.infer

export const IspNameListSchema = type(IspNameSchema).array()

export type IspNameList = typeof IspNameListSchema.infer

export const InboxPlacementTrackingOptionSchema = type({
  'Global?': type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether inbox placement data is being tracked for the domain.',
    ),
  ),
  'TrackedIsps?': type(IspNameListSchema).and(
    type('unknown').describe(
      'An array of strings, one for each major email provider that the inbox placement data applies to.',
    ),
  ),
}).describe(
  'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your Amazon Web Services account. This data is available only if you enabled the Deliverability dashboard for the domain.',
)

export type InboxPlacementTrackingOption = typeof InboxPlacementTrackingOptionSchema.infer

export const DomainDeliverabilityTrackingOptionSchema = type({
  'Domain?': type(DomainSchema).and(
    type('unknown').describe(
      'A verified domain that’s associated with your Amazon Web Services account and currently has an active Deliverability dashboard subscription.',
    ),
  ),
  'SubscriptionStartDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date when you enabled the Deliverability dashboard for the domain.',
    ),
  ),
  'InboxPlacementTrackingOption?': type(InboxPlacementTrackingOptionSchema).and(
    type('unknown').describe(
      'An object that contains information about the inbox placement data settings for the domain.',
    ),
  ),
}).describe(
  'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
)

export type DomainDeliverabilityTrackingOption =
  typeof DomainDeliverabilityTrackingOptionSchema.infer

export const DomainDeliverabilityTrackingOptionsSchema = type(
  DomainDeliverabilityTrackingOptionSchema,
)
  .array()
  .describe(
    'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  )

export type DomainDeliverabilityTrackingOptions =
  typeof DomainDeliverabilityTrackingOptionsSchema.infer

export const GetDeliverabilityDashboardOptionsResponseSchema = type({
  DashboardEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether the Deliverability dashboard is enabled. If this value is <code>true</code>, the dashboard is enabled.',
    ),
  ),
  'SubscriptionExpiryDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
    ),
  ),
  'AccountStatus?': type(DeliverabilityDashboardAccountStatusSchema).and(
    type('unknown').describe(
      'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
    ),
  ),
  'ActiveSubscribedDomains?': type(DomainDeliverabilityTrackingOptionsSchema).and(
    type('unknown').describe(
      'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
    ),
  ),
  'PendingExpirationSubscribedDomains?': type(DomainDeliverabilityTrackingOptionsSchema).and(
    type('unknown').describe(
      "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
    ),
  ),
}).describe('An object that shows the status of the Deliverability dashboard.')

export type GetDeliverabilityDashboardOptionsResponse =
  typeof GetDeliverabilityDashboardOptionsResponseSchema.infer

export const ReportNameSchema = type('string').describe(
  'A name that helps you identify a report generated by the Deliverability dashboard.',
)

export type ReportName = typeof ReportNameSchema.infer

export const DeliverabilityTestSubjectSchema = type('string').describe(
  'The subject line for an email that you submitted in a predictive inbox placement test.',
)

export type DeliverabilityTestSubject = typeof DeliverabilityTestSubjectSchema.infer

export const DeliverabilityTestReportSchema = type({
  'ReportId?': type(ReportIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the predictive inbox placement test.',
    ),
  ),
  'ReportName?': type(ReportNameSchema).and(
    type('unknown').describe(
      'A name that helps you identify a predictive inbox placement test report.',
    ),
  ),
  'Subject?': type(DeliverabilityTestSubjectSchema).and(
    type('unknown').describe(
      'The subject line for an email that you submitted in a predictive inbox placement test.',
    ),
  ),
  'FromEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The sender address that you specified for the predictive inbox placement test.',
    ),
  ),
  'CreateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the predictive inbox placement test was created.',
    ),
  ),
  'DeliverabilityTestStatus?': type(DeliverabilityTestStatusSchema).and(
    type('unknown').describe(
      'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
    ),
  ),
}).describe('An object that contains metadata related to a predictive inbox placement test.')

export type DeliverabilityTestReport = typeof DeliverabilityTestReportSchema.infer

export const PercentageSchema = type('number').describe(
  'An object that contains information about inbox placement percentages.',
)

export type Percentage = typeof PercentageSchema.infer

export const PlacementStatisticsSchema = type({
  'InboxPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
    ),
  ),
  'SpamPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
    ),
  ),
  'MissingPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
    ),
  ),
  'SpfPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
    ),
  ),
  'DkimPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
    ),
  ),
}).describe('An object that contains inbox placement data for an email provider.')

export type PlacementStatistics = typeof PlacementStatisticsSchema.infer

export const IspPlacementSchema = type({
  'IspName?': type(IspNameSchema).and(
    type('unknown').describe(
      'The name of the email provider that the inbox placement data applies to.',
    ),
  ),
  'PlacementStatistics?': type(PlacementStatisticsSchema).and(
    type('unknown').describe(
      'An object that contains inbox placement metrics for a specific email provider.',
    ),
  ),
}).describe(
  'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
)

export type IspPlacement = typeof IspPlacementSchema.infer

export const IspPlacementsSchema = type(IspPlacementSchema).array()

export type IspPlacements = typeof IspPlacementsSchema.infer

export const MessageContentSchema = type('string').describe('The body of an email message.')

export type MessageContent = typeof MessageContentSchema.infer

export const GetDeliverabilityTestReportResponseSchema = type({
  DeliverabilityTestReport: type(DeliverabilityTestReportSchema).and(
    type('unknown').describe(
      'An object that contains the results of the predictive inbox placement test.',
    ),
  ),
  OverallPlacement: type(PlacementStatisticsSchema).and(
    type('unknown').describe(
      "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
    ),
  ),
  IspPlacements: type(IspPlacementsSchema).and(
    type('unknown').describe(
      'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
    ),
  ),
  'Message?': type(MessageContentSchema).and(
    type('unknown').describe(
      'An object that contains the message that you sent when you performed this predictive inbox placement test.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
    ),
  ),
}).describe('The results of the predictive inbox placement test.')

export type GetDeliverabilityTestReportResponse =
  typeof GetDeliverabilityTestReportResponseSchema.infer

export const CampaignIdSchema = type('string')

export type CampaignId = typeof CampaignIdSchema.infer

export const ImageUrlSchema = type('string')

export type ImageUrl = typeof ImageUrlSchema.infer

export const SubjectSchema = type('string')

export type Subject = typeof SubjectSchema.infer

export const IdentitySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type Identity = typeof IdentitySchema.infer

export const IpListSchema = type(IpSchema).array()

export type IpList = typeof IpListSchema.infer

export const VolumeSchema = type('number.integer').describe(
  'An object that contains information about inbox placement volume.',
)

export type Volume = typeof VolumeSchema.infer

export const EspSchema = type('string')

export type Esp = typeof EspSchema.infer

export const EspsSchema = type(EspSchema).array()

export type Esps = typeof EspsSchema.infer

export const DomainDeliverabilityCampaignSchema = type({
  'CampaignId?': type(CampaignIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the campaign. The Deliverability dashboard automatically generates and assigns this identifier to a campaign.',
    ),
  ),
  'ImageUrl?': type(ImageUrlSchema).and(
    type('unknown').describe(
      'The URL of an image that contains a snapshot of the email message that was sent.',
    ),
  ),
  'Subject?': type(SubjectSchema).and(
    type('unknown').describe('The subject line, or title, of the email message.'),
  ),
  'FromAddress?': type(IdentitySchema).and(
    type('unknown').describe('The verified email address that the email message was sent from.'),
  ),
  'SendingIps?': type(IpListSchema).and(
    type('unknown').describe('The IP addresses that were used to send the email message.'),
  ),
  'FirstSeenDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "The first time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
    ),
  ),
  'LastSeenDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "The last time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
    ),
  ),
  'InboxCount?': type(VolumeSchema).and(
    type('unknown').describe(
      'The number of email messages that were delivered to recipients’ inboxes.',
    ),
  ),
  'SpamCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The number of email messages that were delivered to recipients' spam or junk mail folders.",
    ),
  ),
  'ReadRate?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
    ),
  ),
  'DeleteRate?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
    ),
  ),
  'ReadDeleteRate?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
    ),
  ),
  'ProjectedVolume?': type(VolumeSchema).and(
    type('unknown').describe(
      'The projected number of recipients that the email message was sent to.',
    ),
  ),
  'Esps?': type(EspsSchema).and(
    type('unknown').describe('The major email providers who handled the email message.'),
  ),
}).describe(
  'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
)

export type DomainDeliverabilityCampaign = typeof DomainDeliverabilityCampaignSchema.infer

export const GetDomainDeliverabilityCampaignResponseSchema = type({
  DomainDeliverabilityCampaign: type(DomainDeliverabilityCampaignSchema).and(
    type('unknown').describe('An object that contains the deliverability data for the campaign.'),
  ),
}).describe(
  'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for.',
)

export type GetDomainDeliverabilityCampaignResponse =
  typeof GetDomainDeliverabilityCampaignResponseSchema.infer

export const VolumeStatisticsSchema = type({
  'InboxRawCount?': type(VolumeSchema).and(
    type('unknown').describe("The total number of emails that arrived in recipients' inboxes."),
  ),
  'SpamRawCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The total number of emails that arrived in recipients' spam or junk mail folders.",
    ),
  ),
  'ProjectedInbox?': type(VolumeSchema).and(
    type('unknown').describe(
      "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
    ),
  ),
  'ProjectedSpam?': type(VolumeSchema).and(
    type('unknown').describe(
      "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
    ),
  ),
}).describe(
  'An object that contains information about the amount of email that was delivered to recipients.',
)

export type VolumeStatistics = typeof VolumeStatisticsSchema.infer

export const DomainIspPlacementSchema = type({
  'IspName?': type(IspNameSchema).and(
    type('unknown').describe(
      'The name of the email provider that the inbox placement data applies to.',
    ),
  ),
  'InboxRawCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
    ),
  ),
  'SpamRawCount?': type(VolumeSchema).and(
    type('unknown').describe(
      "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
    ),
  ),
  'InboxPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
    ),
  ),
  'SpamPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
    ),
  ),
}).describe(
  'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
)

export type DomainIspPlacement = typeof DomainIspPlacementSchema.infer

export const DomainIspPlacementsSchema = type(DomainIspPlacementSchema).array()

export type DomainIspPlacements = typeof DomainIspPlacementsSchema.infer

export const OverallVolumeSchema = type({
  'VolumeStatistics?': type(VolumeStatisticsSchema).and(
    type('unknown').describe(
      "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
    ),
  ),
  'ReadRatePercent?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of emails that were sent from the domain that were read by their recipients.',
    ),
  ),
  'DomainIspPlacements?': type(DomainIspPlacementsSchema).and(
    type('unknown').describe(
      'An object that contains inbox and junk mail placement metrics for individual email providers.',
    ),
  ),
}).describe(
  'An object that contains information about email that was sent from the selected domain.',
)

export type OverallVolume = typeof OverallVolumeSchema.infer

export const DailyVolumeSchema = type({
  'StartDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the DailyVolume metrics apply to, in Unix time.'),
  ),
  'VolumeStatistics?': type(VolumeStatisticsSchema).and(
    type('unknown').describe(
      'An object that contains inbox placement metrics for a specific day in the analysis period.',
    ),
  ),
  'DomainIspPlacements?': type(DomainIspPlacementsSchema).and(
    type('unknown').describe(
      "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
    ),
  ),
}).describe(
  'An object that contains information about the volume of email sent on each day of the analysis period.',
)

export type DailyVolume = typeof DailyVolumeSchema.infer

export const DailyVolumesSchema = type(DailyVolumeSchema).array()

export type DailyVolumes = typeof DailyVolumesSchema.infer

export const GetDomainStatisticsReportResponseSchema = type({
  OverallVolume: type(OverallVolumeSchema).and(
    type('unknown').describe(
      'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
    ),
  ),
  DailyVolumes: type(DailyVolumesSchema).and(
    type('unknown').describe(
      'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
    ),
  ),
}).describe('An object that includes statistics that are related to the domain that you specified.')

export type GetDomainStatisticsReportResponse = typeof GetDomainStatisticsReportResponseSchema.infer

export const MailFromDomainNameSchema = type('string').describe(
  'The domain to use as a MAIL FROM domain.',
)

export type MailFromDomainName = typeof MailFromDomainNameSchema.infer

export const MailFromDomainStatusSchema = type(
  "'PENDING' | 'SUCCESS' | 'FAILED' | 'TEMPORARY_FAILURE'",
).describe(
  "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
)

export type MailFromDomainStatus = typeof MailFromDomainStatusSchema.infer

export const BehaviorOnMxFailureSchema = type("'USE_DEFAULT_VALUE' | 'REJECT_MESSAGE'").describe(
  "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
)

export type BehaviorOnMxFailure = typeof BehaviorOnMxFailureSchema.infer

export const MailFromAttributesSchema = type({
  MailFromDomain: type(MailFromDomainNameSchema).and(
    type('unknown').describe(
      'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
    ),
  ),
  MailFromDomainStatus: type(MailFromDomainStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
    ),
  ),
  BehaviorOnMxFailure: type(BehaviorOnMxFailureSchema).and(
    type('unknown').describe(
      "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>USE_DEFAULT_VALUE</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>REJECT_MESSAGE</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
    ),
  ),
}).describe('A list of attributes that are associated with a MAIL FROM domain.')

export type MailFromAttributes = typeof MailFromAttributesSchema.infer

export const PolicySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
  )

export type Policy = typeof PolicySchema.infer

export const PolicyMapSchema = type({ '[string]': PolicySchema }).describe(
  'An object that contains mapping between <code>PolicyName</code> and <code>Policy</code> text.',
)

export type PolicyMap = typeof PolicyMapSchema.infer

export const VerificationStatusSchema = type(
  "'PENDING' | 'SUCCESS' | 'FAILED' | 'TEMPORARY_FAILURE' | 'NOT_STARTED'",
)

export type VerificationStatus = typeof VerificationStatusSchema.infer

export const GetEmailIdentityResponseSchema = type({
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
    ),
  ),
  'FeedbackForwardingStatus?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
    ),
  ),
  'VerifiedForSendingStatus?': type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
    ),
  ),
  'DkimAttributes?': type(DkimAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the DKIM attributes for the identity.',
    ),
  ),
  'MailFromAttributes?': type(MailFromAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the Mail-From attributes for the email identity.',
    ),
  ),
  'Policies?': type(PolicyMapSchema).and(
    type('unknown').describe('A map of policy names to policies.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that are associated with the email identity.',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The configuration set used by default when sending from this identity.',
    ),
  ),
  'VerificationStatus?': type(VerificationStatusSchema).and(
    type('unknown').describe(
      "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
    ),
  ),
}).describe('Details about an email identity.')

export type GetEmailIdentityResponse = typeof GetEmailIdentityResponseSchema.infer

export const GetEmailIdentityPoliciesResponseSchema = type({
  'Policies?': type(PolicyMapSchema).and(
    type('unknown').describe('A map of policy names to policies.'),
  ),
}).describe('Identity policies associated with email identity.')

export type GetEmailIdentityPoliciesResponse = typeof GetEmailIdentityPoliciesResponseSchema.infer

export const EmailTemplateContentSchema = type({
  'Subject?': type(EmailTemplateSubjectSchema).and(
    type('unknown').describe('The subject line of the email.'),
  ),
  'Text?': type(EmailTemplateTextSchema).and(
    type('unknown').describe(
      'The email body that will be visible to recipients whose email clients do not display HTML.',
    ),
  ),
  'Html?': type(EmailTemplateHtmlSchema).and(
    type('unknown').describe('The HTML body of the email.'),
  ),
}).describe(
  'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
)

export type EmailTemplateContent = typeof EmailTemplateContentSchema.infer

export const GetEmailTemplateResponseSchema = type({
  TemplateName: type(EmailTemplateNameSchema).and(
    type('unknown').describe('The name of the template.'),
  ),
  TemplateContent: type(EmailTemplateContentSchema).and(
    type('unknown').describe(
      'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
    ),
  ),
}).describe('The following element is returned by the service.')

export type GetEmailTemplateResponse = typeof GetEmailTemplateResponseSchema.infer

export const ImportDestinationSchema = type({
  'SuppressionListDestination?': type(SuppressionListDestinationSchema).and(
    type('unknown').describe(
      'An object that contains the action of the import job towards suppression list.',
    ),
  ),
  'ContactListDestination?': type(ContactListDestinationSchema).and(
    type('unknown').describe(
      'An object that contains the action of the import job towards a contact list.',
    ),
  ),
}).describe(
  'An object that contains details about the resource destination the import job is going to target.',
)

export type ImportDestination = typeof ImportDestinationSchema.infer

export const ImportDataSourceSchema = type({
  S3Url: type(S3UrlSchema).and(
    type('unknown').describe(
      'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
    ),
  ),
  DataFormat: type(DataFormatSchema).and(
    type('unknown').describe("The data format of the import job's data source."),
  ),
}).describe('An object that contains details about the data source of the import job.')

export type ImportDataSource = typeof ImportDataSourceSchema.infer

export const FailedRecordsS3UrlSchema = type('string')

export type FailedRecordsS3Url = typeof FailedRecordsS3UrlSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const FailureInfoSchema = type({
  'FailedRecordsS3Url?': type(FailedRecordsS3UrlSchema).and(
    type('unknown').describe(
      'An Amazon S3 presigned URL that contains all the failed records and related information.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message about why the import job failed.'),
  ),
}).describe('An object that contains the failure details about an import job.')

export type FailureInfo = typeof FailureInfoSchema.infer

export const JobStatusSchema = type("'CREATED' | 'PROCESSING' | 'COMPLETED' | 'FAILED'").describe(
  'The status of the import job.',
)

export type JobStatus = typeof JobStatusSchema.infer

export const ProcessedRecordsCountSchema = type('number.integer')

export type ProcessedRecordsCount = typeof ProcessedRecordsCountSchema.infer

export const FailedRecordsCountSchema = type('number.integer')

export type FailedRecordsCount = typeof FailedRecordsCountSchema.infer

export const GetImportJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('A string that represents the import job ID.'),
  ),
  'ImportDestination?': type(ImportDestinationSchema).and(
    type('unknown').describe('The destination of the import job.'),
  ),
  'ImportDataSource?': type(ImportDataSourceSchema).and(
    type('unknown').describe('The data source of the import job.'),
  ),
  'FailureInfo?': type(FailureInfoSchema).and(
    type('unknown').describe('The failure details about an import job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The status of the import job.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time stamp of when the import job was created.'),
  ),
  'CompletedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time stamp of when the import job was completed.'),
  ),
  'ProcessedRecordsCount?': type(ProcessedRecordsCountSchema).and(
    type('unknown').describe('The current number of records processed.'),
  ),
  'FailedRecordsCount?': type(FailedRecordsCountSchema).and(
    type('unknown').describe(
      'The number of records that failed processing because of invalid input or other reasons.',
    ),
  ),
}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type GetImportJobResponse = typeof GetImportJobResponseSchema.infer

export const OutboundMessageIdSchema = type('string')

export type OutboundMessageId = typeof OutboundMessageIdSchema.infer

export const FeedbackIdSchema = type('string')

export type FeedbackId = typeof FeedbackIdSchema.infer

export const SuppressedDestinationAttributesSchema = type({
  'MessageId?': type(OutboundMessageIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the email message that caused the email address to be added to the suppression list for your account.',
    ),
  ),
  'FeedbackId?': type(FeedbackIdSchema).and(
    type('unknown').describe(
      "A unique identifier that's generated when an email address is added to the suppression list for your account.",
    ),
  ),
}).describe(
  'An object that contains additional attributes that are related an email address that is on the suppression list for your account.',
)

export type SuppressedDestinationAttributes = typeof SuppressedDestinationAttributesSchema.infer

export const SuppressedDestinationSchema = type({
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe('The email address that is on the suppression list for your account.'),
  ),
  Reason: type(SuppressionListReasonSchema).and(
    type('unknown').describe(
      'The reason that the address was added to the suppression list for your account.',
    ),
  ),
  LastUpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the suppressed destination was last updated, shown in Unix time format.',
    ),
  ),
  'Attributes?': type(SuppressedDestinationAttributesSchema).and(
    type('unknown').describe(
      'An optional value that can contain additional information about the reasons that the address was added to the suppression list for your account.',
    ),
  ),
}).describe(
  'An object that contains information about an email address that is on the suppression list for your account.',
)

export type SuppressedDestination = typeof SuppressedDestinationSchema.infer

export const GetSuppressedDestinationResponseSchema = type({
  SuppressedDestination: type(SuppressedDestinationSchema).and(
    type('unknown').describe(
      'An object containing information about the suppressed email address.',
    ),
  ),
}).describe('Information about the suppressed email address.')

export type GetSuppressedDestinationResponse = typeof GetSuppressedDestinationResponseSchema.infer

export const ConfigurationSetNameListSchema = type(ConfigurationSetNameSchema).array()

export type ConfigurationSetNameList = typeof ConfigurationSetNameListSchema.infer

export const ListConfigurationSetsResponseSchema = type({
  'ConfigurationSets?': type(ConfigurationSetNameListSchema).and(
    type('unknown').describe(
      'An array that contains all of the configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
    ),
  ),
}).describe(
  'A list of configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
)

export type ListConfigurationSetsResponse = typeof ListConfigurationSetsResponseSchema.infer

export const ContactListSchema = type({
  'ContactListName?': type(ContactListNameSchema).and(
    type('unknown').describe('The name of the contact list.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp noting the last time the contact list was updated.'),
  ),
}).describe('A list that contains contacts that have subscribed to a particular topic or topics.')

export type ContactList = typeof ContactListSchema.infer

export const ListOfContactListsSchema = type(ContactListSchema).array()

export type ListOfContactLists = typeof ListOfContactListsSchema.infer

export const ListContactListsResponseSchema = type({
  'ContactLists?': type(ListOfContactListsSchema).and(
    type('unknown').describe('The available contact lists.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string token indicating that there might be additional contact lists available to be listed. Copy this token to a subsequent call to <code>ListContactLists</code> with the same parameters to retrieve the next page of contact lists.',
    ),
  ),
})

export type ListContactListsResponse = typeof ListContactListsResponseSchema.infer

export const ContactSchema = type({
  'EmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe("The contact's email address."),
  ),
  'TopicPreferences?': type(TopicPreferenceListSchema).and(
    type('unknown').describe(
      "The contact's preference for being opted-in to or opted-out of a topic.",
    ),
  ),
  'TopicDefaultPreferences?': type(TopicPreferenceListSchema).and(
    type('unknown').describe('The default topic preferences applied to the contact.'),
  ),
  'UnsubscribeAll?': type(UnsubscribeAllSchema).and(
    type('unknown').describe(
      'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
    ),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "A timestamp noting the last time the contact's information was updated.",
    ),
  ),
}).describe('A contact is the end-user who is receiving the email.')

export type Contact = typeof ContactSchema.infer

export const ListOfContactsSchema = type(ContactSchema).array()

export type ListOfContacts = typeof ListOfContactsSchema.infer

export const ListContactsResponseSchema = type({
  'Contacts?': type(ListOfContactsSchema).and(
    type('unknown').describe('The contacts present in a specific contact list.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string token indicating that there might be additional contacts available to be listed. Copy this token to a subsequent call to <code>ListContacts</code> with the same parameters to retrieve the next page of contacts.',
    ),
  ),
})

export type ListContactsResponse = typeof ListContactsResponseSchema.infer

export const UseDefaultIfPreferenceUnavailableSchema = type('boolean')

export type UseDefaultIfPreferenceUnavailable = typeof UseDefaultIfPreferenceUnavailableSchema.infer

export const TopicFilterSchema = type({
  'TopicName?': type(TopicNameSchema).and(
    type('unknown').describe('The name of a topic on which you wish to apply the filter.'),
  ),
  'UseDefaultIfPreferenceUnavailable?': type(UseDefaultIfPreferenceUnavailableSchema).and(
    type('unknown').describe(
      'Notes that the default subscription status should be applied to a contact because the contact has not noted their preference for subscribing to a topic.',
    ),
  ),
}).describe('Used for filtering by a specific topic preference.')

export type TopicFilter = typeof TopicFilterSchema.infer

export const CustomVerificationEmailTemplateMetadataSchema = type({
  'TemplateName?': type(EmailTemplateNameSchema).and(
    type('unknown').describe('The name of the custom verification email template.'),
  ),
  'FromEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  'TemplateSubject?': type(EmailTemplateSubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  'SuccessRedirectionURL?': type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  'FailureRedirectionURL?': type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('Contains information about a custom verification email template.')

export type CustomVerificationEmailTemplateMetadata =
  typeof CustomVerificationEmailTemplateMetadataSchema.infer

export const CustomVerificationEmailTemplatesListSchema = type(
  CustomVerificationEmailTemplateMetadataSchema,
)
  .array()
  .describe('A list of the custom verification email templates that exist in your account.')

export type CustomVerificationEmailTemplatesList =
  typeof CustomVerificationEmailTemplatesListSchema.infer

export const ListCustomVerificationEmailTemplatesResponseSchema = type({
  'CustomVerificationEmailTemplates?': type(CustomVerificationEmailTemplatesListSchema).and(
    type('unknown').describe(
      'A list of the custom verification email templates that exist in your account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListCustomVerificationEmailTemplates</code> to retrieve the next 50 custom verification email templates.',
    ),
  ),
}).describe('The following elements are returned by the service.')

export type ListCustomVerificationEmailTemplatesResponse =
  typeof ListCustomVerificationEmailTemplatesResponseSchema.infer

export const ListOfDedicatedIpPoolsSchema = type(PoolNameSchema)
  .array()
  .describe(
    'A list of dedicated IP pools that are associated with your Amazon Web Services account.',
  )

export type ListOfDedicatedIpPools = typeof ListOfDedicatedIpPoolsSchema.infer

export const ListDedicatedIpPoolsResponseSchema = type({
  'DedicatedIpPools?': type(ListOfDedicatedIpPoolsSchema).and(
    type('unknown').describe(
      'A list of all of the dedicated IP pools that are associated with your Amazon Web Services account in the current Region.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
    ),
  ),
}).describe('A list of dedicated IP pools.')

export type ListDedicatedIpPoolsResponse = typeof ListDedicatedIpPoolsResponseSchema.infer

export const DeliverabilityTestReportsSchema = type(DeliverabilityTestReportSchema).array()

export type DeliverabilityTestReports = typeof DeliverabilityTestReportsSchema.infer

export const ListDeliverabilityTestReportsResponseSchema = type({
  DeliverabilityTestReports: type(DeliverabilityTestReportsSchema).and(
    type('unknown').describe(
      "An object that contains a lists of predictive inbox placement tests that you've performed.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
    ),
  ),
}).describe(
  'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
)

export type ListDeliverabilityTestReportsResponse =
  typeof ListDeliverabilityTestReportsResponseSchema.infer

export const DomainDeliverabilityCampaignListSchema = type(DomainDeliverabilityCampaignSchema)
  .array()
  .describe('<p/>')

export type DomainDeliverabilityCampaignList = typeof DomainDeliverabilityCampaignListSchema.infer

export const ListDomainDeliverabilityCampaignsResponseSchema = type({
  DomainDeliverabilityCampaigns: type(DomainDeliverabilityCampaignListSchema).and(
    type('unknown').describe(
      'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
    ),
  ),
}).describe(
  'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain.',
)

export type ListDomainDeliverabilityCampaignsResponse =
  typeof ListDomainDeliverabilityCampaignsResponseSchema.infer

export const IdentityInfoSchema = type({
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe(
      'The email identity type. Note: the <code>MANAGED_DOMAIN</code> type is not supported for email identity types.',
    ),
  ),
  'IdentityName?': type(IdentitySchema).and(
    type('unknown').describe('The address or domain of the identity.'),
  ),
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>Indicates whether or not you can send email from the identity.</p> <p>An <i>identity</i> is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon SES to send email from that identity.</p>',
    ),
  ),
  'VerificationStatus?': type(VerificationStatusSchema).and(
    type('unknown').describe(
      "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
    ),
  ),
}).describe('Information about an email identity.')

export type IdentityInfo = typeof IdentityInfoSchema.infer

export const IdentityInfoListSchema = type(IdentityInfoSchema).array()

export type IdentityInfoList = typeof IdentityInfoListSchema.infer

export const ListEmailIdentitiesResponseSchema = type({
  'EmailIdentities?': type(IdentityInfoListSchema).and(
    type('unknown').describe(
      'An array that includes all of the email identities associated with your Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
    ),
  ),
}).describe(
  "A list of all of the identities that you've attempted to verify, regardless of whether or not those identities were successfully verified.",
)

export type ListEmailIdentitiesResponse = typeof ListEmailIdentitiesResponseSchema.infer

export const EmailTemplateMetadataSchema = type({
  'TemplateName?': type(EmailTemplateNameSchema).and(
    type('unknown').describe('The name of the template.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time and date the template was created.'),
  ),
}).describe('Contains information about an email template.')

export type EmailTemplateMetadata = typeof EmailTemplateMetadataSchema.infer

export const EmailTemplateMetadataListSchema = type(EmailTemplateMetadataSchema)
  .array()
  .describe('A list of the EmailTemplateMetadata object.')

export type EmailTemplateMetadataList = typeof EmailTemplateMetadataListSchema.infer

export const ListEmailTemplatesResponseSchema = type({
  'TemplatesMetadata?': type(EmailTemplateMetadataListSchema).and(
    type('unknown').describe(
      'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent <code>ListEmailTemplates</code> call to retrieve the next 10 email templates.',
    ),
  ),
}).describe('The following elements are returned by the service.')

export type ListEmailTemplatesResponse = typeof ListEmailTemplatesResponseSchema.infer

export const ImportJobSummarySchema = type({
  'JobId?': JobIdSchema,
  'ImportDestination?': ImportDestinationSchema,
  'JobStatus?': JobStatusSchema,
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the import job was created.'),
  ),
  'ProcessedRecordsCount?': type(ProcessedRecordsCountSchema).and(
    type('unknown').describe('The current number of records processed.'),
  ),
  'FailedRecordsCount?': type(FailedRecordsCountSchema).and(
    type('unknown').describe(
      'The number of records that failed processing because of invalid input or other reasons.',
    ),
  ),
}).describe('A summary of the import job.')

export type ImportJobSummary = typeof ImportJobSummarySchema.infer

export const ImportJobSummaryListSchema = type(ImportJobSummarySchema)
  .array()
  .describe('A list of the import job summaries.')

export type ImportJobSummaryList = typeof ImportJobSummaryListSchema.infer

export const ListImportJobsResponseSchema = type({
  'ImportJobs?': type(ImportJobSummaryListSchema).and(
    type('unknown').describe('A list of the import job summaries.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string token indicating that there might be additional import jobs available to be listed. Copy this token to a subsequent call to <code>ListImportJobs</code> with the same parameters to retrieve the next page of import jobs.',
    ),
  ),
}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type ListImportJobsResponse = typeof ListImportJobsResponseSchema.infer

export const RecommendationTypeSchema = type("'DKIM' | 'DMARC' | 'SPF' | 'BIMI'")

export type RecommendationType = typeof RecommendationTypeSchema.infer

export const RecommendationDescriptionSchema = type('string')

export type RecommendationDescription = typeof RecommendationDescriptionSchema.infer

export const RecommendationStatusSchema = type("'OPEN' | 'FIXED'")

export type RecommendationStatus = typeof RecommendationStatusSchema.infer

export const RecommendationImpactSchema = type("'LOW' | 'HIGH'")

export type RecommendationImpact = typeof RecommendationImpactSchema.infer

export const RecommendationSchema = type({
  'ResourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
    ),
  ),
  'Type?': type(RecommendationTypeSchema).and(
    type('unknown').describe(
      'The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.',
    ),
  ),
  'Description?': type(RecommendationDescriptionSchema).and(
    type('unknown').describe(
      'The recommendation description / disambiguator - e.g. <code>DKIM1</code> and <code>DKIM2</code> are different recommendations about your DKIM setup.',
    ),
  ),
  'Status?': type(RecommendationStatusSchema).and(
    type('unknown').describe(
      'The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.',
    ),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The first time this issue was encountered and the recommendation was generated.',
    ),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The last time the recommendation was updated.'),
  ),
  'Impact?': type(RecommendationImpactSchema).and(
    type('unknown').describe(
      'The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.',
    ),
  ),
}).describe('A recommendation generated for your account.')

export type Recommendation = typeof RecommendationSchema.infer

export const RecommendationsListSchema = type(RecommendationSchema).array()

export type RecommendationsList = typeof RecommendationsListSchema.infer

export const ListRecommendationsResponseSchema = type({
  'Recommendations?': type(RecommendationsListSchema).and(
    type('unknown').describe('The recommendations applicable to your account.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string token indicating that there might be additional recommendations available to be listed. Use the token provided in the <code>ListRecommendationsResponse</code> to use in the subsequent call to <code>ListRecommendations</code> with the same parameters to retrieve the next page of recommendations.',
    ),
  ),
}).describe(
  'Contains the response to your request to retrieve the list of recommendations for your account.',
)

export type ListRecommendationsResponse = typeof ListRecommendationsResponseSchema.infer

export const ListRecommendationFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ListRecommendationFilterValue = typeof ListRecommendationFilterValueSchema.infer

export const SuppressedDestinationSummarySchema = type({
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe("The email address that's on the suppression list for your account."),
  ),
  Reason: type(SuppressionListReasonSchema).and(
    type('unknown').describe(
      'The reason that the address was added to the suppression list for your account.',
    ),
  ),
  LastUpdateTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the suppressed destination was last updated, shown in Unix time format.',
    ),
  ),
}).describe('A summary that describes the suppressed email address.')

export type SuppressedDestinationSummary = typeof SuppressedDestinationSummarySchema.infer

export const SuppressedDestinationSummariesSchema = type(SuppressedDestinationSummarySchema).array()

export type SuppressedDestinationSummaries = typeof SuppressedDestinationSummariesSchema.infer

export const ListSuppressedDestinationsResponseSchema = type({
  'SuppressedDestinationSummaries?': type(SuppressedDestinationSummariesSchema).and(
    type('unknown').describe(
      'A list of summaries, each containing a summary for a suppressed email destination.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there are additional email addresses on the suppression list for your account. To view additional suppressed addresses, issue another request to <code>ListSuppressedDestinations</code>, and pass this token in the <code>NextToken</code> parameter.',
    ),
  ),
}).describe('A list of suppressed email addresses.')

export type ListSuppressedDestinationsResponse =
  typeof ListSuppressedDestinationsResponseSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ListTagsForResourceResponseSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutAccountDedicatedIpWarmupAttributesResponse =
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema.infer

export const PutAccountDetailsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutAccountDetailsResponse = typeof PutAccountDetailsResponseSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const PutAccountSendingAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutAccountSendingAttributesResponse =
  typeof PutAccountSendingAttributesResponseSchema.infer

export const PutAccountSuppressionAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutAccountSuppressionAttributesResponse =
  typeof PutAccountSuppressionAttributesResponseSchema.infer

export const PutAccountVdmAttributesResponseSchema = type({})

export type PutAccountVdmAttributesResponse = typeof PutAccountVdmAttributesResponseSchema.infer

export const PutConfigurationSetDeliveryOptionsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutConfigurationSetDeliveryOptionsResponse =
  typeof PutConfigurationSetDeliveryOptionsResponseSchema.infer

export const PutConfigurationSetReputationOptionsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutConfigurationSetReputationOptionsResponse =
  typeof PutConfigurationSetReputationOptionsResponseSchema.infer

export const PutConfigurationSetSendingOptionsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutConfigurationSetSendingOptionsResponse =
  typeof PutConfigurationSetSendingOptionsResponseSchema.infer

export const PutConfigurationSetSuppressionOptionsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutConfigurationSetSuppressionOptionsResponse =
  typeof PutConfigurationSetSuppressionOptionsResponseSchema.infer

export const PutConfigurationSetTrackingOptionsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutConfigurationSetTrackingOptionsResponse =
  typeof PutConfigurationSetTrackingOptionsResponseSchema.infer

export const PutConfigurationSetVdmOptionsResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutConfigurationSetVdmOptionsResponse =
  typeof PutConfigurationSetVdmOptionsResponseSchema.infer

export const PutDedicatedIpInPoolResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutDedicatedIpInPoolResponse = typeof PutDedicatedIpInPoolResponseSchema.infer

export const PutDedicatedIpPoolScalingAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutDedicatedIpPoolScalingAttributesResponse =
  typeof PutDedicatedIpPoolScalingAttributesResponseSchema.infer

export const PutDedicatedIpWarmupAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutDedicatedIpWarmupAttributesResponse =
  typeof PutDedicatedIpWarmupAttributesResponseSchema.infer

export const PutDeliverabilityDashboardOptionResponseSchema = type({}).describe(
  'A response that indicates whether the Deliverability dashboard is enabled.',
)

export type PutDeliverabilityDashboardOptionResponse =
  typeof PutDeliverabilityDashboardOptionResponseSchema.infer

export const PutEmailIdentityConfigurationSetAttributesResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type PutEmailIdentityConfigurationSetAttributesResponse =
  typeof PutEmailIdentityConfigurationSetAttributesResponseSchema.infer

export const PutEmailIdentityDkimAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutEmailIdentityDkimAttributesResponse =
  typeof PutEmailIdentityDkimAttributesResponseSchema.infer

export const PutEmailIdentityDkimSigningAttributesResponseSchema = type({
  'DkimStatus?': type(DkimStatusSchema).and(
    type('unknown').describe(
      "<p>The DKIM authentication status of the identity. Amazon SES determines the authentication status by searching for specific records in the DNS configuration for your domain. If you used <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain.</p> <p>If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that's paired with the private key that you specified in the process of creating the identity.</p> <p>The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
    ),
  ),
  'DkimTokens?': type(DnsTokenListSchema).and(
    type('unknown').describe(
      '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector that\'s associated with your public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
    ),
  ),
}).describe(
  '<p>If the action is successful, the service sends back an HTTP 200 response.</p> <p>The following data is returned in JSON format by the service.</p>',
)

export type PutEmailIdentityDkimSigningAttributesResponse =
  typeof PutEmailIdentityDkimSigningAttributesResponseSchema.infer

export const PutEmailIdentityFeedbackAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutEmailIdentityFeedbackAttributesResponse =
  typeof PutEmailIdentityFeedbackAttributesResponseSchema.infer

export const PutEmailIdentityMailFromAttributesResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutEmailIdentityMailFromAttributesResponse =
  typeof PutEmailIdentityMailFromAttributesResponseSchema.infer

export const PutSuppressedDestinationResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type PutSuppressedDestinationResponse = typeof PutSuppressedDestinationResponseSchema.infer

export const BulkEmailStatusSchema = type(
  "'SUCCESS' | 'MESSAGE_REJECTED' | 'MAIL_FROM_DOMAIN_NOT_VERIFIED' | 'CONFIGURATION_SET_NOT_FOUND' | 'TEMPLATE_NOT_FOUND' | 'ACCOUNT_SUSPENDED' | 'ACCOUNT_THROTTLED' | 'ACCOUNT_DAILY_QUOTA_EXCEEDED' | 'INVALID_SENDING_POOL_NAME' | 'ACCOUNT_SENDING_PAUSED' | 'CONFIGURATION_SET_SENDING_PAUSED' | 'INVALID_PARAMETER' | 'TRANSIENT_FAILURE' | 'FAILED'",
)

export type BulkEmailStatus = typeof BulkEmailStatusSchema.infer

export const BulkEmailEntryResultSchema = type({
  'Status?': type(BulkEmailStatusSchema).and(
    type('unknown').describe(
      '<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p>SUCCESS: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p>MESSAGE_REJECTED: The message was rejected because it contained a virus.</p> </li> <li> <p>MAIL_FROM_DOMAIN_NOT_VERIFIED: The sender\'s email address or domain was not verified.</p> </li> <li> <p>CONFIGURATION_SET_DOES_NOT_EXIST: The configuration set you specified does not exist.</p> </li> <li> <p>TEMPLATE_DOES_NOT_EXIST: The template you specified does not exist.</p> </li> <li> <p>ACCOUNT_SUSPENDED: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p>ACCOUNT_THROTTLED: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p>ACCOUNT_DAILY_QUOTA_EXCEEDED: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p>INVALID_SENDING_POOL_NAME: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p>ACCOUNT_SENDING_PAUSED: Email sending for the Amazon SES account was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateAccountSendingEnabled.html">UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p>CONFIGURATION_SET_SENDING_PAUSED: Email sending for this configuration set was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateConfigurationSetSendingEnabled.html">UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p>INVALID_PARAMETER_VALUE: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p>TRANSIENT_FAILURE: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p>FAILED: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>',
    ),
  ),
  'Error?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
    ),
  ),
  'MessageId?': type(OutboundMessageIdSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
    ),
  ),
}).describe(
  'The result of the <code>SendBulkEmail</code> operation of each specified <code>BulkEmailEntry</code>.',
)

export type BulkEmailEntryResult = typeof BulkEmailEntryResultSchema.infer

export const BulkEmailEntryResultListSchema = type(BulkEmailEntryResultSchema)
  .array()
  .describe('A list of <code>BulkMailEntry</code> objects.')

export type BulkEmailEntryResultList = typeof BulkEmailEntryResultListSchema.infer

export const SendBulkEmailResponseSchema = type({
  BulkEmailEntryResults: type(BulkEmailEntryResultListSchema).and(
    type('unknown').describe(
      'One object per intended recipient. Check each response object and retry any messages with a failure status.',
    ),
  ),
}).describe('The following data is returned in JSON format by the service.')

export type SendBulkEmailResponse = typeof SendBulkEmailResponseSchema.infer

export const MessageTagNameSchema = type('string').describe(
  '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
)

export type MessageTagName = typeof MessageTagNameSchema.infer

export const MessageTagValueSchema = type('string').describe(
  '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
)

export type MessageTagValue = typeof MessageTagValueSchema.infer

export const MessageTagSchema = type({
  Name: type(MessageTagNameSchema).and(
    type('unknown').describe(
      '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
    ),
  ),
  Value: type(MessageTagValueSchema).and(
    type('unknown').describe(
      '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
)

export type MessageTag = typeof MessageTagSchema.infer

export const EmailAddressListSchema = type(EmailAddressSchema).array()

export type EmailAddressList = typeof EmailAddressListSchema.infer

export const DestinationSchema = type({
  'ToAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'An array that contains the email addresses of the "To" recipients for the email.',
    ),
  ),
  'CcAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
    ),
  ),
  'BccAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
    ),
  ),
}).describe(
  '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
)

export type Destination = typeof DestinationSchema.infer

export const MessageTagListSchema = type(MessageTagSchema)
  .array()
  .describe('A list of message tags.')

export type MessageTagList = typeof MessageTagListSchema.infer

export const ReplacementTemplateSchema = type({
  'ReplacementTemplateData?': type(EmailTemplateDataSchema).and(
    type('unknown').describe(
      'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
    ),
  ),
}).describe(
  'An object which contains <code>ReplacementTemplateData</code> to be used for a specific <code>BulkEmailEntry</code>.',
)

export type ReplacementTemplate = typeof ReplacementTemplateSchema.infer

export const ReplacementEmailContentSchema = type({
  'ReplacementTemplate?': type(ReplacementTemplateSchema).and(
    type('unknown').describe(
      'The <code>ReplacementTemplate</code> associated with <code>ReplacementEmailContent</code>.',
    ),
  ),
}).describe(
  'The <code>ReplaceEmailContent</code> object to be used for a specific <code>BulkEmailEntry</code>. The <code>ReplacementTemplate</code> can be specified within this object.',
)

export type ReplacementEmailContent = typeof ReplacementEmailContentSchema.infer

export const BulkEmailEntrySchema = type({
  Destination: type(DestinationSchema).and(
    type('unknown').describe(
      '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the local part of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the domain part of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
    ),
  ),
  'ReplacementTags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendBulkTemplatedEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
    ),
  ),
  'ReplacementEmailContent?': type(ReplacementEmailContentSchema).and(
    type('unknown').describe(
      'The <code>ReplacementEmailContent</code> associated with a <code>BulkEmailEntry</code>.',
    ),
  ),
})

export type BulkEmailEntry = typeof BulkEmailEntrySchema.infer

export const SendCustomVerificationEmailResponseSchema = type({
  'MessageId?': type(OutboundMessageIdSchema).and(
    type('unknown').describe(
      'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
    ),
  ),
}).describe('The following element is returned by the service.')

export type SendCustomVerificationEmailResponse =
  typeof SendCustomVerificationEmailResponseSchema.infer

export const SendEmailResponseSchema = type({
  'MessageId?': type(OutboundMessageIdSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for the message that is generated when the message is accepted.</p> <note> <p>It's possible for Amazon SES to accept a message without sending it. This can happen when the message that you're trying to send has an attachment contains a virus, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
    ),
  ),
}).describe('A unique message ID that you receive when an email is accepted for sending.')

export type SendEmailResponse = typeof SendEmailResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const RenderedEmailTemplateSchema = type('string').describe(
  'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
)

export type RenderedEmailTemplate = typeof RenderedEmailTemplateSchema.infer

export const TestRenderEmailTemplateResponseSchema = type({
  RenderedTemplate: type(RenderedEmailTemplateSchema).and(
    type('unknown').describe(
      'The complete MIME message rendered by applying the data in the <code>TemplateData</code> parameter to the template specified in the TemplateName parameter.',
    ),
  ),
}).describe('The following element is returned by the service.')

export type TestRenderEmailTemplateResponse = typeof TestRenderEmailTemplateResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateConfigurationSetEventDestinationResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type UpdateConfigurationSetEventDestinationResponse =
  typeof UpdateConfigurationSetEventDestinationResponseSchema.infer

export const UpdateContactResponseSchema = type({})

export type UpdateContactResponse = typeof UpdateContactResponseSchema.infer

export const UpdateContactListResponseSchema = type({})

export type UpdateContactListResponse = typeof UpdateContactListResponseSchema.infer

export const UpdateCustomVerificationEmailTemplateResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type UpdateCustomVerificationEmailTemplateResponse =
  typeof UpdateCustomVerificationEmailTemplateResponseSchema.infer

export const UpdateEmailIdentityPolicyResponseSchema = type({}).describe(
  'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
)

export type UpdateEmailIdentityPolicyResponse = typeof UpdateEmailIdentityPolicyResponseSchema.infer

export const UpdateEmailTemplateResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type UpdateEmailTemplateResponse = typeof UpdateEmailTemplateResponseSchema.infer

export const BatchGetMetricDataQueriesSchema = type(
  type(BatchGetMetricDataQuerySchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type BatchGetMetricDataQueries = typeof BatchGetMetricDataQueriesSchema.infer

export const BatchGetMetricDataRequestSchema = type({
  Queries: type(BatchGetMetricDataQueriesSchema).and(
    type('unknown').describe('A list of queries for metrics to be retrieved.'),
  ),
}).describe('Represents a request to retrieve a batch of metric data.')

export type BatchGetMetricDataRequest = typeof BatchGetMetricDataRequestSchema.infer

export const BlacklistItemNamesSchema = type(BlacklistItemNameSchema).array()

export type BlacklistItemNames = typeof BlacklistItemNamesSchema.infer

export const BulkEmailContentSchema = type({
  'Template?': type(TemplateSchema).and(
    type('unknown').describe('The template to use for the bulk email message.'),
  ),
}).describe('An object that contains the body of the message. You can specify a template message.')

export type BulkEmailContent = typeof BulkEmailContentSchema.infer

export const BulkEmailEntryListSchema = type(BulkEmailEntrySchema)
  .array()
  .describe('A list of <code>BulkEmailEntry</code> objects.')

export type BulkEmailEntryList = typeof BulkEmailEntryListSchema.infer

export const EventDestinationDefinitionSchema = type({
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
    ),
  ),
  'MatchingEventTypes?': type(EventTypesSchema).and(
    type('unknown').describe(
      'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
    ),
  ),
  'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
    ),
  ),
  'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
    ),
  ),
  'SnsDestination?': type(SnsDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
    ),
  ),
  'PinpointDestination?': type(PinpointDestinationSchema).and(
    type('unknown').describe(
      'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
    ),
  ),
}).describe(
  'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
)

export type EventDestinationDefinition = typeof EventDestinationDefinitionSchema.infer

export const CreateConfigurationSetEventDestinationRequestSchema = type({
  EventDestinationName: type(EventDestinationNameSchema).and(
    type('unknown').describe(
      'A name that identifies the event destination within the configuration set.',
    ),
  ),
  EventDestination: type(EventDestinationDefinitionSchema).and(
    type('unknown').describe('An object that defines the event destination.'),
  ),
}).describe('A request to add an event destination to a configuration set.')

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequestSchema.infer

export const CreateConfigurationSetRequestSchema = type({
  ConfigurationSetName: type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The name of the configuration set. The name can contain up to 64 alphanumeric characters, including letters, numbers, hyphens (-) and underscores (_) only.',
    ),
  ),
  'TrackingOptions?': type(TrackingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the open and click tracking options for emails that you send using the configuration set.',
    ),
  ),
  'DeliveryOptions?': type(DeliveryOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
    ),
  ),
  'ReputationOptions?': type(ReputationOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
    ),
  ),
  'SendingOptions?': type(SendingOptionsSchema).and(
    type('unknown').describe(
      'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) to associate with the configuration set.',
    ),
  ),
  'SuppressionOptions?': SuppressionOptionsSchema,
  'VdmOptions?': type(VdmOptionsSchema).and(
    type('unknown').describe(
      'An object that defines the VDM options for emails that you send using the configuration set.',
    ),
  ),
}).describe('A request to create a configuration set.')

export type CreateConfigurationSetRequest = typeof CreateConfigurationSetRequestSchema.infer

export const CreateContactListRequestSchema = type({
  ContactListName: type(ContactListNameSchema).and(
    type('unknown').describe('The name of the contact list.'),
  ),
  'Topics?': type(TopicsSchema).and(
    type('unknown').describe(
      'An interest group, theme, or label within a list. A contact list can have multiple topics.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of what the contact list is about.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with a contact list.'),
  ),
})

export type CreateContactListRequest = typeof CreateContactListRequestSchema.infer

export const CreateContactRequestSchema = type({
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe("The contact's email address."),
  ),
  'TopicPreferences?': type(TopicPreferenceListSchema).and(
    type('unknown').describe(
      "The contact's preferences for being opted-in to or opted-out of topics.",
    ),
  ),
  'UnsubscribeAll?': type(UnsubscribeAllSchema).and(
    type('unknown').describe(
      'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
    ),
  ),
  'AttributesData?': type(AttributesDataSchema).and(
    type('unknown').describe('The attribute data attached to a contact.'),
  ),
})

export type CreateContactRequest = typeof CreateContactRequestSchema.infer

export const CreateCustomVerificationEmailTemplateRequestSchema = type({
  TemplateName: type(EmailTemplateNameSchema).and(
    type('unknown').describe('The name of the custom verification email template.'),
  ),
  FromEmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  TemplateSubject: type(EmailTemplateSubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  TemplateContent: type(TemplateContentSchema).and(
    type('unknown').describe(
      'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
    ),
  ),
  SuccessRedirectionURL: type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  FailureRedirectionURL: type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('Represents a request to create a custom verification email template.')

export type CreateCustomVerificationEmailTemplateRequest =
  typeof CreateCustomVerificationEmailTemplateRequestSchema.infer

export const CreateDedicatedIpPoolRequestSchema = type({
  PoolName: type(PoolNameSchema).and(
    type('unknown').describe('The name of the dedicated IP pool.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An object that defines the tags (keys and values) that you want to associate with the pool.',
    ),
  ),
  'ScalingMode?': type(ScalingModeSchema).and(
    type('unknown').describe('The type of scaling mode.'),
  ),
}).describe('A request to create a new dedicated IP pool.')

export type CreateDedicatedIpPoolRequest = typeof CreateDedicatedIpPoolRequestSchema.infer

export const EmailContentSchema = type({
  'Simple?': type(MessageSchema).and(
    type('unknown').describe(
      'The simple email message. The message consists of a subject and a message body.',
    ),
  ),
  'Raw?': type(RawMessageSchema).and(
    type('unknown').describe(
      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
    ),
  ),
  'Template?': type(TemplateSchema).and(
    type('unknown').describe('The template to use for the email message.'),
  ),
}).describe(
  'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
)

export type EmailContent = typeof EmailContentSchema.infer

export const CreateDeliverabilityTestReportRequestSchema = type({
  'ReportName?': type(ReportNameSchema).and(
    type('unknown').describe(
      'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
    ),
  ),
  FromEmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address that the predictive inbox placement test email was sent from.',
    ),
  ),
  Content: type(EmailContentSchema).and(
    type('unknown').describe(
      'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
    ),
  ),
}).describe(
  'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. We send that message to special email addresses spread across several major email providers around the world. The test takes about 24 hours to complete. When the test is complete, you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
)

export type CreateDeliverabilityTestReportRequest =
  typeof CreateDeliverabilityTestReportRequestSchema.infer

export const PolicyNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
  )

export type PolicyName = typeof PolicyNameSchema.infer

export const CreateEmailIdentityPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(
    type('unknown').describe(
      '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
}).describe(
  'Represents a request to create a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
)

export type CreateEmailIdentityPolicyRequest = typeof CreateEmailIdentityPolicyRequestSchema.infer

export const DkimSigningAttributesSchema = type({
  'DomainSigningSelector?': type(SelectorSchema).and(
    type('unknown').describe(
      "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
    ),
  ),
  'DomainSigningPrivateKey?': type(PrivateKeySchema).and(
    type('unknown').describe(
      "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
    ),
  ),
  'NextSigningKeyLength?': type(DkimSigningKeyLengthSchema).and(
    type('unknown').describe(
      '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
    ),
  ),
}).describe(
  'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
)

export type DkimSigningAttributes = typeof DkimSigningAttributesSchema.infer

export const CreateEmailIdentityRequestSchema = type({
  EmailIdentity: type(IdentitySchema).and(
    type('unknown').describe('The email address or domain to verify.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of objects that define the tags (keys and values) to associate with the email identity.',
    ),
  ),
  'DkimSigningAttributes?': type(DkimSigningAttributesSchema).and(
    type('unknown').describe(
      '<p>If your request includes this object, Amazon SES configures the identity to use Bring Your Own DKIM (BYODKIM) for DKIM authentication purposes, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> <p>You can only specify this object if the email identity is a domain, as opposed to an address.</p>',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'The configuration set to use by default when sending from this identity. Note that any configuration set defined in the email sending request takes precedence. ',
    ),
  ),
}).describe(
  'A request to begin the verification process for an email identity (an email address or domain).',
)

export type CreateEmailIdentityRequest = typeof CreateEmailIdentityRequestSchema.infer

export const CreateEmailTemplateRequestSchema = type({
  TemplateName: type(EmailTemplateNameSchema).and(
    type('unknown').describe('The name of the template.'),
  ),
  TemplateContent: type(EmailTemplateContentSchema).and(
    type('unknown').describe(
      'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
    ),
  ),
}).describe(
  'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type CreateEmailTemplateRequest = typeof CreateEmailTemplateRequestSchema.infer

export const CreateImportJobRequestSchema = type({
  ImportDestination: type(ImportDestinationSchema).and(
    type('unknown').describe('The destination for the import job.'),
  ),
  ImportDataSource: type(ImportDataSourceSchema).and(
    type('unknown').describe('The data source for the import job.'),
  ),
}).describe(
  'Represents a request to create an import job from a data source for a data destination.',
)

export type CreateImportJobRequest = typeof CreateImportJobRequestSchema.infer

export const DeleteConfigurationSetEventDestinationRequestSchema = type({}).describe(
  'A request to delete an event destination from a configuration set.',
)

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequestSchema.infer

export const DeleteConfigurationSetRequestSchema = type({}).describe(
  'A request to delete a configuration set.',
)

export type DeleteConfigurationSetRequest = typeof DeleteConfigurationSetRequestSchema.infer

export const DeleteContactListRequestSchema = type({})

export type DeleteContactListRequest = typeof DeleteContactListRequestSchema.infer

export const DeleteContactRequestSchema = type({})

export type DeleteContactRequest = typeof DeleteContactRequestSchema.infer

export const DeleteCustomVerificationEmailTemplateRequestSchema = type({}).describe(
  'Represents a request to delete an existing custom verification email template.',
)

export type DeleteCustomVerificationEmailTemplateRequest =
  typeof DeleteCustomVerificationEmailTemplateRequestSchema.infer

export const DeleteDedicatedIpPoolRequestSchema = type({}).describe(
  'A request to delete a dedicated IP pool.',
)

export type DeleteDedicatedIpPoolRequest = typeof DeleteDedicatedIpPoolRequestSchema.infer

export const DeleteEmailIdentityPolicyRequestSchema = type({}).describe(
  'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
)

export type DeleteEmailIdentityPolicyRequest = typeof DeleteEmailIdentityPolicyRequestSchema.infer

export const DeleteEmailIdentityRequestSchema = type({}).describe(
  'A request to delete an existing email identity. When you delete an identity, you lose the ability to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
)

export type DeleteEmailIdentityRequest = typeof DeleteEmailIdentityRequestSchema.infer

export const DeleteEmailTemplateRequestSchema = type({}).describe(
  'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type DeleteEmailTemplateRequest = typeof DeleteEmailTemplateRequestSchema.infer

export const DeleteSuppressedDestinationRequestSchema = type({}).describe(
  'A request to remove an email address from the suppression list for your account.',
)

export type DeleteSuppressedDestinationRequest =
  typeof DeleteSuppressedDestinationRequestSchema.infer

export const EnabledWrapperSchema = type('boolean')

export type EnabledWrapper = typeof EnabledWrapperSchema.infer

export const GetAccountRequestSchema = type({}).describe(
  'A request to obtain information about the email-sending capabilities of your Amazon SES account.',
)

export type GetAccountRequest = typeof GetAccountRequestSchema.infer

export const GetBlacklistReportsRequestSchema = type({}).describe(
  'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
)

export type GetBlacklistReportsRequest = typeof GetBlacklistReportsRequestSchema.infer

export const GetConfigurationSetEventDestinationsRequestSchema = type({}).describe(
  'A request to obtain information about the event destinations for a configuration set.',
)

export type GetConfigurationSetEventDestinationsRequest =
  typeof GetConfigurationSetEventDestinationsRequestSchema.infer

export const GetConfigurationSetRequestSchema = type({}).describe(
  'A request to obtain information about a configuration set.',
)

export type GetConfigurationSetRequest = typeof GetConfigurationSetRequestSchema.infer

export const GetContactListRequestSchema = type({})

export type GetContactListRequest = typeof GetContactListRequestSchema.infer

export const GetContactRequestSchema = type({})

export type GetContactRequest = typeof GetContactRequestSchema.infer

export const GetCustomVerificationEmailTemplateRequestSchema = type({}).describe(
  'Represents a request to retrieve an existing custom verification email template.',
)

export type GetCustomVerificationEmailTemplateRequest =
  typeof GetCustomVerificationEmailTemplateRequestSchema.infer

export const GetDedicatedIpPoolRequestSchema = type({}).describe(
  'A request to obtain more information about a dedicated IP pool.',
)

export type GetDedicatedIpPoolRequest = typeof GetDedicatedIpPoolRequestSchema.infer

export const GetDedicatedIpRequestSchema = type({}).describe(
  'A request to obtain more information about a dedicated IP address.',
)

export type GetDedicatedIpRequest = typeof GetDedicatedIpRequestSchema.infer

export const MaxItemsSchema = type('number.integer')

export type MaxItems = typeof MaxItemsSchema.infer

export const GetDedicatedIpsRequestSchema = type({}).describe(
  'A request to obtain more information about dedicated IP pools.',
)

export type GetDedicatedIpsRequest = typeof GetDedicatedIpsRequestSchema.infer

export const GetDeliverabilityDashboardOptionsRequestSchema = type({}).describe(
  '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Web Services account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for your domains. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
)

export type GetDeliverabilityDashboardOptionsRequest =
  typeof GetDeliverabilityDashboardOptionsRequestSchema.infer

export const GetDeliverabilityTestReportRequestSchema = type({}).describe(
  'A request to retrieve the results of a predictive inbox placement test.',
)

export type GetDeliverabilityTestReportRequest =
  typeof GetDeliverabilityTestReportRequestSchema.infer

export const GetDomainDeliverabilityCampaignRequestSchema = type({}).describe(
  'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
)

export type GetDomainDeliverabilityCampaignRequest =
  typeof GetDomainDeliverabilityCampaignRequestSchema.infer

export const GetDomainStatisticsReportRequestSchema = type({}).describe(
  'A request to obtain deliverability metrics for a domain.',
)

export type GetDomainStatisticsReportRequest = typeof GetDomainStatisticsReportRequestSchema.infer

export const GetEmailIdentityPoliciesRequestSchema = type({}).describe(
  'A request to return the policies of an email identity.',
)

export type GetEmailIdentityPoliciesRequest = typeof GetEmailIdentityPoliciesRequestSchema.infer

export const GetEmailIdentityRequestSchema = type({}).describe(
  'A request to return details about an email identity.',
)

export type GetEmailIdentityRequest = typeof GetEmailIdentityRequestSchema.infer

export const GetEmailTemplateRequestSchema = type({}).describe(
  'Represents a request to display the template object (which includes the subject line, HTML part and text part) for the template you specify.',
)

export type GetEmailTemplateRequest = typeof GetEmailTemplateRequestSchema.infer

export const GetImportJobRequestSchema = type({}).describe(
  'Represents a request for information about an import job using the import job ID.',
)

export type GetImportJobRequest = typeof GetImportJobRequestSchema.infer

export const GetSuppressedDestinationRequestSchema = type({}).describe(
  "A request to retrieve information about an email address that's on the suppression list for your account.",
)

export type GetSuppressedDestinationRequest = typeof GetSuppressedDestinationRequestSchema.infer

export const ImportDestinationTypeSchema = type("'SUPPRESSION_LIST' | 'CONTACT_LIST'").describe(
  'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
)

export type ImportDestinationType = typeof ImportDestinationTypeSchema.infer

export const ListConfigurationSetsRequestSchema = type({}).describe(
  'A request to obtain a list of configuration sets for your Amazon SES account in the current Amazon Web Services Region.',
)

export type ListConfigurationSetsRequest = typeof ListConfigurationSetsRequestSchema.infer

export const ListContactListsRequestSchema = type({})

export type ListContactListsRequest = typeof ListContactListsRequestSchema.infer

export const ListContactsFilterSchema = type({
  'FilteredStatus?': type(SubscriptionStatusSchema).and(
    type('unknown').describe(
      'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
    ),
  ),
  'TopicFilter?': type(TopicFilterSchema).and(
    type('unknown').describe('Used for filtering by a specific topic preference.'),
  ),
}).describe('A filter that can be applied to a list of contacts.')

export type ListContactsFilter = typeof ListContactsFilterSchema.infer

export const ListContactsRequestSchema = type({
  'Filter?': type(ListContactsFilterSchema).and(
    type('unknown').describe('A filter that can be applied to a list of contacts.'),
  ),
})

export type ListContactsRequest = typeof ListContactsRequestSchema.infer

export const ListCustomVerificationEmailTemplatesRequestSchema = type({}).describe(
  'Represents a request to list the existing custom verification email templates for your account.',
)

export type ListCustomVerificationEmailTemplatesRequest =
  typeof ListCustomVerificationEmailTemplatesRequestSchema.infer

export const ListDedicatedIpPoolsRequestSchema = type({}).describe(
  'A request to obtain a list of dedicated IP pools.',
)

export type ListDedicatedIpPoolsRequest = typeof ListDedicatedIpPoolsRequestSchema.infer

export const ListDeliverabilityTestReportsRequestSchema = type({}).describe(
  "A request to list all of the predictive inbox placement tests that you've performed.",
)

export type ListDeliverabilityTestReportsRequest =
  typeof ListDeliverabilityTestReportsRequestSchema.infer

export const ListDomainDeliverabilityCampaignsRequestSchema = type({}).describe(
  'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard.',
)

export type ListDomainDeliverabilityCampaignsRequest =
  typeof ListDomainDeliverabilityCampaignsRequestSchema.infer

export const ListEmailIdentitiesRequestSchema = type({}).describe(
  "A request to list all of the email identities associated with your Amazon Web Services account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
)

export type ListEmailIdentitiesRequest = typeof ListEmailIdentitiesRequestSchema.infer

export const ListEmailTemplatesRequestSchema = type({}).describe(
  'Represents a request to list the email templates present in your Amazon SES account in the current Amazon Web Services Region. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type ListEmailTemplatesRequest = typeof ListEmailTemplatesRequestSchema.infer

export const ListImportJobsRequestSchema = type({
  'ImportDestinationType?': type(ImportDestinationTypeSchema).and(
    type('unknown').describe(
      'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
    ),
  ),
}).describe(
  'Represents a request to list all of the import jobs for a data destination within the specified maximum number of import jobs.',
)

export type ListImportJobsRequest = typeof ListImportJobsRequestSchema.infer

export const ListManagementOptionsSchema = type({
  ContactListName: type(ContactListNameSchema).and(
    type('unknown').describe('The name of the contact list.'),
  ),
  'TopicName?': type(TopicNameSchema).and(type('unknown').describe('The name of the topic.')),
}).describe(
  'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
)

export type ListManagementOptions = typeof ListManagementOptionsSchema.infer

export const ListRecommendationsFilterSchema = type({
  '[string]': ListRecommendationFilterValueSchema,
}).describe(
  'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
)

export type ListRecommendationsFilter = typeof ListRecommendationsFilterSchema.infer

export const ListRecommendationsFilterKeySchema = type(
  "'TYPE' | 'IMPACT' | 'STATUS' | 'RESOURCE_ARN'",
).describe(
  '<p>The <code>ListRecommendations</code> filter type. This can be one of the following:</p> <ul> <li> <p> <code>TYPE</code> – The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.</p> </li> <li> <p> <code>IMPACT</code> – The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.</p> </li> <li> <p> <code>STATUS</code> – The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.</p> </li> <li> <p> <code>RESOURCE_ARN</code> – The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> </li> </ul>',
)

export type ListRecommendationsFilterKey = typeof ListRecommendationsFilterKeySchema.infer

export const ListRecommendationsRequestSchema = type({
  'Filter?': type(ListRecommendationsFilterSchema).and(
    type('unknown').describe(
      'Filters applied when retrieving recommendations. Can eiter be an individual filter, or combinations of <code>STATUS</code> and <code>IMPACT</code> or <code>STATUS</code> and <code>TYPE</code> ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
    ),
  ),
  'PageSize?': type(MaxItemsSchema).and(
    type('unknown').describe(
      '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
    ),
  ),
}).describe('Represents a request to list the existing recommendations for your account.')

export type ListRecommendationsRequest = typeof ListRecommendationsRequestSchema.infer

export const ListSuppressedDestinationsRequestSchema = type({}).describe(
  'A request to obtain a list of email destinations that are on the suppression list for your account.',
)

export type ListSuppressedDestinationsRequest = typeof ListSuppressedDestinationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const MetricDimensionNameSchema = type(
  "'EMAIL_IDENTITY' | 'CONFIGURATION_SET' | 'ISP'",
).describe(
  '<p>The <code>BatchGetMetricDataQuery</code> dimension name. This can be one of the following:</p> <ul> <li> <p> <code>EMAIL_IDENTITY</code> – The email identity used when sending messages.</p> </li> <li> <p> <code>CONFIGURATION_SET</code> – The configuration set used when sending messages (if one was used).</p> </li> <li> <p> <code>ISP</code> – The recipient ISP (e.g. <code>Gmail</code>, <code>Yahoo</code>, etc.).</p> </li> </ul>',
)

export type MetricDimensionName = typeof MetricDimensionNameSchema.infer

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = type({
  'AutoWarmupEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
    ),
  ),
}).describe('A request to enable or disable the automatic IP address warm-up feature.')

export type PutAccountDedicatedIpWarmupAttributesRequest =
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema.infer

export const PutAccountDetailsRequestSchema = type({
  MailType: type(MailTypeSchema).and(
    type('unknown').describe('The type of email your account will send.'),
  ),
  WebsiteURL: type(WebsiteURLSchema).and(
    type('unknown').describe(
      'The URL of your website. This information helps us better understand the type of content that you plan to send.',
    ),
  ),
  'ContactLanguage?': type(ContactLanguageSchema).and(
    type('unknown').describe('The language you would prefer to be contacted with.'),
  ),
  UseCaseDescription: type(UseCaseDescriptionSchema).and(
    type('unknown').describe('A description of the types of email that you plan to send.'),
  ),
  'AdditionalContactEmailAddresses?': type(AdditionalContactEmailAddressesSchema).and(
    type('unknown').describe(
      'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
    ),
  ),
  'ProductionAccessEnabled?': type(EnabledWrapperSchema).and(
    type('unknown').describe(
      '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
    ),
  ),
}).describe('A request to submit new account details.')

export type PutAccountDetailsRequest = typeof PutAccountDetailsRequestSchema.infer

export const PutAccountSendingAttributesRequestSchema = type({
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
    ),
  ),
}).describe('A request to change the ability of your account to send email.')

export type PutAccountSendingAttributesRequest =
  typeof PutAccountSendingAttributesRequestSchema.infer

export const PutAccountSuppressionAttributesRequestSchema = type({
  'SuppressedReasons?': type(SuppressionListReasonsSchema).and(
    type('unknown').describe(
      '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
    ),
  ),
}).describe("A request to change your account's suppression preferences.")

export type PutAccountSuppressionAttributesRequest =
  typeof PutAccountSuppressionAttributesRequestSchema.infer

export const PutAccountVdmAttributesRequestSchema = type({
  VdmAttributes: type(VdmAttributesSchema).and(
    type('unknown').describe(
      'The VDM attributes that you wish to apply to your Amazon SES account.',
    ),
  ),
}).describe('A request to submit new account VDM attributes.')

export type PutAccountVdmAttributesRequest = typeof PutAccountVdmAttributesRequestSchema.infer

export const SendingPoolNameSchema = type('string').describe(
  'The name of the dedicated IP pool to associate with the configuration set.',
)

export type SendingPoolName = typeof SendingPoolNameSchema.infer

export const PutConfigurationSetDeliveryOptionsRequestSchema = type({
  'TlsPolicy?': type(TlsPolicySchema).and(
    type('unknown').describe(
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
    ),
  ),
  'SendingPoolName?': type(SendingPoolNameSchema).and(
    type('unknown').describe(
      'The name of the dedicated IP pool to associate with the configuration set.',
    ),
  ),
}).describe('A request to associate a configuration set with a dedicated IP pool.')

export type PutConfigurationSetDeliveryOptionsRequest =
  typeof PutConfigurationSetDeliveryOptionsRequestSchema.infer

export const PutConfigurationSetReputationOptionsRequestSchema = type({
  'ReputationMetricsEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
    ),
  ),
}).describe(
  'A request to enable or disable tracking of reputation metrics for a configuration set.',
)

export type PutConfigurationSetReputationOptionsRequest =
  typeof PutConfigurationSetReputationOptionsRequestSchema.infer

export const PutConfigurationSetSendingOptionsRequestSchema = type({
  'SendingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
    ),
  ),
}).describe(
  'A request to enable or disable the ability of Amazon SES to send emails that use a specific configuration set.',
)

export type PutConfigurationSetSendingOptionsRequest =
  typeof PutConfigurationSetSendingOptionsRequestSchema.infer

export const PutConfigurationSetSuppressionOptionsRequestSchema = type({
  'SuppressedReasons?': type(SuppressionListReasonsSchema).and(
    type('unknown').describe(
      '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A request to change the account suppression list preferences for a specific configuration set.',
)

export type PutConfigurationSetSuppressionOptionsRequest =
  typeof PutConfigurationSetSuppressionOptionsRequestSchema.infer

export const PutConfigurationSetTrackingOptionsRequestSchema = type({
  'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
    type('unknown').describe('The domain to use to track open and click events.'),
  ),
}).describe(
  'A request to add a custom domain for tracking open and click events to a configuration set.',
)

export type PutConfigurationSetTrackingOptionsRequest =
  typeof PutConfigurationSetTrackingOptionsRequestSchema.infer

export const PutConfigurationSetVdmOptionsRequestSchema = type({
  'VdmOptions?': type(VdmOptionsSchema).and(
    type('unknown').describe('The VDM options to apply to the configuration set.'),
  ),
}).describe('A request to add specific VDM settings to a configuration set.')

export type PutConfigurationSetVdmOptionsRequest =
  typeof PutConfigurationSetVdmOptionsRequestSchema.infer

export const PutDedicatedIpInPoolRequestSchema = type({
  DestinationPoolName: type(PoolNameSchema).and(
    type('unknown').describe(
      'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
    ),
  ),
}).describe('A request to move a dedicated IP address to a dedicated IP pool.')

export type PutDedicatedIpInPoolRequest = typeof PutDedicatedIpInPoolRequestSchema.infer

export const PutDedicatedIpPoolScalingAttributesRequestSchema = type({
  ScalingMode: type(ScalingModeSchema).and(
    type('unknown').describe(
      '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
    ),
  ),
}).describe('A request to convert a dedicated IP pool to a different scaling mode.')

export type PutDedicatedIpPoolScalingAttributesRequest =
  typeof PutDedicatedIpPoolScalingAttributesRequestSchema.infer

export const PutDedicatedIpWarmupAttributesRequestSchema = type({
  WarmupPercentage: type(Percentage100WrapperSchema).and(
    type('unknown').describe(
      'The warm-up percentage that you want to associate with the dedicated IP address.',
    ),
  ),
}).describe(
  'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
)

export type PutDedicatedIpWarmupAttributesRequest =
  typeof PutDedicatedIpWarmupAttributesRequestSchema.infer

export const PutDeliverabilityDashboardOptionRequestSchema = type({
  DashboardEnabled: type(EnabledSchema).and(
    type('unknown').describe(
      'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
    ),
  ),
  'SubscribedDomains?': type(DomainDeliverabilityTrackingOptionsSchema).and(
    type('unknown').describe(
      'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
    ),
  ),
}).describe(
  '<p>Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon SES API v2. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
)

export type PutDeliverabilityDashboardOptionRequest =
  typeof PutDeliverabilityDashboardOptionRequestSchema.infer

export const PutEmailIdentityConfigurationSetAttributesRequestSchema = type({
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The configuration set to associate with an email identity.'),
  ),
}).describe('A request to associate a configuration set with an email identity.')

export type PutEmailIdentityConfigurationSetAttributesRequest =
  typeof PutEmailIdentityConfigurationSetAttributesRequestSchema.infer

export const PutEmailIdentityDkimAttributesRequestSchema = type({
  'SigningEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
    ),
  ),
}).describe(
  'A request to enable or disable DKIM signing of email that you send from an email identity.',
)

export type PutEmailIdentityDkimAttributesRequest =
  typeof PutEmailIdentityDkimAttributesRequestSchema.infer

export const PutEmailIdentityDkimSigningAttributesRequestSchema = type({
  SigningAttributesOrigin: type(DkimSigningAttributesOriginSchema).and(
    type('unknown').describe(
      '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
    ),
  ),
  'SigningAttributes?': type(DkimSigningAttributesSchema).and(
    type('unknown').describe(
      'An object that contains information about the private key and selector that you want to use to configure DKIM for the identity for Bring Your Own DKIM (BYODKIM) for the identity, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.',
    ),
  ),
}).describe('A request to change the DKIM attributes for an email identity.')

export type PutEmailIdentityDkimSigningAttributesRequest =
  typeof PutEmailIdentityDkimSigningAttributesRequestSchema.infer

export const PutEmailIdentityFeedbackAttributesRequestSchema = type({
  'EmailForwardingEnabled?': type(EnabledSchema).and(
    type('unknown').describe(
      "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
    ),
  ),
}).describe(
  'A request to set the attributes that control how bounce and complaint events are processed.',
)

export type PutEmailIdentityFeedbackAttributesRequest =
  typeof PutEmailIdentityFeedbackAttributesRequestSchema.infer

export const PutEmailIdentityMailFromAttributesRequestSchema = type({
  'MailFromDomain?': type(MailFromDomainNameSchema).and(
    type('unknown').describe(
      '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
    ),
  ),
  'BehaviorOnMxFailure?': type(BehaviorOnMxFailureSchema).and(
    type('unknown').describe(
      "<p>The action to take if the required MX record isn't found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
    ),
  ),
}).describe('A request to configure the custom MAIL FROM domain for a verified identity.')

export type PutEmailIdentityMailFromAttributesRequest =
  typeof PutEmailIdentityMailFromAttributesRequestSchema.infer

export const PutSuppressedDestinationRequestSchema = type({
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address that should be added to the suppression list for your account.',
    ),
  ),
  Reason: type(SuppressionListReasonSchema).and(
    type('unknown').describe(
      'The factors that should cause the email address to be added to the suppression list for your account.',
    ),
  ),
}).describe('A request to add an email destination to the suppression list for your account.')

export type PutSuppressedDestinationRequest = typeof PutSuppressedDestinationRequestSchema.infer

export const SendBulkEmailRequestSchema = type({
  'FromEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
    ),
  ),
  'FromEmailAddressIdentityArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'ReplyToAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
    ),
  ),
  'FeedbackForwardingEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The address that you want bounce and complaint notifications to be sent to.',
    ),
  ),
  'FeedbackForwardingEmailAddressIdentityArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  'DefaultEmailTags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
    ),
  ),
  DefaultContent: type(BulkEmailContentSchema).and(
    type('unknown').describe(
      'An object that contains the body of the message. You can specify a template message.',
    ),
  ),
  BulkEmailEntries: type(BulkEmailEntryListSchema).and(
    type('unknown').describe('The list of bulk email entry objects.'),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set to use when sending the email.'),
  ),
}).describe(
  'Represents a request to send email messages to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type SendBulkEmailRequest = typeof SendBulkEmailRequestSchema.infer

export const SendCustomVerificationEmailRequestSchema = type({
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe('The email address to verify.'),
  ),
  TemplateName: type(EmailTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the custom verification email template to use when sending the verification email.',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe(
      'Name of a configuration set to use when sending the verification email.',
    ),
  ),
}).describe('Represents a request to send a custom verification email to a specified recipient.')

export type SendCustomVerificationEmailRequest =
  typeof SendCustomVerificationEmailRequestSchema.infer

export const SendEmailRequestSchema = type({
  'FromEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
    ),
  ),
  'FromEmailAddressIdentityArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
    ),
  ),
  'Destination?': type(DestinationSchema).and(
    type('unknown').describe('An object that contains the recipients of the email message.'),
  ),
  'ReplyToAddresses?': type(EmailAddressListSchema).and(
    type('unknown').describe(
      'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
    ),
  ),
  'FeedbackForwardingEmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The address that you want bounce and complaint notifications to be sent to.',
    ),
  ),
  'FeedbackForwardingEmailAddressIdentityArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
  Content: type(EmailContentSchema).and(
    type('unknown').describe(
      'An object that contains the body of the message. You can send either a Simple message Raw message or a template Message.',
    ),
  ),
  'EmailTags?': type(MessageTagListSchema).and(
    type('unknown').describe(
      'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
    ),
  ),
  'ConfigurationSetName?': type(ConfigurationSetNameSchema).and(
    type('unknown').describe('The name of the configuration set to use when sending the email.'),
  ),
  'ListManagementOptions?': type(ListManagementOptionsSchema).and(
    type('unknown').describe(
      'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
    ),
  ),
}).describe(
  'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
)

export type SendEmailRequest = typeof SendEmailRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TestRenderEmailTemplateRequestSchema = type({
  TemplateData: type(EmailTemplateDataSchema).and(
    type('unknown').describe(
      'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
    ),
  ),
}).describe(
  '&gt;Represents a request to create a preview of the MIME content of an email when provided with a template and a set of replacement data.',
)

export type TestRenderEmailTemplateRequest = typeof TestRenderEmailTemplateRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConfigurationSetEventDestinationRequestSchema = type({
  EventDestination: type(EventDestinationDefinitionSchema).and(
    type('unknown').describe('An object that defines the event destination.'),
  ),
}).describe('A request to change the settings for an event destination for a configuration set.')

export type UpdateConfigurationSetEventDestinationRequest =
  typeof UpdateConfigurationSetEventDestinationRequestSchema.infer

export const UpdateContactListRequestSchema = type({
  'Topics?': type(TopicsSchema).and(
    type('unknown').describe(
      'An interest group, theme, or label within a list. A contact list can have multiple topics.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of what the contact list is about.'),
  ),
})

export type UpdateContactListRequest = typeof UpdateContactListRequestSchema.infer

export const UpdateContactRequestSchema = type({
  'TopicPreferences?': type(TopicPreferenceListSchema).and(
    type('unknown').describe(
      "The contact's preference for being opted-in to or opted-out of a topic.",
    ),
  ),
  'UnsubscribeAll?': type(UnsubscribeAllSchema).and(
    type('unknown').describe(
      'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
    ),
  ),
  'AttributesData?': type(AttributesDataSchema).and(
    type('unknown').describe('The attribute data attached to a contact.'),
  ),
})

export type UpdateContactRequest = typeof UpdateContactRequestSchema.infer

export const UpdateCustomVerificationEmailTemplateRequestSchema = type({
  FromEmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe('The email address that the custom verification email is sent from.'),
  ),
  TemplateSubject: type(EmailTemplateSubjectSchema).and(
    type('unknown').describe('The subject line of the custom verification email.'),
  ),
  TemplateContent: type(TemplateContentSchema).and(
    type('unknown').describe(
      'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
    ),
  ),
  SuccessRedirectionURL: type(SuccessRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
    ),
  ),
  FailureRedirectionURL: type(FailureRedirectionURLSchema).and(
    type('unknown').describe(
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
    ),
  ),
}).describe('Represents a request to update an existing custom verification email template.')

export type UpdateCustomVerificationEmailTemplateRequest =
  typeof UpdateCustomVerificationEmailTemplateRequestSchema.infer

export const UpdateEmailIdentityPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(
    type('unknown').describe(
      '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p> For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
    ),
  ),
}).describe(
  'Represents a request to update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
)

export type UpdateEmailIdentityPolicyRequest = typeof UpdateEmailIdentityPolicyRequestSchema.infer

export const UpdateEmailTemplateRequestSchema = type({
  TemplateContent: type(EmailTemplateContentSchema).and(
    type('unknown').describe(
      'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
    ),
  ),
}).describe(
  'Represents a request to update an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
)

export type UpdateEmailTemplateRequest = typeof UpdateEmailTemplateRequestSchema.infer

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

export const postV2EmailMetricsBatchHandler = defineHandler({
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
  json: {
    '~standard': type({
      Queries: type(type(BatchGetMetricDataQuerySchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('A list of queries for metrics to be retrieved.'),
    })['~standard'],
  },
  response: { '~standard': BatchGetMetricDataResponseSchema['~standard'] },
})

export const getV2EmailConfigurationSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': ListConfigurationSetsResponseSchema['~standard'] },
})

export const postV2EmailConfigurationSetsHandler = defineHandler({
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
  json: {
    '~standard': type({
      ConfigurationSetName: type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
      'TrackingOptions?': type({
        'CustomRedirectDomain?': type(CustomRedirectDomainSchema).and(
          type('unknown').describe('The domain to use for tracking open and click events.'),
        ),
      }).describe(
        "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
      ),
      'DeliveryOptions?': type({
        'TlsPolicy?': type(TlsPolicySchema).and(
          type('unknown').describe(
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          ),
        ),
        'SendingPoolName?': type(PoolNameSchema).and(
          type('unknown').describe(
            'The name of the dedicated IP pool to associate with the configuration set.',
          ),
        ),
      }).describe('Used to associate a configuration set with a dedicated IP pool.'),
      'ReputationOptions?': type({
        'ReputationMetricsEnabled?': type(EnabledSchema).and(
          type('unknown').describe(
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          ),
        ),
        'LastFreshStart?': type(LastFreshStartSchema).and(
          type('unknown').describe(
            'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
          ),
        ),
      }).describe(
        'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
      ),
      'SendingOptions?': type({
        'SendingEnabled?': type(EnabledSchema).and(
          type('unknown').describe(
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          ),
        ),
      }).describe(
        'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
      ),
      'Tags?': type(TagSchema)
        .array()
        .describe(
          'An array of objects that define the tags (keys and values) to associate with the configuration set.',
        ),
      'SuppressionOptions?': type({
        'SuppressedReasons?': type(SuppressionListReasonsSchema).and(
          type('unknown').describe(
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      }).describe(
        'An object that contains information about the suppression list preferences for your account.',
      ),
      'VdmOptions?': type({
        'DashboardOptions?': type(DashboardOptionsSchema).and(
          type('unknown').describe(
            'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
          ),
        ),
        'GuardianOptions?': type(GuardianOptionsSchema).and(
          type('unknown').describe(
            'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
          ),
        ),
      }).describe(
        'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateConfigurationSetResponseSchema['~standard'] },
})

export const getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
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
    response: { '~standard': GetConfigurationSetEventDestinationsResponseSchema['~standard'] },
  })

export const postV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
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
    json: {
      '~standard': type({
        EventDestinationName: type('string').describe(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
        EventDestination: type({
          'Enabled?': type(EnabledSchema).and(
            type('unknown').describe(
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
            ),
          ),
          'MatchingEventTypes?': type(EventTypesSchema).and(
            type('unknown').describe(
              'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
            ),
          ),
          'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
            ),
          ),
          'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
            ),
          ),
          'SnsDestination?': type(SnsDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
            ),
          ),
          'PinpointDestination?': type(PinpointDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
            ),
          ),
        }).describe(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      })['~standard'],
    },
    response: { '~standard': CreateConfigurationSetEventDestinationResponseSchema['~standard'] },
  })

export const getV2EmailContactListsContactListNameContactsHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': 'string',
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
  json: {
    '~standard': type({
      'Filter?': type({
        'FilteredStatus?': type(SubscriptionStatusSchema).and(
          type('unknown').describe(
            'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
          ),
        ),
        'TopicFilter?': type(TopicFilterSchema).and(
          type('unknown').describe('Used for filtering by a specific topic preference.'),
        ),
      }).describe('A filter that can be applied to a list of contacts.'),
    })['~standard'],
  },
  response: { '~standard': ListContactsResponseSchema['~standard'] },
})

export const postV2EmailContactListsContactListNameContactsHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string' })['~standard'] },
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
  json: {
    '~standard': type({
      EmailAddress: type('string').describe("The contact's email address."),
      'TopicPreferences?': type(TopicPreferenceSchema)
        .array()
        .describe("The contact's preferences for being opted-in to or opted-out of topics."),
      'UnsubscribeAll?': type('boolean').describe(
        'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
      ),
      'AttributesData?': type('string').describe('The attribute data attached to a contact.'),
    })['~standard'],
  },
  response: { '~standard': CreateContactResponseSchema['~standard'] },
})

export const getV2EmailContactListsHandler = defineHandler({
  query: {
    '~standard': type({
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': 'string',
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
  response: { '~standard': ListContactListsResponseSchema['~standard'] },
})

export const postV2EmailContactListsHandler = defineHandler({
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
  json: {
    '~standard': type({
      ContactListName: type('string').describe('The name of the contact list.'),
      'Topics?': type(TopicSchema)
        .array()
        .describe(
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        ),
      'Description?': type('string').describe('A description of what the contact list is about.'),
      'Tags?': type(TagSchema).array().describe('The tags associated with a contact list.'),
    })['~standard'],
  },
  response: { '~standard': CreateContactListResponseSchema['~standard'] },
})

export const getV2EmailCustomVerificationEmailTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': ListCustomVerificationEmailTemplatesResponseSchema['~standard'] },
})

export const postV2EmailCustomVerificationEmailTemplatesHandler = defineHandler({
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
  json: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
      FromEmailAddress: type('string').describe(
        'The email address that the custom verification email is sent from.',
      ),
      TemplateSubject: type('string').describe('The subject line of the email.'),
      TemplateContent: type('string').describe(
        'The content of the custom verification email template.',
      ),
      SuccessRedirectionURL: type('string').describe(
        'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      ),
      FailureRedirectionURL: type('string').describe(
        'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCustomVerificationEmailTemplateResponseSchema['~standard'] },
})

export const getV2EmailDedicatedIpPoolsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': ListDedicatedIpPoolsResponseSchema['~standard'] },
})

export const postV2EmailDedicatedIpPoolsHandler = defineHandler({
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
  json: {
    '~standard': type({
      PoolName: type('string').describe('The name of a dedicated IP pool.'),
      'Tags?': type(TagSchema)
        .array()
        .describe(
          'An object that defines the tags (keys and values) that you want to associate with the pool.',
        ),
      'ScalingMode?': type("'STANDARD' | 'MANAGED'").describe('The type of scaling mode.'),
    })['~standard'],
  },
  response: { '~standard': CreateDedicatedIpPoolResponseSchema['~standard'] },
})

export const postV2EmailDeliverabilityDashboardTestHandler = defineHandler({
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
  json: {
    '~standard': type({
      'ReportName?': type('string').describe(
        'A name that helps you identify a report generated by the Deliverability dashboard.',
      ),
      FromEmailAddress: type('string').describe(
        'The email address that the predictive inbox placement test email was sent from.',
      ),
      Content: type({
        'Simple?': type(MessageSchema).and(
          type('unknown').describe(
            'The simple email message. The message consists of a subject and a message body.',
          ),
        ),
        'Raw?': type(RawMessageSchema).and(
          type('unknown').describe(
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
          ),
        ),
        'Template?': type(TemplateSchema).and(
          type('unknown').describe('The template to use for the email message.'),
        ),
      }).describe(
        'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      ),
      'Tags?': type(TagSchema)
        .array()
        .describe(
          'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateDeliverabilityTestReportResponseSchema['~standard'] },
})

export const getV2EmailIdentitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': ListEmailIdentitiesResponseSchema['~standard'] },
})

export const postV2EmailIdentitiesHandler = defineHandler({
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
  json: {
    '~standard': type({
      EmailIdentity: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The email address or domain to verify.'),
      'Tags?': type(TagSchema)
        .array()
        .describe(
          'An array of objects that define the tags (keys and values) to associate with the email identity.',
        ),
      'DkimSigningAttributes?': type({
        'DomainSigningSelector?': type(SelectorSchema).and(
          type('unknown').describe(
            "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
          ),
        ),
        'DomainSigningPrivateKey?': type(PrivateKeySchema).and(
          type('unknown').describe(
            "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
          ),
        ),
        'NextSigningKeyLength?': type(DkimSigningKeyLengthSchema).and(
          type('unknown').describe(
            '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
          ),
        ),
      }).describe(
        'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
      ),
      'ConfigurationSetName?': type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateEmailIdentityResponseSchema['~standard'] },
})

export const putV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        ),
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
  json: {
    '~standard': type({
      Policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateEmailIdentityPolicyResponseSchema['~standard'] },
})

export const postV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        ),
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
  json: {
    '~standard': type({
      Policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateEmailIdentityPolicyResponseSchema['~standard'] },
})

export const deleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      PolicyName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
        ),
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
  response: { '~standard': DeleteEmailIdentityPolicyResponseSchema['~standard'] },
})

export const getV2EmailTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': ListEmailTemplatesResponseSchema['~standard'] },
})

export const postV2EmailTemplatesHandler = defineHandler({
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
  json: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
      TemplateContent: type({
        'Subject?': type(EmailTemplateSubjectSchema).and(
          type('unknown').describe('The subject line of the email.'),
        ),
        'Text?': type(EmailTemplateTextSchema).and(
          type('unknown').describe(
            'The email body that will be visible to recipients whose email clients do not display HTML.',
          ),
        ),
        'Html?': type(EmailTemplateHtmlSchema).and(
          type('unknown').describe('The HTML body of the email.'),
        ),
      }).describe(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateEmailTemplateResponseSchema['~standard'] },
})

export const getV2EmailImportJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  json: {
    '~standard': type({
      'ImportDestinationType?': type("'SUPPRESSION_LIST' | 'CONTACT_LIST'").describe(
        'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListImportJobsResponseSchema['~standard'] },
})

export const postV2EmailImportJobsHandler = defineHandler({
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
  json: {
    '~standard': type({
      ImportDestination: type({
        'SuppressionListDestination?': type(SuppressionListDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the action of the import job towards suppression list.',
          ),
        ),
        'ContactListDestination?': type(ContactListDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the action of the import job towards a contact list.',
          ),
        ),
      }).describe(
        'An object that contains details about the resource destination the import job is going to target.',
      ),
      ImportDataSource: type({
        'S3Url?': type(S3UrlSchema).and(
          type('unknown').describe(
            'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
          ),
        ),
        'DataFormat?': type(DataFormatSchema).and(
          type('unknown').describe("The data format of the import job's data source."),
        ),
      }).describe('An object that contains details about the data source of the import job.'),
    })['~standard'],
  },
  response: { '~standard': CreateImportJobResponseSchema['~standard'] },
})

export const getV2EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: {
    '~standard': type({
      ConfigurationSetName: type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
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
  response: { '~standard': GetConfigurationSetResponseSchema['~standard'] },
})

export const deleteV2EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: {
    '~standard': type({
      ConfigurationSetName: type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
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
  response: { '~standard': DeleteConfigurationSetResponseSchema['~standard'] },
})

export const putV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        EventDestinationName: type('string').describe(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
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
    json: {
      '~standard': type({
        EventDestination: type({
          'Enabled?': type(EnabledSchema).and(
            type('unknown').describe(
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
            ),
          ),
          'MatchingEventTypes?': type(EventTypesSchema).and(
            type('unknown').describe(
              'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
            ),
          ),
          'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
            ),
          ),
          'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
            ),
          ),
          'SnsDestination?': type(SnsDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
            ),
          ),
          'PinpointDestination?': type(PinpointDestinationSchema).and(
            type('unknown').describe(
              'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
            ),
          ),
        }).describe(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      })['~standard'],
    },
    response: { '~standard': UpdateConfigurationSetEventDestinationResponseSchema['~standard'] },
  })

export const deleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
        EventDestinationName: type('string').describe(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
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
    response: { '~standard': DeleteConfigurationSetEventDestinationResponseSchema['~standard'] },
  })

export const getV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string', EmailAddress: 'string' })['~standard'] },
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
  response: { '~standard': GetContactResponseSchema['~standard'] },
})

export const putV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string', EmailAddress: 'string' })['~standard'] },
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
  json: {
    '~standard': type({
      'TopicPreferences?': type(TopicPreferenceSchema)
        .array()
        .describe("The contact's preference for being opted-in to or opted-out of a topic."),
      'UnsubscribeAll?': type('boolean').describe(
        'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
      ),
      'AttributesData?': type('string').describe('The attribute data attached to a contact.'),
    })['~standard'],
  },
  response: { '~standard': UpdateContactResponseSchema['~standard'] },
})

export const deleteV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string', EmailAddress: 'string' })['~standard'] },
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
  response: { '~standard': DeleteContactResponseSchema['~standard'] },
})

export const getV2EmailContactListsContactListNameHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string' })['~standard'] },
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
  response: { '~standard': GetContactListResponseSchema['~standard'] },
})

export const putV2EmailContactListsContactListNameHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string' })['~standard'] },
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
  json: {
    '~standard': type({
      'Topics?': type(TopicSchema)
        .array()
        .describe(
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        ),
      'Description?': type('string').describe('A description of what the contact list is about.'),
    })['~standard'],
  },
  response: { '~standard': UpdateContactListResponseSchema['~standard'] },
})

export const deleteV2EmailContactListsContactListNameHandler = defineHandler({
  param: { '~standard': type({ ContactListName: 'string' })['~standard'] },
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
  response: { '~standard': DeleteContactListResponseSchema['~standard'] },
})

export const getV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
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
  response: { '~standard': GetCustomVerificationEmailTemplateResponseSchema['~standard'] },
})

export const putV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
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
  json: {
    '~standard': type({
      FromEmailAddress: type('string').describe(
        'The email address that the custom verification email is sent from.',
      ),
      TemplateSubject: type('string').describe('The subject line of the email.'),
      TemplateContent: type('string').describe(
        'The content of the custom verification email template.',
      ),
      SuccessRedirectionURL: type('string').describe(
        'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      ),
      FailureRedirectionURL: type('string').describe(
        'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateCustomVerificationEmailTemplateResponseSchema['~standard'] },
})

export const deleteV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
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
  response: { '~standard': DeleteCustomVerificationEmailTemplateResponseSchema['~standard'] },
})

export const getV2EmailDedicatedIpPoolsPoolNameHandler = defineHandler({
  param: {
    '~standard': type({ PoolName: type('string').describe('The name of a dedicated IP pool.') })[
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
  response: { '~standard': GetDedicatedIpPoolResponseSchema['~standard'] },
})

export const deleteV2EmailDedicatedIpPoolsPoolNameHandler = defineHandler({
  param: {
    '~standard': type({ PoolName: type('string').describe('The name of a dedicated IP pool.') })[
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
  response: { '~standard': DeleteDedicatedIpPoolResponseSchema['~standard'] },
})

export const getV2EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  response: { '~standard': GetEmailIdentityResponseSchema['~standard'] },
})

export const deleteV2EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  response: { '~standard': DeleteEmailIdentityResponseSchema['~standard'] },
})

export const getV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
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
  response: { '~standard': GetEmailTemplateResponseSchema['~standard'] },
})

export const putV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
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
  json: {
    '~standard': type({
      TemplateContent: type({
        'Subject?': type(EmailTemplateSubjectSchema).and(
          type('unknown').describe('The subject line of the email.'),
        ),
        'Text?': type(EmailTemplateTextSchema).and(
          type('unknown').describe(
            'The email body that will be visible to recipients whose email clients do not display HTML.',
          ),
        ),
        'Html?': type(EmailTemplateHtmlSchema).and(
          type('unknown').describe('The HTML body of the email.'),
        ),
      }).describe(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateEmailTemplateResponseSchema['~standard'] },
})

export const deleteV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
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
  response: { '~standard': DeleteEmailTemplateResponseSchema['~standard'] },
})

export const getV2EmailSuppressionAddressesEmailAddressHandler = defineHandler({
  param: { '~standard': type({ EmailAddress: 'string' })['~standard'] },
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
  response: { '~standard': GetSuppressedDestinationResponseSchema['~standard'] },
})

export const deleteV2EmailSuppressionAddressesEmailAddressHandler = defineHandler({
  param: { '~standard': type({ EmailAddress: 'string' })['~standard'] },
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
  response: { '~standard': DeleteSuppressedDestinationResponseSchema['~standard'] },
})

export const getV2EmailAccountHandler = defineHandler({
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
  response: { '~standard': GetAccountResponseSchema['~standard'] },
})

export const getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler =
  defineHandler({
    query: {
      '~standard': type({
        BlacklistItemNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BlacklistItemNameSchema).array(),
        ),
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
    response: { '~standard': GetBlacklistReportsResponseSchema['~standard'] },
  })

export const getV2EmailDedicatedIpsIPHandler = defineHandler({
  param: { '~standard': type({ IP: type('string').describe('An IPv4 address.') })['~standard'] },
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
  response: { '~standard': GetDedicatedIpResponseSchema['~standard'] },
})

export const getV2EmailDedicatedIpsHandler = defineHandler({
  query: {
    '~standard': type({
      'PoolName?': type('string').describe('The name of a dedicated IP pool.'),
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': GetDedicatedIpsResponseSchema['~standard'] },
})

export const getV2EmailDeliverabilityDashboardHandler = defineHandler({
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
  response: { '~standard': GetDeliverabilityDashboardOptionsResponseSchema['~standard'] },
})

export const putV2EmailDeliverabilityDashboardHandler = defineHandler({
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
  json: {
    '~standard': type({
      DashboardEnabled: type('boolean').describe(
        'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
      ),
      'SubscribedDomains?': type(DomainDeliverabilityTrackingOptionSchema)
        .array()
        .describe(
          'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
        ),
    })['~standard'],
  },
  response: { '~standard': PutDeliverabilityDashboardOptionResponseSchema['~standard'] },
})

export const getV2EmailDeliverabilityDashboardTestReportsReportIdHandler = defineHandler({
  param: {
    '~standard': type({
      ReportId: type('string').describe(
        'A unique string that identifies a Deliverability dashboard report.',
      ),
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
  response: { '~standard': GetDeliverabilityTestReportResponseSchema['~standard'] },
})

export const getV2EmailDeliverabilityDashboardCampaignsCampaignIdHandler = defineHandler({
  param: { '~standard': type({ CampaignId: 'string' })['~standard'] },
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
  response: { '~standard': GetDomainDeliverabilityCampaignResponseSchema['~standard'] },
})

export const getV2EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        Domain: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        StartDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        EndDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    response: { '~standard': GetDomainStatisticsReportResponseSchema['~standard'] },
  })

export const getV2EmailIdentitiesEmailIdentityPoliciesHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  response: { '~standard': GetEmailIdentityPoliciesResponseSchema['~standard'] },
})

export const getV2EmailImportJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      JobId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('A string that represents the import job ID.'),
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
  response: { '~standard': GetImportJobResponseSchema['~standard'] },
})

export const getV2EmailDeliverabilityDashboardTestReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': ListDeliverabilityTestReportsResponseSchema['~standard'] },
})

export const getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler =
  defineHandler({
    param: { '~standard': type({ SubscribedDomain: 'string' })['~standard'] },
    query: {
      '~standard': type({
        StartDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        EndDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'NextToken?': 'string',
        'PageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    response: { '~standard': ListDomainDeliverabilityCampaignsResponseSchema['~standard'] },
  })

export const postV2EmailVdmRecommendationsHandler = defineHandler({
  query: { '~standard': type({ 'PageSize?': 'string', 'NextToken?': 'string' })['~standard'] },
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
  json: {
    '~standard': type({
      'Filter?': type({ '[string]': ListRecommendationFilterValueSchema }).describe(
        'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
      ),
      'NextToken?': type('string').describe(
        'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
      ),
      'PageSize?': type('number.integer').describe(
        '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': ListRecommendationsResponseSchema['~standard'] },
})

export const getV2EmailSuppressionAddressesHandler = defineHandler({
  query: {
    '~standard': type({
      'Reason?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SuppressionListReasonSchema).array(),
      ),
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'NextToken?': 'string',
      'PageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  response: { '~standard': ListSuppressedDestinationsResponseSchema['~standard'] },
})

export const putV2EmailSuppressionAddressesHandler = defineHandler({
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
  json: {
    '~standard': type({
      EmailAddress: type('string').describe(
        'The email address that should be added to the suppression list for your account.',
      ),
      Reason: type("'BOUNCE' | 'COMPLAINT'").describe(
        '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': PutSuppressedDestinationResponseSchema['~standard'] },
})

export const getV2EmailTagsResourceArnHandler = defineHandler({
  query: { '~standard': type({ ResourceArn: 'string' })['~standard'] },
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const putV2EmailAccountDedicatedIpsWarmupHandler = defineHandler({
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
  json: {
    '~standard': type({
      'AutoWarmupEnabled?': type('boolean').describe(
        'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutAccountDedicatedIpWarmupAttributesResponseSchema['~standard'] },
})

export const postV2EmailAccountDetailsHandler = defineHandler({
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
  json: {
    '~standard': type({
      MailType: type("'MARKETING' | 'TRANSACTIONAL'").describe(
        'The type of email your account will send.',
      ),
      WebsiteURL: type('string')
        .and(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The URL of your website. This information helps us better understand the type of content that you plan to send.',
        ),
      'ContactLanguage?': type("'EN' | 'JA'").describe(
        'The language you would prefer to be contacted with.',
      ),
      UseCaseDescription: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('A description of the types of email that you plan to send.'),
      'AdditionalContactEmailAddresses?': type(type(AdditionalContactEmailAddressSchema).array())
        .and(type('1 <= unknown[] <= 4'))
        .describe(
          'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
        ),
      'ProductionAccessEnabled?': type('boolean').describe(
        '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': PutAccountDetailsResponseSchema['~standard'] },
})

export const putV2EmailAccountSendingHandler = defineHandler({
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
  json: {
    '~standard': type({
      'SendingEnabled?': type('boolean').describe(
        "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
      ),
    })['~standard'],
  },
  response: { '~standard': PutAccountSendingAttributesResponseSchema['~standard'] },
})

export const putV2EmailAccountSuppressionHandler = defineHandler({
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
  json: {
    '~standard': type({
      'SuppressedReasons?': type(SuppressionListReasonSchema)
        .array()
        .describe(
          '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
        ),
    })['~standard'],
  },
  response: { '~standard': PutAccountSuppressionAttributesResponseSchema['~standard'] },
})

export const putV2EmailAccountVdmHandler = defineHandler({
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
  json: {
    '~standard': type({
      VdmAttributes: type({
        'VdmEnabled?': type(FeatureStatusSchema).and(
          type('unknown').describe(
            '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
          ),
        ),
        'DashboardAttributes?': type(DashboardAttributesSchema).and(
          type('unknown').describe(
            'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
          ),
        ),
        'GuardianAttributes?': type(GuardianAttributesSchema).and(
          type('unknown').describe(
            'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
          ),
        ),
      }).describe('The VDM attributes that apply to your Amazon SES account.'),
    })['~standard'],
  },
  response: { '~standard': PutAccountVdmAttributesResponseSchema['~standard'] },
})

export const putV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler = defineHandler({
  param: {
    '~standard': type({
      ConfigurationSetName: type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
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
  json: {
    '~standard': type({
      'TlsPolicy?': type("'REQUIRE' | 'OPTIONAL'").describe(
        "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
      ),
      'SendingPoolName?': type('string').describe(
        'The name of the dedicated IP pool to associate with the configuration set.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutConfigurationSetDeliveryOptionsResponseSchema['~standard'] },
})

export const putV2EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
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
    json: {
      '~standard': type({
        'ReputationMetricsEnabled?': type('boolean').describe(
          'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
        ),
      })['~standard'],
    },
    response: { '~standard': PutConfigurationSetReputationOptionsResponseSchema['~standard'] },
  })

export const putV2EmailConfigurationSetsConfigurationSetNameSendingHandler = defineHandler({
  param: {
    '~standard': type({
      ConfigurationSetName: type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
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
  json: {
    '~standard': type({
      'SendingEnabled?': type('boolean').describe(
        'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutConfigurationSetSendingOptionsResponseSchema['~standard'] },
})

export const putV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        ConfigurationSetName: type('string').describe(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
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
    json: {
      '~standard': type({
        'SuppressedReasons?': type(SuppressionListReasonSchema)
          .array()
          .describe(
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
      })['~standard'],
    },
    response: { '~standard': PutConfigurationSetSuppressionOptionsResponseSchema['~standard'] },
  })

export const putV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler = defineHandler({
  param: {
    '~standard': type({
      ConfigurationSetName: type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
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
  json: {
    '~standard': type({
      'CustomRedirectDomain?': type('string').describe(
        'The domain to use for tracking open and click events.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutConfigurationSetTrackingOptionsResponseSchema['~standard'] },
})

export const putV2EmailConfigurationSetsConfigurationSetNameVdmOptionsHandler = defineHandler({
  param: {
    '~standard': type({
      ConfigurationSetName: type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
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
  json: {
    '~standard': type({
      'VdmOptions?': type({
        'DashboardOptions?': type(DashboardOptionsSchema).and(
          type('unknown').describe(
            'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
          ),
        ),
        'GuardianOptions?': type(GuardianOptionsSchema).and(
          type('unknown').describe(
            'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
          ),
        ),
      }).describe(
        'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutConfigurationSetVdmOptionsResponseSchema['~standard'] },
})

export const putV2EmailDedicatedIpsIPPoolHandler = defineHandler({
  param: { '~standard': type({ IP: type('string').describe('An IPv4 address.') })['~standard'] },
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
  json: {
    '~standard': type({
      DestinationPoolName: type('string').describe('The name of a dedicated IP pool.'),
    })['~standard'],
  },
  response: { '~standard': PutDedicatedIpInPoolResponseSchema['~standard'] },
})

export const putV2EmailDedicatedIpPoolsPoolNameScalingHandler = defineHandler({
  param: {
    '~standard': type({ PoolName: type('string').describe('The name of a dedicated IP pool.') })[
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
  json: {
    '~standard': type({
      ScalingMode: type("'STANDARD' | 'MANAGED'").describe(
        '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
      ),
    })['~standard'],
  },
  response: { '~standard': PutDedicatedIpPoolScalingAttributesResponseSchema['~standard'] },
})

export const putV2EmailDedicatedIpsIPWarmupHandler = defineHandler({
  param: { '~standard': type({ IP: type('string').describe('An IPv4 address.') })['~standard'] },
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
  json: {
    '~standard': type({
      WarmupPercentage: type('number.integer').describe(
        'The warm-up percentage that you want to associate with the dedicated IP address.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutDedicatedIpWarmupAttributesResponseSchema['~standard'] },
})

export const putV2EmailIdentitiesEmailIdentityConfigurationSetHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  json: {
    '~standard': type({
      'ConfigurationSetName?': type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': PutEmailIdentityConfigurationSetAttributesResponseSchema['~standard'] },
})

export const putV2EmailIdentitiesEmailIdentityDkimHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  json: {
    '~standard': type({
      'SigningEnabled?': type('boolean').describe(
        '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': PutEmailIdentityDkimAttributesResponseSchema['~standard'] },
})

export const putV2EmailIdentitiesEmailIdentityFeedbackHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  json: {
    '~standard': type({
      'EmailForwardingEnabled?': type('boolean').describe(
        "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': PutEmailIdentityFeedbackAttributesResponseSchema['~standard'] },
})

export const putV2EmailIdentitiesEmailIdentityMailFromHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  json: {
    '~standard': type({
      'MailFromDomain?': type('string').describe('The domain to use as a MAIL FROM domain.'),
      'BehaviorOnMxFailure?': type("'USE_DEFAULT_VALUE' | 'REJECT_MESSAGE'").describe(
        "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': PutEmailIdentityMailFromAttributesResponseSchema['~standard'] },
})

export const postV2EmailOutboundBulkEmailsHandler = defineHandler({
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
  json: {
    '~standard': type({
      'FromEmailAddress?': type('string').describe(
        'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
      ),
      'FromEmailAddressIdentityArn?': type('string').describe(
        '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      ),
      'ReplyToAddresses?': type(EmailAddressSchema)
        .array()
        .describe(
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        ),
      'FeedbackForwardingEmailAddress?': type('string').describe(
        'The address that you want bounce and complaint notifications to be sent to.',
      ),
      'FeedbackForwardingEmailAddressIdentityArn?': type('string').describe(
        '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      ),
      'DefaultEmailTags?': type(MessageTagSchema).array().describe('A list of message tags.'),
      DefaultContent: type({
        'Template?': type(TemplateSchema).and(
          type('unknown').describe('The template to use for the bulk email message.'),
        ),
      }).describe(
        'An object that contains the body of the message. You can specify a template message.',
      ),
      BulkEmailEntries: type(BulkEmailEntrySchema)
        .array()
        .describe('A list of <code>BulkEmailEntry</code> objects.'),
      'ConfigurationSetName?': type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': SendBulkEmailResponseSchema['~standard'] },
})

export const postV2EmailOutboundCustomVerificationEmailsHandler = defineHandler({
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
  json: {
    '~standard': type({
      EmailAddress: type('string').describe('The email address to verify.'),
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
      'ConfigurationSetName?': type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': SendCustomVerificationEmailResponseSchema['~standard'] },
})

export const postV2EmailOutboundEmailsHandler = defineHandler({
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
  json: {
    '~standard': type({
      'FromEmailAddress?': type('string').describe(
        'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
      ),
      'FromEmailAddressIdentityArn?': type('string').describe(
        '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
      ),
      'Destination?': type({
        'ToAddresses?': type(EmailAddressListSchema).and(
          type('unknown').describe(
            'An array that contains the email addresses of the "To" recipients for the email.',
          ),
        ),
        'CcAddresses?': type(EmailAddressListSchema).and(
          type('unknown').describe(
            'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
          ),
        ),
        'BccAddresses?': type(EmailAddressListSchema).and(
          type('unknown').describe(
            'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
          ),
        ),
      }).describe(
        '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      ),
      'ReplyToAddresses?': type(EmailAddressSchema)
        .array()
        .describe(
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        ),
      'FeedbackForwardingEmailAddress?': type('string').describe(
        'The address that you want bounce and complaint notifications to be sent to.',
      ),
      'FeedbackForwardingEmailAddressIdentityArn?': type('string').describe(
        '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Content: type({
        'Simple?': type(MessageSchema).and(
          type('unknown').describe(
            'The simple email message. The message consists of a subject and a message body.',
          ),
        ),
        'Raw?': type(RawMessageSchema).and(
          type('unknown').describe(
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
          ),
        ),
        'Template?': type(TemplateSchema).and(
          type('unknown').describe('The template to use for the email message.'),
        ),
      }).describe(
        'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      ),
      'EmailTags?': type(MessageTagSchema).array().describe('A list of message tags.'),
      'ConfigurationSetName?': type('string').describe(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
      'ListManagementOptions?': type({
        'ContactListName?': type(ContactListNameSchema).and(
          type('unknown').describe('The name of the contact list.'),
        ),
        'TopicName?': type(TopicNameSchema).and(type('unknown').describe('The name of the topic.')),
      }).describe(
        'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
      ),
    })['~standard'],
  },
  response: { '~standard': SendEmailResponseSchema['~standard'] },
})

export const postV2EmailTagsHandler = defineHandler({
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
  json: {
    '~standard': type({
      ResourceArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      ),
      Tags: type(TagSchema)
        .array()
        .describe(
          'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
        ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postV2EmailTemplatesTemplateNameRenderHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
        ),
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
  json: {
    '~standard': type({
      TemplateData: type('string')
        .narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        )
        .describe(
          'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
        ),
    })['~standard'],
  },
  response: { '~standard': TestRenderEmailTemplateResponseSchema['~standard'] },
})

export const deleteV2EmailTagsResourceArnTagKeysHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: 'string',
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const putV1EmailIdentitiesEmailIdentityDkimSigningHandler = defineHandler({
  param: {
    '~standard': type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  json: {
    '~standard': type({
      SigningAttributesOrigin: type("'AWS_SES' | 'EXTERNAL'").describe(
        '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
      ),
      'SigningAttributes?': type({
        'DomainSigningSelector?': type(SelectorSchema).and(
          type('unknown').describe(
            "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
          ),
        ),
        'DomainSigningPrivateKey?': type(PrivateKeySchema).and(
          type('unknown').describe(
            "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
          ),
        ),
        'NextSigningKeyLength?': type(DkimSigningKeyLengthSchema).and(
          type('unknown').describe(
            '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
          ),
        ),
      }).describe(
        'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
      ),
    })['~standard'],
  },
  response: { '~standard': PutEmailIdentityDkimSigningAttributesResponseSchema['~standard'] },
})
