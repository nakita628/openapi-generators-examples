import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const QueryIdentifierSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type QueryIdentifier = v.InferOutput<typeof QueryIdentifierSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimestampListSchema = v.array(TimestampSchema)

export type TimestampList = v.InferOutput<typeof TimestampListSchema>

export const CounterSchema = v.pipe(v.number(), v.integer())

export type Counter = v.InferOutput<typeof CounterSchema>

export const MetricValueListSchema = v.array(CounterSchema)

export type MetricValueList = v.InferOutput<typeof MetricValueListSchema>

export const MetricDataResultSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        QueryIdentifierSchema,
        v.pipe(v.any(), v.description('The query identifier.')),
      ]),
      Timestamps: v.intersect([
        TimestampListSchema,
        v.pipe(v.any(), v.description('A list of timestamps for the metric data results.')),
      ]),
      Values: v.intersect([
        MetricValueListSchema,
        v.pipe(
          v.any(),
          v.description('A list of values (cumulative / sum) for the metric data results.'),
        ),
      ]),
    }),
  ),
  v.description('The result of a single metric data query.'),
)

export type MetricDataResult = v.InferOutput<typeof MetricDataResultSchema>

export const MetricDataResultListSchema = v.array(MetricDataResultSchema)

export type MetricDataResultList = v.InferOutput<typeof MetricDataResultListSchema>

export const QueryErrorCodeSchema = v.picklist(['INTERNAL_FAILURE', 'ACCESS_DENIED'])

export type QueryErrorCode = v.InferOutput<typeof QueryErrorCodeSchema>

export const QueryErrorMessageSchema = v.string()

export type QueryErrorMessage = v.InferOutput<typeof QueryErrorMessageSchema>

export const MetricDataErrorSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        QueryIdentifierSchema,
        v.pipe(v.any(), v.description('The query identifier.')),
      ]),
      Code: v.intersect([
        QueryErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The query error code. Can be one of:</p> <ul> <li> <p> <code>INTERNAL_FAILURE</code> – Amazon SES has failed to process one of the queries.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – You have insufficient access to retrieve metrics based on the given query.</p> </li> </ul>',
          ),
        ),
      ]),
      Message: v.intersect([
        QueryErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('The error message associated with the current query error.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An error corresponding to the unsuccessful processing of a single metric data query.',
  ),
)

export type MetricDataError = v.InferOutput<typeof MetricDataErrorSchema>

export const MetricDataErrorListSchema = v.array(MetricDataErrorSchema)

export type MetricDataErrorList = v.InferOutput<typeof MetricDataErrorListSchema>

export const BatchGetMetricDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        MetricDataResultListSchema,
        v.pipe(
          v.any(),
          v.description('A list of successfully retrieved <code>MetricDataResult</code>.'),
        ),
      ]),
      Errors: v.intersect([
        MetricDataErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>MetricDataError</code> encountered while processing your metric data batch request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of processing your metric data batch request'),
)

export type BatchGetMetricDataResponse = v.InferOutput<typeof BatchGetMetricDataResponseSchema>

export const MetricNamespaceSchema = v.literal('VDM')

export type MetricNamespace = v.InferOutput<typeof MetricNamespaceSchema>

export const MetricSchema = v.picklist([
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
])

export type Metric = v.InferOutput<typeof MetricSchema>

export const MetricDimensionValueSchema = v.string()

export type MetricDimensionValue = v.InferOutput<typeof MetricDimensionValueSchema>

export const DimensionsSchema = v.record(v.string(), MetricDimensionValueSchema)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const BatchGetMetricDataQuerySchema = v.pipe(
  v.object({
    Id: v.intersect([
      QueryIdentifierSchema,
      v.pipe(v.any(), v.description('The query identifier.')),
    ]),
    Namespace: v.intersect([
      MetricNamespaceSchema,
      v.pipe(v.any(), v.description('The query namespace - e.g. <code>VDM</code> ')),
    ]),
    Metric: v.intersect([
      MetricSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The queried metric. This can be one of the following:</p> <ul> <li> <p> <code>SEND</code> – Emails sent eligible for tracking in the VDM dashboard. This excludes emails sent to the mailbox simulator and emails addressed to more than one recipient.</p> </li> <li> <p> <code>COMPLAINT</code> – Complaints received for your account. This excludes complaints from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient</p> </li> <li> <p> <code>PERMANENT_BOUNCE</code> – Permanent bounces - i.e. feedback received for emails sent to non-existent mailboxes. Excludes bounces from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>TRANSIENT_BOUNCE</code> – Transient bounces - i.e. feedback received for delivery failures excluding issues with non-existent mailboxes. Excludes bounces from the mailbox simulator, and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>OPEN</code> – Unique open events for emails including open trackers. Excludes opens for emails addressed to more than one recipient.</p> </li> <li> <p> <code>CLICK</code> – Unique click events for emails including wrapped links. Excludes clicks for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator and for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY_OPEN</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without open trackers.</p> </li> <li> <p> <code>DELIVERY_CLICK</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without click trackers.</p> </li> <li> <p> <code>DELIVERY_COMPLAINT</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails addressed to recipients hosted by ISPs with which Amazon SES does not have a feedback loop agreement.</p> </li> </ul>',
        ),
      ),
    ]),
    Dimensions: v.optional(
      v.intersect([
        DimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains mapping between <code>MetricDimensionName</code> and <code>MetricDimensionValue</code> to filter metrics by.',
          ),
        ),
      ]),
    ),
    StartDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Represents the start date for the query interval.')),
    ]),
    EndDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Represents the end date for the query interval.')),
    ]),
  }),
  v.description('Represents a single metric data query to include in a batch.'),
)

export type BatchGetMetricDataQuery = v.InferOutput<typeof BatchGetMetricDataQuerySchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServiceErrorExceptionSchema = v.any()

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const CreateConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateConfigurationSetResponse = v.InferOutput<
  typeof CreateConfigurationSetResponseSchema
>

export const CustomRedirectDomainSchema = v.pipe(
  v.string(),
  v.description('The domain to use for tracking open and click events.'),
)

export type CustomRedirectDomain = v.InferOutput<typeof CustomRedirectDomainSchema>

export const TlsPolicySchema = v.pipe(
  v.picklist(['REQUIRE', 'OPTIONAL']),
  v.description(
    "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
  ),
)

export type TlsPolicy = v.InferOutput<typeof TlsPolicySchema>

export const PoolNameSchema = v.pipe(v.string(), v.description('The name of a dedicated IP pool.'))

export type PoolName = v.InferOutput<typeof PoolNameSchema>

export const EnabledSchema = v.boolean()

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const LastFreshStartSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
  ),
)

export type LastFreshStart = v.InferOutput<typeof LastFreshStartSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want a resource to have a specific tag value, don't specify a value for this parameter. If you don't specify a value, Amazon SES sets the value to an empty string.",
        ),
      ),
    ]),
  }),
  v.description(
    "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by Amazon Web Services; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your Amazon Web Services account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified Amazon Web Services Region for your Amazon Web Services account.</p> </li> </ul>",
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const SuppressionListReasonSchema = v.pipe(
  v.picklist(['BOUNCE', 'COMPLAINT']),
  v.description(
    '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
  ),
)

export type SuppressionListReason = v.InferOutput<typeof SuppressionListReasonSchema>

export const SuppressionListReasonsSchema = v.array(SuppressionListReasonSchema)

export type SuppressionListReasons = v.InferOutput<typeof SuppressionListReasonsSchema>

export const FeatureStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type FeatureStatus = v.InferOutput<typeof FeatureStatusSchema>

export const DashboardOptionsSchema = v.pipe(
  v.partial(
    v.object({
      EngagementMetrics: v.intersect([
        FeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for the configuration set.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  ),
)

export type DashboardOptions = v.InferOutput<typeof DashboardOptionsSchema>

export const GuardianOptionsSchema = v.pipe(
  v.partial(
    v.object({
      OptimizedSharedDelivery: v.intersect([
        FeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for the configuration set.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  ),
)

export type GuardianOptions = v.InferOutput<typeof GuardianOptionsSchema>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const CreateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'An email sending event type. For example, email sends, opens, and bounces are all email events.',
  ),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypesSchema = v.array(EventTypeSchema)

export type EventTypes = v.InferOutput<typeof EventTypesSchema>

export const AmazonResourceNameSchema = v.string()

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = v.pipe(
  v.object({
    IamRoleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role that the Amazon SES API v2 uses to send email events to the Amazon Kinesis Data Firehose stream.',
        ),
      ),
    ]),
    DeliveryStreamArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that the Amazon SES API v2 sends email events to.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  ),
)

export type KinesisFirehoseDestination = v.InferOutput<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  ),
)

export type DimensionName = v.InferOutput<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = v.pipe(
  v.picklist(['MESSAGE_TAG', 'EMAIL_HEADER', 'LINK_TAG']),
  v.description(
    'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
  ),
)

export type DimensionValueSource = v.InferOutput<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = v.pipe(
  v.string(),
  v.description(
    "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
  ),
)

export type DefaultDimensionValue = v.InferOutput<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = v.pipe(
  v.object({
    DimensionName: v.intersect([
      DimensionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    DimensionValueSource: v.intersect([
      DimensionValueSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
        ),
      ),
    ]),
    DefaultDimensionValue: v.intersect([
      DefaultDimensionValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>Can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-), at signs (@), and periods (.).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines the dimension configuration to use when you send email events to Amazon CloudWatch.',
  ),
)

export type CloudWatchDimensionConfiguration = v.InferOutput<
  typeof CloudWatchDimensionConfigurationSchema
>

export const CloudWatchDimensionConfigurationsSchema = v.array(
  CloudWatchDimensionConfigurationSchema,
)

export type CloudWatchDimensionConfigurations = v.InferOutput<
  typeof CloudWatchDimensionConfigurationsSchema
>

export const CloudWatchDestinationSchema = v.pipe(
  v.object({
    DimensionConfigurations: v.intersect([
      CloudWatchDimensionConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  ),
)

export type CloudWatchDestination = v.InferOutput<typeof CloudWatchDestinationSchema>

export const SnsDestinationSchema = v.pipe(
  v.object({
    TopicArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  ),
)

export type SnsDestination = v.InferOutput<typeof SnsDestinationSchema>

export const PinpointDestinationSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Pinpoint project to send email events to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
  ),
)

export type PinpointDestination = v.InferOutput<typeof PinpointDestinationSchema>

export const CreateContactResponseSchema = v.partial(v.object({}))

export type CreateContactResponse = v.InferOutput<typeof CreateContactResponseSchema>

export const TopicNameSchema = v.string()

export type TopicName = v.InferOutput<typeof TopicNameSchema>

export const SubscriptionStatusSchema = v.picklist(['OPT_IN', 'OPT_OUT'])

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const TopicPreferenceSchema = v.pipe(
  v.object({
    TopicName: v.intersect([
      TopicNameSchema,
      v.pipe(v.any(), v.description('The name of the topic.')),
    ]),
    SubscriptionStatus: v.intersect([
      SubscriptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The contact's subscription status to a topic which is either <code>OPT_IN</code> or <code>OPT_OUT</code>.",
        ),
      ),
    ]),
  }),
  v.description("The contact's preference for being opted-in to or opted-out of a topic."),
)

export type TopicPreference = v.InferOutput<typeof TopicPreferenceSchema>

export const CreateContactListResponseSchema = v.partial(v.object({}))

export type CreateContactListResponse = v.InferOutput<typeof CreateContactListResponseSchema>

export const DisplayNameSchema = v.string()

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const DescriptionSchema = v.string()

export type Description = v.InferOutput<typeof DescriptionSchema>

export const TopicSchema = v.pipe(
  v.object({
    TopicName: v.intersect([
      TopicNameSchema,
      v.pipe(v.any(), v.description('The name of the topic.')),
    ]),
    DisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The name of the topic the contact will see.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of what the topic is about, which the contact will see.'),
        ),
      ]),
    ),
    DefaultSubscriptionStatus: v.intersect([
      SubscriptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The default subscription status to be applied to a contact if the contact has not noted their preference for subscribing to a topic.',
        ),
      ),
    ]),
  }),
  v.description(
    'An interest group, theme, or label within a list. Lists can have multiple topics.',
  ),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const CreateCustomVerificationEmailTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type CreateCustomVerificationEmailTemplateResponse = v.InferOutput<
  typeof CreateCustomVerificationEmailTemplateResponseSchema
>

export const CreateDedicatedIpPoolResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateDedicatedIpPoolResponse = v.InferOutput<
  typeof CreateDedicatedIpPoolResponseSchema
>

export const ReportIdSchema = v.pipe(
  v.string(),
  v.description('A unique string that identifies a Deliverability dashboard report.'),
)

export type ReportId = v.InferOutput<typeof ReportIdSchema>

export const DeliverabilityTestStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETED']),
  v.description(
    'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  ),
)

export type DeliverabilityTestStatus = v.InferOutput<typeof DeliverabilityTestStatusSchema>

export const CreateDeliverabilityTestReportResponseSchema = v.pipe(
  v.object({
    ReportId: v.intersect([
      ReportIdSchema,
      v.pipe(
        v.any(),
        v.description('A unique string that identifies the predictive inbox placement test.'),
      ),
    ]),
    DeliverabilityTestStatus: v.intersect([
      DeliverabilityTestStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
        ),
      ),
    ]),
  }),
  v.description('Information about the predictive inbox placement test that you created.'),
)

export type CreateDeliverabilityTestReportResponse = v.InferOutput<
  typeof CreateDeliverabilityTestReportResponseSchema
>

export const MessageDataSchema = v.string()

export type MessageData = v.InferOutput<typeof MessageDataSchema>

export const CharsetSchema = v.string()

export type Charset = v.InferOutput<typeof CharsetSchema>

export const ContentSchema = v.pipe(
  v.object({
    Data: v.intersect([
      MessageDataSchema,
      v.pipe(v.any(), v.description('The content of the message itself.')),
    ]),
    Charset: v.optional(
      v.intersect([
        CharsetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The character set for the content. Because of the constraints of the SMTP protocol, Amazon SES uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that represents the content of the email, and optionally a character set specification.',
  ),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const BodySchema = v.pipe(
  v.partial(
    v.object({
      Text: v.intersect([
        ContentSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
          ),
        ),
      ]),
      Html: v.intersect([
        ContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the body of the email message.'),
)

export type Body = v.InferOutput<typeof BodySchema>

export const MessageSchema = v.pipe(
  v.object({
    Subject: v.intersect([
      ContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
        ),
      ),
    ]),
    Body: v.intersect([
      BodySchema,
      v.pipe(
        v.any(),
        v.description(
          'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
        ),
      ),
    ]),
  }),
  v.description(
    "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  ),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const RawMessageDataSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
  ),
)

export type RawMessageData = v.InferOutput<typeof RawMessageDataSchema>

export const RawMessageSchema = v.pipe(
  v.object({
    Data: v.intersect([
      RawMessageDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES supports.</p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Represents the raw content of an email message.'),
)

export type RawMessage = v.InferOutput<typeof RawMessageSchema>

export const EmailTemplateNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description(
    'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
  ),
)

export type EmailTemplateName = v.InferOutput<typeof EmailTemplateNameSchema>

export const EmailTemplateDataSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(262144)),
  v.description(
    'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
  ),
)

export type EmailTemplateData = v.InferOutput<typeof EmailTemplateDataSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      TemplateName: v.intersect([
        EmailTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations. ',
          ),
        ),
      ]),
      TemplateArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template.')),
      ]),
      TemplateData: v.intersect([
        EmailTemplateDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines the email template to use for an email message, and the values to use for any message variables in that template. An <i>email template</i> is a type of message template that contains content that you want to define, save, and reuse in email messages that you send.',
  ),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const AccountSuspendedExceptionSchema = v.any()

export type AccountSuspendedException = v.InferOutput<typeof AccountSuspendedExceptionSchema>

export const SendingPausedExceptionSchema = v.any()

export type SendingPausedException = v.InferOutput<typeof SendingPausedExceptionSchema>

export const MessageRejectedSchema = v.any()

export type MessageRejected = v.InferOutput<typeof MessageRejectedSchema>

export const MailFromDomainNotVerifiedExceptionSchema = v.any()

export type MailFromDomainNotVerifiedException = v.InferOutput<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const IdentityTypeSchema = v.picklist(['EMAIL_ADDRESS', 'DOMAIN', 'MANAGED_DOMAIN'])

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const DkimStatusSchema = v.pipe(
  v.picklist(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE', 'NOT_STARTED']),
  v.description(
    "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
  ),
)

export type DkimStatus = v.InferOutput<typeof DkimStatusSchema>

export const DnsTokenSchema = v.string()

export type DnsToken = v.InferOutput<typeof DnsTokenSchema>

export const DnsTokenListSchema = v.array(DnsTokenSchema)

export type DnsTokenList = v.InferOutput<typeof DnsTokenListSchema>

export const DkimSigningAttributesOriginSchema = v.picklist(['AWS_SES', 'EXTERNAL'])

export type DkimSigningAttributesOrigin = v.InferOutput<typeof DkimSigningAttributesOriginSchema>

export const DkimSigningKeyLengthSchema = v.picklist(['RSA_1024_BIT', 'RSA_2048_BIT'])

export type DkimSigningKeyLength = v.InferOutput<typeof DkimSigningKeyLengthSchema>

export const DkimAttributesSchema = v.pipe(
  v.partial(
    v.object({
      SigningEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the value is <code>true</code>, then the messages that you send from the identity are signed using DKIM. If the value is <code>false</code>, then the messages that you send from the identity aren't DKIM-signed.",
          ),
        ),
      ]),
      Status: v.intersect([
        DkimStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Describes whether or not Amazon SES has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
          ),
        ),
      ]),
      Tokens: v.intersect([
        DnsTokenListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector for the public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
          ),
        ),
      ]),
      SigningAttributesOrigin: v.intersect([
        DkimSigningAttributesOriginSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string that indicates how DKIM was configured for the identity. These are the possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Indicates that DKIM was configured for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Indicates that DKIM was configured for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
          ),
        ),
      ]),
      NextSigningKeyLength: v.intersect([
        DkimSigningKeyLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
          ),
        ),
      ]),
      CurrentSigningKeyLength: v.intersect([
        DkimSigningKeyLengthSchema,
        v.pipe(v.any(), v.description('[Easy DKIM] The key length of the DKIM key pair in use.')),
      ]),
      LastKeyGenerationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('[Easy DKIM] The last time a key pair was generated for this identity.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An object that contains information about the DKIM authentication status for an email identity.</p> <p>Amazon SES determines the authentication status by searching for specific records in the DNS configuration for the domain. If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain. If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that\'s paired with the private key that you specified in the process of creating the identity</p>',
  ),
)

export type DkimAttributes = v.InferOutput<typeof DkimAttributesSchema>

export const CreateEmailIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
          ),
        ),
      ]),
      VerifiedForSendingStatus: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          ),
        ),
      ]),
      DkimAttributes: v.intersect([
        DkimAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the DKIM attributes for the identity.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>If the email identity is a domain, this object contains information about the DKIM verification status for the domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  ),
)

export type CreateEmailIdentityResponse = v.InferOutput<typeof CreateEmailIdentityResponseSchema>

export const SelectorSchema = v.pipe(
  v.string(),
  v.regex(/^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9]))$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type Selector = v.InferOutput<typeof SelectorSchema>

export const PrivateKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+\/]+={0,2}$/),
  v.minCodePoints(1),
  v.maxCodePoints(20480),
)

export type PrivateKey = v.InferOutput<typeof PrivateKeySchema>

export const CreateEmailIdentityPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateEmailIdentityPolicyResponse = v.InferOutput<
  typeof CreateEmailIdentityPolicyResponseSchema
>

export const CreateEmailTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type CreateEmailTemplateResponse = v.InferOutput<typeof CreateEmailTemplateResponseSchema>

export const EmailTemplateSubjectSchema = v.pipe(
  v.string(),
  v.description('The subject line of the email.'),
)

export type EmailTemplateSubject = v.InferOutput<typeof EmailTemplateSubjectSchema>

export const EmailTemplateTextSchema = v.pipe(
  v.string(),
  v.description(
    'The email body that will be visible to recipients whose email clients do not display HTML.',
  ),
)

export type EmailTemplateText = v.InferOutput<typeof EmailTemplateTextSchema>

export const EmailTemplateHtmlSchema = v.pipe(
  v.string(),
  v.description('The HTML body of the email.'),
)

export type EmailTemplateHtml = v.InferOutput<typeof EmailTemplateHtmlSchema>

export const JobIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('A string that represents the import job ID.'),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const CreateImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('A string that represents the import job ID.')),
      ]),
    }),
  ),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type CreateImportJobResponse = v.InferOutput<typeof CreateImportJobResponseSchema>

export const SuppressionListImportActionSchema = v.pipe(
  v.picklist(['DELETE', 'PUT']),
  v.description(
    '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list.</p> </li> <li> <p>DELETE: remove the address from the suppression list.</p> </li> </ul>',
  ),
)

export type SuppressionListImportAction = v.InferOutput<typeof SuppressionListImportActionSchema>

export const SuppressionListDestinationSchema = v.pipe(
  v.object({
    SuppressionListImportAction: v.intersect([
      SuppressionListImportActionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the suppression list.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('An object that contains details about the action of suppression list.'),
)

export type SuppressionListDestination = v.InferOutput<typeof SuppressionListDestinationSchema>

export const ContactListNameSchema = v.string()

export type ContactListName = v.InferOutput<typeof ContactListNameSchema>

export const ContactListImportActionSchema = v.picklist(['DELETE', 'PUT'])

export type ContactListImportAction = v.InferOutput<typeof ContactListImportActionSchema>

export const ContactListDestinationSchema = v.pipe(
  v.object({
    ContactListName: v.intersect([
      ContactListNameSchema,
      v.pipe(v.any(), v.description('The name of the contact list.')),
    ]),
    ContactListImportAction: v.intersect([
      ContactListImportActionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>&gt;The type of action to perform on the addresses. The following are the possible values:</p> <ul> <li> <p>PUT: add the addresses to the contact list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the contact list.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('An object that contains details about the action of a contact list.'),
)

export type ContactListDestination = v.InferOutput<typeof ContactListDestinationSchema>

export const S3UrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^s3:\/\/([^\/]+)\/(.*?([^\/]+)\/?)$/)),
  v.description(
    'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
  ),
)

export type S3Url = v.InferOutput<typeof S3UrlSchema>

export const DataFormatSchema = v.pipe(
  v.picklist(['CSV', 'JSON']),
  v.description("The data format of the import job's data source."),
)

export type DataFormat = v.InferOutput<typeof DataFormatSchema>

export const DeleteConfigurationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteConfigurationSetResponse = v.InferOutput<
  typeof DeleteConfigurationSetResponseSchema
>

export const DeleteConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const DeleteContactResponseSchema = v.partial(v.object({}))

export type DeleteContactResponse = v.InferOutput<typeof DeleteContactResponseSchema>

export const DeleteContactListResponseSchema = v.partial(v.object({}))

export type DeleteContactListResponse = v.InferOutput<typeof DeleteContactListResponseSchema>

export const DeleteCustomVerificationEmailTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type DeleteCustomVerificationEmailTemplateResponse = v.InferOutput<
  typeof DeleteCustomVerificationEmailTemplateResponseSchema
>

export const DeleteDedicatedIpPoolResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteDedicatedIpPoolResponse = v.InferOutput<
  typeof DeleteDedicatedIpPoolResponseSchema
>

export const DeleteEmailIdentityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteEmailIdentityResponse = v.InferOutput<typeof DeleteEmailIdentityResponseSchema>

export const DeleteEmailIdentityPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteEmailIdentityPolicyResponse = v.InferOutput<
  typeof DeleteEmailIdentityPolicyResponseSchema
>

export const DeleteEmailTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type DeleteEmailTemplateResponse = v.InferOutput<typeof DeleteEmailTemplateResponseSchema>

export const DeleteSuppressedDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type DeleteSuppressedDestinationResponse = v.InferOutput<
  typeof DeleteSuppressedDestinationResponseSchema
>

export const GeneralEnforcementStatusSchema = v.string()

export type GeneralEnforcementStatus = v.InferOutput<typeof GeneralEnforcementStatusSchema>

export const Max24HourSendSchema = v.number()

export type Max24HourSend = v.InferOutput<typeof Max24HourSendSchema>

export const MaxSendRateSchema = v.number()

export type MaxSendRate = v.InferOutput<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = v.number()

export type SentLast24Hours = v.InferOutput<typeof SentLast24HoursSchema>

export const SendQuotaSchema = v.pipe(
  v.partial(
    v.object({
      Max24HourSend: v.intersect([
        Max24HourSendSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of emails that you can send in the current Amazon Web Services Region over a 24-hour period. A value of -1 signifies an unlimited quota. (This value is also referred to as your <i>sending quota</i>.)',
          ),
        ),
      ]),
      MaxSendRate: v.intersect([
        MaxSendRateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of emails that you can send per second in the current Amazon Web Services Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
          ),
        ),
      ]),
      SentLast24Hours: v.intersect([
        SentLast24HoursSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of emails sent from your Amazon SES account in the current Amazon Web Services Region over the past 24 hours.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
  ),
)

export type SendQuota = v.InferOutput<typeof SendQuotaSchema>

export const SuppressionAttributesSchema = v.pipe(
  v.partial(
    v.object({
      SuppressedReasons: v.intersect([
        SuppressionListReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
  ),
)

export type SuppressionAttributes = v.InferOutput<typeof SuppressionAttributesSchema>

export const MailTypeSchema = v.picklist(['MARKETING', 'TRANSACTIONAL'])

export type MailType = v.InferOutput<typeof MailTypeSchema>

export const WebsiteURLSchema = v.pipe(
  v.string(),
  v.regex(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type WebsiteURL = v.InferOutput<typeof WebsiteURLSchema>

export const ContactLanguageSchema = v.picklist(['EN', 'JA'])

export type ContactLanguage = v.InferOutput<typeof ContactLanguageSchema>

export const UseCaseDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(5000),
)

export type UseCaseDescription = v.InferOutput<typeof UseCaseDescriptionSchema>

export const AdditionalContactEmailAddressSchema = v.pipe(
  v.string(),
  v.regex(/^(.+)@(.+)$/),
  v.minCodePoints(6),
  v.maxCodePoints(254),
)

export type AdditionalContactEmailAddress = v.InferOutput<
  typeof AdditionalContactEmailAddressSchema
>

export const AdditionalContactEmailAddressesSchema = v.pipe(
  v.array(AdditionalContactEmailAddressSchema),
  v.minLength(1),
  v.maxLength(4),
)

export type AdditionalContactEmailAddresses = v.InferOutput<
  typeof AdditionalContactEmailAddressesSchema
>

export const ReviewStatusSchema = v.picklist(['PENDING', 'FAILED', 'GRANTED', 'DENIED'])

export type ReviewStatus = v.InferOutput<typeof ReviewStatusSchema>

export const CaseIdSchema = v.string()

export type CaseId = v.InferOutput<typeof CaseIdSchema>

export const ReviewDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        ReviewStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the latest review of your account. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – We have received your appeal and are in the process of reviewing it.</p> </li> <li> <p> <code>GRANTED</code> – Your appeal has been reviewed and your production access has been granted.</p> </li> <li> <p> <code>DENIED</code> – Your appeal has been reviewed and your production access has been denied.</p> </li> <li> <p> <code>FAILED</code> – An internal error occurred and we didn't receive your appeal. You can submit your appeal again.</p> </li> </ul>",
          ),
        ),
      ]),
      CaseId: v.intersect([
        CaseIdSchema,
        v.pipe(v.any(), v.description('The associated support center case ID (if any).')),
      ]),
    }),
  ),
  v.description('An object that contains information about your account details review.'),
)

export type ReviewDetails = v.InferOutput<typeof ReviewDetailsSchema>

export const AccountDetailsSchema = v.pipe(
  v.partial(
    v.object({
      MailType: v.intersect([
        MailTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of email your account is sending. The mail type can be one of the following:</p> <ul> <li> <p> <code>MARKETING</code> – Most of your sending traffic is to keep your customers informed of your latest offering.</p> </li> <li> <p> <code>TRANSACTIONAL</code> – Most of your sending traffic is to communicate during a transaction with a customer.</p> </li> </ul>',
          ),
        ),
      ]),
      WebsiteURL: v.intersect([
        WebsiteURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of your website. This information helps us better understand the type of content that you plan to send.',
          ),
        ),
      ]),
      ContactLanguage: v.intersect([
        ContactLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language you would prefer for the case. The contact language can be one of <code>ENGLISH</code> or <code>JAPANESE</code>.',
          ),
        ),
      ]),
      UseCaseDescription: v.intersect([
        UseCaseDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the types of email that you plan to send.'),
        ),
      ]),
      AdditionalContactEmailAddresses: v.intersect([
        AdditionalContactEmailAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional email addresses where updates are sent about your account review process.',
          ),
        ),
      ]),
      ReviewDetails: v.intersect([
        ReviewDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the review of the latest details you submitted.'),
        ),
      ]),
    }),
  ),
  v.description('An object that contains information about your account details.'),
)

export type AccountDetails = v.InferOutput<typeof AccountDetailsSchema>

export const DashboardAttributesSchema = v.pipe(
  v.partial(
    v.object({
      EngagementMetrics: v.intersect([
        FeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for your account.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  ),
)

export type DashboardAttributes = v.InferOutput<typeof DashboardAttributesSchema>

export const GuardianAttributesSchema = v.pipe(
  v.partial(
    v.object({
      OptimizedSharedDelivery: v.intersect([
        FeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for your account.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  ),
)

export type GuardianAttributes = v.InferOutput<typeof GuardianAttributesSchema>

export const VdmAttributesSchema = v.pipe(
  v.object({
    VdmEnabled: v.intersect([
      FeatureStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
        ),
      ),
    ]),
    DashboardAttributes: v.optional(
      v.intersect([
        DashboardAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
          ),
        ),
      ]),
    ),
    GuardianAttributes: v.optional(
      v.intersect([
        GuardianAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The VDM attributes that apply to your Amazon SES account.'),
)

export type VdmAttributes = v.InferOutput<typeof VdmAttributesSchema>

export const GetAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIpAutoWarmupEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
          ),
        ),
      ]),
      EnforcementStatus: v.intersect([
        GeneralEnforcementStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The reputation status of your Amazon SES account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified potential issues with your Amazon SES account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
          ),
        ),
      ]),
      ProductionAccessEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether or not your account has production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          ),
        ),
      ]),
      SendQuota: v.intersect([
        SendQuotaSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
          ),
        ),
      ]),
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether or not email sending is enabled for your Amazon SES account in the current Amazon Web Services Region.',
          ),
        ),
      ]),
      SuppressionAttributes: v.intersect([
        SuppressionAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
          ),
        ),
      ]),
      Details: v.intersect([
        AccountDetailsSchema,
        v.pipe(v.any(), v.description('An object that defines your account details.')),
      ]),
      VdmAttributes: v.intersect([
        VdmAttributesSchema,
        v.pipe(v.any(), v.description('The VDM attributes that apply to your Amazon SES account.')),
      ]),
    }),
  ),
  v.description(
    'A list of details about the email-sending capabilities of your Amazon SES account in the current Amazon Web Services Region.',
  ),
)

export type GetAccountResponse = v.InferOutput<typeof GetAccountResponseSchema>

export const RblNameSchema = v.pipe(
  v.string(),
  v.description('The name of a blacklist that an IP address was found on.'),
)

export type RblName = v.InferOutput<typeof RblNameSchema>

export const BlacklistingDescriptionSchema = v.pipe(
  v.string(),
  v.description('A description of the blacklisting event.'),
)

export type BlacklistingDescription = v.InferOutput<typeof BlacklistingDescriptionSchema>

export const BlacklistEntrySchema = v.pipe(
  v.partial(
    v.object({
      RblName: v.intersect([
        RblNameSchema,
        v.pipe(v.any(), v.description('The name of the blacklist that the IP address appears on.')),
      ]),
      ListingTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the blacklisting event occurred.')),
      ]),
      Description: v.intersect([
        BlacklistingDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  ),
)

export type BlacklistEntry = v.InferOutput<typeof BlacklistEntrySchema>

export const BlacklistEntriesSchema = v.array(BlacklistEntrySchema)

export type BlacklistEntries = v.InferOutput<typeof BlacklistEntriesSchema>

export const BlacklistReportSchema = v.record(v.string(), BlacklistEntriesSchema)

export type BlacklistReport = v.InferOutput<typeof BlacklistReportSchema>

export const GetBlacklistReportsResponseSchema = v.pipe(
  v.object({
    BlacklistReport: v.intersect([
      BlacklistReportSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
        ),
      ),
    ]),
  }),
  v.description('An object that contains information about blacklist events.'),
)

export type GetBlacklistReportsResponse = v.InferOutput<typeof GetBlacklistReportsResponseSchema>

export const BlacklistItemNameSchema = v.pipe(
  v.string(),
  v.description('An IP address that you want to obtain blacklist information for.'),
)

export type BlacklistItemName = v.InferOutput<typeof BlacklistItemNameSchema>

export const ConfigurationSetNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
  ),
)

export type ConfigurationSetName = v.InferOutput<typeof ConfigurationSetNameSchema>

export const TrackingOptionsSchema = v.pipe(
  v.object({
    CustomRedirectDomain: v.intersect([
      CustomRedirectDomainSchema,
      v.pipe(v.any(), v.description('The domain to use for tracking open and click events.')),
    ]),
  }),
  v.description(
    "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
  ),
)

export type TrackingOptions = v.InferOutput<typeof TrackingOptionsSchema>

export const DeliveryOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TlsPolicy: v.intersect([
        TlsPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          ),
        ),
      ]),
      SendingPoolName: v.intersect([
        PoolNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the dedicated IP pool to associate with the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Used to associate a configuration set with a dedicated IP pool.'),
)

export type DeliveryOptions = v.InferOutput<typeof DeliveryOptionsSchema>

export const ReputationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ReputationMetricsEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          ),
        ),
      ]),
      LastFreshStart: v.intersect([
        LastFreshStartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
  ),
)

export type ReputationOptions = v.InferOutput<typeof ReputationOptionsSchema>

export const SendingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
  ),
)

export type SendingOptions = v.InferOutput<typeof SendingOptionsSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const SuppressionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SuppressedReasons: v.intersect([
        SuppressionListReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the suppression list preferences for your account.',
  ),
)

export type SuppressionOptions = v.InferOutput<typeof SuppressionOptionsSchema>

export const VdmOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DashboardOptions: v.intersect([
        DashboardOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
          ),
        ),
      ]),
      GuardianOptions: v.intersect([
        GuardianOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
  ),
)

export type VdmOptions = v.InferOutput<typeof VdmOptionsSchema>

export const GetConfigurationSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSetName: v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration set.')),
      ]),
      TrackingOptions: v.intersect([
        TrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          ),
        ),
      ]),
      DeliveryOptions: v.intersect([
        DeliveryOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          ),
        ),
      ]),
      ReputationOptions: v.intersect([
        ReputationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
          ),
        ),
      ]),
      SendingOptions: v.intersect([
        SendingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
          ),
        ),
      ]),
      SuppressionOptions: v.intersect([
        SuppressionOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the suppression list preferences for your account.',
          ),
        ),
      ]),
      VdmOptions: v.intersect([
        VdmOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the VDM preferences for your configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a configuration set.'),
)

export type GetConfigurationSetResponse = v.InferOutput<typeof GetConfigurationSetResponseSchema>

export const EventDestinationNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
  ),
)

export type EventDestinationName = v.InferOutput<typeof EventDestinationNameSchema>

export const EventDestinationSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EventDestinationNameSchema,
      v.pipe(v.any(), v.description('A name that identifies the event destination.')),
    ]),
    Enabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          ),
        ),
      ]),
    ),
    MatchingEventTypes: v.intersect([
      EventTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The types of events that Amazon SES sends to the specified event destinations.</p> <ul> <li> <p> <code>SEND</code> - The send request was successful and SES will attempt to deliver the message to the recipient’s mail server. (If account-level or global suppression is being used, SES will still count it as a send, but delivery is suppressed.)</p> </li> <li> <p> <code>REJECT</code> - SES accepted the email, but determined that it contained a virus and didn’t attempt to deliver it to the recipient’s mail server.</p> </li> <li> <p> <code>BOUNCE</code> - (<i>Hard bounce</i>) The recipient\'s mail server permanently rejected the email. (<i>Soft bounces</i> are only included when SES fails to deliver the email after retrying for a period of time.)</p> </li> <li> <p> <code>COMPLAINT</code> - The email was successfully delivered to the recipient’s mail server, but the recipient marked it as spam.</p> </li> <li> <p> <code>DELIVERY</code> - SES successfully delivered the email to the recipient\'s mail server.</p> </li> <li> <p> <code>OPEN</code> - The recipient received the message and opened it in their email client.</p> </li> <li> <p> <code>CLICK</code> - The recipient clicked one or more links in the email.</p> </li> <li> <p> <code>RENDERING_FAILURE</code> - The email wasn\'t sent because of a template rendering issue. This event type can occur when template data is missing, or when there is a mismatch between template parameters and data. (This event type only occurs when you send email using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendTemplatedEmail.html"> <code>SendTemplatedEmail</code> </a> or <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendBulkTemplatedEmail.html"> <code>SendBulkTemplatedEmail</code> </a> API operations.) </p> </li> <li> <p> <code>DELIVERY_DELAY</code> - The email couldn\'t be delivered to the recipient’s mail server because a temporary issue occurred. Delivery delays can occur, for example, when the recipient\'s inbox is full, or when the receiving email server experiences a transient issue.</p> </li> <li> <p> <code>SUBSCRIPTION</code> - The email was successfully delivered, but the recipient updated their subscription preferences by clicking on an <i>unsubscribe</i> link as part of your <a href="https://docs.aws.amazon.com/ses/latest/dg/sending-email-subscription-management.html">subscription management</a>.</p> </li> </ul>',
        ),
      ),
    ]),
    KinesisFirehoseDestination: v.optional(
      v.intersect([
        KinesisFirehoseDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
          ),
        ),
      ]),
    ),
    CloudWatchDestination: v.optional(
      v.intersect([
        CloudWatchDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          ),
        ),
      ]),
    ),
    SnsDestination: v.optional(
      v.intersect([
        SnsDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          ),
        ),
      ]),
    ),
    PinpointDestination: v.optional(
      v.intersect([
        PinpointDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'In the Amazon SES API v2, <i>events</i> include message sends, deliveries, opens, clicks, bounces, complaints and delivery delays. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  ),
)

export type EventDestination = v.InferOutput<typeof EventDestinationSchema>

export const EventDestinationsSchema = v.array(EventDestinationSchema)

export type EventDestinations = v.InferOutput<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventDestinations: v.intersect([
        EventDestinationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that includes all of the events destinations that have been configured for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an event destination for a configuration set.'),
)

export type GetConfigurationSetEventDestinationsResponse = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const EmailAddressSchema = v.string()

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const TopicPreferenceListSchema = v.array(TopicPreferenceSchema)

export type TopicPreferenceList = v.InferOutput<typeof TopicPreferenceListSchema>

export const UnsubscribeAllSchema = v.boolean()

export type UnsubscribeAll = v.InferOutput<typeof UnsubscribeAllSchema>

export const AttributesDataSchema = v.string()

export type AttributesData = v.InferOutput<typeof AttributesDataSchema>

export const GetContactResponseSchema = v.partial(
  v.object({
    ContactListName: v.intersect([
      ContactListNameSchema,
      v.pipe(v.any(), v.description('The name of the contact list to which the contact belongs.')),
    ]),
    EmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(v.any(), v.description("The contact's email address.")),
    ]),
    TopicPreferences: v.intersect([
      TopicPreferenceListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The contact's preference for being opted-in to or opted-out of a topic.&gt;",
        ),
      ),
    ]),
    TopicDefaultPreferences: v.intersect([
      TopicPreferenceListSchema,
      v.pipe(v.any(), v.description('The default topic preferences applied to the contact.')),
    ]),
    UnsubscribeAll: v.intersect([
      UnsubscribeAllSchema,
      v.pipe(
        v.any(),
        v.description(
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        ),
      ),
    ]),
    AttributesData: v.intersect([
      AttributesDataSchema,
      v.pipe(v.any(), v.description('The attribute data attached to a contact.')),
    ]),
    CreatedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A timestamp noting when the contact was created.')),
    ]),
    LastUpdatedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description("A timestamp noting the last time the contact's information was updated."),
      ),
    ]),
  }),
)

export type GetContactResponse = v.InferOutput<typeof GetContactResponseSchema>

export const TopicsSchema = v.array(TopicSchema)

export type Topics = v.InferOutput<typeof TopicsSchema>

export const GetContactListResponseSchema = v.partial(
  v.object({
    ContactListName: v.intersect([
      ContactListNameSchema,
      v.pipe(v.any(), v.description('The name of the contact list.')),
    ]),
    Topics: v.intersect([
      TopicsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        ),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of what the contact list is about.')),
    ]),
    CreatedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('A timestamp noting when the contact list was created.')),
    ]),
    LastUpdatedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A timestamp noting the last time the contact list was updated.'),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with a contact list.')),
    ]),
  }),
)

export type GetContactListResponse = v.InferOutput<typeof GetContactListResponseSchema>

export const TemplateContentSchema = v.pipe(
  v.string(),
  v.description('The content of the custom verification email template.'),
)

export type TemplateContent = v.InferOutput<typeof TemplateContentSchema>

export const SuccessRedirectionURLSchema = v.pipe(
  v.string(),
  v.description(
    'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
  ),
)

export type SuccessRedirectionURL = v.InferOutput<typeof SuccessRedirectionURLSchema>

export const FailureRedirectionURLSchema = v.pipe(
  v.string(),
  v.description(
    'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
  ),
)

export type FailureRedirectionURL = v.InferOutput<typeof FailureRedirectionURLSchema>

export const GetCustomVerificationEmailTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      TemplateName: v.intersect([
        EmailTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the custom verification email template.')),
      ]),
      FromEmailAddress: v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
      ]),
      TemplateSubject: v.intersect([
        EmailTemplateSubjectSchema,
        v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
      ]),
      TemplateContent: v.intersect([
        TemplateContentSchema,
        v.pipe(v.any(), v.description('The content of the custom verification email.')),
      ]),
      SuccessRedirectionURL: v.intersect([
        SuccessRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
      ]),
      FailureRedirectionURL: v.intersect([
        FailureRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The following elements are returned by the service.'),
)

export type GetCustomVerificationEmailTemplateResponse = v.InferOutput<
  typeof GetCustomVerificationEmailTemplateResponseSchema
>

export const IpSchema = v.pipe(v.string(), v.description('An IPv4 address.'))

export type Ip = v.InferOutput<typeof IpSchema>

export const WarmupStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'DONE']),
  v.description('The warmup status of a dedicated IP.'),
)

export type WarmupStatus = v.InferOutput<typeof WarmupStatusSchema>

export const Percentage100WrapperSchema = v.pipe(v.number(), v.integer())

export type Percentage100Wrapper = v.InferOutput<typeof Percentage100WrapperSchema>

export const DedicatedIpSchema = v.pipe(
  v.object({
    Ip: v.intersect([IpSchema, v.pipe(v.any(), v.description('An IPv4 address.'))]),
    WarmupStatus: v.intersect([
      WarmupStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
        ),
      ),
    ]),
    WarmupPercentage: v.intersect([
      Percentage100WrapperSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
        ),
      ),
    ]),
    PoolName: v.optional(
      v.intersect([
        PoolNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the dedicated IP pool that the IP address is associated with.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about a dedicated IP address that is associated with your Amazon SES account.</p> <p>To learn more about requesting dedicated IP addresses, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/dedicated-ip-case.html">Requesting and Relinquishing Dedicated IP Addresses</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  ),
)

export type DedicatedIp = v.InferOutput<typeof DedicatedIpSchema>

export const GetDedicatedIpResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIp: v.intersect([
        DedicatedIpSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains information about a dedicated IP address.'),
        ),
      ]),
    }),
  ),
  v.description('Information about a dedicated IP address.'),
)

export type GetDedicatedIpResponse = v.InferOutput<typeof GetDedicatedIpResponseSchema>

export const ScalingModeSchema = v.picklist(['STANDARD', 'MANAGED'])

export type ScalingMode = v.InferOutput<typeof ScalingModeSchema>

export const DedicatedIpPoolSchema = v.pipe(
  v.object({
    PoolName: v.intersect([
      PoolNameSchema,
      v.pipe(v.any(), v.description('The name of the dedicated IP pool.')),
    ]),
    ScalingMode: v.intersect([
      ScalingModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of the dedicated IP pool.</p> <ul> <li> <p> <code>STANDARD</code> – A dedicated IP pool where you can control which IPs are part of the pool.</p> </li> <li> <p> <code>MANAGED</code> – A dedicated IP pool where the reputation and number of IPs are automatically managed by Amazon SES.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Contains information about a dedicated IP pool.'),
)

export type DedicatedIpPool = v.InferOutput<typeof DedicatedIpPoolSchema>

export const GetDedicatedIpPoolResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIpPool: v.intersect([
        DedicatedIpPoolSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains information about a dedicated IP pool.'),
        ),
      ]),
    }),
  ),
  v.description('The following element is returned by the service.'),
)

export type GetDedicatedIpPoolResponse = v.InferOutput<typeof GetDedicatedIpPoolResponseSchema>

export const DedicatedIpListSchema = v.pipe(
  v.array(DedicatedIpSchema),
  v.description(
    'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
  ),
)

export type DedicatedIpList = v.InferOutput<typeof DedicatedIpListSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetDedicatedIpsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIps: v.intersect([
        DedicatedIpListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the dedicated IP addresses that are associated with your Amazon Web Services account.',
  ),
)

export type GetDedicatedIpsResponse = v.InferOutput<typeof GetDedicatedIpsResponseSchema>

export const DeliverabilityDashboardAccountStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'PENDING_EXPIRATION', 'DISABLED']),
  v.description(
    'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
  ),
)

export type DeliverabilityDashboardAccountStatus = v.InferOutput<
  typeof DeliverabilityDashboardAccountStatusSchema
>

export const DomainSchema = v.string()

export type Domain = v.InferOutput<typeof DomainSchema>

export const IspNameSchema = v.pipe(v.string(), v.description('The name of an email provider.'))

export type IspName = v.InferOutput<typeof IspNameSchema>

export const IspNameListSchema = v.array(IspNameSchema)

export type IspNameList = v.InferOutput<typeof IspNameListSchema>

export const InboxPlacementTrackingOptionSchema = v.pipe(
  v.partial(
    v.object({
      Global: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether inbox placement data is being tracked for the domain.'),
        ),
      ]),
      TrackedIsps: v.intersect([
        IspNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings, one for each major email provider that the inbox placement data applies to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your Amazon Web Services account. This data is available only if you enabled the Deliverability dashboard for the domain.',
  ),
)

export type InboxPlacementTrackingOption = v.InferOutput<typeof InboxPlacementTrackingOptionSchema>

export const DomainDeliverabilityTrackingOptionSchema = v.pipe(
  v.partial(
    v.object({
      Domain: v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'A verified domain that’s associated with your Amazon Web Services account and currently has an active Deliverability dashboard subscription.',
          ),
        ),
      ]),
      SubscriptionStartDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date when you enabled the Deliverability dashboard for the domain.'),
        ),
      ]),
      InboxPlacementTrackingOption: v.intersect([
        InboxPlacementTrackingOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the inbox placement data settings for the domain.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  ),
)

export type DomainDeliverabilityTrackingOption = v.InferOutput<
  typeof DomainDeliverabilityTrackingOptionSchema
>

export const DomainDeliverabilityTrackingOptionsSchema = v.pipe(
  v.array(DomainDeliverabilityTrackingOptionSchema),
  v.description(
    'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  ),
)

export type DomainDeliverabilityTrackingOptions = v.InferOutput<
  typeof DomainDeliverabilityTrackingOptionsSchema
>

export const GetDeliverabilityDashboardOptionsResponseSchema = v.pipe(
  v.object({
    DashboardEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the Deliverability dashboard is enabled. If this value is <code>true</code>, the dashboard is enabled.',
        ),
      ),
    ]),
    SubscriptionExpiryDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
          ),
        ),
      ]),
    ),
    AccountStatus: v.optional(
      v.intersect([
        DeliverabilityDashboardAccountStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
          ),
        ),
      ]),
    ),
    ActiveSubscribedDomains: v.optional(
      v.intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
          ),
        ),
      ]),
    ),
    PendingExpirationSubscribedDomains: v.optional(
      v.intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
          ),
        ),
      ]),
    ),
  }),
  v.description('An object that shows the status of the Deliverability dashboard.'),
)

export type GetDeliverabilityDashboardOptionsResponse = v.InferOutput<
  typeof GetDeliverabilityDashboardOptionsResponseSchema
>

export const ReportNameSchema = v.pipe(
  v.string(),
  v.description(
    'A name that helps you identify a report generated by the Deliverability dashboard.',
  ),
)

export type ReportName = v.InferOutput<typeof ReportNameSchema>

export const DeliverabilityTestSubjectSchema = v.pipe(
  v.string(),
  v.description(
    'The subject line for an email that you submitted in a predictive inbox placement test.',
  ),
)

export type DeliverabilityTestSubject = v.InferOutput<typeof DeliverabilityTestSubjectSchema>

export const DeliverabilityTestReportSchema = v.pipe(
  v.partial(
    v.object({
      ReportId: v.intersect([
        ReportIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique string that identifies the predictive inbox placement test.'),
        ),
      ]),
      ReportName: v.intersect([
        ReportNameSchema,
        v.pipe(
          v.any(),
          v.description('A name that helps you identify a predictive inbox placement test report.'),
        ),
      ]),
      Subject: v.intersect([
        DeliverabilityTestSubjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subject line for an email that you submitted in a predictive inbox placement test.',
          ),
        ),
      ]),
      FromEmailAddress: v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sender address that you specified for the predictive inbox placement test.',
          ),
        ),
      ]),
      CreateDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the predictive inbox placement test was created.'),
        ),
      ]),
      DeliverabilityTestStatus: v.intersect([
        DeliverabilityTestStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that contains metadata related to a predictive inbox placement test.'),
)

export type DeliverabilityTestReport = v.InferOutput<typeof DeliverabilityTestReportSchema>

export const PercentageSchema = v.pipe(
  v.number(),
  v.description('An object that contains information about inbox placement percentages.'),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const PlacementStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      InboxPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
          ),
        ),
      ]),
      SpamPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
          ),
        ),
      ]),
      MissingPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
          ),
        ),
      ]),
      SpfPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
          ),
        ),
      ]),
      DkimPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that contains inbox placement data for an email provider.'),
)

export type PlacementStatistics = v.InferOutput<typeof PlacementStatisticsSchema>

export const IspPlacementSchema = v.pipe(
  v.partial(
    v.object({
      IspName: v.intersect([
        IspNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the email provider that the inbox placement data applies to.'),
        ),
      ]),
      PlacementStatistics: v.intersect([
        PlacementStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains inbox placement metrics for a specific email provider.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  ),
)

export type IspPlacement = v.InferOutput<typeof IspPlacementSchema>

export const IspPlacementsSchema = v.array(IspPlacementSchema)

export type IspPlacements = v.InferOutput<typeof IspPlacementsSchema>

export const MessageContentSchema = v.pipe(
  v.string(),
  v.description('The body of an email message.'),
)

export type MessageContent = v.InferOutput<typeof MessageContentSchema>

export const GetDeliverabilityTestReportResponseSchema = v.pipe(
  v.object({
    DeliverabilityTestReport: v.intersect([
      DeliverabilityTestReportSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the results of the predictive inbox placement test.',
        ),
      ),
    ]),
    OverallPlacement: v.intersect([
      PlacementStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
        ),
      ),
    ]),
    IspPlacements: v.intersect([
      IspPlacementsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
        ),
      ),
    ]),
    Message: v.optional(
      v.intersect([
        MessageContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the message that you sent when you performed this predictive inbox placement test.',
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
            'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The results of the predictive inbox placement test.'),
)

export type GetDeliverabilityTestReportResponse = v.InferOutput<
  typeof GetDeliverabilityTestReportResponseSchema
>

export const CampaignIdSchema = v.string()

export type CampaignId = v.InferOutput<typeof CampaignIdSchema>

export const ImageUrlSchema = v.string()

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const SubjectSchema = v.string()

export type Subject = v.InferOutput<typeof SubjectSchema>

export const IdentitySchema = v.pipe(v.string(), v.minCodePoints(1))

export type Identity = v.InferOutput<typeof IdentitySchema>

export const IpListSchema = v.array(IpSchema)

export type IpList = v.InferOutput<typeof IpListSchema>

export const VolumeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('An object that contains information about inbox placement volume.'),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const EspSchema = v.string()

export type Esp = v.InferOutput<typeof EspSchema>

export const EspsSchema = v.array(EspSchema)

export type Esps = v.InferOutput<typeof EspsSchema>

export const DomainDeliverabilityCampaignSchema = v.pipe(
  v.partial(
    v.object({
      CampaignId: v.intersect([
        CampaignIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the campaign. The Deliverability dashboard automatically generates and assigns this identifier to a campaign.',
          ),
        ),
      ]),
      ImageUrl: v.intersect([
        ImageUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of an image that contains a snapshot of the email message that was sent.',
          ),
        ),
      ]),
      Subject: v.intersect([
        SubjectSchema,
        v.pipe(v.any(), v.description('The subject line, or title, of the email message.')),
      ]),
      FromAddress: v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description('The verified email address that the email message was sent from.'),
        ),
      ]),
      SendingIps: v.intersect([
        IpListSchema,
        v.pipe(
          v.any(),
          v.description('The IP addresses that were used to send the email message.'),
        ),
      ]),
      FirstSeenDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The first time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          ),
        ),
      ]),
      LastSeenDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The last time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          ),
        ),
      ]),
      InboxCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description('The number of email messages that were delivered to recipients’ inboxes.'),
        ),
      ]),
      SpamCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of email messages that were delivered to recipients' spam or junk mail folders.",
          ),
        ),
      ]),
      ReadRate: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          ),
        ),
      ]),
      DeleteRate: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          ),
        ),
      ]),
      ReadDeleteRate: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          ),
        ),
      ]),
      ProjectedVolume: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description('The projected number of recipients that the email message was sent to.'),
        ),
      ]),
      Esps: v.intersect([
        EspsSchema,
        v.pipe(v.any(), v.description('The major email providers who handled the email message.')),
      ]),
    }),
  ),
  v.description(
    'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  ),
)

export type DomainDeliverabilityCampaign = v.InferOutput<typeof DomainDeliverabilityCampaignSchema>

export const GetDomainDeliverabilityCampaignResponseSchema = v.pipe(
  v.object({
    DomainDeliverabilityCampaign: v.intersect([
      DomainDeliverabilityCampaignSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the deliverability data for the campaign.'),
      ),
    ]),
  }),
  v.description(
    'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for.',
  ),
)

export type GetDomainDeliverabilityCampaignResponse = v.InferOutput<
  typeof GetDomainDeliverabilityCampaignResponseSchema
>

export const VolumeStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      InboxRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description("The total number of emails that arrived in recipients' inboxes."),
        ),
      ]),
      SpamRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of emails that arrived in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
      ProjectedInbox: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
          ),
        ),
      ]),
      ProjectedSpam: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the amount of email that was delivered to recipients.',
  ),
)

export type VolumeStatistics = v.InferOutput<typeof VolumeStatisticsSchema>

export const DomainIspPlacementSchema = v.pipe(
  v.partial(
    v.object({
      IspName: v.intersect([
        IspNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the email provider that the inbox placement data applies to.'),
        ),
      ]),
      InboxRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          ),
        ),
      ]),
      SpamRawCount: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
      InboxPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          ),
        ),
      ]),
      SpamPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  ),
)

export type DomainIspPlacement = v.InferOutput<typeof DomainIspPlacementSchema>

export const DomainIspPlacementsSchema = v.array(DomainIspPlacementSchema)

export type DomainIspPlacements = v.InferOutput<typeof DomainIspPlacementsSchema>

export const OverallVolumeSchema = v.pipe(
  v.partial(
    v.object({
      VolumeStatistics: v.intersect([
        VolumeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
          ),
        ),
      ]),
      ReadRatePercent: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of emails that were sent from the domain that were read by their recipients.',
          ),
        ),
      ]),
      DomainIspPlacements: v.intersect([
        DomainIspPlacementsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains inbox and junk mail placement metrics for individual email providers.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about email that was sent from the selected domain.',
  ),
)

export type OverallVolume = v.InferOutput<typeof OverallVolumeSchema>

export const DailyVolumeSchema = v.pipe(
  v.partial(
    v.object({
      StartDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date that the DailyVolume metrics apply to, in Unix time.'),
        ),
      ]),
      VolumeStatistics: v.intersect([
        VolumeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains inbox placement metrics for a specific day in the analysis period.',
          ),
        ),
      ]),
      DomainIspPlacements: v.intersect([
        DomainIspPlacementsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information about the volume of email sent on each day of the analysis period.',
  ),
)

export type DailyVolume = v.InferOutput<typeof DailyVolumeSchema>

export const DailyVolumesSchema = v.array(DailyVolumeSchema)

export type DailyVolumes = v.InferOutput<typeof DailyVolumesSchema>

export const GetDomainStatisticsReportResponseSchema = v.pipe(
  v.object({
    OverallVolume: v.intersect([
      OverallVolumeSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
        ),
      ),
    ]),
    DailyVolumes: v.intersect([
      DailyVolumesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'An object that includes statistics that are related to the domain that you specified.',
  ),
)

export type GetDomainStatisticsReportResponse = v.InferOutput<
  typeof GetDomainStatisticsReportResponseSchema
>

export const MailFromDomainNameSchema = v.pipe(
  v.string(),
  v.description('The domain to use as a MAIL FROM domain.'),
)

export type MailFromDomainName = v.InferOutput<typeof MailFromDomainNameSchema>

export const MailFromDomainStatusSchema = v.pipe(
  v.picklist(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE']),
  v.description(
    "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
  ),
)

export type MailFromDomainStatus = v.InferOutput<typeof MailFromDomainStatusSchema>

export const BehaviorOnMxFailureSchema = v.pipe(
  v.picklist(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE']),
  v.description(
    "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  ),
)

export type BehaviorOnMxFailure = v.InferOutput<typeof BehaviorOnMxFailureSchema>

export const MailFromAttributesSchema = v.pipe(
  v.object({
    MailFromDomain: v.intersect([
      MailFromDomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
        ),
      ),
    ]),
    MailFromDomainStatus: v.intersect([
      MailFromDomainStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
        ),
      ),
    ]),
    BehaviorOnMxFailure: v.intersect([
      BehaviorOnMxFailureSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>USE_DEFAULT_VALUE</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>REJECT_MESSAGE</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        ),
      ),
    ]),
  }),
  v.description('A list of attributes that are associated with a MAIL FROM domain.'),
)

export type MailFromAttributes = v.InferOutput<typeof MailFromAttributesSchema>

export const PolicySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description(
    '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyMapSchema = v.pipe(
  v.record(v.string(), PolicySchema),
  v.description(
    'An object that contains mapping between <code>PolicyName</code> and <code>Policy</code> text.',
  ),
)

export type PolicyMap = v.InferOutput<typeof PolicyMapSchema>

export const VerificationStatusSchema = v.picklist([
  'PENDING',
  'SUCCESS',
  'FAILED',
  'TEMPORARY_FAILURE',
  'NOT_STARTED',
])

export type VerificationStatus = v.InferOutput<typeof VerificationStatusSchema>

export const GetEmailIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
          ),
        ),
      ]),
      FeedbackForwardingStatus: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
          ),
        ),
      ]),
      VerifiedForSendingStatus: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          ),
        ),
      ]),
      DkimAttributes: v.intersect([
        DkimAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the DKIM attributes for the identity.',
          ),
        ),
      ]),
      MailFromAttributes: v.intersect([
        MailFromAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the Mail-From attributes for the email identity.',
          ),
        ),
      ]),
      Policies: v.intersect([
        PolicyMapSchema,
        v.pipe(v.any(), v.description('A map of policy names to policies.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that are associated with the email identity.',
          ),
        ),
      ]),
      ConfigurationSetName: v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description('The configuration set used by default when sending from this identity.'),
        ),
      ]),
      VerificationStatus: v.intersect([
        VerificationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Details about an email identity.'),
)

export type GetEmailIdentityResponse = v.InferOutput<typeof GetEmailIdentityResponseSchema>

export const GetEmailIdentityPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policies: v.intersect([
        PolicyMapSchema,
        v.pipe(v.any(), v.description('A map of policy names to policies.')),
      ]),
    }),
  ),
  v.description('Identity policies associated with email identity.'),
)

export type GetEmailIdentityPoliciesResponse = v.InferOutput<
  typeof GetEmailIdentityPoliciesResponseSchema
>

export const EmailTemplateContentSchema = v.pipe(
  v.partial(
    v.object({
      Subject: v.intersect([
        EmailTemplateSubjectSchema,
        v.pipe(v.any(), v.description('The subject line of the email.')),
      ]),
      Text: v.intersect([
        EmailTemplateTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email body that will be visible to recipients whose email clients do not display HTML.',
          ),
        ),
      ]),
      Html: v.intersect([
        EmailTemplateHtmlSchema,
        v.pipe(v.any(), v.description('The HTML body of the email.')),
      ]),
    }),
  ),
  v.description(
    'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  ),
)

export type EmailTemplateContent = v.InferOutput<typeof EmailTemplateContentSchema>

export const GetEmailTemplateResponseSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      EmailTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the template.')),
    ]),
    TemplateContent: v.intersect([
      EmailTemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
        ),
      ),
    ]),
  }),
  v.description('The following element is returned by the service.'),
)

export type GetEmailTemplateResponse = v.InferOutput<typeof GetEmailTemplateResponseSchema>

export const ImportDestinationSchema = v.pipe(
  v.partial(
    v.object({
      SuppressionListDestination: v.intersect([
        SuppressionListDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the action of the import job towards suppression list.',
          ),
        ),
      ]),
      ContactListDestination: v.intersect([
        ContactListDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the action of the import job towards a contact list.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains details about the resource destination the import job is going to target.',
  ),
)

export type ImportDestination = v.InferOutput<typeof ImportDestinationSchema>

export const ImportDataSourceSchema = v.pipe(
  v.object({
    S3Url: v.intersect([
      S3UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
        ),
      ),
    ]),
    DataFormat: v.intersect([
      DataFormatSchema,
      v.pipe(v.any(), v.description("The data format of the import job's data source.")),
    ]),
  }),
  v.description('An object that contains details about the data source of the import job.'),
)

export type ImportDataSource = v.InferOutput<typeof ImportDataSourceSchema>

export const FailedRecordsS3UrlSchema = v.string()

export type FailedRecordsS3Url = v.InferOutput<typeof FailedRecordsS3UrlSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const FailureInfoSchema = v.pipe(
  v.partial(
    v.object({
      FailedRecordsS3Url: v.intersect([
        FailedRecordsS3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon S3 presigned URL that contains all the failed records and related information.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('A message about why the import job failed.')),
      ]),
    }),
  ),
  v.description('An object that contains the failure details about an import job.'),
)

export type FailureInfo = v.InferOutput<typeof FailureInfoSchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['CREATED', 'PROCESSING', 'COMPLETED', 'FAILED']),
  v.description('The status of the import job.'),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const ProcessedRecordsCountSchema = v.pipe(v.number(), v.integer())

export type ProcessedRecordsCount = v.InferOutput<typeof ProcessedRecordsCountSchema>

export const FailedRecordsCountSchema = v.pipe(v.number(), v.integer())

export type FailedRecordsCount = v.InferOutput<typeof FailedRecordsCountSchema>

export const GetImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('A string that represents the import job ID.')),
      ]),
      ImportDestination: v.intersect([
        ImportDestinationSchema,
        v.pipe(v.any(), v.description('The destination of the import job.')),
      ]),
      ImportDataSource: v.intersect([
        ImportDataSourceSchema,
        v.pipe(v.any(), v.description('The data source of the import job.')),
      ]),
      FailureInfo: v.intersect([
        FailureInfoSchema,
        v.pipe(v.any(), v.description('The failure details about an import job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The status of the import job.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time stamp of when the import job was created.')),
      ]),
      CompletedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time stamp of when the import job was completed.')),
      ]),
      ProcessedRecordsCount: v.intersect([
        ProcessedRecordsCountSchema,
        v.pipe(v.any(), v.description('The current number of records processed.')),
      ]),
      FailedRecordsCount: v.intersect([
        FailedRecordsCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of records that failed processing because of invalid input or other reasons.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type GetImportJobResponse = v.InferOutput<typeof GetImportJobResponseSchema>

export const OutboundMessageIdSchema = v.string()

export type OutboundMessageId = v.InferOutput<typeof OutboundMessageIdSchema>

export const FeedbackIdSchema = v.string()

export type FeedbackId = v.InferOutput<typeof FeedbackIdSchema>

export const SuppressedDestinationAttributesSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        OutboundMessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the email message that caused the email address to be added to the suppression list for your account.',
          ),
        ),
      ]),
      FeedbackId: v.intersect([
        FeedbackIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique identifier that's generated when an email address is added to the suppression list for your account.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains additional attributes that are related an email address that is on the suppression list for your account.',
  ),
)

export type SuppressedDestinationAttributes = v.InferOutput<
  typeof SuppressedDestinationAttributesSchema
>

export const SuppressedDestinationSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(
        v.any(),
        v.description('The email address that is on the suppression list for your account.'),
      ),
    ]),
    Reason: v.intersect([
      SuppressionListReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reason that the address was added to the suppression list for your account.',
        ),
      ),
    ]),
    LastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when the suppressed destination was last updated, shown in Unix time format.',
        ),
      ),
    ]),
    Attributes: v.optional(
      v.intersect([
        SuppressedDestinationAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional value that can contain additional information about the reasons that the address was added to the suppression list for your account.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that contains information about an email address that is on the suppression list for your account.',
  ),
)

export type SuppressedDestination = v.InferOutput<typeof SuppressedDestinationSchema>

export const GetSuppressedDestinationResponseSchema = v.pipe(
  v.object({
    SuppressedDestination: v.intersect([
      SuppressedDestinationSchema,
      v.pipe(
        v.any(),
        v.description('An object containing information about the suppressed email address.'),
      ),
    ]),
  }),
  v.description('Information about the suppressed email address.'),
)

export type GetSuppressedDestinationResponse = v.InferOutput<
  typeof GetSuppressedDestinationResponseSchema
>

export const ConfigurationSetNameListSchema = v.array(ConfigurationSetNameSchema)

export type ConfigurationSetNameList = v.InferOutput<typeof ConfigurationSetNameListSchema>

export const ListConfigurationSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSets: v.intersect([
        ConfigurationSetNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains all of the configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
  ),
)

export type ListConfigurationSetsResponse = v.InferOutput<
  typeof ListConfigurationSetsResponseSchema
>

export const ContactListSchema = v.pipe(
  v.partial(
    v.object({
      ContactListName: v.intersect([
        ContactListNameSchema,
        v.pipe(v.any(), v.description('The name of the contact list.')),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp noting the last time the contact list was updated.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A list that contains contacts that have subscribed to a particular topic or topics.',
  ),
)

export type ContactList = v.InferOutput<typeof ContactListSchema>

export const ListOfContactListsSchema = v.array(ContactListSchema)

export type ListOfContactLists = v.InferOutput<typeof ListOfContactListsSchema>

export const ListContactListsResponseSchema = v.partial(
  v.object({
    ContactLists: v.intersect([
      ListOfContactListsSchema,
      v.pipe(v.any(), v.description('The available contact lists.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string token indicating that there might be additional contact lists available to be listed. Copy this token to a subsequent call to <code>ListContactLists</code> with the same parameters to retrieve the next page of contact lists.',
        ),
      ),
    ]),
  }),
)

export type ListContactListsResponse = v.InferOutput<typeof ListContactListsResponseSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      EmailAddress: v.intersect([
        EmailAddressSchema,
        v.pipe(v.any(), v.description("The contact's email address.")),
      ]),
      TopicPreferences: v.intersect([
        TopicPreferenceListSchema,
        v.pipe(
          v.any(),
          v.description("The contact's preference for being opted-in to or opted-out of a topic."),
        ),
      ]),
      TopicDefaultPreferences: v.intersect([
        TopicPreferenceListSchema,
        v.pipe(v.any(), v.description('The default topic preferences applied to the contact.')),
      ]),
      UnsubscribeAll: v.intersect([
        UnsubscribeAllSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
          ),
        ),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description("A timestamp noting the last time the contact's information was updated."),
        ),
      ]),
    }),
  ),
  v.description('A contact is the end-user who is receiving the email.'),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const ListOfContactsSchema = v.array(ContactSchema)

export type ListOfContacts = v.InferOutput<typeof ListOfContactsSchema>

export const ListContactsResponseSchema = v.partial(
  v.object({
    Contacts: v.intersect([
      ListOfContactsSchema,
      v.pipe(v.any(), v.description('The contacts present in a specific contact list.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string token indicating that there might be additional contacts available to be listed. Copy this token to a subsequent call to <code>ListContacts</code> with the same parameters to retrieve the next page of contacts.',
        ),
      ),
    ]),
  }),
)

export type ListContactsResponse = v.InferOutput<typeof ListContactsResponseSchema>

export const UseDefaultIfPreferenceUnavailableSchema = v.boolean()

export type UseDefaultIfPreferenceUnavailable = v.InferOutput<
  typeof UseDefaultIfPreferenceUnavailableSchema
>

export const TopicFilterSchema = v.pipe(
  v.partial(
    v.object({
      TopicName: v.intersect([
        TopicNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of a topic on which you wish to apply the filter.'),
        ),
      ]),
      UseDefaultIfPreferenceUnavailable: v.intersect([
        UseDefaultIfPreferenceUnavailableSchema,
        v.pipe(
          v.any(),
          v.description(
            'Notes that the default subscription status should be applied to a contact because the contact has not noted their preference for subscribing to a topic.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Used for filtering by a specific topic preference.'),
)

export type TopicFilter = v.InferOutput<typeof TopicFilterSchema>

export const CustomVerificationEmailTemplateMetadataSchema = v.pipe(
  v.partial(
    v.object({
      TemplateName: v.intersect([
        EmailTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the custom verification email template.')),
      ]),
      FromEmailAddress: v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description('The email address that the custom verification email is sent from.'),
        ),
      ]),
      TemplateSubject: v.intersect([
        EmailTemplateSubjectSchema,
        v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
      ]),
      SuccessRedirectionURL: v.intersect([
        SuccessRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          ),
        ),
      ]),
      FailureRedirectionURL: v.intersect([
        FailureRedirectionURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a custom verification email template.'),
)

export type CustomVerificationEmailTemplateMetadata = v.InferOutput<
  typeof CustomVerificationEmailTemplateMetadataSchema
>

export const CustomVerificationEmailTemplatesListSchema = v.pipe(
  v.array(CustomVerificationEmailTemplateMetadataSchema),
  v.description('A list of the custom verification email templates that exist in your account.'),
)

export type CustomVerificationEmailTemplatesList = v.InferOutput<
  typeof CustomVerificationEmailTemplatesListSchema
>

export const ListCustomVerificationEmailTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomVerificationEmailTemplates: v.intersect([
        CustomVerificationEmailTemplatesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the custom verification email templates that exist in your account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListCustomVerificationEmailTemplates</code> to retrieve the next 50 custom verification email templates.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The following elements are returned by the service.'),
)

export type ListCustomVerificationEmailTemplatesResponse = v.InferOutput<
  typeof ListCustomVerificationEmailTemplatesResponseSchema
>

export const ListOfDedicatedIpPoolsSchema = v.pipe(
  v.array(PoolNameSchema),
  v.description(
    'A list of dedicated IP pools that are associated with your Amazon Web Services account.',
  ),
)

export type ListOfDedicatedIpPools = v.InferOutput<typeof ListOfDedicatedIpPoolsSchema>

export const ListDedicatedIpPoolsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DedicatedIpPools: v.intersect([
        ListOfDedicatedIpPoolsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of all of the dedicated IP pools that are associated with your Amazon Web Services account in the current Region.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of dedicated IP pools.'),
)

export type ListDedicatedIpPoolsResponse = v.InferOutput<typeof ListDedicatedIpPoolsResponseSchema>

export const DeliverabilityTestReportsSchema = v.array(DeliverabilityTestReportSchema)

export type DeliverabilityTestReports = v.InferOutput<typeof DeliverabilityTestReportsSchema>

export const ListDeliverabilityTestReportsResponseSchema = v.pipe(
  v.object({
    DeliverabilityTestReports: v.intersect([
      DeliverabilityTestReportsSchema,
      v.pipe(
        v.any(),
        v.description(
          "An object that contains a lists of predictive inbox placement tests that you've performed.",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  ),
)

export type ListDeliverabilityTestReportsResponse = v.InferOutput<
  typeof ListDeliverabilityTestReportsResponseSchema
>

export const DomainDeliverabilityCampaignListSchema = v.pipe(
  v.array(DomainDeliverabilityCampaignSchema),
  v.description('<p/>'),
)

export type DomainDeliverabilityCampaignList = v.InferOutput<
  typeof DomainDeliverabilityCampaignListSchema
>

export const ListDomainDeliverabilityCampaignsResponseSchema = v.pipe(
  v.object({
    DomainDeliverabilityCampaigns: v.intersect([
      DomainDeliverabilityCampaignListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain.',
  ),
)

export type ListDomainDeliverabilityCampaignsResponse = v.InferOutput<
  typeof ListDomainDeliverabilityCampaignsResponseSchema
>

export const IdentityInfoSchema = v.pipe(
  v.partial(
    v.object({
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email identity type. Note: the <code>MANAGED_DOMAIN</code> type is not supported for email identity types.',
          ),
        ),
      ]),
      IdentityName: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The address or domain of the identity.')),
      ]),
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether or not you can send email from the identity.</p> <p>An <i>identity</i> is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon SES to send email from that identity.</p>',
          ),
        ),
      ]),
      VerificationStatus: v.intersect([
        VerificationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an email identity.'),
)

export type IdentityInfo = v.InferOutput<typeof IdentityInfoSchema>

export const IdentityInfoListSchema = v.array(IdentityInfoSchema)

export type IdentityInfoList = v.InferOutput<typeof IdentityInfoListSchema>

export const ListEmailIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      EmailIdentities: v.intersect([
        IdentityInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that includes all of the email identities associated with your Amazon Web Services account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A list of all of the identities that you've attempted to verify, regardless of whether or not those identities were successfully verified.",
  ),
)

export type ListEmailIdentitiesResponse = v.InferOutput<typeof ListEmailIdentitiesResponseSchema>

export const EmailTemplateMetadataSchema = v.pipe(
  v.partial(
    v.object({
      TemplateName: v.intersect([
        EmailTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the template.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time and date the template was created.')),
      ]),
    }),
  ),
  v.description('Contains information about an email template.'),
)

export type EmailTemplateMetadata = v.InferOutput<typeof EmailTemplateMetadataSchema>

export const EmailTemplateMetadataListSchema = v.pipe(
  v.array(EmailTemplateMetadataSchema),
  v.description('A list of the EmailTemplateMetadata object.'),
)

export type EmailTemplateMetadataList = v.InferOutput<typeof EmailTemplateMetadataListSchema>

export const ListEmailTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      TemplatesMetadata: v.intersect([
        EmailTemplateMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent <code>ListEmailTemplates</code> call to retrieve the next 10 email templates.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The following elements are returned by the service.'),
)

export type ListEmailTemplatesResponse = v.InferOutput<typeof ListEmailTemplatesResponseSchema>

export const ImportJobSummarySchema = v.pipe(
  v.partial(
    v.object({
      JobId: JobIdSchema,
      ImportDestination: ImportDestinationSchema,
      JobStatus: JobStatusSchema,
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the import job was created.')),
      ]),
      ProcessedRecordsCount: v.intersect([
        ProcessedRecordsCountSchema,
        v.pipe(v.any(), v.description('The current number of records processed.')),
      ]),
      FailedRecordsCount: v.intersect([
        FailedRecordsCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of records that failed processing because of invalid input or other reasons.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A summary of the import job.'),
)

export type ImportJobSummary = v.InferOutput<typeof ImportJobSummarySchema>

export const ImportJobSummaryListSchema = v.pipe(
  v.array(ImportJobSummarySchema),
  v.description('A list of the import job summaries.'),
)

export type ImportJobSummaryList = v.InferOutput<typeof ImportJobSummaryListSchema>

export const ListImportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ImportJobs: v.intersect([
        ImportJobSummaryListSchema,
        v.pipe(v.any(), v.description('A list of the import job summaries.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string token indicating that there might be additional import jobs available to be listed. Copy this token to a subsequent call to <code>ListImportJobs</code> with the same parameters to retrieve the next page of import jobs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type ListImportJobsResponse = v.InferOutput<typeof ListImportJobsResponseSchema>

export const RecommendationTypeSchema = v.picklist(['DKIM', 'DMARC', 'SPF', 'BIMI'])

export type RecommendationType = v.InferOutput<typeof RecommendationTypeSchema>

export const RecommendationDescriptionSchema = v.string()

export type RecommendationDescription = v.InferOutput<typeof RecommendationDescriptionSchema>

export const RecommendationStatusSchema = v.picklist(['OPEN', 'FIXED'])

export type RecommendationStatus = v.InferOutput<typeof RecommendationStatusSchema>

export const RecommendationImpactSchema = v.picklist(['LOW', 'HIGH'])

export type RecommendationImpact = v.InferOutput<typeof RecommendationImpactSchema>

export const RecommendationSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
          ),
        ),
      ]),
      Type: v.intersect([
        RecommendationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        RecommendationDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendation description / disambiguator - e.g. <code>DKIM1</code> and <code>DKIM2</code> are different recommendations about your DKIM setup.',
          ),
        ),
      ]),
      Status: v.intersect([
        RecommendationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The first time this issue was encountered and the recommendation was generated.',
          ),
        ),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the recommendation was updated.')),
      ]),
      Impact: v.intersect([
        RecommendationImpactSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A recommendation generated for your account.'),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const RecommendationsListSchema = v.array(RecommendationSchema)

export type RecommendationsList = v.InferOutput<typeof RecommendationsListSchema>

export const ListRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Recommendations: v.intersect([
        RecommendationsListSchema,
        v.pipe(v.any(), v.description('The recommendations applicable to your account.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string token indicating that there might be additional recommendations available to be listed. Use the token provided in the <code>ListRecommendationsResponse</code> to use in the subsequent call to <code>ListRecommendations</code> with the same parameters to retrieve the next page of recommendations.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to your request to retrieve the list of recommendations for your account.',
  ),
)

export type ListRecommendationsResponse = v.InferOutput<typeof ListRecommendationsResponseSchema>

export const ListRecommendationFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type ListRecommendationFilterValue = v.InferOutput<
  typeof ListRecommendationFilterValueSchema
>

export const SuppressedDestinationSummarySchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(
        v.any(),
        v.description("The email address that's on the suppression list for your account."),
      ),
    ]),
    Reason: v.intersect([
      SuppressionListReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reason that the address was added to the suppression list for your account.',
        ),
      ),
    ]),
    LastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when the suppressed destination was last updated, shown in Unix time format.',
        ),
      ),
    ]),
  }),
  v.description('A summary that describes the suppressed email address.'),
)

export type SuppressedDestinationSummary = v.InferOutput<typeof SuppressedDestinationSummarySchema>

export const SuppressedDestinationSummariesSchema = v.array(SuppressedDestinationSummarySchema)

export type SuppressedDestinationSummaries = v.InferOutput<
  typeof SuppressedDestinationSummariesSchema
>

export const ListSuppressedDestinationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SuppressedDestinationSummaries: v.intersect([
        SuppressedDestinationSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of summaries, each containing a summary for a suppressed email destination.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates that there are additional email addresses on the suppression list for your account. To view additional suppressed addresses, issue another request to <code>ListSuppressedDestinations</code>, and pass this token in the <code>NextToken</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of suppressed email addresses.'),
)

export type ListSuppressedDestinationsResponse = v.InferOutput<
  typeof ListSuppressedDestinationsResponseSchema
>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ListTagsForResourceResponseSchema = v.object({
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
      ),
    ),
  ]),
})

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutAccountDedicatedIpWarmupAttributesResponse = v.InferOutput<
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema
>

export const PutAccountDetailsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutAccountDetailsResponse = v.InferOutput<typeof PutAccountDetailsResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const PutAccountSendingAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutAccountSendingAttributesResponse = v.InferOutput<
  typeof PutAccountSendingAttributesResponseSchema
>

export const PutAccountSuppressionAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutAccountSuppressionAttributesResponse = v.InferOutput<
  typeof PutAccountSuppressionAttributesResponseSchema
>

export const PutAccountVdmAttributesResponseSchema = v.partial(v.object({}))

export type PutAccountVdmAttributesResponse = v.InferOutput<
  typeof PutAccountVdmAttributesResponseSchema
>

export const PutConfigurationSetDeliveryOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetDeliveryOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetDeliveryOptionsResponseSchema
>

export const PutConfigurationSetReputationOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetReputationOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetReputationOptionsResponseSchema
>

export const PutConfigurationSetSendingOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetSendingOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetSendingOptionsResponseSchema
>

export const PutConfigurationSetSuppressionOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetSuppressionOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetSuppressionOptionsResponseSchema
>

export const PutConfigurationSetTrackingOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetTrackingOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetTrackingOptionsResponseSchema
>

export const PutConfigurationSetVdmOptionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutConfigurationSetVdmOptionsResponse = v.InferOutput<
  typeof PutConfigurationSetVdmOptionsResponseSchema
>

export const PutDedicatedIpInPoolResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutDedicatedIpInPoolResponse = v.InferOutput<typeof PutDedicatedIpInPoolResponseSchema>

export const PutDedicatedIpPoolScalingAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
  v.metadata({ examples: [{}] }),
)

export type PutDedicatedIpPoolScalingAttributesResponse = v.InferOutput<
  typeof PutDedicatedIpPoolScalingAttributesResponseSchema
>

export const PutDedicatedIpWarmupAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutDedicatedIpWarmupAttributesResponse = v.InferOutput<
  typeof PutDedicatedIpWarmupAttributesResponseSchema
>

export const PutDeliverabilityDashboardOptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A response that indicates whether the Deliverability dashboard is enabled.'),
)

export type PutDeliverabilityDashboardOptionResponse = v.InferOutput<
  typeof PutDeliverabilityDashboardOptionResponseSchema
>

export const PutEmailIdentityConfigurationSetAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type PutEmailIdentityConfigurationSetAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityConfigurationSetAttributesResponseSchema
>

export const PutEmailIdentityDkimAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutEmailIdentityDkimAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityDkimAttributesResponseSchema
>

export const PutEmailIdentityDkimSigningAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DkimStatus: v.intersect([
        DkimStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The DKIM authentication status of the identity. Amazon SES determines the authentication status by searching for specific records in the DNS configuration for your domain. If you used <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain.</p> <p>If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that's paired with the private key that you specified in the process of creating the identity.</p> <p>The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
          ),
        ),
      ]),
      DkimTokens: v.intersect([
        DnsTokenListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector that\'s associated with your public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>If the action is successful, the service sends back an HTTP 200 response.</p> <p>The following data is returned in JSON format by the service.</p>',
  ),
)

export type PutEmailIdentityDkimSigningAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityDkimSigningAttributesResponseSchema
>

export const PutEmailIdentityFeedbackAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutEmailIdentityFeedbackAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityFeedbackAttributesResponseSchema
>

export const PutEmailIdentityMailFromAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutEmailIdentityMailFromAttributesResponse = v.InferOutput<
  typeof PutEmailIdentityMailFromAttributesResponseSchema
>

export const PutSuppressedDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type PutSuppressedDestinationResponse = v.InferOutput<
  typeof PutSuppressedDestinationResponseSchema
>

export const BulkEmailStatusSchema = v.picklist([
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
])

export type BulkEmailStatus = v.InferOutput<typeof BulkEmailStatusSchema>

export const BulkEmailEntryResultSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        BulkEmailStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p>SUCCESS: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p>MESSAGE_REJECTED: The message was rejected because it contained a virus.</p> </li> <li> <p>MAIL_FROM_DOMAIN_NOT_VERIFIED: The sender\'s email address or domain was not verified.</p> </li> <li> <p>CONFIGURATION_SET_DOES_NOT_EXIST: The configuration set you specified does not exist.</p> </li> <li> <p>TEMPLATE_DOES_NOT_EXIST: The template you specified does not exist.</p> </li> <li> <p>ACCOUNT_SUSPENDED: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p>ACCOUNT_THROTTLED: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p>ACCOUNT_DAILY_QUOTA_EXCEEDED: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p>INVALID_SENDING_POOL_NAME: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p>ACCOUNT_SENDING_PAUSED: Email sending for the Amazon SES account was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateAccountSendingEnabled.html">UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p>CONFIGURATION_SET_SENDING_PAUSED: Email sending for this configuration set was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateConfigurationSetSendingEnabled.html">UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p>INVALID_PARAMETER_VALUE: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p>TRANSIENT_FAILURE: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p>FAILED: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>',
          ),
        ),
      ]),
      Error: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
          ),
        ),
      ]),
      MessageId: v.intersect([
        OutboundMessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of the <code>SendBulkEmail</code> operation of each specified <code>BulkEmailEntry</code>.',
  ),
)

export type BulkEmailEntryResult = v.InferOutput<typeof BulkEmailEntryResultSchema>

export const BulkEmailEntryResultListSchema = v.pipe(
  v.array(BulkEmailEntryResultSchema),
  v.description('A list of <code>BulkMailEntry</code> objects.'),
)

export type BulkEmailEntryResultList = v.InferOutput<typeof BulkEmailEntryResultListSchema>

export const SendBulkEmailResponseSchema = v.pipe(
  v.object({
    BulkEmailEntryResults: v.intersect([
      BulkEmailEntryResultListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One object per intended recipient. Check each response object and retry any messages with a failure status.',
        ),
      ),
    ]),
  }),
  v.description('The following data is returned in JSON format by the service.'),
)

export type SendBulkEmailResponse = v.InferOutput<typeof SendBulkEmailResponseSchema>

export const MessageTagNameSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  ),
)

export type MessageTagName = v.InferOutput<typeof MessageTagNameSchema>

export const MessageTagValueSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  ),
)

export type MessageTagValue = v.InferOutput<typeof MessageTagValueSchema>

export const MessageTagSchema = v.pipe(
  v.object({
    Name: v.intersect([
      MessageTagNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
    Value: v.intersect([
      MessageTagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  ),
)

export type MessageTag = v.InferOutput<typeof MessageTagSchema>

export const EmailAddressListSchema = v.array(EmailAddressSchema)

export type EmailAddressList = v.InferOutput<typeof EmailAddressListSchema>

export const DestinationSchema = v.pipe(
  v.partial(
    v.object({
      ToAddresses: v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains the email addresses of the "To" recipients for the email.',
          ),
        ),
      ]),
      CcAddresses: v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
          ),
        ),
      ]),
      BccAddresses: v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  ),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const MessageTagListSchema = v.pipe(
  v.array(MessageTagSchema),
  v.description('A list of message tags.'),
)

export type MessageTagList = v.InferOutput<typeof MessageTagListSchema>

export const ReplacementTemplateSchema = v.pipe(
  v.partial(
    v.object({
      ReplacementTemplateData: v.intersect([
        EmailTemplateDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object which contains <code>ReplacementTemplateData</code> to be used for a specific <code>BulkEmailEntry</code>.',
  ),
)

export type ReplacementTemplate = v.InferOutput<typeof ReplacementTemplateSchema>

export const ReplacementEmailContentSchema = v.pipe(
  v.partial(
    v.object({
      ReplacementTemplate: v.intersect([
        ReplacementTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ReplacementTemplate</code> associated with <code>ReplacementEmailContent</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>ReplaceEmailContent</code> object to be used for a specific <code>BulkEmailEntry</code>. The <code>ReplacementTemplate</code> can be specified within this object.',
  ),
)

export type ReplacementEmailContent = v.InferOutput<typeof ReplacementEmailContentSchema>

export const BulkEmailEntrySchema = v.object({
  Destination: v.intersect([
    DestinationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the local part of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the domain part of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      ),
    ),
  ]),
  ReplacementTags: v.optional(
    v.intersect([
      MessageTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendBulkTemplatedEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        ),
      ),
    ]),
  ),
  ReplacementEmailContent: v.optional(
    v.intersect([
      ReplacementEmailContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ReplacementEmailContent</code> associated with a <code>BulkEmailEntry</code>.',
        ),
      ),
    ]),
  ),
})

export type BulkEmailEntry = v.InferOutput<typeof BulkEmailEntrySchema>

export const SendCustomVerificationEmailResponseSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        OutboundMessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The following element is returned by the service.'),
)

export type SendCustomVerificationEmailResponse = v.InferOutput<
  typeof SendCustomVerificationEmailResponseSchema
>

export const SendEmailResponseSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        OutboundMessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique identifier for the message that is generated when the message is accepted.</p> <note> <p>It's possible for Amazon SES to accept a message without sending it. This can happen when the message that you're trying to send has an attachment contains a virus, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description('A unique message ID that you receive when an email is accepted for sending.'),
)

export type SendEmailResponse = v.InferOutput<typeof SendEmailResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const RenderedEmailTemplateSchema = v.pipe(
  v.string(),
  v.description(
    'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
  ),
)

export type RenderedEmailTemplate = v.InferOutput<typeof RenderedEmailTemplateSchema>

export const TestRenderEmailTemplateResponseSchema = v.pipe(
  v.object({
    RenderedTemplate: v.intersect([
      RenderedEmailTemplateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The complete MIME message rendered by applying the data in the <code>TemplateData</code> parameter to the template specified in the TemplateName parameter.',
        ),
      ),
    ]),
  }),
  v.description('The following element is returned by the service.'),
)

export type TestRenderEmailTemplateResponse = v.InferOutput<
  typeof TestRenderEmailTemplateResponseSchema
>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type UpdateConfigurationSetEventDestinationResponse = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const UpdateContactResponseSchema = v.partial(v.object({}))

export type UpdateContactResponse = v.InferOutput<typeof UpdateContactResponseSchema>

export const UpdateContactListResponseSchema = v.partial(v.object({}))

export type UpdateContactListResponse = v.InferOutput<typeof UpdateContactListResponseSchema>

export const UpdateCustomVerificationEmailTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type UpdateCustomVerificationEmailTemplateResponse = v.InferOutput<
  typeof UpdateCustomVerificationEmailTemplateResponseSchema
>

export const UpdateEmailIdentityPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  ),
)

export type UpdateEmailIdentityPolicyResponse = v.InferOutput<
  typeof UpdateEmailIdentityPolicyResponseSchema
>

export const UpdateEmailTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type UpdateEmailTemplateResponse = v.InferOutput<typeof UpdateEmailTemplateResponseSchema>

export const BatchGetMetricDataQueriesSchema = v.pipe(
  v.array(BatchGetMetricDataQuerySchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchGetMetricDataQueries = v.InferOutput<typeof BatchGetMetricDataQueriesSchema>

export const BatchGetMetricDataRequestSchema = v.pipe(
  v.object({
    Queries: v.intersect([
      BatchGetMetricDataQueriesSchema,
      v.pipe(v.any(), v.description('A list of queries for metrics to be retrieved.')),
    ]),
  }),
  v.description('Represents a request to retrieve a batch of metric data.'),
)

export type BatchGetMetricDataRequest = v.InferOutput<typeof BatchGetMetricDataRequestSchema>

export const BlacklistItemNamesSchema = v.array(BlacklistItemNameSchema)

export type BlacklistItemNames = v.InferOutput<typeof BlacklistItemNamesSchema>

export const BulkEmailContentSchema = v.pipe(
  v.partial(
    v.object({
      Template: v.intersect([
        TemplateSchema,
        v.pipe(v.any(), v.description('The template to use for the bulk email message.')),
      ]),
    }),
  ),
  v.description(
    'An object that contains the body of the message. You can specify a template message.',
  ),
)

export type BulkEmailContent = v.InferOutput<typeof BulkEmailContentSchema>

export const BulkEmailEntryListSchema = v.pipe(
  v.array(BulkEmailEntrySchema),
  v.description('A list of <code>BulkEmailEntry</code> objects.'),
)

export type BulkEmailEntryList = v.InferOutput<typeof BulkEmailEntryListSchema>

export const EventDestinationDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          ),
        ),
      ]),
      MatchingEventTypes: v.intersect([
        EventTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
          ),
        ),
      ]),
      KinesisFirehoseDestination: v.intersect([
        KinesisFirehoseDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
          ),
        ),
      ]),
      CloudWatchDestination: v.intersect([
        CloudWatchDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          ),
        ),
      ]),
      SnsDestination: v.intersect([
        SnsDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          ),
        ),
      ]),
      PinpointDestination: v.intersect([
        PinpointDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  ),
)

export type EventDestinationDefinition = v.InferOutput<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.object({
    EventDestinationName: v.intersect([
      EventDestinationNameSchema,
      v.pipe(
        v.any(),
        v.description('A name that identifies the event destination within the configuration set.'),
      ),
    ]),
    EventDestination: v.intersect([
      EventDestinationDefinitionSchema,
      v.pipe(v.any(), v.description('An object that defines the event destination.')),
    ]),
  }),
  v.description('A request to add an event destination to a configuration set.'),
)

export type CreateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = v.pipe(
  v.object({
    ConfigurationSetName: v.intersect([
      ConfigurationSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration set. The name can contain up to 64 alphanumeric characters, including letters, numbers, hyphens (-) and underscores (_) only.',
        ),
      ),
    ]),
    TrackingOptions: v.optional(
      v.intersect([
        TrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          ),
        ),
      ]),
    ),
    DeliveryOptions: v.optional(
      v.intersect([
        DeliveryOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          ),
        ),
      ]),
    ),
    ReputationOptions: v.optional(
      v.intersect([
        ReputationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
          ),
        ),
      ]),
    ),
    SendingOptions: v.optional(
      v.intersect([
        SendingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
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
            'An array of objects that define the tags (keys and values) to associate with the configuration set.',
          ),
        ),
      ]),
    ),
    SuppressionOptions: v.optional(SuppressionOptionsSchema),
    VdmOptions: v.optional(
      v.intersect([
        VdmOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the VDM options for emails that you send using the configuration set.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to create a configuration set.'),
)

export type CreateConfigurationSetRequest = v.InferOutput<
  typeof CreateConfigurationSetRequestSchema
>

export const CreateContactListRequestSchema = v.object({
  ContactListName: v.intersect([
    ContactListNameSchema,
    v.pipe(v.any(), v.description('The name of the contact list.')),
  ]),
  Topics: v.optional(
    v.intersect([
      TopicsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of what the contact list is about.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with a contact list.')),
    ]),
  ),
})

export type CreateContactListRequest = v.InferOutput<typeof CreateContactListRequestSchema>

export const CreateContactRequestSchema = v.object({
  EmailAddress: v.intersect([
    EmailAddressSchema,
    v.pipe(v.any(), v.description("The contact's email address.")),
  ]),
  TopicPreferences: v.optional(
    v.intersect([
      TopicPreferenceListSchema,
      v.pipe(
        v.any(),
        v.description("The contact's preferences for being opted-in to or opted-out of topics."),
      ),
    ]),
  ),
  UnsubscribeAll: v.optional(
    v.intersect([
      UnsubscribeAllSchema,
      v.pipe(
        v.any(),
        v.description(
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        ),
      ),
    ]),
  ),
  AttributesData: v.optional(
    v.intersect([
      AttributesDataSchema,
      v.pipe(v.any(), v.description('The attribute data attached to a contact.')),
    ]),
  ),
})

export type CreateContactRequest = v.InferOutput<typeof CreateContactRequestSchema>

export const CreateCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      EmailTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the custom verification email template.')),
    ]),
    FromEmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(
        v.any(),
        v.description('The email address that the custom verification email is sent from.'),
      ),
    ]),
    TemplateSubject: v.intersect([
      EmailTemplateSubjectSchema,
      v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
    ]),
    TemplateContent: v.intersect([
      TemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
        ),
      ),
    ]),
    SuccessRedirectionURL: v.intersect([
      SuccessRedirectionURLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        ),
      ),
    ]),
    FailureRedirectionURL: v.intersect([
      FailureRedirectionURLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to create a custom verification email template.'),
)

export type CreateCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof CreateCustomVerificationEmailTemplateRequestSchema
>

export const CreateDedicatedIpPoolRequestSchema = v.pipe(
  v.object({
    PoolName: v.intersect([
      PoolNameSchema,
      v.pipe(v.any(), v.description('The name of the dedicated IP pool.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the tags (keys and values) that you want to associate with the pool.',
          ),
        ),
      ]),
    ),
    ScalingMode: v.optional(
      v.intersect([ScalingModeSchema, v.pipe(v.any(), v.description('The type of scaling mode.'))]),
    ),
  }),
  v.description('A request to create a new dedicated IP pool.'),
)

export type CreateDedicatedIpPoolRequest = v.InferOutput<typeof CreateDedicatedIpPoolRequestSchema>

export const EmailContentSchema = v.pipe(
  v.partial(
    v.object({
      Simple: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The simple email message. The message consists of a subject and a message body.',
          ),
        ),
      ]),
      Raw: v.intersect([
        RawMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      Template: v.intersect([
        TemplateSchema,
        v.pipe(v.any(), v.description('The template to use for the email message.')),
      ]),
    }),
  ),
  v.description(
    'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  ),
)

export type EmailContent = v.InferOutput<typeof EmailContentSchema>

export const CreateDeliverabilityTestReportRequestSchema = v.pipe(
  v.object({
    ReportName: v.optional(
      v.intersect([
        ReportNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
          ),
        ),
      ]),
    ),
    FromEmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address that the predictive inbox placement test email was sent from.',
        ),
      ),
    ]),
    Content: v.intersect([
      EmailContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. We send that message to special email addresses spread across several major email providers around the world. The test takes about 24 hours to complete. When the test is complete, you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  ),
)

export type CreateDeliverabilityTestReportRequest = v.InferOutput<
  typeof CreateDeliverabilityTestReportRequestSchema
>

export const PolicyNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description(
    '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
  ),
)

export type PolicyName = v.InferOutput<typeof PolicyNameSchema>

export const CreateEmailIdentityPolicyRequestSchema = v.pipe(
  v.object({
    Policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateEmailIdentityPolicyRequest = v.InferOutput<
  typeof CreateEmailIdentityPolicyRequestSchema
>

export const DkimSigningAttributesSchema = v.pipe(
  v.partial(
    v.object({
      DomainSigningSelector: v.intersect([
        SelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
          ),
        ),
      ]),
      DomainSigningPrivateKey: v.intersect([
        PrivateKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
          ),
        ),
      ]),
      NextSigningKeyLength: v.intersect([
        DkimSigningKeyLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
  ),
)

export type DkimSigningAttributes = v.InferOutput<typeof DkimSigningAttributesSchema>

export const CreateEmailIdentityRequestSchema = v.pipe(
  v.object({
    EmailIdentity: v.intersect([
      IdentitySchema,
      v.pipe(v.any(), v.description('The email address or domain to verify.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that define the tags (keys and values) to associate with the email identity.',
          ),
        ),
      ]),
    ),
    DkimSigningAttributes: v.optional(
      v.intersect([
        DkimSigningAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If your request includes this object, Amazon SES configures the identity to use Bring Your Own DKIM (BYODKIM) for DKIM authentication purposes, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> <p>You can only specify this object if the email identity is a domain, as opposed to an address.</p>',
          ),
        ),
      ]),
    ),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration set to use by default when sending from this identity. Note that any configuration set defined in the email sending request takes precedence. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A request to begin the verification process for an email identity (an email address or domain).',
  ),
)

export type CreateEmailIdentityRequest = v.InferOutput<typeof CreateEmailIdentityRequestSchema>

export const CreateEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateName: v.intersect([
      EmailTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the template.')),
    ]),
    TemplateContent: v.intersect([
      EmailTemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type CreateEmailTemplateRequest = v.InferOutput<typeof CreateEmailTemplateRequestSchema>

export const CreateImportJobRequestSchema = v.pipe(
  v.object({
    ImportDestination: v.intersect([
      ImportDestinationSchema,
      v.pipe(v.any(), v.description('The destination for the import job.')),
    ]),
    ImportDataSource: v.intersect([
      ImportDataSourceSchema,
      v.pipe(v.any(), v.description('The data source for the import job.')),
    ]),
  }),
  v.description(
    'Represents a request to create an import job from a data source for a data destination.',
  ),
)

export type CreateImportJobRequest = v.InferOutput<typeof CreateImportJobRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete an event destination from a configuration set.'),
)

export type DeleteConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a configuration set.'),
)

export type DeleteConfigurationSetRequest = v.InferOutput<
  typeof DeleteConfigurationSetRequestSchema
>

export const DeleteContactListRequestSchema = v.partial(v.object({}))

export type DeleteContactListRequest = v.InferOutput<typeof DeleteContactListRequestSchema>

export const DeleteContactRequestSchema = v.partial(v.object({}))

export type DeleteContactRequest = v.InferOutput<typeof DeleteContactRequestSchema>

export const DeleteCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents a request to delete an existing custom verification email template.'),
)

export type DeleteCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof DeleteCustomVerificationEmailTemplateRequestSchema
>

export const DeleteDedicatedIpPoolRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a dedicated IP pool.'),
)

export type DeleteDedicatedIpPoolRequest = v.InferOutput<typeof DeleteDedicatedIpPoolRequestSchema>

export const DeleteEmailIdentityPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteEmailIdentityPolicyRequest = v.InferOutput<
  typeof DeleteEmailIdentityPolicyRequestSchema
>

export const DeleteEmailIdentityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to delete an existing email identity. When you delete an identity, you lose the ability to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  ),
)

export type DeleteEmailIdentityRequest = v.InferOutput<typeof DeleteEmailIdentityRequestSchema>

export const DeleteEmailTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type DeleteEmailTemplateRequest = v.InferOutput<typeof DeleteEmailTemplateRequestSchema>

export const DeleteSuppressedDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to remove an email address from the suppression list for your account.'),
)

export type DeleteSuppressedDestinationRequest = v.InferOutput<
  typeof DeleteSuppressedDestinationRequestSchema
>

export const EnabledWrapperSchema = v.boolean()

export type EnabledWrapper = v.InferOutput<typeof EnabledWrapperSchema>

export const GetAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to obtain information about the email-sending capabilities of your Amazon SES account.',
  ),
)

export type GetAccountRequest = v.InferOutput<typeof GetAccountRequestSchema>

export const GetBlacklistReportsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  ),
)

export type GetBlacklistReportsRequest = v.InferOutput<typeof GetBlacklistReportsRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to obtain information about the event destinations for a configuration set.',
  ),
)

export type GetConfigurationSetEventDestinationsRequest = v.InferOutput<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const GetConfigurationSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain information about a configuration set.'),
)

export type GetConfigurationSetRequest = v.InferOutput<typeof GetConfigurationSetRequestSchema>

export const GetContactListRequestSchema = v.partial(v.object({}))

export type GetContactListRequest = v.InferOutput<typeof GetContactListRequestSchema>

export const GetContactRequestSchema = v.partial(v.object({}))

export type GetContactRequest = v.InferOutput<typeof GetContactRequestSchema>

export const GetCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents a request to retrieve an existing custom verification email template.'),
)

export type GetCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof GetCustomVerificationEmailTemplateRequestSchema
>

export const GetDedicatedIpPoolRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain more information about a dedicated IP pool.'),
)

export type GetDedicatedIpPoolRequest = v.InferOutput<typeof GetDedicatedIpPoolRequestSchema>

export const GetDedicatedIpRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain more information about a dedicated IP address.'),
)

export type GetDedicatedIpRequest = v.InferOutput<typeof GetDedicatedIpRequestSchema>

export const MaxItemsSchema = v.pipe(v.number(), v.integer())

export type MaxItems = v.InferOutput<typeof MaxItemsSchema>

export const GetDedicatedIpsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain more information about dedicated IP pools.'),
)

export type GetDedicatedIpsRequest = v.InferOutput<typeof GetDedicatedIpsRequestSchema>

export const GetDeliverabilityDashboardOptionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Web Services account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for your domains. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  ),
)

export type GetDeliverabilityDashboardOptionsRequest = v.InferOutput<
  typeof GetDeliverabilityDashboardOptionsRequestSchema
>

export const GetDeliverabilityTestReportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to retrieve the results of a predictive inbox placement test.'),
)

export type GetDeliverabilityTestReportRequest = v.InferOutput<
  typeof GetDeliverabilityTestReportRequestSchema
>

export const GetDomainDeliverabilityCampaignRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  ),
)

export type GetDomainDeliverabilityCampaignRequest = v.InferOutput<
  typeof GetDomainDeliverabilityCampaignRequestSchema
>

export const GetDomainStatisticsReportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain deliverability metrics for a domain.'),
)

export type GetDomainStatisticsReportRequest = v.InferOutput<
  typeof GetDomainStatisticsReportRequestSchema
>

export const GetEmailIdentityPoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to return the policies of an email identity.'),
)

export type GetEmailIdentityPoliciesRequest = v.InferOutput<
  typeof GetEmailIdentityPoliciesRequestSchema
>

export const GetEmailIdentityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to return details about an email identity.'),
)

export type GetEmailIdentityRequest = v.InferOutput<typeof GetEmailIdentityRequestSchema>

export const GetEmailTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request to display the template object (which includes the subject line, HTML part and text part) for the template you specify.',
  ),
)

export type GetEmailTemplateRequest = v.InferOutput<typeof GetEmailTemplateRequestSchema>

export const GetImportJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request for information about an import job using the import job ID.',
  ),
)

export type GetImportJobRequest = v.InferOutput<typeof GetImportJobRequestSchema>

export const GetSuppressedDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "A request to retrieve information about an email address that's on the suppression list for your account.",
  ),
)

export type GetSuppressedDestinationRequest = v.InferOutput<
  typeof GetSuppressedDestinationRequestSchema
>

export const ImportDestinationTypeSchema = v.pipe(
  v.picklist(['SUPPRESSION_LIST', 'CONTACT_LIST']),
  v.description(
    'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
  ),
)

export type ImportDestinationType = v.InferOutput<typeof ImportDestinationTypeSchema>

export const ListConfigurationSetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to obtain a list of configuration sets for your Amazon SES account in the current Amazon Web Services Region.',
  ),
)

export type ListConfigurationSetsRequest = v.InferOutput<typeof ListConfigurationSetsRequestSchema>

export const ListContactListsRequestSchema = v.partial(v.object({}))

export type ListContactListsRequest = v.InferOutput<typeof ListContactListsRequestSchema>

export const ListContactsFilterSchema = v.pipe(
  v.partial(
    v.object({
      FilteredStatus: v.intersect([
        SubscriptionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
          ),
        ),
      ]),
      TopicFilter: v.intersect([
        TopicFilterSchema,
        v.pipe(v.any(), v.description('Used for filtering by a specific topic preference.')),
      ]),
    }),
  ),
  v.description('A filter that can be applied to a list of contacts.'),
)

export type ListContactsFilter = v.InferOutput<typeof ListContactsFilterSchema>

export const ListContactsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      ListContactsFilterSchema,
      v.pipe(v.any(), v.description('A filter that can be applied to a list of contacts.')),
    ]),
  }),
)

export type ListContactsRequest = v.InferOutput<typeof ListContactsRequestSchema>

export const ListCustomVerificationEmailTemplatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request to list the existing custom verification email templates for your account.',
  ),
)

export type ListCustomVerificationEmailTemplatesRequest = v.InferOutput<
  typeof ListCustomVerificationEmailTemplatesRequestSchema
>

export const ListDedicatedIpPoolsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to obtain a list of dedicated IP pools.'),
)

export type ListDedicatedIpPoolsRequest = v.InferOutput<typeof ListDedicatedIpPoolsRequestSchema>

export const ListDeliverabilityTestReportsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "A request to list all of the predictive inbox placement tests that you've performed.",
  ),
)

export type ListDeliverabilityTestReportsRequest = v.InferOutput<
  typeof ListDeliverabilityTestReportsRequestSchema
>

export const ListDomainDeliverabilityCampaignsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard.',
  ),
)

export type ListDomainDeliverabilityCampaignsRequest = v.InferOutput<
  typeof ListDomainDeliverabilityCampaignsRequestSchema
>

export const ListEmailIdentitiesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "A request to list all of the email identities associated with your Amazon Web Services account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  ),
)

export type ListEmailIdentitiesRequest = v.InferOutput<typeof ListEmailIdentitiesRequestSchema>

export const ListEmailTemplatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents a request to list the email templates present in your Amazon SES account in the current Amazon Web Services Region. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type ListEmailTemplatesRequest = v.InferOutput<typeof ListEmailTemplatesRequestSchema>

export const ListImportJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ImportDestinationType: v.intersect([
        ImportDestinationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a request to list all of the import jobs for a data destination within the specified maximum number of import jobs.',
  ),
)

export type ListImportJobsRequest = v.InferOutput<typeof ListImportJobsRequestSchema>

export const ListManagementOptionsSchema = v.pipe(
  v.object({
    ContactListName: v.intersect([
      ContactListNameSchema,
      v.pipe(v.any(), v.description('The name of the contact list.')),
    ]),
    TopicName: v.optional(
      v.intersect([TopicNameSchema, v.pipe(v.any(), v.description('The name of the topic.'))]),
    ),
  }),
  v.description(
    'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
  ),
)

export type ListManagementOptions = v.InferOutput<typeof ListManagementOptionsSchema>

export const ListRecommendationsFilterSchema = v.pipe(
  v.record(v.string(), ListRecommendationFilterValueSchema),
  v.description(
    'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
  ),
)

export type ListRecommendationsFilter = v.InferOutput<typeof ListRecommendationsFilterSchema>

export const ListRecommendationsFilterKeySchema = v.pipe(
  v.picklist(['TYPE', 'IMPACT', 'STATUS', 'RESOURCE_ARN']),
  v.description(
    '<p>The <code>ListRecommendations</code> filter type. This can be one of the following:</p> <ul> <li> <p> <code>TYPE</code> – The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.</p> </li> <li> <p> <code>IMPACT</code> – The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.</p> </li> <li> <p> <code>STATUS</code> – The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.</p> </li> <li> <p> <code>RESOURCE_ARN</code> – The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> </li> </ul>',
  ),
)

export type ListRecommendationsFilterKey = v.InferOutput<typeof ListRecommendationsFilterKeySchema>

export const ListRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filter: v.intersect([
        ListRecommendationsFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters applied when retrieving recommendations. Can eiter be an individual filter, or combinations of <code>STATUS</code> and <code>IMPACT</code> or <code>STATUS</code> and <code>TYPE</code> ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        MaxItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a request to list the existing recommendations for your account.'),
)

export type ListRecommendationsRequest = v.InferOutput<typeof ListRecommendationsRequestSchema>

export const ListSuppressedDestinationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to obtain a list of email destinations that are on the suppression list for your account.',
  ),
)

export type ListSuppressedDestinationsRequest = v.InferOutput<
  typeof ListSuppressedDestinationsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const MetricDimensionNameSchema = v.pipe(
  v.picklist(['EMAIL_IDENTITY', 'CONFIGURATION_SET', 'ISP']),
  v.description(
    '<p>The <code>BatchGetMetricDataQuery</code> dimension name. This can be one of the following:</p> <ul> <li> <p> <code>EMAIL_IDENTITY</code> – The email identity used when sending messages.</p> </li> <li> <p> <code>CONFIGURATION_SET</code> – The configuration set used when sending messages (if one was used).</p> </li> <li> <p> <code>ISP</code> – The recipient ISP (e.g. <code>Gmail</code>, <code>Yahoo</code>, etc.).</p> </li> </ul>',
  ),
)

export type MetricDimensionName = v.InferOutput<typeof MetricDimensionNameSchema>

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      AutoWarmupEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to enable or disable the automatic IP address warm-up feature.'),
)

export type PutAccountDedicatedIpWarmupAttributesRequest = v.InferOutput<
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema
>

export const PutAccountDetailsRequestSchema = v.pipe(
  v.object({
    MailType: v.intersect([
      MailTypeSchema,
      v.pipe(v.any(), v.description('The type of email your account will send.')),
    ]),
    WebsiteURL: v.intersect([
      WebsiteURLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of your website. This information helps us better understand the type of content that you plan to send.',
        ),
      ),
    ]),
    ContactLanguage: v.optional(
      v.intersect([
        ContactLanguageSchema,
        v.pipe(v.any(), v.description('The language you would prefer to be contacted with.')),
      ]),
    ),
    UseCaseDescription: v.intersect([
      UseCaseDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the types of email that you plan to send.')),
    ]),
    AdditionalContactEmailAddresses: v.optional(
      v.intersect([
        AdditionalContactEmailAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
          ),
        ),
      ]),
    ),
    ProductionAccessEnabled: v.optional(
      v.intersect([
        EnabledWrapperSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to submit new account details.'),
)

export type PutAccountDetailsRequest = v.InferOutput<typeof PutAccountDetailsRequestSchema>

export const PutAccountSendingAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to change the ability of your account to send email.'),
)

export type PutAccountSendingAttributesRequest = v.InferOutput<
  typeof PutAccountSendingAttributesRequestSchema
>

export const PutAccountSuppressionAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      SuppressedReasons: v.intersect([
        SuppressionListReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description("A request to change your account's suppression preferences."),
)

export type PutAccountSuppressionAttributesRequest = v.InferOutput<
  typeof PutAccountSuppressionAttributesRequestSchema
>

export const PutAccountVdmAttributesRequestSchema = v.pipe(
  v.object({
    VdmAttributes: v.intersect([
      VdmAttributesSchema,
      v.pipe(
        v.any(),
        v.description('The VDM attributes that you wish to apply to your Amazon SES account.'),
      ),
    ]),
  }),
  v.description('A request to submit new account VDM attributes.'),
)

export type PutAccountVdmAttributesRequest = v.InferOutput<
  typeof PutAccountVdmAttributesRequestSchema
>

export const SendingPoolNameSchema = v.pipe(
  v.string(),
  v.description('The name of the dedicated IP pool to associate with the configuration set.'),
)

export type SendingPoolName = v.InferOutput<typeof SendingPoolNameSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      TlsPolicy: v.intersect([
        TlsPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          ),
        ),
      ]),
      SendingPoolName: v.intersect([
        SendingPoolNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the dedicated IP pool to associate with the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to associate a configuration set with a dedicated IP pool.'),
)

export type PutConfigurationSetDeliveryOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutConfigurationSetReputationOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ReputationMetricsEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to enable or disable tracking of reputation metrics for a configuration set.',
  ),
)

export type PutConfigurationSetReputationOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetReputationOptionsRequestSchema
>

export const PutConfigurationSetSendingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      SendingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to enable or disable the ability of Amazon SES to send emails that use a specific configuration set.',
  ),
)

export type PutConfigurationSetSendingOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetSendingOptionsRequestSchema
>

export const PutConfigurationSetSuppressionOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      SuppressedReasons: v.intersect([
        SuppressionListReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to change the account suppression list preferences for a specific configuration set.',
  ),
)

export type PutConfigurationSetSuppressionOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetSuppressionOptionsRequestSchema
>

export const PutConfigurationSetTrackingOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CustomRedirectDomain: v.intersect([
        CustomRedirectDomainSchema,
        v.pipe(v.any(), v.description('The domain to use to track open and click events.')),
      ]),
    }),
  ),
  v.description(
    'A request to add a custom domain for tracking open and click events to a configuration set.',
  ),
)

export type PutConfigurationSetTrackingOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetTrackingOptionsRequestSchema
>

export const PutConfigurationSetVdmOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      VdmOptions: v.intersect([
        VdmOptionsSchema,
        v.pipe(v.any(), v.description('The VDM options to apply to the configuration set.')),
      ]),
    }),
  ),
  v.description('A request to add specific VDM settings to a configuration set.'),
)

export type PutConfigurationSetVdmOptionsRequest = v.InferOutput<
  typeof PutConfigurationSetVdmOptionsRequestSchema
>

export const PutDedicatedIpInPoolRequestSchema = v.pipe(
  v.object({
    DestinationPoolName: v.intersect([
      PoolNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
        ),
      ),
    ]),
  }),
  v.description('A request to move a dedicated IP address to a dedicated IP pool.'),
)

export type PutDedicatedIpInPoolRequest = v.InferOutput<typeof PutDedicatedIpInPoolRequestSchema>

export const PutDedicatedIpPoolScalingAttributesRequestSchema = v.pipe(
  v.object({
    ScalingMode: v.intersect([
      ScalingModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('A request to convert a dedicated IP pool to a different scaling mode.'),
)

export type PutDedicatedIpPoolScalingAttributesRequest = v.InferOutput<
  typeof PutDedicatedIpPoolScalingAttributesRequestSchema
>

export const PutDedicatedIpWarmupAttributesRequestSchema = v.pipe(
  v.object({
    WarmupPercentage: v.intersect([
      Percentage100WrapperSchema,
      v.pipe(
        v.any(),
        v.description(
          'The warm-up percentage that you want to associate with the dedicated IP address.',
        ),
      ),
    ]),
  }),
  v.description(
    'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  ),
)

export type PutDedicatedIpWarmupAttributesRequest = v.InferOutput<
  typeof PutDedicatedIpWarmupAttributesRequestSchema
>

export const PutDeliverabilityDashboardOptionRequestSchema = v.pipe(
  v.object({
    DashboardEnabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
        ),
      ),
    ]),
    SubscribedDomains: v.optional(
      v.intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon SES API v2. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  ),
)

export type PutDeliverabilityDashboardOptionRequest = v.InferOutput<
  typeof PutDeliverabilityDashboardOptionRequestSchema
>

export const PutEmailIdentityConfigurationSetAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSetName: v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description('The configuration set to associate with an email identity.'),
        ),
      ]),
    }),
  ),
  v.description('A request to associate a configuration set with an email identity.'),
)

export type PutEmailIdentityConfigurationSetAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityConfigurationSetAttributesRequestSchema
>

export const PutEmailIdentityDkimAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      SigningEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to enable or disable DKIM signing of email that you send from an email identity.',
  ),
)

export type PutEmailIdentityDkimAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityDkimAttributesRequestSchema
>

export const PutEmailIdentityDkimSigningAttributesRequestSchema = v.pipe(
  v.object({
    SigningAttributesOrigin: v.intersect([
      DkimSigningAttributesOriginSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
        ),
      ),
    ]),
    SigningAttributes: v.optional(
      v.intersect([
        DkimSigningAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the private key and selector that you want to use to configure DKIM for the identity for Bring Your Own DKIM (BYODKIM) for the identity, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to change the DKIM attributes for an email identity.'),
)

export type PutEmailIdentityDkimSigningAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityDkimSigningAttributesRequestSchema
>

export const PutEmailIdentityFeedbackAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      EmailForwardingEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A request to set the attributes that control how bounce and complaint events are processed.',
  ),
)

export type PutEmailIdentityFeedbackAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityFeedbackAttributesRequestSchema
>

export const PutEmailIdentityMailFromAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      MailFromDomain: v.intersect([
        MailFromDomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
          ),
        ),
      ]),
      BehaviorOnMxFailure: v.intersect([
        BehaviorOnMxFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action to take if the required MX record isn't found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to configure the custom MAIL FROM domain for a verified identity.'),
)

export type PutEmailIdentityMailFromAttributesRequest = v.InferOutput<
  typeof PutEmailIdentityMailFromAttributesRequestSchema
>

export const PutSuppressedDestinationRequestSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address that should be added to the suppression list for your account.',
        ),
      ),
    ]),
    Reason: v.intersect([
      SuppressionListReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'The factors that should cause the email address to be added to the suppression list for your account.',
        ),
      ),
    ]),
  }),
  v.description('A request to add an email destination to the suppression list for your account.'),
)

export type PutSuppressedDestinationRequest = v.InferOutput<
  typeof PutSuppressedDestinationRequestSchema
>

export const SendBulkEmailRequestSchema = v.pipe(
  v.object({
    FromEmailAddress: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
          ),
        ),
      ]),
    ),
    FromEmailAddressIdentityArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    ReplyToAddresses: v.optional(
      v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          ),
        ),
      ]),
    ),
    FeedbackForwardingEmailAddress: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The address that you want bounce and complaint notifications to be sent to.',
          ),
        ),
      ]),
    ),
    FeedbackForwardingEmailAddressIdentityArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    DefaultEmailTags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          ),
        ),
      ]),
    ),
    DefaultContent: v.intersect([
      BulkEmailContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the body of the message. You can specify a template message.',
        ),
      ),
    ]),
    BulkEmailEntries: v.intersect([
      BulkEmailEntryListSchema,
      v.pipe(v.any(), v.description('The list of bulk email entry objects.')),
    ]),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the configuration set to use when sending the email.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to send email messages to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SendBulkEmailRequest = v.InferOutput<typeof SendBulkEmailRequestSchema>

export const SendCustomVerificationEmailRequestSchema = v.pipe(
  v.object({
    EmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(v.any(), v.description('The email address to verify.')),
    ]),
    TemplateName: v.intersect([
      EmailTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the custom verification email template to use when sending the verification email.',
        ),
      ),
    ]),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description('Name of a configuration set to use when sending the verification email.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to send a custom verification email to a specified recipient.',
  ),
)

export type SendCustomVerificationEmailRequest = v.InferOutput<
  typeof SendCustomVerificationEmailRequestSchema
>

export const SendEmailRequestSchema = v.pipe(
  v.object({
    FromEmailAddress: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
          ),
        ),
      ]),
    ),
    FromEmailAddressIdentityArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
          ),
        ),
      ]),
    ),
    Destination: v.optional(
      v.intersect([
        DestinationSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains the recipients of the email message.'),
        ),
      ]),
    ),
    ReplyToAddresses: v.optional(
      v.intersect([
        EmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          ),
        ),
      ]),
    ),
    FeedbackForwardingEmailAddress: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The address that you want bounce and complaint notifications to be sent to.',
          ),
        ),
      ]),
    ),
    FeedbackForwardingEmailAddressIdentityArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          ),
        ),
      ]),
    ),
    Content: v.intersect([
      EmailContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the body of the message. You can send either a Simple message Raw message or a template Message.',
        ),
      ),
    ]),
    EmailTags: v.optional(
      v.intersect([
        MessageTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
          ),
        ),
      ]),
    ),
    ConfigurationSetName: v.optional(
      v.intersect([
        ConfigurationSetNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the configuration set to use when sending the email.'),
        ),
      ]),
    ),
    ListManagementOptions: v.optional(
      v.intersect([
        ListManagementOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  ),
)

export type SendEmailRequest = v.InferOutput<typeof SendEmailRequestSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TestRenderEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateData: v.intersect([
      EmailTemplateDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
        ),
      ),
    ]),
  }),
  v.description(
    '&gt;Represents a request to create a preview of the MIME content of an email when provided with a template and a set of replacement data.',
  ),
)

export type TestRenderEmailTemplateRequest = v.InferOutput<
  typeof TestRenderEmailTemplateRequestSchema
>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = v.pipe(
  v.object({
    EventDestination: v.intersect([
      EventDestinationDefinitionSchema,
      v.pipe(v.any(), v.description('An object that defines the event destination.')),
    ]),
  }),
  v.description(
    'A request to change the settings for an event destination for a configuration set.',
  ),
)

export type UpdateConfigurationSetEventDestinationRequest = v.InferOutput<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const UpdateContactListRequestSchema = v.partial(
  v.object({
    Topics: v.intersect([
      TopicsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        ),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of what the contact list is about.')),
    ]),
  }),
)

export type UpdateContactListRequest = v.InferOutput<typeof UpdateContactListRequestSchema>

export const UpdateContactRequestSchema = v.partial(
  v.object({
    TopicPreferences: v.intersect([
      TopicPreferenceListSchema,
      v.pipe(
        v.any(),
        v.description("The contact's preference for being opted-in to or opted-out of a topic."),
      ),
    ]),
    UnsubscribeAll: v.intersect([
      UnsubscribeAllSchema,
      v.pipe(
        v.any(),
        v.description(
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        ),
      ),
    ]),
    AttributesData: v.intersect([
      AttributesDataSchema,
      v.pipe(v.any(), v.description('The attribute data attached to a contact.')),
    ]),
  }),
)

export type UpdateContactRequest = v.InferOutput<typeof UpdateContactRequestSchema>

export const UpdateCustomVerificationEmailTemplateRequestSchema = v.pipe(
  v.object({
    FromEmailAddress: v.intersect([
      EmailAddressSchema,
      v.pipe(
        v.any(),
        v.description('The email address that the custom verification email is sent from.'),
      ),
    ]),
    TemplateSubject: v.intersect([
      EmailTemplateSubjectSchema,
      v.pipe(v.any(), v.description('The subject line of the custom verification email.')),
    ]),
    TemplateContent: v.intersect([
      TemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
        ),
      ),
    ]),
    SuccessRedirectionURL: v.intersect([
      SuccessRedirectionURLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        ),
      ),
    ]),
    FailureRedirectionURL: v.intersect([
      FailureRedirectionURLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to update an existing custom verification email template.'),
)

export type UpdateCustomVerificationEmailTemplateRequest = v.InferOutput<
  typeof UpdateCustomVerificationEmailTemplateRequestSchema
>

export const UpdateEmailIdentityPolicyRequestSchema = v.pipe(
  v.object({
    Policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p> For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  ),
)

export type UpdateEmailIdentityPolicyRequest = v.InferOutput<
  typeof UpdateEmailIdentityPolicyRequestSchema
>

export const UpdateEmailTemplateRequestSchema = v.pipe(
  v.object({
    TemplateContent: v.intersect([
      EmailTemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a request to update an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  ),
)

export type UpdateEmailTemplateRequest = v.InferOutput<typeof UpdateEmailTemplateRequestSchema>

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

export const postV2EmailMetricsBatchHandler = defineHandler({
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
  json: v.object({
    Queries: v.pipe(
      v.pipe(v.array(BatchGetMetricDataQuerySchema), v.minLength(1), v.maxLength(10)),
      v.description('A list of queries for metrics to be retrieved.'),
    ),
  }),
  response: BatchGetMetricDataResponseSchema,
})

export const getV2EmailConfigurationSetsHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListConfigurationSetsResponseSchema,
})

export const postV2EmailConfigurationSetsHandler = defineHandler({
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
  json: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
    TrackingOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            CustomRedirectDomain: v.intersect([
              CustomRedirectDomainSchema,
              v.pipe(
                v.any(),
                v.description('The domain to use for tracking open and click events.'),
              ),
            ]),
          }),
        ),
        v.description(
          "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
        ),
      ),
    ),
    DeliveryOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            TlsPolicy: v.intersect([
              TlsPolicySchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
                ),
              ),
            ]),
            SendingPoolName: v.intersect([
              PoolNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the dedicated IP pool to associate with the configuration set.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Used to associate a configuration set with a dedicated IP pool.'),
      ),
    ),
    ReputationOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ReputationMetricsEnabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
                ),
              ),
            ]),
            LastFreshStart: v.intersect([
              LastFreshStartSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
        ),
      ),
    ),
    SendingOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SendingEnabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An array of objects that define the tags (keys and values) to associate with the configuration set.',
        ),
      ),
    ),
    SuppressionOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SuppressedReasons: v.intersect([
              SuppressionListReasonsSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that contains information about the suppression list preferences for your account.',
        ),
      ),
    ),
    VdmOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DashboardOptions: v.intersect([
              DashboardOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                ),
              ),
            ]),
            GuardianOptions: v.intersect([
              GuardianOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
        ),
      ),
    ),
  }),
  response: CreateConfigurationSetResponseSchema,
})

export const getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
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
    response: GetConfigurationSetEventDestinationsResponseSchema,
  })

export const postV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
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
    json: v.object({
      EventDestinationName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
      ),
      EventDestination: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                ),
              ),
            ]),
            MatchingEventTypes: v.intersect([
              EventTypesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                ),
              ),
            ]),
            KinesisFirehoseDestination: v.intersect([
              KinesisFirehoseDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                ),
              ),
            ]),
            CloudWatchDestination: v.intersect([
              CloudWatchDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                ),
              ),
            ]),
            SnsDestination: v.intersect([
              SnsDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                ),
              ),
            ]),
            PinpointDestination: v.intersect([
              PinpointDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      ),
    }),
    response: CreateConfigurationSetEventDestinationResponseSchema,
  })

export const getV2EmailContactListsContactListNameContactsHandler = defineHandler({
  param: v.object({ ContactListName: v.string() }),
  query: v.partial(
    v.object({
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      NextToken: v.string(),
    }),
  ),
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
  json: v.partial(
    v.object({
      Filter: v.pipe(
        v.partial(
          v.object({
            FilteredStatus: v.intersect([
              SubscriptionStatusSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
                ),
              ),
            ]),
            TopicFilter: v.intersect([
              TopicFilterSchema,
              v.pipe(v.any(), v.description('Used for filtering by a specific topic preference.')),
            ]),
          }),
        ),
        v.description('A filter that can be applied to a list of contacts.'),
      ),
    }),
  ),
  response: ListContactsResponseSchema,
})

export const postV2EmailContactListsContactListNameContactsHandler = defineHandler({
  param: v.object({ ContactListName: v.string() }),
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
  json: v.object({
    EmailAddress: v.pipe(v.string(), v.description("The contact's email address.")),
    TopicPreferences: v.optional(
      v.pipe(
        v.array(TopicPreferenceSchema),
        v.description("The contact's preferences for being opted-in to or opted-out of topics."),
      ),
    ),
    UnsubscribeAll: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        ),
      ),
    ),
    AttributesData: v.optional(
      v.pipe(v.string(), v.description('The attribute data attached to a contact.')),
    ),
  }),
  response: CreateContactResponseSchema,
})

export const getV2EmailContactListsHandler = defineHandler({
  query: v.partial(
    v.object({
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      NextToken: v.string(),
    }),
  ),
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
  response: ListContactListsResponseSchema,
})

export const postV2EmailContactListsHandler = defineHandler({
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
  json: v.object({
    ContactListName: v.pipe(v.string(), v.description('The name of the contact list.')),
    Topics: v.optional(
      v.pipe(
        v.array(TopicSchema),
        v.description(
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        ),
      ),
    ),
    Description: v.optional(
      v.pipe(v.string(), v.description('A description of what the contact list is about.')),
    ),
    Tags: v.optional(
      v.pipe(v.array(TagSchema), v.description('The tags associated with a contact list.')),
    ),
  }),
  response: CreateContactListResponseSchema,
})

export const getV2EmailCustomVerificationEmailTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListCustomVerificationEmailTemplatesResponseSchema,
})

export const postV2EmailCustomVerificationEmailTemplatesHandler = defineHandler({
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
  json: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
    FromEmailAddress: v.pipe(
      v.string(),
      v.description('The email address that the custom verification email is sent from.'),
    ),
    TemplateSubject: v.pipe(v.string(), v.description('The subject line of the email.')),
    TemplateContent: v.pipe(
      v.string(),
      v.description('The content of the custom verification email template.'),
    ),
    SuccessRedirectionURL: v.pipe(
      v.string(),
      v.description(
        'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      ),
    ),
    FailureRedirectionURL: v.pipe(
      v.string(),
      v.description(
        'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      ),
    ),
  }),
  response: CreateCustomVerificationEmailTemplateResponseSchema,
})

export const getV2EmailDedicatedIpPoolsHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListDedicatedIpPoolsResponseSchema,
})

export const postV2EmailDedicatedIpPoolsHandler = defineHandler({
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
  json: v.object({
    PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An object that defines the tags (keys and values) that you want to associate with the pool.',
        ),
      ),
    ),
    ScalingMode: v.optional(
      v.pipe(v.picklist(['STANDARD', 'MANAGED']), v.description('The type of scaling mode.')),
    ),
  }),
  response: CreateDedicatedIpPoolResponseSchema,
})

export const postV2EmailDeliverabilityDashboardTestHandler = defineHandler({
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
  json: v.object({
    ReportName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A name that helps you identify a report generated by the Deliverability dashboard.',
        ),
      ),
    ),
    FromEmailAddress: v.pipe(
      v.string(),
      v.description(
        'The email address that the predictive inbox placement test email was sent from.',
      ),
    ),
    Content: v.pipe(
      v.partial(
        v.object({
          Simple: v.intersect([
            MessageSchema,
            v.pipe(
              v.any(),
              v.description(
                'The simple email message. The message consists of a subject and a message body.',
              ),
            ),
          ]),
          Raw: v.intersect([
            RawMessageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
              ),
            ),
          ]),
          Template: v.intersect([
            TemplateSchema,
            v.pipe(v.any(), v.description('The template to use for the email message.')),
          ]),
        }),
      ),
      v.description(
        'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
        ),
      ),
    ),
  }),
  response: CreateDeliverabilityTestReportResponseSchema,
})

export const getV2EmailIdentitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListEmailIdentitiesResponseSchema,
})

export const postV2EmailIdentitiesHandler = defineHandler({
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
  json: v.object({
    EmailIdentity: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The email address or domain to verify.'),
    ),
    Tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'An array of objects that define the tags (keys and values) to associate with the email identity.',
        ),
      ),
    ),
    DkimSigningAttributes: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DomainSigningSelector: v.intersect([
              SelectorSchema,
              v.pipe(
                v.any(),
                v.description(
                  "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                ),
              ),
            ]),
            DomainSigningPrivateKey: v.intersect([
              PrivateKeySchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                ),
              ),
            ]),
            NextSigningKeyLength: v.intersect([
              DkimSigningKeyLengthSchema,
              v.pipe(
                v.any(),
                v.description(
                  '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
        ),
      ),
    ),
    ConfigurationSetName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    ),
  }),
  response: CreateEmailIdentityResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: v.object({
    EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
    PolicyName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
      ),
    ),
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
  json: v.object({
    Policy: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
  }),
  response: UpdateEmailIdentityPolicyResponseSchema,
})

export const postV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: v.object({
    EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
    PolicyName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
      ),
    ),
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
  json: v.object({
    Policy: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      ),
    ),
  }),
  response: CreateEmailIdentityPolicyResponseSchema,
})

export const deleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: v.object({
    EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)),
    PolicyName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
      ),
    ),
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
  response: DeleteEmailIdentityPolicyResponseSchema,
})

export const getV2EmailTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListEmailTemplatesResponseSchema,
})

export const postV2EmailTemplatesHandler = defineHandler({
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
  json: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
    TemplateContent: v.pipe(
      v.partial(
        v.object({
          Subject: v.intersect([
            EmailTemplateSubjectSchema,
            v.pipe(v.any(), v.description('The subject line of the email.')),
          ]),
          Text: v.intersect([
            EmailTemplateTextSchema,
            v.pipe(
              v.any(),
              v.description(
                'The email body that will be visible to recipients whose email clients do not display HTML.',
              ),
            ),
          ]),
          Html: v.intersect([
            EmailTemplateHtmlSchema,
            v.pipe(v.any(), v.description('The HTML body of the email.')),
          ]),
        }),
      ),
      v.description(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
    ),
  }),
  response: CreateEmailTemplateResponseSchema,
})

export const getV2EmailImportJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  json: v.partial(
    v.object({
      ImportDestinationType: v.pipe(
        v.picklist(['SUPPRESSION_LIST', 'CONTACT_LIST']),
        v.description(
          'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
        ),
      ),
    }),
  ),
  response: ListImportJobsResponseSchema,
})

export const postV2EmailImportJobsHandler = defineHandler({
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
  json: v.object({
    ImportDestination: v.pipe(
      v.partial(
        v.object({
          SuppressionListDestination: v.intersect([
            SuppressionListDestinationSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the action of the import job towards suppression list.',
              ),
            ),
          ]),
          ContactListDestination: v.intersect([
            ContactListDestinationSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that contains the action of the import job towards a contact list.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'An object that contains details about the resource destination the import job is going to target.',
      ),
    ),
    ImportDataSource: v.pipe(
      v.partial(
        v.object({
          S3Url: v.intersect([
            S3UrlSchema,
            v.pipe(
              v.any(),
              v.description(
                'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
              ),
            ),
          ]),
          DataFormat: v.intersect([
            DataFormatSchema,
            v.pipe(v.any(), v.description("The data format of the import job's data source.")),
          ]),
        }),
      ),
      v.description('An object that contains details about the data source of the import job.'),
    ),
  }),
  response: CreateImportJobResponseSchema,
})

export const getV2EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  response: GetConfigurationSetResponseSchema,
})

export const deleteV2EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  response: DeleteConfigurationSetResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
      EventDestinationName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
      ),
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
    json: v.object({
      EventDestination: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              EnabledSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                ),
              ),
            ]),
            MatchingEventTypes: v.intersect([
              EventTypesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                ),
              ),
            ]),
            KinesisFirehoseDestination: v.intersect([
              KinesisFirehoseDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                ),
              ),
            ]),
            CloudWatchDestination: v.intersect([
              CloudWatchDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                ),
              ),
            ]),
            SnsDestination: v.intersect([
              SnsDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                ),
              ),
            ]),
            PinpointDestination: v.intersect([
              PinpointDestinationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        ),
      ),
    }),
    response: UpdateConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
      EventDestinationName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        ),
      ),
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
    response: DeleteConfigurationSetEventDestinationResponseSchema,
  })

export const getV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: v.object({ ContactListName: v.string(), EmailAddress: v.string() }),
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
  response: GetContactResponseSchema,
})

export const putV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: v.object({ ContactListName: v.string(), EmailAddress: v.string() }),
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
  json: v.partial(
    v.object({
      TopicPreferences: v.pipe(
        v.array(TopicPreferenceSchema),
        v.description("The contact's preference for being opted-in to or opted-out of a topic."),
      ),
      UnsubscribeAll: v.pipe(
        v.boolean(),
        v.description(
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        ),
      ),
      AttributesData: v.pipe(
        v.string(),
        v.description('The attribute data attached to a contact.'),
      ),
    }),
  ),
  response: UpdateContactResponseSchema,
})

export const deleteV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: v.object({ ContactListName: v.string(), EmailAddress: v.string() }),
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
  response: DeleteContactResponseSchema,
})

export const getV2EmailContactListsContactListNameHandler = defineHandler({
  param: v.object({ ContactListName: v.string() }),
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
  response: GetContactListResponseSchema,
})

export const putV2EmailContactListsContactListNameHandler = defineHandler({
  param: v.object({ ContactListName: v.string() }),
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
  json: v.partial(
    v.object({
      Topics: v.pipe(
        v.array(TopicSchema),
        v.description(
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        ),
      ),
      Description: v.pipe(
        v.string(),
        v.description('A description of what the contact list is about.'),
      ),
    }),
  ),
  response: UpdateContactListResponseSchema,
})

export const deleteV2EmailContactListsContactListNameHandler = defineHandler({
  param: v.object({ ContactListName: v.string() }),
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
  response: DeleteContactListResponseSchema,
})

export const getV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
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
  response: GetCustomVerificationEmailTemplateResponseSchema,
})

export const putV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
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
  json: v.object({
    FromEmailAddress: v.pipe(
      v.string(),
      v.description('The email address that the custom verification email is sent from.'),
    ),
    TemplateSubject: v.pipe(v.string(), v.description('The subject line of the email.')),
    TemplateContent: v.pipe(
      v.string(),
      v.description('The content of the custom verification email template.'),
    ),
    SuccessRedirectionURL: v.pipe(
      v.string(),
      v.description(
        'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      ),
    ),
    FailureRedirectionURL: v.pipe(
      v.string(),
      v.description(
        'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      ),
    ),
  }),
  response: UpdateCustomVerificationEmailTemplateResponseSchema,
})

export const deleteV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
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
  response: DeleteCustomVerificationEmailTemplateResponseSchema,
})

export const getV2EmailDedicatedIpPoolsPoolNameHandler = defineHandler({
  param: v.object({
    PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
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
  response: GetDedicatedIpPoolResponseSchema,
})

export const deleteV2EmailDedicatedIpPoolsPoolNameHandler = defineHandler({
  param: v.object({
    PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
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
  response: DeleteDedicatedIpPoolResponseSchema,
})

export const getV2EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  response: GetEmailIdentityResponseSchema,
})

export const deleteV2EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  response: DeleteEmailIdentityResponseSchema,
})

export const getV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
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
  response: GetEmailTemplateResponseSchema,
})

export const putV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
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
  json: v.object({
    TemplateContent: v.pipe(
      v.partial(
        v.object({
          Subject: v.intersect([
            EmailTemplateSubjectSchema,
            v.pipe(v.any(), v.description('The subject line of the email.')),
          ]),
          Text: v.intersect([
            EmailTemplateTextSchema,
            v.pipe(
              v.any(),
              v.description(
                'The email body that will be visible to recipients whose email clients do not display HTML.',
              ),
            ),
          ]),
          Html: v.intersect([
            EmailTemplateHtmlSchema,
            v.pipe(v.any(), v.description('The HTML body of the email.')),
          ]),
        }),
      ),
      v.description(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
    ),
  }),
  response: UpdateEmailTemplateResponseSchema,
})

export const deleteV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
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
  response: DeleteEmailTemplateResponseSchema,
})

export const getV2EmailSuppressionAddressesEmailAddressHandler = defineHandler({
  param: v.object({ EmailAddress: v.string() }),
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
  response: GetSuppressedDestinationResponseSchema,
})

export const deleteV2EmailSuppressionAddressesEmailAddressHandler = defineHandler({
  param: v.object({ EmailAddress: v.string() }),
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
  response: DeleteSuppressedDestinationResponseSchema,
})

export const getV2EmailAccountHandler = defineHandler({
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
  response: GetAccountResponseSchema,
})

export const getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler =
  defineHandler({
    query: v.object({
      BlacklistItemNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BlacklistItemNameSchema),
      ),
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
    response: GetBlacklistReportsResponseSchema,
  })

export const getV2EmailDedicatedIpsIPHandler = defineHandler({
  param: v.object({ IP: v.pipe(v.string(), v.description('An IPv4 address.')) }),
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
  response: GetDedicatedIpResponseSchema,
})

export const getV2EmailDedicatedIpsHandler = defineHandler({
  query: v.partial(
    v.object({
      PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: GetDedicatedIpsResponseSchema,
})

export const getV2EmailDeliverabilityDashboardHandler = defineHandler({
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
  response: GetDeliverabilityDashboardOptionsResponseSchema,
})

export const putV2EmailDeliverabilityDashboardHandler = defineHandler({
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
  json: v.object({
    DashboardEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
      ),
    ),
    SubscribedDomains: v.optional(
      v.pipe(
        v.array(DomainDeliverabilityTrackingOptionSchema),
        v.description(
          'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
        ),
      ),
    ),
  }),
  response: PutDeliverabilityDashboardOptionResponseSchema,
})

export const getV2EmailDeliverabilityDashboardTestReportsReportIdHandler = defineHandler({
  param: v.object({
    ReportId: v.pipe(
      v.string(),
      v.description('A unique string that identifies a Deliverability dashboard report.'),
    ),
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
  response: GetDeliverabilityTestReportResponseSchema,
})

export const getV2EmailDeliverabilityDashboardCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ CampaignId: v.string() }),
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
  response: GetDomainDeliverabilityCampaignResponseSchema,
})

export const getV2EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler =
  defineHandler({
    param: v.object({ Domain: v.pipe(v.string(), v.minCodePoints(1)) }),
    query: v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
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
    response: GetDomainStatisticsReportResponseSchema,
  })

export const getV2EmailIdentitiesEmailIdentityPoliciesHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  response: GetEmailIdentityPoliciesResponseSchema,
})

export const getV2EmailImportJobsJobIdHandler = defineHandler({
  param: v.object({
    JobId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('A string that represents the import job ID.'),
    ),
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
  response: GetImportJobResponseSchema,
})

export const getV2EmailDeliverabilityDashboardTestReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListDeliverabilityTestReportsResponseSchema,
})

export const getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler =
  defineHandler({
    param: v.object({ SubscribedDomain: v.string() }),
    query: v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      NextToken: v.optional(v.string()),
      PageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    response: ListDomainDeliverabilityCampaignsResponseSchema,
  })

export const postV2EmailVdmRecommendationsHandler = defineHandler({
  query: v.partial(v.object({ PageSize: v.string(), NextToken: v.string() })),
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
  json: v.partial(
    v.object({
      Filter: v.pipe(
        v.record(v.string(), ListRecommendationFilterValueSchema),
        v.description(
          'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
        ),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description(
          'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
        ),
      ),
      PageSize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
        ),
      ),
    }),
  ),
  response: ListRecommendationsResponseSchema,
})

export const getV2EmailSuppressionAddressesHandler = defineHandler({
  query: v.partial(
    v.object({
      Reason: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SuppressionListReasonSchema),
      ),
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      NextToken: v.string(),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
  response: ListSuppressedDestinationsResponseSchema,
})

export const putV2EmailSuppressionAddressesHandler = defineHandler({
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
  json: v.object({
    EmailAddress: v.pipe(
      v.string(),
      v.description(
        'The email address that should be added to the suppression list for your account.',
      ),
    ),
    Reason: v.pipe(
      v.picklist(['BOUNCE', 'COMPLAINT']),
      v.description(
        '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
      ),
    ),
  }),
  response: PutSuppressedDestinationResponseSchema,
})

export const getV2EmailTagsResourceArnHandler = defineHandler({
  query: v.object({ ResourceArn: v.string() }),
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
  response: ListTagsForResourceResponseSchema,
})

export const putV2EmailAccountDedicatedIpsWarmupHandler = defineHandler({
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
  json: v.partial(
    v.object({
      AutoWarmupEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
        ),
      ),
    }),
  ),
  response: PutAccountDedicatedIpWarmupAttributesResponseSchema,
})

export const postV2EmailAccountDetailsHandler = defineHandler({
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
  json: v.object({
    MailType: v.pipe(
      v.picklist(['MARKETING', 'TRANSACTIONAL']),
      v.description('The type of email your account will send.'),
    ),
    WebsiteURL: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/),
        v.minCodePoints(1),
        v.maxCodePoints(1000),
      ),
      v.description(
        'The URL of your website. This information helps us better understand the type of content that you plan to send.',
      ),
    ),
    ContactLanguage: v.optional(
      v.pipe(
        v.picklist(['EN', 'JA']),
        v.description('The language you would prefer to be contacted with.'),
      ),
    ),
    UseCaseDescription: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
      v.description('A description of the types of email that you plan to send.'),
    ),
    AdditionalContactEmailAddresses: v.optional(
      v.pipe(
        v.pipe(v.array(AdditionalContactEmailAddressSchema), v.minLength(1), v.maxLength(4)),
        v.description(
          'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
        ),
      ),
    ),
    ProductionAccessEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
        ),
      ),
    ),
  }),
  response: PutAccountDetailsResponseSchema,
})

export const putV2EmailAccountSendingHandler = defineHandler({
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
  json: v.partial(
    v.object({
      SendingEnabled: v.pipe(
        v.boolean(),
        v.description(
          "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
        ),
      ),
    }),
  ),
  response: PutAccountSendingAttributesResponseSchema,
})

export const putV2EmailAccountSuppressionHandler = defineHandler({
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
  json: v.partial(
    v.object({
      SuppressedReasons: v.pipe(
        v.array(SuppressionListReasonSchema),
        v.description(
          '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
        ),
      ),
    }),
  ),
  response: PutAccountSuppressionAttributesResponseSchema,
})

export const putV2EmailAccountVdmHandler = defineHandler({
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
  json: v.object({
    VdmAttributes: v.pipe(
      v.partial(
        v.object({
          VdmEnabled: v.intersect([
            FeatureStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
              ),
            ),
          ]),
          DashboardAttributes: v.intersect([
            DashboardAttributesSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
              ),
            ),
          ]),
          GuardianAttributes: v.intersect([
            GuardianAttributesSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
              ),
            ),
          ]),
        }),
      ),
      v.description('The VDM attributes that apply to your Amazon SES account.'),
    ),
  }),
  response: PutAccountVdmAttributesResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  json: v.partial(
    v.object({
      TlsPolicy: v.pipe(
        v.picklist(['REQUIRE', 'OPTIONAL']),
        v.description(
          "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        ),
      ),
      SendingPoolName: v.pipe(
        v.string(),
        v.description('The name of the dedicated IP pool to associate with the configuration set.'),
      ),
    }),
  ),
  response: PutConfigurationSetDeliveryOptionsResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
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
    json: v.partial(
      v.object({
        ReputationMetricsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          ),
        ),
      }),
    ),
    response: PutConfigurationSetReputationOptionsResponseSchema,
  })

export const putV2EmailConfigurationSetsConfigurationSetNameSendingHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  json: v.partial(
    v.object({
      SendingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
        ),
      ),
    }),
  ),
  response: PutConfigurationSetSendingOptionsResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsHandler =
  defineHandler({
    param: v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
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
    json: v.partial(
      v.object({
        SuppressedReasons: v.pipe(
          v.array(SuppressionListReasonSchema),
          v.description(
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          ),
        ),
      }),
    ),
    response: PutConfigurationSetSuppressionOptionsResponseSchema,
  })

export const putV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  json: v.partial(
    v.object({
      CustomRedirectDomain: v.pipe(
        v.string(),
        v.description('The domain to use for tracking open and click events.'),
      ),
    }),
  ),
  response: PutConfigurationSetTrackingOptionsResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameVdmOptionsHandler = defineHandler({
  param: v.object({
    ConfigurationSetName: v.pipe(
      v.string(),
      v.description(
        '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      ),
    ),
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
  json: v.partial(
    v.object({
      VdmOptions: v.pipe(
        v.partial(
          v.object({
            DashboardOptions: v.intersect([
              DashboardOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
                ),
              ),
            ]),
            GuardianOptions: v.intersect([
              GuardianOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
        ),
      ),
    }),
  ),
  response: PutConfigurationSetVdmOptionsResponseSchema,
})

export const putV2EmailDedicatedIpsIPPoolHandler = defineHandler({
  param: v.object({ IP: v.pipe(v.string(), v.description('An IPv4 address.')) }),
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
  json: v.object({
    DestinationPoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
  }),
  response: PutDedicatedIpInPoolResponseSchema,
})

export const putV2EmailDedicatedIpPoolsPoolNameScalingHandler = defineHandler({
  param: v.object({
    PoolName: v.pipe(v.string(), v.description('The name of a dedicated IP pool.')),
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
  json: v.object({
    ScalingMode: v.pipe(
      v.picklist(['STANDARD', 'MANAGED']),
      v.description(
        '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
      ),
    ),
  }),
  response: PutDedicatedIpPoolScalingAttributesResponseSchema,
})

export const putV2EmailDedicatedIpsIPWarmupHandler = defineHandler({
  param: v.object({ IP: v.pipe(v.string(), v.description('An IPv4 address.')) }),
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
  json: v.object({
    WarmupPercentage: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The warm-up percentage that you want to associate with the dedicated IP address.',
      ),
    ),
  }),
  response: PutDedicatedIpWarmupAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityConfigurationSetHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  json: v.partial(
    v.object({
      ConfigurationSetName: v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    }),
  ),
  response: PutEmailIdentityConfigurationSetAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityDkimHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  json: v.partial(
    v.object({
      SigningEnabled: v.pipe(
        v.boolean(),
        v.description(
          '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
        ),
      ),
    }),
  ),
  response: PutEmailIdentityDkimAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityFeedbackHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  json: v.partial(
    v.object({
      EmailForwardingEnabled: v.pipe(
        v.boolean(),
        v.description(
          "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
        ),
      ),
    }),
  ),
  response: PutEmailIdentityFeedbackAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityMailFromHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  json: v.partial(
    v.object({
      MailFromDomain: v.pipe(v.string(), v.description('The domain to use as a MAIL FROM domain.')),
      BehaviorOnMxFailure: v.pipe(
        v.picklist(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE']),
        v.description(
          "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        ),
      ),
    }),
  ),
  response: PutEmailIdentityMailFromAttributesResponseSchema,
})

export const postV2EmailOutboundBulkEmailsHandler = defineHandler({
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
  json: v.object({
    FromEmailAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
        ),
      ),
    ),
    FromEmailAddressIdentityArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ),
    ReplyToAddresses: v.optional(
      v.pipe(
        v.array(EmailAddressSchema),
        v.description(
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        ),
      ),
    ),
    FeedbackForwardingEmailAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The address that you want bounce and complaint notifications to be sent to.',
        ),
      ),
    ),
    FeedbackForwardingEmailAddressIdentityArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ),
    DefaultEmailTags: v.optional(
      v.pipe(v.array(MessageTagSchema), v.description('A list of message tags.')),
    ),
    DefaultContent: v.pipe(
      v.partial(
        v.object({
          Template: v.intersect([
            TemplateSchema,
            v.pipe(v.any(), v.description('The template to use for the bulk email message.')),
          ]),
        }),
      ),
      v.description(
        'An object that contains the body of the message. You can specify a template message.',
      ),
    ),
    BulkEmailEntries: v.pipe(
      v.array(BulkEmailEntrySchema),
      v.description('A list of <code>BulkEmailEntry</code> objects.'),
    ),
    ConfigurationSetName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    ),
  }),
  response: SendBulkEmailResponseSchema,
})

export const postV2EmailOutboundCustomVerificationEmailsHandler = defineHandler({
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
  json: v.object({
    EmailAddress: v.pipe(v.string(), v.description('The email address to verify.')),
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
    ConfigurationSetName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    ),
  }),
  response: SendCustomVerificationEmailResponseSchema,
})

export const postV2EmailOutboundEmailsHandler = defineHandler({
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
  json: v.object({
    FromEmailAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
        ),
      ),
    ),
    FromEmailAddressIdentityArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
        ),
      ),
    ),
    Destination: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ToAddresses: v.intersect([
              EmailAddressListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that contains the email addresses of the "To" recipients for the email.',
                ),
              ),
            ]),
            CcAddresses: v.intersect([
              EmailAddressListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
                ),
              ),
            ]),
            BccAddresses: v.intersect([
              EmailAddressListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
        ),
      ),
    ),
    ReplyToAddresses: v.optional(
      v.pipe(
        v.array(EmailAddressSchema),
        v.description(
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        ),
      ),
    ),
    FeedbackForwardingEmailAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The address that you want bounce and complaint notifications to be sent to.',
        ),
      ),
    ),
    FeedbackForwardingEmailAddressIdentityArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        ),
      ),
    ),
    Content: v.pipe(
      v.partial(
        v.object({
          Simple: v.intersect([
            MessageSchema,
            v.pipe(
              v.any(),
              v.description(
                'The simple email message. The message consists of a subject and a message body.',
              ),
            ),
          ]),
          Raw: v.intersect([
            RawMessageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
              ),
            ),
          ]),
          Template: v.intersect([
            TemplateSchema,
            v.pipe(v.any(), v.description('The template to use for the email message.')),
          ]),
        }),
      ),
      v.description(
        'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      ),
    ),
    EmailTags: v.optional(
      v.pipe(v.array(MessageTagSchema), v.description('A list of message tags.')),
    ),
    ConfigurationSetName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        ),
      ),
    ),
    ListManagementOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ContactListName: v.intersect([
              ContactListNameSchema,
              v.pipe(v.any(), v.description('The name of the contact list.')),
            ]),
            TopicName: v.intersect([
              TopicNameSchema,
              v.pipe(v.any(), v.description('The name of the topic.')),
            ]),
          }),
        ),
        v.description(
          'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
        ),
      ),
    ),
  }),
  response: SendEmailResponseSchema,
})

export const postV2EmailTagsHandler = defineHandler({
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
  json: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      ),
    ),
    Tags: v.pipe(
      v.array(TagSchema),
      v.description(
        'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const postV2EmailTemplatesTemplateNameRenderHandler = defineHandler({
  param: v.object({
    TemplateName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      ),
    ),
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
  json: v.object({
    TemplateData: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(262144)),
      v.description(
        'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
      ),
    ),
  }),
  response: TestRenderEmailTemplateResponseSchema,
})

export const deleteV2EmailTagsResourceArnTagKeysHandler = defineHandler({
  query: v.object({
    ResourceArn: v.string(),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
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
  response: UntagResourceResponseSchema,
})

export const putV1EmailIdentitiesEmailIdentityDkimSigningHandler = defineHandler({
  param: v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) }),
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
  json: v.object({
    SigningAttributesOrigin: v.pipe(
      v.picklist(['AWS_SES', 'EXTERNAL']),
      v.description(
        '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
      ),
    ),
    SigningAttributes: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DomainSigningSelector: v.intersect([
              SelectorSchema,
              v.pipe(
                v.any(),
                v.description(
                  "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                ),
              ),
            ]),
            DomainSigningPrivateKey: v.intersect([
              PrivateKeySchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                ),
              ),
            ]),
            NextSigningKeyLength: v.intersect([
              DkimSigningKeyLengthSchema,
              v.pipe(
                v.any(),
                v.description(
                  '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
        ),
      ),
    ),
  }),
  response: PutEmailIdentityDkimSigningAttributesResponseSchema,
})
