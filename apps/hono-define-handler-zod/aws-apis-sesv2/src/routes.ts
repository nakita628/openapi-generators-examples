import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const QueryIdentifierSchema = z.string().min(1).max(255)

export type QueryIdentifier = z.infer<typeof QueryIdentifierSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampListSchema = z.array(TimestampSchema)

export type TimestampList = z.infer<typeof TimestampListSchema>

export const CounterSchema = z.int()

export type Counter = z.infer<typeof CounterSchema>

export const MetricValueListSchema = z.array(CounterSchema)

export type MetricValueList = z.infer<typeof MetricValueListSchema>

export const MetricDataResultSchema = z
  .object({
    Id: z
      .intersection(QueryIdentifierSchema, z.any().meta({ description: 'The query identifier.' }))
      .exactOptional(),
    Timestamps: z
      .intersection(
        TimestampListSchema,
        z.any().meta({ description: 'A list of timestamps for the metric data results.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MetricValueListSchema,
        z
          .any()
          .meta({
            description: 'A list of values (cumulative / sum) for the metric data results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of a single metric data query.' })

export type MetricDataResult = z.infer<typeof MetricDataResultSchema>

export const MetricDataResultListSchema = z.array(MetricDataResultSchema)

export type MetricDataResultList = z.infer<typeof MetricDataResultListSchema>

export const QueryErrorCodeSchema = z.enum(['INTERNAL_FAILURE', 'ACCESS_DENIED'])

export type QueryErrorCode = z.infer<typeof QueryErrorCodeSchema>

export const QueryErrorMessageSchema = z.string()

export type QueryErrorMessage = z.infer<typeof QueryErrorMessageSchema>

export const MetricDataErrorSchema = z
  .object({
    Id: z
      .intersection(QueryIdentifierSchema, z.any().meta({ description: 'The query identifier.' }))
      .exactOptional(),
    Code: z
      .intersection(
        QueryErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The query error code. Can be one of:</p> <ul> <li> <p> <code>INTERNAL_FAILURE</code> – Amazon SES has failed to process one of the queries.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – You have insufficient access to retrieve metrics based on the given query.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        QueryErrorMessageSchema,
        z.any().meta({ description: 'The error message associated with the current query error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An error corresponding to the unsuccessful processing of a single metric data query.',
  })

export type MetricDataError = z.infer<typeof MetricDataErrorSchema>

export const MetricDataErrorListSchema = z.array(MetricDataErrorSchema)

export type MetricDataErrorList = z.infer<typeof MetricDataErrorListSchema>

export const BatchGetMetricDataResponseSchema = z
  .object({
    Results: z
      .intersection(
        MetricDataResultListSchema,
        z
          .any()
          .meta({ description: 'A list of successfully retrieved <code>MetricDataResult</code>.' }),
      )
      .exactOptional(),
    Errors: z
      .intersection(
        MetricDataErrorListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>MetricDataError</code> encountered while processing your metric data batch request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of processing your metric data batch request' })

export type BatchGetMetricDataResponse = z.infer<typeof BatchGetMetricDataResponseSchema>

export const MetricNamespaceSchema = z.literal('VDM')

export type MetricNamespace = z.infer<typeof MetricNamespaceSchema>

export const MetricSchema = z.enum([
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

export type Metric = z.infer<typeof MetricSchema>

export const MetricDimensionValueSchema = z.string()

export type MetricDimensionValue = z.infer<typeof MetricDimensionValueSchema>

export const DimensionsSchema = z.record(z.string(), MetricDimensionValueSchema)

export type Dimensions = z.infer<typeof DimensionsSchema>

export const BatchGetMetricDataQuerySchema = z
  .object({
    Id: z.intersection(
      QueryIdentifierSchema,
      z.any().meta({ description: 'The query identifier.' }),
    ),
    Namespace: z.intersection(
      MetricNamespaceSchema,
      z.any().meta({ description: 'The query namespace - e.g. <code>VDM</code> ' }),
    ),
    Metric: z.intersection(
      MetricSchema,
      z
        .any()
        .meta({
          description:
            '<p>The queried metric. This can be one of the following:</p> <ul> <li> <p> <code>SEND</code> – Emails sent eligible for tracking in the VDM dashboard. This excludes emails sent to the mailbox simulator and emails addressed to more than one recipient.</p> </li> <li> <p> <code>COMPLAINT</code> – Complaints received for your account. This excludes complaints from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient</p> </li> <li> <p> <code>PERMANENT_BOUNCE</code> – Permanent bounces - i.e. feedback received for emails sent to non-existent mailboxes. Excludes bounces from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>TRANSIENT_BOUNCE</code> – Transient bounces - i.e. feedback received for delivery failures excluding issues with non-existent mailboxes. Excludes bounces from the mailbox simulator, and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>OPEN</code> – Unique open events for emails including open trackers. Excludes opens for emails addressed to more than one recipient.</p> </li> <li> <p> <code>CLICK</code> – Unique click events for emails including wrapped links. Excludes clicks for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator and for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY_OPEN</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without open trackers.</p> </li> <li> <p> <code>DELIVERY_CLICK</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without click trackers.</p> </li> <li> <p> <code>DELIVERY_COMPLAINT</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails addressed to recipients hosted by ISPs with which Amazon SES does not have a feedback loop agreement.</p> </li> </ul>',
        }),
    ),
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains mapping between <code>MetricDimensionName</code> and <code>MetricDimensionValue</code> to filter metrics by.',
          }),
      )
      .exactOptional(),
    StartDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Represents the start date for the query interval.' }),
    ),
    EndDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Represents the end date for the query interval.' }),
    ),
  })
  .meta({ description: 'Represents a single metric data query to include in a batch.' })

export type BatchGetMetricDataQuery = z.infer<typeof BatchGetMetricDataQuerySchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorException = z.infer<typeof InternalServiceErrorExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const CreateConfigurationSetResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateConfigurationSetResponse = z.infer<typeof CreateConfigurationSetResponseSchema>

export const CustomRedirectDomainSchema = z
  .string()
  .meta({ description: 'The domain to use for tracking open and click events.' })

export type CustomRedirectDomain = z.infer<typeof CustomRedirectDomainSchema>

export const TlsPolicySchema = z
  .enum(['REQUIRE', 'OPTIONAL'])
  .meta({
    description:
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
  })

export type TlsPolicy = z.infer<typeof TlsPolicySchema>

export const PoolNameSchema = z.string().meta({ description: 'The name of a dedicated IP pool.' })

export type PoolName = z.infer<typeof PoolNameSchema>

export const EnabledSchema = z.boolean()

export type Enabled = z.infer<typeof EnabledSchema>

export const LastFreshStartSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
  })

export type LastFreshStart = z.infer<typeof LastFreshStartSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want a resource to have a specific tag value, don't specify a value for this parameter. If you don't specify a value, Amazon SES sets the value to an empty string.",
        }),
    ),
  })
  .meta({
    description:
      "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by Amazon Web Services; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your Amazon Web Services account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified Amazon Web Services Region for your Amazon Web Services account.</p> </li> </ul>",
  })

export type Tag = z.infer<typeof TagSchema>

export const SuppressionListReasonSchema = z
  .enum(['BOUNCE', 'COMPLAINT'])
  .meta({
    description:
      '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
  })

export type SuppressionListReason = z.infer<typeof SuppressionListReasonSchema>

export const SuppressionListReasonsSchema = z.array(SuppressionListReasonSchema)

export type SuppressionListReasons = z.infer<typeof SuppressionListReasonsSchema>

export const FeatureStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type FeatureStatus = z.infer<typeof FeatureStatusSchema>

export const DashboardOptionsSchema = z
  .object({
    EngagementMetrics: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for the configuration set.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  })

export type DashboardOptions = z.infer<typeof DashboardOptionsSchema>

export const GuardianOptionsSchema = z
  .object({
    OptimizedSharedDelivery: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for the configuration set.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  })

export type GuardianOptions = z.infer<typeof GuardianOptionsSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateConfigurationSetEventDestinationResponse = z.infer<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'An email sending event type. For example, email sends, opens, and bounces are all email events.',
  })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypesSchema = z.array(EventTypeSchema)

export type EventTypes = z.infer<typeof EventTypesSchema>

export const AmazonResourceNameSchema = z.string()

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = z
  .object({
    IamRoleArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that the Amazon SES API v2 uses to send email events to the Amazon Kinesis Data Firehose stream.',
        }),
    ),
    DeliveryStreamArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that the Amazon SES API v2 sends email events to.',
        }),
    ),
  })
  .meta({
    description:
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  })

export type KinesisFirehoseDestination = z.infer<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  })

export type DimensionName = z.infer<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = z
  .enum(['MESSAGE_TAG', 'EMAIL_HEADER', 'LINK_TAG'])
  .meta({
    description:
      'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
  })

export type DimensionValueSource = z.infer<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = z
  .string()
  .meta({
    description:
      "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
  })

export type DefaultDimensionValue = z.infer<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = z
  .object({
    DimensionName: z.intersection(
      DimensionNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        }),
    ),
    DimensionValueSource: z.intersection(
      DimensionValueSourceSchema,
      z
        .any()
        .meta({
          description:
            'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
        }),
    ),
    DefaultDimensionValue: z.intersection(
      DefaultDimensionValueSchema,
      z
        .any()
        .meta({
          description:
            "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>Can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-), at signs (@), and periods (.).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      'An object that defines the dimension configuration to use when you send email events to Amazon CloudWatch.',
  })

export type CloudWatchDimensionConfiguration = z.infer<
  typeof CloudWatchDimensionConfigurationSchema
>

export const CloudWatchDimensionConfigurationsSchema = z.array(
  CloudWatchDimensionConfigurationSchema,
)

export type CloudWatchDimensionConfigurations = z.infer<
  typeof CloudWatchDimensionConfigurationsSchema
>

export const CloudWatchDestinationSchema = z
  .object({
    DimensionConfigurations: z.intersection(
      CloudWatchDimensionConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
        }),
    ),
  })
  .meta({
    description:
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  })

export type CloudWatchDestination = z.infer<typeof CloudWatchDestinationSchema>

export const SnsDestinationSchema = z
  .object({
    TopicArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
        }),
    ),
  })
  .meta({
    description:
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  })

export type SnsDestination = z.infer<typeof SnsDestinationSchema>

export const PinpointDestinationSchema = z
  .object({
    ApplicationArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Pinpoint project to send email events to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
  })

export type PinpointDestination = z.infer<typeof PinpointDestinationSchema>

export const CreateContactResponseSchema = z.object({})

export type CreateContactResponse = z.infer<typeof CreateContactResponseSchema>

export const TopicNameSchema = z.string()

export type TopicName = z.infer<typeof TopicNameSchema>

export const SubscriptionStatusSchema = z.enum(['OPT_IN', 'OPT_OUT'])

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const TopicPreferenceSchema = z
  .object({
    TopicName: z.intersection(
      TopicNameSchema,
      z.any().meta({ description: 'The name of the topic.' }),
    ),
    SubscriptionStatus: z.intersection(
      SubscriptionStatusSchema,
      z
        .any()
        .meta({
          description:
            "The contact's subscription status to a topic which is either <code>OPT_IN</code> or <code>OPT_OUT</code>.",
        }),
    ),
  })
  .meta({ description: "The contact's preference for being opted-in to or opted-out of a topic." })

export type TopicPreference = z.infer<typeof TopicPreferenceSchema>

export const CreateContactListResponseSchema = z.object({})

export type CreateContactListResponse = z.infer<typeof CreateContactListResponseSchema>

export const DisplayNameSchema = z.string()

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const TopicSchema = z
  .object({
    TopicName: z.intersection(
      TopicNameSchema,
      z.any().meta({ description: 'The name of the topic.' }),
    ),
    DisplayName: z.intersection(
      DisplayNameSchema,
      z.any().meta({ description: 'The name of the topic the contact will see.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description: 'A description of what the topic is about, which the contact will see.',
          }),
      )
      .exactOptional(),
    DefaultSubscriptionStatus: z.intersection(
      SubscriptionStatusSchema,
      z
        .any()
        .meta({
          description:
            'The default subscription status to be applied to a contact if the contact has not noted their preference for subscribing to a topic.',
        }),
    ),
  })
  .meta({
    description:
      'An interest group, theme, or label within a list. Lists can have multiple topics.',
  })

export type Topic = z.infer<typeof TopicSchema>

export const CreateCustomVerificationEmailTemplateResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })

export type CreateCustomVerificationEmailTemplateResponse = z.infer<
  typeof CreateCustomVerificationEmailTemplateResponseSchema
>

export const CreateDedicatedIpPoolResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateDedicatedIpPoolResponse = z.infer<typeof CreateDedicatedIpPoolResponseSchema>

export const ReportIdSchema = z
  .string()
  .meta({ description: 'A unique string that identifies a Deliverability dashboard report.' })

export type ReportId = z.infer<typeof ReportIdSchema>

export const DeliverabilityTestStatusSchema = z
  .enum(['IN_PROGRESS', 'COMPLETED'])
  .meta({
    description:
      'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  })

export type DeliverabilityTestStatus = z.infer<typeof DeliverabilityTestStatusSchema>

export const CreateDeliverabilityTestReportResponseSchema = z
  .object({
    ReportId: z.intersection(
      ReportIdSchema,
      z
        .any()
        .meta({
          description: 'A unique string that identifies the predictive inbox placement test.',
        }),
    ),
    DeliverabilityTestStatus: z.intersection(
      DeliverabilityTestStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
        }),
    ),
  })
  .meta({ description: 'Information about the predictive inbox placement test that you created.' })

export type CreateDeliverabilityTestReportResponse = z.infer<
  typeof CreateDeliverabilityTestReportResponseSchema
>

export const MessageDataSchema = z.string()

export type MessageData = z.infer<typeof MessageDataSchema>

export const CharsetSchema = z.string()

export type Charset = z.infer<typeof CharsetSchema>

export const ContentSchema = z
  .object({
    Data: z.intersection(
      MessageDataSchema,
      z.any().meta({ description: 'The content of the message itself.' }),
    ),
    Charset: z
      .intersection(
        CharsetSchema,
        z
          .any()
          .meta({
            description:
              'The character set for the content. Because of the constraints of the SMTP protocol, Amazon SES uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the content of the email, and optionally a character set specification.',
  })

export type Content = z.infer<typeof ContentSchema>

export const BodySchema = z
  .object({
    Text: z
      .intersection(
        ContentSchema,
        z
          .any()
          .meta({
            description:
              "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
          }),
      )
      .exactOptional(),
    Html: z
      .intersection(
        ContentSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the body of the email message.' })

export type Body = z.infer<typeof BodySchema>

export const MessageSchema = z
  .object({
    Subject: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description:
            'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
        }),
    ),
    Body: z.intersection(
      BodySchema,
      z
        .any()
        .meta({
          description:
            'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
        }),
    ),
  })
  .meta({
    description:
      "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  })

export type Message = z.infer<typeof MessageSchema>

export const RawMessageDataSchema = z
  .string()
  .meta({
    description:
      '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
  })

export type RawMessageData = z.infer<typeof RawMessageDataSchema>

export const RawMessageSchema = z
  .object({
    Data: z.intersection(
      RawMessageDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES supports.</p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Represents the raw content of an email message.' })

export type RawMessage = z.infer<typeof RawMessageSchema>

export const EmailTemplateNameSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
  })

export type EmailTemplateName = z.infer<typeof EmailTemplateNameSchema>

export const EmailTemplateDataSchema = z
  .string()
  .max(262144)
  .meta({
    description:
      'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
  })

export type EmailTemplateData = z.infer<typeof EmailTemplateDataSchema>

export const TemplateSchema = z
  .object({
    TemplateName: z
      .intersection(
        EmailTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations. ',
          }),
      )
      .exactOptional(),
    TemplateArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      )
      .exactOptional(),
    TemplateData: z
      .intersection(
        EmailTemplateDataSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the email template to use for an email message, and the values to use for any message variables in that template. An <i>email template</i> is a type of message template that contains content that you want to define, save, and reuse in email messages that you send.',
  })

export type Template = z.infer<typeof TemplateSchema>

export const AccountSuspendedExceptionSchema = z.any()

export type AccountSuspendedException = z.infer<typeof AccountSuspendedExceptionSchema>

export const SendingPausedExceptionSchema = z.any()

export type SendingPausedException = z.infer<typeof SendingPausedExceptionSchema>

export const MessageRejectedSchema = z.any()

export type MessageRejected = z.infer<typeof MessageRejectedSchema>

export const MailFromDomainNotVerifiedExceptionSchema = z.any()

export type MailFromDomainNotVerifiedException = z.infer<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const IdentityTypeSchema = z.enum(['EMAIL_ADDRESS', 'DOMAIN', 'MANAGED_DOMAIN'])

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const DkimStatusSchema = z
  .enum(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE', 'NOT_STARTED'])
  .meta({
    description:
      "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
  })

export type DkimStatus = z.infer<typeof DkimStatusSchema>

export const DnsTokenSchema = z.string()

export type DnsToken = z.infer<typeof DnsTokenSchema>

export const DnsTokenListSchema = z.array(DnsTokenSchema)

export type DnsTokenList = z.infer<typeof DnsTokenListSchema>

export const DkimSigningAttributesOriginSchema = z.enum(['AWS_SES', 'EXTERNAL'])

export type DkimSigningAttributesOrigin = z.infer<typeof DkimSigningAttributesOriginSchema>

export const DkimSigningKeyLengthSchema = z.enum(['RSA_1024_BIT', 'RSA_2048_BIT'])

export type DkimSigningKeyLength = z.infer<typeof DkimSigningKeyLengthSchema>

export const DkimAttributesSchema = z
  .object({
    SigningEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "If the value is <code>true</code>, then the messages that you send from the identity are signed using DKIM. If the value is <code>false</code>, then the messages that you send from the identity aren't DKIM-signed.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DkimStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Describes whether or not Amazon SES has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Tokens: z
      .intersection(
        DnsTokenListSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector for the public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
          }),
      )
      .exactOptional(),
    SigningAttributesOrigin: z
      .intersection(
        DkimSigningAttributesOriginSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that indicates how DKIM was configured for the identity. These are the possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Indicates that DKIM was configured for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Indicates that DKIM was configured for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextSigningKeyLength: z
      .intersection(
        DkimSigningKeyLengthSchema,
        z
          .any()
          .meta({
            description:
              '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
          }),
      )
      .exactOptional(),
    CurrentSigningKeyLength: z
      .intersection(
        DkimSigningKeyLengthSchema,
        z.any().meta({ description: '[Easy DKIM] The key length of the DKIM key pair in use.' }),
      )
      .exactOptional(),
    LastKeyGenerationTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: '[Easy DKIM] The last time a key pair was generated for this identity.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that contains information about the DKIM authentication status for an email identity.</p> <p>Amazon SES determines the authentication status by searching for specific records in the DNS configuration for the domain. If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain. If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that\'s paired with the private key that you specified in the process of creating the identity</p>',
  })

export type DkimAttributes = z.infer<typeof DkimAttributesSchema>

export const CreateEmailIdentityResponseSchema = z
  .object({
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
          }),
      )
      .exactOptional(),
    VerifiedForSendingStatus: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          }),
      )
      .exactOptional(),
    DkimAttributes: z
      .intersection(
        DkimAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the DKIM attributes for the identity.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>If the email identity is a domain, this object contains information about the DKIM verification status for the domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  })

export type CreateEmailIdentityResponse = z.infer<typeof CreateEmailIdentityResponseSchema>

export const SelectorSchema = z
  .string()
  .regex(/^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9]))$/)
  .min(1)
  .max(63)

export type Selector = z.infer<typeof SelectorSchema>

export const PrivateKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9+\/]+={0,2}$/)
  .min(1)
  .max(20480)

export type PrivateKey = z.infer<typeof PrivateKeySchema>

export const CreateEmailIdentityPolicyResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateEmailIdentityPolicyResponse = z.infer<
  typeof CreateEmailIdentityPolicyResponseSchema
>

export const CreateEmailTemplateResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })

export type CreateEmailTemplateResponse = z.infer<typeof CreateEmailTemplateResponseSchema>

export const EmailTemplateSubjectSchema = z
  .string()
  .meta({ description: 'The subject line of the email.' })

export type EmailTemplateSubject = z.infer<typeof EmailTemplateSubjectSchema>

export const EmailTemplateTextSchema = z
  .string()
  .meta({
    description:
      'The email body that will be visible to recipients whose email clients do not display HTML.',
  })

export type EmailTemplateText = z.infer<typeof EmailTemplateTextSchema>

export const EmailTemplateHtmlSchema = z
  .string()
  .meta({ description: 'The HTML body of the email.' })

export type EmailTemplateHtml = z.infer<typeof EmailTemplateHtmlSchema>

export const JobIdSchema = z
  .string()
  .min(1)
  .meta({ description: 'A string that represents the import job ID.' })

export type JobId = z.infer<typeof JobIdSchema>

export const CreateImportJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'A string that represents the import job ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type CreateImportJobResponse = z.infer<typeof CreateImportJobResponseSchema>

export const SuppressionListImportActionSchema = z
  .enum(['DELETE', 'PUT'])
  .meta({
    description:
      '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list.</p> </li> <li> <p>DELETE: remove the address from the suppression list.</p> </li> </ul>',
  })

export type SuppressionListImportAction = z.infer<typeof SuppressionListImportActionSchema>

export const SuppressionListDestinationSchema = z
  .object({
    SuppressionListImportAction: z.intersection(
      SuppressionListImportActionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the suppression list.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'An object that contains details about the action of suppression list.' })

export type SuppressionListDestination = z.infer<typeof SuppressionListDestinationSchema>

export const ContactListNameSchema = z.string()

export type ContactListName = z.infer<typeof ContactListNameSchema>

export const ContactListImportActionSchema = z.enum(['DELETE', 'PUT'])

export type ContactListImportAction = z.infer<typeof ContactListImportActionSchema>

export const ContactListDestinationSchema = z
  .object({
    ContactListName: z.intersection(
      ContactListNameSchema,
      z.any().meta({ description: 'The name of the contact list.' }),
    ),
    ContactListImportAction: z.intersection(
      ContactListImportActionSchema,
      z
        .any()
        .meta({
          description:
            '<p>&gt;The type of action to perform on the addresses. The following are the possible values:</p> <ul> <li> <p>PUT: add the addresses to the contact list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the contact list.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'An object that contains details about the action of a contact list.' })

export type ContactListDestination = z.infer<typeof ContactListDestinationSchema>

export const S3UrlSchema = z
  .string()
  .regex(/^s3:\/\/([^\/]+)\/(.*?([^\/]+)\/?)$/)
  .meta({
    description:
      'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
  })

export type S3Url = z.infer<typeof S3UrlSchema>

export const DataFormatSchema = z
  .enum(['CSV', 'JSON'])
  .meta({ description: "The data format of the import job's data source." })

export type DataFormat = z.infer<typeof DataFormatSchema>

export const DeleteConfigurationSetResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteConfigurationSetResponse = z.infer<typeof DeleteConfigurationSetResponseSchema>

export const DeleteConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteConfigurationSetEventDestinationResponse = z.infer<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const DeleteContactResponseSchema = z.object({})

export type DeleteContactResponse = z.infer<typeof DeleteContactResponseSchema>

export const DeleteContactListResponseSchema = z.object({})

export type DeleteContactListResponse = z.infer<typeof DeleteContactListResponseSchema>

export const DeleteCustomVerificationEmailTemplateResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })

export type DeleteCustomVerificationEmailTemplateResponse = z.infer<
  typeof DeleteCustomVerificationEmailTemplateResponseSchema
>

export const DeleteDedicatedIpPoolResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteDedicatedIpPoolResponse = z.infer<typeof DeleteDedicatedIpPoolResponseSchema>

export const DeleteEmailIdentityResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteEmailIdentityResponse = z.infer<typeof DeleteEmailIdentityResponseSchema>

export const DeleteEmailIdentityPolicyResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteEmailIdentityPolicyResponse = z.infer<
  typeof DeleteEmailIdentityPolicyResponseSchema
>

export const DeleteEmailTemplateResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })

export type DeleteEmailTemplateResponse = z.infer<typeof DeleteEmailTemplateResponseSchema>

export const DeleteSuppressedDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type DeleteSuppressedDestinationResponse = z.infer<
  typeof DeleteSuppressedDestinationResponseSchema
>

export const GeneralEnforcementStatusSchema = z.string()

export type GeneralEnforcementStatus = z.infer<typeof GeneralEnforcementStatusSchema>

export const Max24HourSendSchema = z.number()

export type Max24HourSend = z.infer<typeof Max24HourSendSchema>

export const MaxSendRateSchema = z.number()

export type MaxSendRate = z.infer<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = z.number()

export type SentLast24Hours = z.infer<typeof SentLast24HoursSchema>

export const SendQuotaSchema = z
  .object({
    Max24HourSend: z
      .intersection(
        Max24HourSendSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of emails that you can send in the current Amazon Web Services Region over a 24-hour period. A value of -1 signifies an unlimited quota. (This value is also referred to as your <i>sending quota</i>.)',
          }),
      )
      .exactOptional(),
    MaxSendRate: z
      .intersection(
        MaxSendRateSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of emails that you can send per second in the current Amazon Web Services Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
          }),
      )
      .exactOptional(),
    SentLast24Hours: z
      .intersection(
        SentLast24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The number of emails sent from your Amazon SES account in the current Amazon Web Services Region over the past 24 hours.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
  })

export type SendQuota = z.infer<typeof SendQuotaSchema>

export const SuppressionAttributesSchema = z
  .object({
    SuppressedReasons: z
      .intersection(
        SuppressionListReasonsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
  })

export type SuppressionAttributes = z.infer<typeof SuppressionAttributesSchema>

export const MailTypeSchema = z.enum(['MARKETING', 'TRANSACTIONAL'])

export type MailType = z.infer<typeof MailTypeSchema>

export const WebsiteURLSchema = z
  .string()
  .regex(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)
  .min(1)
  .max(1000)

export type WebsiteURL = z.infer<typeof WebsiteURLSchema>

export const ContactLanguageSchema = z.enum(['EN', 'JA'])

export type ContactLanguage = z.infer<typeof ContactLanguageSchema>

export const UseCaseDescriptionSchema = z.string().min(1).max(5000)

export type UseCaseDescription = z.infer<typeof UseCaseDescriptionSchema>

export const AdditionalContactEmailAddressSchema = z
  .string()
  .regex(/^(.+)@(.+)$/)
  .min(6)
  .max(254)

export type AdditionalContactEmailAddress = z.infer<typeof AdditionalContactEmailAddressSchema>

export const AdditionalContactEmailAddressesSchema = z
  .array(AdditionalContactEmailAddressSchema)
  .min(1)
  .max(4)

export type AdditionalContactEmailAddresses = z.infer<typeof AdditionalContactEmailAddressesSchema>

export const ReviewStatusSchema = z.enum(['PENDING', 'FAILED', 'GRANTED', 'DENIED'])

export type ReviewStatus = z.infer<typeof ReviewStatusSchema>

export const CaseIdSchema = z.string()

export type CaseId = z.infer<typeof CaseIdSchema>

export const ReviewDetailsSchema = z
  .object({
    Status: z
      .intersection(
        ReviewStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the latest review of your account. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – We have received your appeal and are in the process of reviewing it.</p> </li> <li> <p> <code>GRANTED</code> – Your appeal has been reviewed and your production access has been granted.</p> </li> <li> <p> <code>DENIED</code> – Your appeal has been reviewed and your production access has been denied.</p> </li> <li> <p> <code>FAILED</code> – An internal error occurred and we didn't receive your appeal. You can submit your appeal again.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CaseId: z
      .intersection(
        CaseIdSchema,
        z.any().meta({ description: 'The associated support center case ID (if any).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains information about your account details review.' })

export type ReviewDetails = z.infer<typeof ReviewDetailsSchema>

export const AccountDetailsSchema = z
  .object({
    MailType: z
      .intersection(
        MailTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of email your account is sending. The mail type can be one of the following:</p> <ul> <li> <p> <code>MARKETING</code> – Most of your sending traffic is to keep your customers informed of your latest offering.</p> </li> <li> <p> <code>TRANSACTIONAL</code> – Most of your sending traffic is to communicate during a transaction with a customer.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    WebsiteURL: z
      .intersection(
        WebsiteURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL of your website. This information helps us better understand the type of content that you plan to send.',
          }),
      )
      .exactOptional(),
    ContactLanguage: z
      .intersection(
        ContactLanguageSchema,
        z
          .any()
          .meta({
            description:
              'The language you would prefer for the case. The contact language can be one of <code>ENGLISH</code> or <code>JAPANESE</code>.',
          }),
      )
      .exactOptional(),
    UseCaseDescription: z
      .intersection(
        UseCaseDescriptionSchema,
        z.any().meta({ description: 'A description of the types of email that you plan to send.' }),
      )
      .exactOptional(),
    AdditionalContactEmailAddresses: z
      .intersection(
        AdditionalContactEmailAddressesSchema,
        z
          .any()
          .meta({
            description:
              'Additional email addresses where updates are sent about your account review process.',
          }),
      )
      .exactOptional(),
    ReviewDetails: z
      .intersection(
        ReviewDetailsSchema,
        z
          .any()
          .meta({
            description: 'Information about the review of the latest details you submitted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains information about your account details.' })

export type AccountDetails = z.infer<typeof AccountDetailsSchema>

export const DashboardAttributesSchema = z
  .object({
    EngagementMetrics: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for your account.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  })

export type DashboardAttributes = z.infer<typeof DashboardAttributesSchema>

export const GuardianAttributesSchema = z
  .object({
    OptimizedSharedDelivery: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for your account.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  })

export type GuardianAttributes = z.infer<typeof GuardianAttributesSchema>

export const VdmAttributesSchema = z
  .object({
    VdmEnabled: z.intersection(
      FeatureStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
        }),
    ),
    DashboardAttributes: z
      .intersection(
        DashboardAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
          }),
      )
      .exactOptional(),
    GuardianAttributes: z
      .intersection(
        GuardianAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The VDM attributes that apply to your Amazon SES account.' })

export type VdmAttributes = z.infer<typeof VdmAttributesSchema>

export const GetAccountResponseSchema = z
  .object({
    DedicatedIpAutoWarmupEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
          }),
      )
      .exactOptional(),
    EnforcementStatus: z
      .intersection(
        GeneralEnforcementStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The reputation status of your Amazon SES account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified potential issues with your Amazon SES account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ProductionAccessEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether or not your account has production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          }),
      )
      .exactOptional(),
    SendQuota: z
      .intersection(
        SendQuotaSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not email sending is enabled for your Amazon SES account in the current Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    SuppressionAttributes: z
      .intersection(
        SuppressionAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    Details: z
      .intersection(
        AccountDetailsSchema,
        z.any().meta({ description: 'An object that defines your account details.' }),
      )
      .exactOptional(),
    VdmAttributes: z
      .intersection(
        VdmAttributesSchema,
        z.any().meta({ description: 'The VDM attributes that apply to your Amazon SES account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of details about the email-sending capabilities of your Amazon SES account in the current Amazon Web Services Region.',
  })

export type GetAccountResponse = z.infer<typeof GetAccountResponseSchema>

export const RblNameSchema = z
  .string()
  .meta({ description: 'The name of a blacklist that an IP address was found on.' })

export type RblName = z.infer<typeof RblNameSchema>

export const BlacklistingDescriptionSchema = z
  .string()
  .meta({ description: 'A description of the blacklisting event.' })

export type BlacklistingDescription = z.infer<typeof BlacklistingDescriptionSchema>

export const BlacklistEntrySchema = z
  .object({
    RblName: z
      .intersection(
        RblNameSchema,
        z.any().meta({ description: 'The name of the blacklist that the IP address appears on.' }),
      )
      .exactOptional(),
    ListingTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the blacklisting event occurred.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        BlacklistingDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  })

export type BlacklistEntry = z.infer<typeof BlacklistEntrySchema>

export const BlacklistEntriesSchema = z.array(BlacklistEntrySchema)

export type BlacklistEntries = z.infer<typeof BlacklistEntriesSchema>

export const BlacklistReportSchema = z.record(z.string(), BlacklistEntriesSchema)

export type BlacklistReport = z.infer<typeof BlacklistReportSchema>

export const GetBlacklistReportsResponseSchema = z
  .object({
    BlacklistReport: z.intersection(
      BlacklistReportSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
        }),
    ),
  })
  .meta({ description: 'An object that contains information about blacklist events.' })

export type GetBlacklistReportsResponse = z.infer<typeof GetBlacklistReportsResponseSchema>

export const BlacklistItemNameSchema = z
  .string()
  .meta({ description: 'An IP address that you want to obtain blacklist information for.' })

export type BlacklistItemName = z.infer<typeof BlacklistItemNameSchema>

export const ConfigurationSetNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
  })

export type ConfigurationSetName = z.infer<typeof ConfigurationSetNameSchema>

export const TrackingOptionsSchema = z
  .object({
    CustomRedirectDomain: z.intersection(
      CustomRedirectDomainSchema,
      z.any().meta({ description: 'The domain to use for tracking open and click events.' }),
    ),
  })
  .meta({
    description:
      "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
  })

export type TrackingOptions = z.infer<typeof TrackingOptionsSchema>

export const DeliveryOptionsSchema = z
  .object({
    TlsPolicy: z
      .intersection(
        TlsPolicySchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          }),
      )
      .exactOptional(),
    SendingPoolName: z
      .intersection(
        PoolNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the dedicated IP pool to associate with the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used to associate a configuration set with a dedicated IP pool.' })

export type DeliveryOptions = z.infer<typeof DeliveryOptionsSchema>

export const ReputationOptionsSchema = z
  .object({
    ReputationMetricsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
    LastFreshStart: z
      .intersection(
        LastFreshStartSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
  })

export type ReputationOptions = z.infer<typeof ReputationOptionsSchema>

export const SendingOptionsSchema = z
  .object({
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
  })

export type SendingOptions = z.infer<typeof SendingOptionsSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const SuppressionOptionsSchema = z
  .object({
    SuppressedReasons: z
      .intersection(
        SuppressionListReasonsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the suppression list preferences for your account.',
  })

export type SuppressionOptions = z.infer<typeof SuppressionOptionsSchema>

export const VdmOptionsSchema = z
  .object({
    DashboardOptions: z
      .intersection(
        DashboardOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
          }),
      )
      .exactOptional(),
    GuardianOptions: z
      .intersection(
        GuardianOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
  })

export type VdmOptions = z.infer<typeof VdmOptionsSchema>

export const GetConfigurationSetResponseSchema = z
  .object({
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z.any().meta({ description: 'The name of the configuration set.' }),
      )
      .exactOptional(),
    TrackingOptions: z
      .intersection(
        TrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    DeliveryOptions: z
      .intersection(
        DeliveryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    ReputationOptions: z
      .intersection(
        ReputationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
          }),
      )
      .exactOptional(),
    SendingOptions: z
      .intersection(
        SendingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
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
              'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
          }),
      )
      .exactOptional(),
    SuppressionOptions: z
      .intersection(
        SuppressionOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the suppression list preferences for your account.',
          }),
      )
      .exactOptional(),
    VdmOptions: z
      .intersection(
        VdmOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the VDM preferences for your configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a configuration set.' })

export type GetConfigurationSetResponse = z.infer<typeof GetConfigurationSetResponseSchema>

export const EventDestinationNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
  })

export type EventDestinationName = z.infer<typeof EventDestinationNameSchema>

export const EventDestinationSchema = z
  .object({
    Name: z.intersection(
      EventDestinationNameSchema,
      z.any().meta({ description: 'A name that identifies the event destination.' }),
    ),
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          }),
      )
      .exactOptional(),
    MatchingEventTypes: z.intersection(
      EventTypesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The types of events that Amazon SES sends to the specified event destinations.</p> <ul> <li> <p> <code>SEND</code> - The send request was successful and SES will attempt to deliver the message to the recipient’s mail server. (If account-level or global suppression is being used, SES will still count it as a send, but delivery is suppressed.)</p> </li> <li> <p> <code>REJECT</code> - SES accepted the email, but determined that it contained a virus and didn’t attempt to deliver it to the recipient’s mail server.</p> </li> <li> <p> <code>BOUNCE</code> - (<i>Hard bounce</i>) The recipient\'s mail server permanently rejected the email. (<i>Soft bounces</i> are only included when SES fails to deliver the email after retrying for a period of time.)</p> </li> <li> <p> <code>COMPLAINT</code> - The email was successfully delivered to the recipient’s mail server, but the recipient marked it as spam.</p> </li> <li> <p> <code>DELIVERY</code> - SES successfully delivered the email to the recipient\'s mail server.</p> </li> <li> <p> <code>OPEN</code> - The recipient received the message and opened it in their email client.</p> </li> <li> <p> <code>CLICK</code> - The recipient clicked one or more links in the email.</p> </li> <li> <p> <code>RENDERING_FAILURE</code> - The email wasn\'t sent because of a template rendering issue. This event type can occur when template data is missing, or when there is a mismatch between template parameters and data. (This event type only occurs when you send email using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendTemplatedEmail.html"> <code>SendTemplatedEmail</code> </a> or <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendBulkTemplatedEmail.html"> <code>SendBulkTemplatedEmail</code> </a> API operations.) </p> </li> <li> <p> <code>DELIVERY_DELAY</code> - The email couldn\'t be delivered to the recipient’s mail server because a temporary issue occurred. Delivery delays can occur, for example, when the recipient\'s inbox is full, or when the receiving email server experiences a transient issue.</p> </li> <li> <p> <code>SUBSCRIPTION</code> - The email was successfully delivered, but the recipient updated their subscription preferences by clicking on an <i>unsubscribe</i> link as part of your <a href="https://docs.aws.amazon.com/ses/latest/dg/sending-email-subscription-management.html">subscription management</a>.</p> </li> </ul>',
        }),
    ),
    KinesisFirehoseDestination: z
      .intersection(
        KinesisFirehoseDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
          }),
      )
      .exactOptional(),
    CloudWatchDestination: z
      .intersection(
        CloudWatchDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          }),
      )
      .exactOptional(),
    SnsDestination: z
      .intersection(
        SnsDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          }),
      )
      .exactOptional(),
    PinpointDestination: z
      .intersection(
        PinpointDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In the Amazon SES API v2, <i>events</i> include message sends, deliveries, opens, clicks, bounces, complaints and delivery delays. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  })

export type EventDestination = z.infer<typeof EventDestinationSchema>

export const EventDestinationsSchema = z.array(EventDestinationSchema)

export type EventDestinations = z.infer<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = z
  .object({
    EventDestinations: z
      .intersection(
        EventDestinationsSchema,
        z
          .any()
          .meta({
            description:
              'An array that includes all of the events destinations that have been configured for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an event destination for a configuration set.' })

export type GetConfigurationSetEventDestinationsResponse = z.infer<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const EmailAddressSchema = z.string()

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const TopicPreferenceListSchema = z.array(TopicPreferenceSchema)

export type TopicPreferenceList = z.infer<typeof TopicPreferenceListSchema>

export const UnsubscribeAllSchema = z.boolean()

export type UnsubscribeAll = z.infer<typeof UnsubscribeAllSchema>

export const AttributesDataSchema = z.string()

export type AttributesData = z.infer<typeof AttributesDataSchema>

export const GetContactResponseSchema = z.object({
  ContactListName: z
    .intersection(
      ContactListNameSchema,
      z.any().meta({ description: 'The name of the contact list to which the contact belongs.' }),
    )
    .exactOptional(),
  EmailAddress: z
    .intersection(EmailAddressSchema, z.any().meta({ description: "The contact's email address." }))
    .exactOptional(),
  TopicPreferences: z
    .intersection(
      TopicPreferenceListSchema,
      z
        .any()
        .meta({
          description:
            "The contact's preference for being opted-in to or opted-out of a topic.&gt;",
        }),
    )
    .exactOptional(),
  TopicDefaultPreferences: z
    .intersection(
      TopicPreferenceListSchema,
      z.any().meta({ description: 'The default topic preferences applied to the contact.' }),
    )
    .exactOptional(),
  UnsubscribeAll: z
    .intersection(
      UnsubscribeAllSchema,
      z
        .any()
        .meta({
          description:
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        }),
    )
    .exactOptional(),
  AttributesData: z
    .intersection(
      AttributesDataSchema,
      z.any().meta({ description: 'The attribute data attached to a contact.' }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp noting when the contact was created.' }),
    )
    .exactOptional(),
  LastUpdatedTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: "A timestamp noting the last time the contact's information was updated.",
        }),
    )
    .exactOptional(),
})

export type GetContactResponse = z.infer<typeof GetContactResponseSchema>

export const TopicsSchema = z.array(TopicSchema)

export type Topics = z.infer<typeof TopicsSchema>

export const GetContactListResponseSchema = z.object({
  ContactListName: z
    .intersection(
      ContactListNameSchema,
      z.any().meta({ description: 'The name of the contact list.' }),
    )
    .exactOptional(),
  Topics: z
    .intersection(
      TopicsSchema,
      z
        .any()
        .meta({
          description:
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of what the contact list is about.' }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp noting when the contact list was created.' }),
    )
    .exactOptional(),
  LastUpdatedTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp noting the last time the contact list was updated.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with a contact list.' }),
    )
    .exactOptional(),
})

export type GetContactListResponse = z.infer<typeof GetContactListResponseSchema>

export const TemplateContentSchema = z
  .string()
  .meta({ description: 'The content of the custom verification email template.' })

export type TemplateContent = z.infer<typeof TemplateContentSchema>

export const SuccessRedirectionURLSchema = z
  .string()
  .meta({
    description:
      'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
  })

export type SuccessRedirectionURL = z.infer<typeof SuccessRedirectionURLSchema>

export const FailureRedirectionURLSchema = z
  .string()
  .meta({
    description:
      'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
  })

export type FailureRedirectionURL = z.infer<typeof FailureRedirectionURLSchema>

export const GetCustomVerificationEmailTemplateResponseSchema = z
  .object({
    TemplateName: z
      .intersection(
        EmailTemplateNameSchema,
        z.any().meta({ description: 'The name of the custom verification email template.' }),
      )
      .exactOptional(),
    FromEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address that the custom verification email is sent from.',
          }),
      )
      .exactOptional(),
    TemplateSubject: z
      .intersection(
        EmailTemplateSubjectSchema,
        z.any().meta({ description: 'The subject line of the custom verification email.' }),
      )
      .exactOptional(),
    TemplateContent: z
      .intersection(
        TemplateContentSchema,
        z.any().meta({ description: 'The content of the custom verification email.' }),
      )
      .exactOptional(),
    SuccessRedirectionURL: z
      .intersection(
        SuccessRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          }),
      )
      .exactOptional(),
    FailureRedirectionURL: z
      .intersection(
        FailureRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The following elements are returned by the service.' })

export type GetCustomVerificationEmailTemplateResponse = z.infer<
  typeof GetCustomVerificationEmailTemplateResponseSchema
>

export const IpSchema = z.string().meta({ description: 'An IPv4 address.' })

export type Ip = z.infer<typeof IpSchema>

export const WarmupStatusSchema = z
  .enum(['IN_PROGRESS', 'DONE'])
  .meta({ description: 'The warmup status of a dedicated IP.' })

export type WarmupStatus = z.infer<typeof WarmupStatusSchema>

export const Percentage100WrapperSchema = z.int()

export type Percentage100Wrapper = z.infer<typeof Percentage100WrapperSchema>

export const DedicatedIpSchema = z
  .object({
    Ip: z.intersection(IpSchema, z.any().meta({ description: 'An IPv4 address.' })),
    WarmupStatus: z.intersection(
      WarmupStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
        }),
    ),
    WarmupPercentage: z.intersection(
      Percentage100WrapperSchema,
      z
        .any()
        .meta({
          description:
            'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
        }),
    ),
    PoolName: z
      .intersection(
        PoolNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the dedicated IP pool that the IP address is associated with.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a dedicated IP address that is associated with your Amazon SES account.</p> <p>To learn more about requesting dedicated IP addresses, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/dedicated-ip-case.html">Requesting and Relinquishing Dedicated IP Addresses</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  })

export type DedicatedIp = z.infer<typeof DedicatedIpSchema>

export const GetDedicatedIpResponseSchema = z
  .object({
    DedicatedIp: z
      .intersection(
        DedicatedIpSchema,
        z
          .any()
          .meta({
            description: 'An object that contains information about a dedicated IP address.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a dedicated IP address.' })

export type GetDedicatedIpResponse = z.infer<typeof GetDedicatedIpResponseSchema>

export const ScalingModeSchema = z.enum(['STANDARD', 'MANAGED'])

export type ScalingMode = z.infer<typeof ScalingModeSchema>

export const DedicatedIpPoolSchema = z
  .object({
    PoolName: z.intersection(
      PoolNameSchema,
      z.any().meta({ description: 'The name of the dedicated IP pool.' }),
    ),
    ScalingMode: z.intersection(
      ScalingModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the dedicated IP pool.</p> <ul> <li> <p> <code>STANDARD</code> – A dedicated IP pool where you can control which IPs are part of the pool.</p> </li> <li> <p> <code>MANAGED</code> – A dedicated IP pool where the reputation and number of IPs are automatically managed by Amazon SES.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Contains information about a dedicated IP pool.' })

export type DedicatedIpPool = z.infer<typeof DedicatedIpPoolSchema>

export const GetDedicatedIpPoolResponseSchema = z
  .object({
    DedicatedIpPool: z
      .intersection(
        DedicatedIpPoolSchema,
        z
          .any()
          .meta({ description: 'An object that contains information about a dedicated IP pool.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The following element is returned by the service.' })

export type GetDedicatedIpPoolResponse = z.infer<typeof GetDedicatedIpPoolResponseSchema>

export const DedicatedIpListSchema = z
  .array(DedicatedIpSchema)
  .meta({
    description:
      'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
  })

export type DedicatedIpList = z.infer<typeof DedicatedIpListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetDedicatedIpsResponseSchema = z
  .object({
    DedicatedIps: z
      .intersection(
        DedicatedIpListSchema,
        z
          .any()
          .meta({
            description:
              'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the dedicated IP addresses that are associated with your Amazon Web Services account.',
  })

export type GetDedicatedIpsResponse = z.infer<typeof GetDedicatedIpsResponseSchema>

export const DeliverabilityDashboardAccountStatusSchema = z
  .enum(['ACTIVE', 'PENDING_EXPIRATION', 'DISABLED'])
  .meta({
    description:
      'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
  })

export type DeliverabilityDashboardAccountStatus = z.infer<
  typeof DeliverabilityDashboardAccountStatusSchema
>

export const DomainSchema = z.string()

export type Domain = z.infer<typeof DomainSchema>

export const IspNameSchema = z.string().meta({ description: 'The name of an email provider.' })

export type IspName = z.infer<typeof IspNameSchema>

export const IspNameListSchema = z.array(IspNameSchema)

export type IspNameList = z.infer<typeof IspNameListSchema>

export const InboxPlacementTrackingOptionSchema = z
  .object({
    Global: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether inbox placement data is being tracked for the domain.',
          }),
      )
      .exactOptional(),
    TrackedIsps: z
      .intersection(
        IspNameListSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings, one for each major email provider that the inbox placement data applies to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your Amazon Web Services account. This data is available only if you enabled the Deliverability dashboard for the domain.',
  })

export type InboxPlacementTrackingOption = z.infer<typeof InboxPlacementTrackingOptionSchema>

export const DomainDeliverabilityTrackingOptionSchema = z
  .object({
    Domain: z
      .intersection(
        DomainSchema,
        z
          .any()
          .meta({
            description:
              'A verified domain that’s associated with your Amazon Web Services account and currently has an active Deliverability dashboard subscription.',
          }),
      )
      .exactOptional(),
    SubscriptionStartDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date when you enabled the Deliverability dashboard for the domain.',
          }),
      )
      .exactOptional(),
    InboxPlacementTrackingOption: z
      .intersection(
        InboxPlacementTrackingOptionSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the inbox placement data settings for the domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  })

export type DomainDeliverabilityTrackingOption = z.infer<
  typeof DomainDeliverabilityTrackingOptionSchema
>

export const DomainDeliverabilityTrackingOptionsSchema = z
  .array(DomainDeliverabilityTrackingOptionSchema)
  .meta({
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  })

export type DomainDeliverabilityTrackingOptions = z.infer<
  typeof DomainDeliverabilityTrackingOptionsSchema
>

export const GetDeliverabilityDashboardOptionsResponseSchema = z
  .object({
    DashboardEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the Deliverability dashboard is enabled. If this value is <code>true</code>, the dashboard is enabled.',
        }),
    ),
    SubscriptionExpiryDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
          }),
      )
      .exactOptional(),
    AccountStatus: z
      .intersection(
        DeliverabilityDashboardAccountStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
          }),
      )
      .exactOptional(),
    ActiveSubscribedDomains: z
      .intersection(
        DomainDeliverabilityTrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
          }),
      )
      .exactOptional(),
    PendingExpirationSubscribedDomains: z
      .intersection(
        DomainDeliverabilityTrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that shows the status of the Deliverability dashboard.' })

export type GetDeliverabilityDashboardOptionsResponse = z.infer<
  typeof GetDeliverabilityDashboardOptionsResponseSchema
>

export const ReportNameSchema = z
  .string()
  .meta({
    description:
      'A name that helps you identify a report generated by the Deliverability dashboard.',
  })

export type ReportName = z.infer<typeof ReportNameSchema>

export const DeliverabilityTestSubjectSchema = z
  .string()
  .meta({
    description:
      'The subject line for an email that you submitted in a predictive inbox placement test.',
  })

export type DeliverabilityTestSubject = z.infer<typeof DeliverabilityTestSubjectSchema>

export const DeliverabilityTestReportSchema = z
  .object({
    ReportId: z
      .intersection(
        ReportIdSchema,
        z
          .any()
          .meta({
            description: 'A unique string that identifies the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    ReportName: z
      .intersection(
        ReportNameSchema,
        z
          .any()
          .meta({
            description: 'A name that helps you identify a predictive inbox placement test report.',
          }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        DeliverabilityTestSubjectSchema,
        z
          .any()
          .meta({
            description:
              'The subject line for an email that you submitted in a predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    FromEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The sender address that you specified for the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the predictive inbox placement test was created.',
          }),
      )
      .exactOptional(),
    DeliverabilityTestStatus: z
      .intersection(
        DeliverabilityTestStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that contains metadata related to a predictive inbox placement test.',
  })

export type DeliverabilityTestReport = z.infer<typeof DeliverabilityTestReportSchema>

export const PercentageSchema = z
  .number()
  .meta({ description: 'An object that contains information about inbox placement percentages.' })

export type Percentage = z.infer<typeof PercentageSchema>

export const PlacementStatisticsSchema = z
  .object({
    InboxPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
          }),
      )
      .exactOptional(),
    SpamPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
          }),
      )
      .exactOptional(),
    MissingPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
          }),
      )
      .exactOptional(),
    SpfPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
    DkimPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains inbox placement data for an email provider.' })

export type PlacementStatistics = z.infer<typeof PlacementStatisticsSchema>

export const IspPlacementSchema = z
  .object({
    IspName: z
      .intersection(
        IspNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the email provider that the inbox placement data applies to.',
          }),
      )
      .exactOptional(),
    PlacementStatistics: z
      .intersection(
        PlacementStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains inbox placement metrics for a specific email provider.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  })

export type IspPlacement = z.infer<typeof IspPlacementSchema>

export const IspPlacementsSchema = z.array(IspPlacementSchema)

export type IspPlacements = z.infer<typeof IspPlacementsSchema>

export const MessageContentSchema = z
  .string()
  .meta({ description: 'The body of an email message.' })

export type MessageContent = z.infer<typeof MessageContentSchema>

export const GetDeliverabilityTestReportResponseSchema = z
  .object({
    DeliverabilityTestReport: z.intersection(
      DeliverabilityTestReportSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the results of the predictive inbox placement test.',
        }),
    ),
    OverallPlacement: z.intersection(
      PlacementStatisticsSchema,
      z
        .any()
        .meta({
          description:
            "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
        }),
    ),
    IspPlacements: z.intersection(
      IspPlacementsSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
        }),
    ),
    Message: z
      .intersection(
        MessageContentSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the message that you sent when you performed this predictive inbox placement test.',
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
              'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The results of the predictive inbox placement test.' })

export type GetDeliverabilityTestReportResponse = z.infer<
  typeof GetDeliverabilityTestReportResponseSchema
>

export const CampaignIdSchema = z.string()

export type CampaignId = z.infer<typeof CampaignIdSchema>

export const ImageUrlSchema = z.string()

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const SubjectSchema = z.string()

export type Subject = z.infer<typeof SubjectSchema>

export const IdentitySchema = z.string().min(1)

export type Identity = z.infer<typeof IdentitySchema>

export const IpListSchema = z.array(IpSchema)

export type IpList = z.infer<typeof IpListSchema>

export const VolumeSchema = z
  .int()
  .meta({ description: 'An object that contains information about inbox placement volume.' })

export type Volume = z.infer<typeof VolumeSchema>

export const EspSchema = z.string()

export type Esp = z.infer<typeof EspSchema>

export const EspsSchema = z.array(EspSchema)

export type Esps = z.infer<typeof EspsSchema>

export const DomainDeliverabilityCampaignSchema = z
  .object({
    CampaignId: z
      .intersection(
        CampaignIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the campaign. The Deliverability dashboard automatically generates and assigns this identifier to a campaign.',
          }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        ImageUrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL of an image that contains a snapshot of the email message that was sent.',
          }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        SubjectSchema,
        z.any().meta({ description: 'The subject line, or title, of the email message.' }),
      )
      .exactOptional(),
    FromAddress: z
      .intersection(
        IdentitySchema,
        z
          .any()
          .meta({
            description: 'The verified email address that the email message was sent from.',
          }),
      )
      .exactOptional(),
    SendingIps: z
      .intersection(
        IpListSchema,
        z.any().meta({ description: 'The IP addresses that were used to send the email message.' }),
      )
      .exactOptional(),
    FirstSeenDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The first time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          }),
      )
      .exactOptional(),
    LastSeenDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The last time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
          }),
      )
      .exactOptional(),
    InboxCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description: 'The number of email messages that were delivered to recipients’ inboxes.',
          }),
      )
      .exactOptional(),
    SpamCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The number of email messages that were delivered to recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
    ReadRate: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          }),
      )
      .exactOptional(),
    DeleteRate: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          }),
      )
      .exactOptional(),
    ReadDeleteRate: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
          }),
      )
      .exactOptional(),
    ProjectedVolume: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description: 'The projected number of recipients that the email message was sent to.',
          }),
      )
      .exactOptional(),
    Esps: z
      .intersection(
        EspsSchema,
        z.any().meta({ description: 'The major email providers who handled the email message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  })

export type DomainDeliverabilityCampaign = z.infer<typeof DomainDeliverabilityCampaignSchema>

export const GetDomainDeliverabilityCampaignResponseSchema = z
  .object({
    DomainDeliverabilityCampaign: z.intersection(
      DomainDeliverabilityCampaignSchema,
      z
        .any()
        .meta({ description: 'An object that contains the deliverability data for the campaign.' }),
    ),
  })
  .meta({
    description:
      'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for.',
  })

export type GetDomainDeliverabilityCampaignResponse = z.infer<
  typeof GetDomainDeliverabilityCampaignResponseSchema
>

export const VolumeStatisticsSchema = z
  .object({
    InboxRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({ description: "The total number of emails that arrived in recipients' inboxes." }),
      )
      .exactOptional(),
    SpamRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of emails that arrived in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
    ProjectedInbox: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
          }),
      )
      .exactOptional(),
    ProjectedSpam: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the amount of email that was delivered to recipients.',
  })

export type VolumeStatistics = z.infer<typeof VolumeStatisticsSchema>

export const DomainIspPlacementSchema = z
  .object({
    IspName: z
      .intersection(
        IspNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the email provider that the inbox placement data applies to.',
          }),
      )
      .exactOptional(),
    InboxRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          }),
      )
      .exactOptional(),
    SpamRawCount: z
      .intersection(
        VolumeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
    InboxPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
          }),
      )
      .exactOptional(),
    SpamPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  })

export type DomainIspPlacement = z.infer<typeof DomainIspPlacementSchema>

export const DomainIspPlacementsSchema = z.array(DomainIspPlacementSchema)

export type DomainIspPlacements = z.infer<typeof DomainIspPlacementsSchema>

export const OverallVolumeSchema = z
  .object({
    VolumeStatistics: z
      .intersection(
        VolumeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
          }),
      )
      .exactOptional(),
    ReadRatePercent: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of emails that were sent from the domain that were read by their recipients.',
          }),
      )
      .exactOptional(),
    DomainIspPlacements: z
      .intersection(
        DomainIspPlacementsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains inbox and junk mail placement metrics for individual email providers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about email that was sent from the selected domain.',
  })

export type OverallVolume = z.infer<typeof OverallVolumeSchema>

export const DailyVolumeSchema = z
  .object({
    StartDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date that the DailyVolume metrics apply to, in Unix time.' }),
      )
      .exactOptional(),
    VolumeStatistics: z
      .intersection(
        VolumeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains inbox placement metrics for a specific day in the analysis period.',
          }),
      )
      .exactOptional(),
    DomainIspPlacements: z
      .intersection(
        DomainIspPlacementsSchema,
        z
          .any()
          .meta({
            description:
              "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the volume of email sent on each day of the analysis period.',
  })

export type DailyVolume = z.infer<typeof DailyVolumeSchema>

export const DailyVolumesSchema = z.array(DailyVolumeSchema)

export type DailyVolumes = z.infer<typeof DailyVolumesSchema>

export const GetDomainStatisticsReportResponseSchema = z
  .object({
    OverallVolume: z.intersection(
      OverallVolumeSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
        }),
    ),
    DailyVolumes: z.intersection(
      DailyVolumesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
        }),
    ),
  })
  .meta({
    description:
      'An object that includes statistics that are related to the domain that you specified.',
  })

export type GetDomainStatisticsReportResponse = z.infer<
  typeof GetDomainStatisticsReportResponseSchema
>

export const MailFromDomainNameSchema = z
  .string()
  .meta({ description: 'The domain to use as a MAIL FROM domain.' })

export type MailFromDomainName = z.infer<typeof MailFromDomainNameSchema>

export const MailFromDomainStatusSchema = z
  .enum(['PENDING', 'SUCCESS', 'FAILED', 'TEMPORARY_FAILURE'])
  .meta({
    description:
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
  })

export type MailFromDomainStatus = z.infer<typeof MailFromDomainStatusSchema>

export const BehaviorOnMxFailureSchema = z
  .enum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'])
  .meta({
    description:
      "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  })

export type BehaviorOnMxFailure = z.infer<typeof BehaviorOnMxFailureSchema>

export const MailFromAttributesSchema = z
  .object({
    MailFromDomain: z.intersection(
      MailFromDomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
        }),
    ),
    MailFromDomainStatus: z.intersection(
      MailFromDomainStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
        }),
    ),
    BehaviorOnMxFailure: z.intersection(
      BehaviorOnMxFailureSchema,
      z
        .any()
        .meta({
          description:
            "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>USE_DEFAULT_VALUE</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>REJECT_MESSAGE</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        }),
    ),
  })
  .meta({ description: 'A list of attributes that are associated with a MAIL FROM domain.' })

export type MailFromAttributes = z.infer<typeof MailFromAttributesSchema>

export const PolicySchema = z
  .string()
  .min(1)
  .meta({
    description:
      '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
  })

export type Policy = z.infer<typeof PolicySchema>

export const PolicyMapSchema = z
  .record(z.string(), PolicySchema)
  .meta({
    description:
      'An object that contains mapping between <code>PolicyName</code> and <code>Policy</code> text.',
  })

export type PolicyMap = z.infer<typeof PolicyMapSchema>

export const VerificationStatusSchema = z.enum([
  'PENDING',
  'SUCCESS',
  'FAILED',
  'TEMPORARY_FAILURE',
  'NOT_STARTED',
])

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>

export const GetEmailIdentityResponseSchema = z
  .object({
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
          }),
      )
      .exactOptional(),
    FeedbackForwardingStatus: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
          }),
      )
      .exactOptional(),
    VerifiedForSendingStatus: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
          }),
      )
      .exactOptional(),
    DkimAttributes: z
      .intersection(
        DkimAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the DKIM attributes for the identity.',
          }),
      )
      .exactOptional(),
    MailFromAttributes: z
      .intersection(
        MailFromAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the Mail-From attributes for the email identity.',
          }),
      )
      .exactOptional(),
    Policies: z
      .intersection(
        PolicyMapSchema,
        z.any().meta({ description: 'A map of policy names to policies.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that are associated with the email identity.',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description: 'The configuration set used by default when sending from this identity.',
          }),
      )
      .exactOptional(),
    VerificationStatus: z
      .intersection(
        VerificationStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about an email identity.' })

export type GetEmailIdentityResponse = z.infer<typeof GetEmailIdentityResponseSchema>

export const GetEmailIdentityPoliciesResponseSchema = z
  .object({
    Policies: z
      .intersection(
        PolicyMapSchema,
        z.any().meta({ description: 'A map of policy names to policies.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identity policies associated with email identity.' })

export type GetEmailIdentityPoliciesResponse = z.infer<
  typeof GetEmailIdentityPoliciesResponseSchema
>

export const EmailTemplateContentSchema = z
  .object({
    Subject: z
      .intersection(
        EmailTemplateSubjectSchema,
        z.any().meta({ description: 'The subject line of the email.' }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        EmailTemplateTextSchema,
        z
          .any()
          .meta({
            description:
              'The email body that will be visible to recipients whose email clients do not display HTML.',
          }),
      )
      .exactOptional(),
    Html: z
      .intersection(
        EmailTemplateHtmlSchema,
        z.any().meta({ description: 'The HTML body of the email.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  })

export type EmailTemplateContent = z.infer<typeof EmailTemplateContentSchema>

export const GetEmailTemplateResponseSchema = z
  .object({
    TemplateName: z.intersection(
      EmailTemplateNameSchema,
      z.any().meta({ description: 'The name of the template.' }),
    ),
    TemplateContent: z.intersection(
      EmailTemplateContentSchema,
      z
        .any()
        .meta({
          description:
            'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
        }),
    ),
  })
  .meta({ description: 'The following element is returned by the service.' })

export type GetEmailTemplateResponse = z.infer<typeof GetEmailTemplateResponseSchema>

export const ImportDestinationSchema = z
  .object({
    SuppressionListDestination: z
      .intersection(
        SuppressionListDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the action of the import job towards suppression list.',
          }),
      )
      .exactOptional(),
    ContactListDestination: z
      .intersection(
        ContactListDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the action of the import job towards a contact list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains details about the resource destination the import job is going to target.',
  })

export type ImportDestination = z.infer<typeof ImportDestinationSchema>

export const ImportDataSourceSchema = z
  .object({
    S3Url: z.intersection(
      S3UrlSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
        }),
    ),
    DataFormat: z.intersection(
      DataFormatSchema,
      z.any().meta({ description: "The data format of the import job's data source." }),
    ),
  })
  .meta({ description: 'An object that contains details about the data source of the import job.' })

export type ImportDataSource = z.infer<typeof ImportDataSourceSchema>

export const FailedRecordsS3UrlSchema = z.string()

export type FailedRecordsS3Url = z.infer<typeof FailedRecordsS3UrlSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const FailureInfoSchema = z
  .object({
    FailedRecordsS3Url: z
      .intersection(
        FailedRecordsS3UrlSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon S3 presigned URL that contains all the failed records and related information.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message about why the import job failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains the failure details about an import job.' })

export type FailureInfo = z.infer<typeof FailureInfoSchema>

export const JobStatusSchema = z
  .enum(['CREATED', 'PROCESSING', 'COMPLETED', 'FAILED'])
  .meta({ description: 'The status of the import job.' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const ProcessedRecordsCountSchema = z.int()

export type ProcessedRecordsCount = z.infer<typeof ProcessedRecordsCountSchema>

export const FailedRecordsCountSchema = z.int()

export type FailedRecordsCount = z.infer<typeof FailedRecordsCountSchema>

export const GetImportJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'A string that represents the import job ID.' }),
      )
      .exactOptional(),
    ImportDestination: z
      .intersection(
        ImportDestinationSchema,
        z.any().meta({ description: 'The destination of the import job.' }),
      )
      .exactOptional(),
    ImportDataSource: z
      .intersection(
        ImportDataSourceSchema,
        z.any().meta({ description: 'The data source of the import job.' }),
      )
      .exactOptional(),
    FailureInfo: z
      .intersection(
        FailureInfoSchema,
        z.any().meta({ description: 'The failure details about an import job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(JobStatusSchema, z.any().meta({ description: 'The status of the import job.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time stamp of when the import job was created.' }),
      )
      .exactOptional(),
    CompletedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time stamp of when the import job was completed.' }),
      )
      .exactOptional(),
    ProcessedRecordsCount: z
      .intersection(
        ProcessedRecordsCountSchema,
        z.any().meta({ description: 'The current number of records processed.' }),
      )
      .exactOptional(),
    FailedRecordsCount: z
      .intersection(
        FailedRecordsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of records that failed processing because of invalid input or other reasons.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type GetImportJobResponse = z.infer<typeof GetImportJobResponseSchema>

export const OutboundMessageIdSchema = z.string()

export type OutboundMessageId = z.infer<typeof OutboundMessageIdSchema>

export const FeedbackIdSchema = z.string()

export type FeedbackId = z.infer<typeof FeedbackIdSchema>

export const SuppressedDestinationAttributesSchema = z
  .object({
    MessageId: z
      .intersection(
        OutboundMessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the email message that caused the email address to be added to the suppression list for your account.',
          }),
      )
      .exactOptional(),
    FeedbackId: z
      .intersection(
        FeedbackIdSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier that's generated when an email address is added to the suppression list for your account.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains additional attributes that are related an email address that is on the suppression list for your account.',
  })

export type SuppressedDestinationAttributes = z.infer<typeof SuppressedDestinationAttributesSchema>

export const SuppressedDestinationSchema = z
  .object({
    EmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description: 'The email address that is on the suppression list for your account.',
        }),
    ),
    Reason: z.intersection(
      SuppressionListReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason that the address was added to the suppression list for your account.',
        }),
    ),
    LastUpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when the suppressed destination was last updated, shown in Unix time format.',
        }),
    ),
    Attributes: z
      .intersection(
        SuppressedDestinationAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An optional value that can contain additional information about the reasons that the address was added to the suppression list for your account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about an email address that is on the suppression list for your account.',
  })

export type SuppressedDestination = z.infer<typeof SuppressedDestinationSchema>

export const GetSuppressedDestinationResponseSchema = z
  .object({
    SuppressedDestination: z.intersection(
      SuppressedDestinationSchema,
      z
        .any()
        .meta({
          description: 'An object containing information about the suppressed email address.',
        }),
    ),
  })
  .meta({ description: 'Information about the suppressed email address.' })

export type GetSuppressedDestinationResponse = z.infer<
  typeof GetSuppressedDestinationResponseSchema
>

export const ConfigurationSetNameListSchema = z.array(ConfigurationSetNameSchema)

export type ConfigurationSetNameList = z.infer<typeof ConfigurationSetNameListSchema>

export const ListConfigurationSetsResponseSchema = z
  .object({
    ConfigurationSets: z
      .intersection(
        ConfigurationSetNameListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains all of the configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
  })

export type ListConfigurationSetsResponse = z.infer<typeof ListConfigurationSetsResponseSchema>

export const ContactListSchema = z
  .object({
    ContactListName: z
      .intersection(
        ContactListNameSchema,
        z.any().meta({ description: 'The name of the contact list.' }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'A timestamp noting the last time the contact list was updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list that contains contacts that have subscribed to a particular topic or topics.',
  })

export type ContactList = z.infer<typeof ContactListSchema>

export const ListOfContactListsSchema = z.array(ContactListSchema)

export type ListOfContactLists = z.infer<typeof ListOfContactListsSchema>

export const ListContactListsResponseSchema = z.object({
  ContactLists: z
    .intersection(
      ListOfContactListsSchema,
      z.any().meta({ description: 'The available contact lists.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string token indicating that there might be additional contact lists available to be listed. Copy this token to a subsequent call to <code>ListContactLists</code> with the same parameters to retrieve the next page of contact lists.',
        }),
    )
    .exactOptional(),
})

export type ListContactListsResponse = z.infer<typeof ListContactListsResponseSchema>

export const ContactSchema = z
  .object({
    EmailAddress: z
      .intersection(
        EmailAddressSchema,
        z.any().meta({ description: "The contact's email address." }),
      )
      .exactOptional(),
    TopicPreferences: z
      .intersection(
        TopicPreferenceListSchema,
        z
          .any()
          .meta({
            description: "The contact's preference for being opted-in to or opted-out of a topic.",
          }),
      )
      .exactOptional(),
    TopicDefaultPreferences: z
      .intersection(
        TopicPreferenceListSchema,
        z.any().meta({ description: 'The default topic preferences applied to the contact.' }),
      )
      .exactOptional(),
    UnsubscribeAll: z
      .intersection(
        UnsubscribeAllSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: "A timestamp noting the last time the contact's information was updated.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A contact is the end-user who is receiving the email.' })

export type Contact = z.infer<typeof ContactSchema>

export const ListOfContactsSchema = z.array(ContactSchema)

export type ListOfContacts = z.infer<typeof ListOfContactsSchema>

export const ListContactsResponseSchema = z.object({
  Contacts: z
    .intersection(
      ListOfContactsSchema,
      z.any().meta({ description: 'The contacts present in a specific contact list.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string token indicating that there might be additional contacts available to be listed. Copy this token to a subsequent call to <code>ListContacts</code> with the same parameters to retrieve the next page of contacts.',
        }),
    )
    .exactOptional(),
})

export type ListContactsResponse = z.infer<typeof ListContactsResponseSchema>

export const UseDefaultIfPreferenceUnavailableSchema = z.boolean()

export type UseDefaultIfPreferenceUnavailable = z.infer<
  typeof UseDefaultIfPreferenceUnavailableSchema
>

export const TopicFilterSchema = z
  .object({
    TopicName: z
      .intersection(
        TopicNameSchema,
        z.any().meta({ description: 'The name of a topic on which you wish to apply the filter.' }),
      )
      .exactOptional(),
    UseDefaultIfPreferenceUnavailable: z
      .intersection(
        UseDefaultIfPreferenceUnavailableSchema,
        z
          .any()
          .meta({
            description:
              'Notes that the default subscription status should be applied to a contact because the contact has not noted their preference for subscribing to a topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used for filtering by a specific topic preference.' })

export type TopicFilter = z.infer<typeof TopicFilterSchema>

export const CustomVerificationEmailTemplateMetadataSchema = z
  .object({
    TemplateName: z
      .intersection(
        EmailTemplateNameSchema,
        z.any().meta({ description: 'The name of the custom verification email template.' }),
      )
      .exactOptional(),
    FromEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address that the custom verification email is sent from.',
          }),
      )
      .exactOptional(),
    TemplateSubject: z
      .intersection(
        EmailTemplateSubjectSchema,
        z.any().meta({ description: 'The subject line of the custom verification email.' }),
      )
      .exactOptional(),
    SuccessRedirectionURL: z
      .intersection(
        SuccessRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
          }),
      )
      .exactOptional(),
    FailureRedirectionURL: z
      .intersection(
        FailureRedirectionURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a custom verification email template.' })

export type CustomVerificationEmailTemplateMetadata = z.infer<
  typeof CustomVerificationEmailTemplateMetadataSchema
>

export const CustomVerificationEmailTemplatesListSchema = z
  .array(CustomVerificationEmailTemplateMetadataSchema)
  .meta({
    description: 'A list of the custom verification email templates that exist in your account.',
  })

export type CustomVerificationEmailTemplatesList = z.infer<
  typeof CustomVerificationEmailTemplatesListSchema
>

export const ListCustomVerificationEmailTemplatesResponseSchema = z
  .object({
    CustomVerificationEmailTemplates: z
      .intersection(
        CustomVerificationEmailTemplatesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the custom verification email templates that exist in your account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListCustomVerificationEmailTemplates</code> to retrieve the next 50 custom verification email templates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The following elements are returned by the service.' })

export type ListCustomVerificationEmailTemplatesResponse = z.infer<
  typeof ListCustomVerificationEmailTemplatesResponseSchema
>

export const ListOfDedicatedIpPoolsSchema = z
  .array(PoolNameSchema)
  .meta({
    description:
      'A list of dedicated IP pools that are associated with your Amazon Web Services account.',
  })

export type ListOfDedicatedIpPools = z.infer<typeof ListOfDedicatedIpPoolsSchema>

export const ListDedicatedIpPoolsResponseSchema = z
  .object({
    DedicatedIpPools: z
      .intersection(
        ListOfDedicatedIpPoolsSchema,
        z
          .any()
          .meta({
            description:
              'A list of all of the dedicated IP pools that are associated with your Amazon Web Services account in the current Region.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of dedicated IP pools.' })

export type ListDedicatedIpPoolsResponse = z.infer<typeof ListDedicatedIpPoolsResponseSchema>

export const DeliverabilityTestReportsSchema = z.array(DeliverabilityTestReportSchema)

export type DeliverabilityTestReports = z.infer<typeof DeliverabilityTestReportsSchema>

export const ListDeliverabilityTestReportsResponseSchema = z
  .object({
    DeliverabilityTestReports: z.intersection(
      DeliverabilityTestReportsSchema,
      z
        .any()
        .meta({
          description:
            "An object that contains a lists of predictive inbox placement tests that you've performed.",
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  })

export type ListDeliverabilityTestReportsResponse = z.infer<
  typeof ListDeliverabilityTestReportsResponseSchema
>

export const DomainDeliverabilityCampaignListSchema = z
  .array(DomainDeliverabilityCampaignSchema)
  .meta({ description: '<p/>' })

export type DomainDeliverabilityCampaignList = z.infer<
  typeof DomainDeliverabilityCampaignListSchema
>

export const ListDomainDeliverabilityCampaignsResponseSchema = z
  .object({
    DomainDeliverabilityCampaigns: z.intersection(
      DomainDeliverabilityCampaignListSchema,
      z
        .any()
        .meta({
          description:
            'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain.',
  })

export type ListDomainDeliverabilityCampaignsResponse = z.infer<
  typeof ListDomainDeliverabilityCampaignsResponseSchema
>

export const IdentityInfoSchema = z
  .object({
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email identity type. Note: the <code>MANAGED_DOMAIN</code> type is not supported for email identity types.',
          }),
      )
      .exactOptional(),
    IdentityName: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The address or domain of the identity.' }),
      )
      .exactOptional(),
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether or not you can send email from the identity.</p> <p>An <i>identity</i> is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon SES to send email from that identity.</p>',
          }),
      )
      .exactOptional(),
    VerificationStatus: z
      .intersection(
        VerificationStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an email identity.' })

export type IdentityInfo = z.infer<typeof IdentityInfoSchema>

export const IdentityInfoListSchema = z.array(IdentityInfoSchema)

export type IdentityInfoList = z.infer<typeof IdentityInfoListSchema>

export const ListEmailIdentitiesResponseSchema = z
  .object({
    EmailIdentities: z
      .intersection(
        IdentityInfoListSchema,
        z
          .any()
          .meta({
            description:
              'An array that includes all of the email identities associated with your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A list of all of the identities that you've attempted to verify, regardless of whether or not those identities were successfully verified.",
  })

export type ListEmailIdentitiesResponse = z.infer<typeof ListEmailIdentitiesResponseSchema>

export const EmailTemplateMetadataSchema = z
  .object({
    TemplateName: z
      .intersection(
        EmailTemplateNameSchema,
        z.any().meta({ description: 'The name of the template.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time and date the template was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an email template.' })

export type EmailTemplateMetadata = z.infer<typeof EmailTemplateMetadataSchema>

export const EmailTemplateMetadataListSchema = z
  .array(EmailTemplateMetadataSchema)
  .meta({ description: 'A list of the EmailTemplateMetadata object.' })

export type EmailTemplateMetadataList = z.infer<typeof EmailTemplateMetadataListSchema>

export const ListEmailTemplatesResponseSchema = z
  .object({
    TemplatesMetadata: z
      .intersection(
        EmailTemplateMetadataListSchema,
        z
          .any()
          .meta({
            description:
              'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent <code>ListEmailTemplates</code> call to retrieve the next 10 email templates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The following elements are returned by the service.' })

export type ListEmailTemplatesResponse = z.infer<typeof ListEmailTemplatesResponseSchema>

export const ImportJobSummarySchema = z
  .object({
    JobId: JobIdSchema.exactOptional(),
    ImportDestination: ImportDestinationSchema.exactOptional(),
    JobStatus: JobStatusSchema.exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the import job was created.' }),
      )
      .exactOptional(),
    ProcessedRecordsCount: z
      .intersection(
        ProcessedRecordsCountSchema,
        z.any().meta({ description: 'The current number of records processed.' }),
      )
      .exactOptional(),
    FailedRecordsCount: z
      .intersection(
        FailedRecordsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of records that failed processing because of invalid input or other reasons.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of the import job.' })

export type ImportJobSummary = z.infer<typeof ImportJobSummarySchema>

export const ImportJobSummaryListSchema = z
  .array(ImportJobSummarySchema)
  .meta({ description: 'A list of the import job summaries.' })

export type ImportJobSummaryList = z.infer<typeof ImportJobSummaryListSchema>

export const ListImportJobsResponseSchema = z
  .object({
    ImportJobs: z
      .intersection(
        ImportJobSummaryListSchema,
        z.any().meta({ description: 'A list of the import job summaries.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string token indicating that there might be additional import jobs available to be listed. Copy this token to a subsequent call to <code>ListImportJobs</code> with the same parameters to retrieve the next page of import jobs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type ListImportJobsResponse = z.infer<typeof ListImportJobsResponseSchema>

export const RecommendationTypeSchema = z.enum(['DKIM', 'DMARC', 'SPF', 'BIMI'])

export type RecommendationType = z.infer<typeof RecommendationTypeSchema>

export const RecommendationDescriptionSchema = z.string()

export type RecommendationDescription = z.infer<typeof RecommendationDescriptionSchema>

export const RecommendationStatusSchema = z.enum(['OPEN', 'FIXED'])

export type RecommendationStatus = z.infer<typeof RecommendationStatusSchema>

export const RecommendationImpactSchema = z.enum(['LOW', 'HIGH'])

export type RecommendationImpact = z.infer<typeof RecommendationImpactSchema>

export const RecommendationSchema = z
  .object({
    ResourceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RecommendationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RecommendationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The recommendation description / disambiguator - e.g. <code>DKIM1</code> and <code>DKIM2</code> are different recommendations about your DKIM setup.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RecommendationStatusSchema,
        z
          .any()
          .meta({
            description:
              'The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The first time this issue was encountered and the recommendation was generated.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the recommendation was updated.' }),
      )
      .exactOptional(),
    Impact: z
      .intersection(
        RecommendationImpactSchema,
        z
          .any()
          .meta({
            description:
              'The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A recommendation generated for your account.' })

export type Recommendation = z.infer<typeof RecommendationSchema>

export const RecommendationsListSchema = z.array(RecommendationSchema)

export type RecommendationsList = z.infer<typeof RecommendationsListSchema>

export const ListRecommendationsResponseSchema = z
  .object({
    Recommendations: z
      .intersection(
        RecommendationsListSchema,
        z.any().meta({ description: 'The recommendations applicable to your account.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string token indicating that there might be additional recommendations available to be listed. Use the token provided in the <code>ListRecommendationsResponse</code> to use in the subsequent call to <code>ListRecommendations</code> with the same parameters to retrieve the next page of recommendations.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to your request to retrieve the list of recommendations for your account.',
  })

export type ListRecommendationsResponse = z.infer<typeof ListRecommendationsResponseSchema>

export const ListRecommendationFilterValueSchema = z.string().min(1).max(512)

export type ListRecommendationFilterValue = z.infer<typeof ListRecommendationFilterValueSchema>

export const SuppressedDestinationSummarySchema = z
  .object({
    EmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description: "The email address that's on the suppression list for your account.",
        }),
    ),
    Reason: z.intersection(
      SuppressionListReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason that the address was added to the suppression list for your account.',
        }),
    ),
    LastUpdateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when the suppressed destination was last updated, shown in Unix time format.',
        }),
    ),
  })
  .meta({ description: 'A summary that describes the suppressed email address.' })

export type SuppressedDestinationSummary = z.infer<typeof SuppressedDestinationSummarySchema>

export const SuppressedDestinationSummariesSchema = z.array(SuppressedDestinationSummarySchema)

export type SuppressedDestinationSummaries = z.infer<typeof SuppressedDestinationSummariesSchema>

export const ListSuppressedDestinationsResponseSchema = z
  .object({
    SuppressedDestinationSummaries: z
      .intersection(
        SuppressedDestinationSummariesSchema,
        z
          .any()
          .meta({
            description:
              'A list of summaries, each containing a summary for a suppressed email destination.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that indicates that there are additional email addresses on the suppression list for your account. To view additional suppressed addresses, issue another request to <code>ListSuppressedDestinations</code>, and pass this token in the <code>NextToken</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of suppressed email addresses.' })

export type ListSuppressedDestinationsResponse = z.infer<
  typeof ListSuppressedDestinationsResponseSchema
>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
      }),
  ),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutAccountDedicatedIpWarmupAttributesResponse = z.infer<
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema
>

export const PutAccountDetailsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutAccountDetailsResponse = z.infer<typeof PutAccountDetailsResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const PutAccountSendingAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutAccountSendingAttributesResponse = z.infer<
  typeof PutAccountSendingAttributesResponseSchema
>

export const PutAccountSuppressionAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutAccountSuppressionAttributesResponse = z.infer<
  typeof PutAccountSuppressionAttributesResponseSchema
>

export const PutAccountVdmAttributesResponseSchema = z.object({})

export type PutAccountVdmAttributesResponse = z.infer<typeof PutAccountVdmAttributesResponseSchema>

export const PutConfigurationSetDeliveryOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetDeliveryOptionsResponse = z.infer<
  typeof PutConfigurationSetDeliveryOptionsResponseSchema
>

export const PutConfigurationSetReputationOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetReputationOptionsResponse = z.infer<
  typeof PutConfigurationSetReputationOptionsResponseSchema
>

export const PutConfigurationSetSendingOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetSendingOptionsResponse = z.infer<
  typeof PutConfigurationSetSendingOptionsResponseSchema
>

export const PutConfigurationSetSuppressionOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetSuppressionOptionsResponse = z.infer<
  typeof PutConfigurationSetSuppressionOptionsResponseSchema
>

export const PutConfigurationSetTrackingOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetTrackingOptionsResponse = z.infer<
  typeof PutConfigurationSetTrackingOptionsResponseSchema
>

export const PutConfigurationSetVdmOptionsResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutConfigurationSetVdmOptionsResponse = z.infer<
  typeof PutConfigurationSetVdmOptionsResponseSchema
>

export const PutDedicatedIpInPoolResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutDedicatedIpInPoolResponse = z.infer<typeof PutDedicatedIpInPoolResponseSchema>

export const PutDedicatedIpPoolScalingAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
    examples: [{}],
  })

export type PutDedicatedIpPoolScalingAttributesResponse = z.infer<
  typeof PutDedicatedIpPoolScalingAttributesResponseSchema
>

export const PutDedicatedIpWarmupAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutDedicatedIpWarmupAttributesResponse = z.infer<
  typeof PutDedicatedIpWarmupAttributesResponseSchema
>

export const PutDeliverabilityDashboardOptionResponseSchema = z
  .object({})
  .meta({
    description: 'A response that indicates whether the Deliverability dashboard is enabled.',
  })

export type PutDeliverabilityDashboardOptionResponse = z.infer<
  typeof PutDeliverabilityDashboardOptionResponseSchema
>

export const PutEmailIdentityConfigurationSetAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })

export type PutEmailIdentityConfigurationSetAttributesResponse = z.infer<
  typeof PutEmailIdentityConfigurationSetAttributesResponseSchema
>

export const PutEmailIdentityDkimAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutEmailIdentityDkimAttributesResponse = z.infer<
  typeof PutEmailIdentityDkimAttributesResponseSchema
>

export const PutEmailIdentityDkimSigningAttributesResponseSchema = z
  .object({
    DkimStatus: z
      .intersection(
        DkimStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The DKIM authentication status of the identity. Amazon SES determines the authentication status by searching for specific records in the DNS configuration for your domain. If you used <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain.</p> <p>If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that's paired with the private key that you specified in the process of creating the identity.</p> <p>The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DkimTokens: z
      .intersection(
        DnsTokenListSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector that\'s associated with your public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>If the action is successful, the service sends back an HTTP 200 response.</p> <p>The following data is returned in JSON format by the service.</p>',
  })

export type PutEmailIdentityDkimSigningAttributesResponse = z.infer<
  typeof PutEmailIdentityDkimSigningAttributesResponseSchema
>

export const PutEmailIdentityFeedbackAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutEmailIdentityFeedbackAttributesResponse = z.infer<
  typeof PutEmailIdentityFeedbackAttributesResponseSchema
>

export const PutEmailIdentityMailFromAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutEmailIdentityMailFromAttributesResponse = z.infer<
  typeof PutEmailIdentityMailFromAttributesResponseSchema
>

export const PutSuppressedDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type PutSuppressedDestinationResponse = z.infer<
  typeof PutSuppressedDestinationResponseSchema
>

export const BulkEmailStatusSchema = z.enum([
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

export type BulkEmailStatus = z.infer<typeof BulkEmailStatusSchema>

export const BulkEmailEntryResultSchema = z
  .object({
    Status: z
      .intersection(
        BulkEmailStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p>SUCCESS: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p>MESSAGE_REJECTED: The message was rejected because it contained a virus.</p> </li> <li> <p>MAIL_FROM_DOMAIN_NOT_VERIFIED: The sender\'s email address or domain was not verified.</p> </li> <li> <p>CONFIGURATION_SET_DOES_NOT_EXIST: The configuration set you specified does not exist.</p> </li> <li> <p>TEMPLATE_DOES_NOT_EXIST: The template you specified does not exist.</p> </li> <li> <p>ACCOUNT_SUSPENDED: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p>ACCOUNT_THROTTLED: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p>ACCOUNT_DAILY_QUOTA_EXCEEDED: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p>INVALID_SENDING_POOL_NAME: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p>ACCOUNT_SENDING_PAUSED: Email sending for the Amazon SES account was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateAccountSendingEnabled.html">UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p>CONFIGURATION_SET_SENDING_PAUSED: Email sending for this configuration set was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateConfigurationSetSendingEnabled.html">UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p>INVALID_PARAMETER_VALUE: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p>TRANSIENT_FAILURE: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p>FAILED: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
          }),
      )
      .exactOptional(),
    MessageId: z
      .intersection(
        OutboundMessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of the <code>SendBulkEmail</code> operation of each specified <code>BulkEmailEntry</code>.',
  })

export type BulkEmailEntryResult = z.infer<typeof BulkEmailEntryResultSchema>

export const BulkEmailEntryResultListSchema = z
  .array(BulkEmailEntryResultSchema)
  .meta({ description: 'A list of <code>BulkMailEntry</code> objects.' })

export type BulkEmailEntryResultList = z.infer<typeof BulkEmailEntryResultListSchema>

export const SendBulkEmailResponseSchema = z
  .object({
    BulkEmailEntryResults: z.intersection(
      BulkEmailEntryResultListSchema,
      z
        .any()
        .meta({
          description:
            'One object per intended recipient. Check each response object and retry any messages with a failure status.',
        }),
    ),
  })
  .meta({ description: 'The following data is returned in JSON format by the service.' })

export type SendBulkEmailResponse = z.infer<typeof SendBulkEmailResponseSchema>

export const MessageTagNameSchema = z
  .string()
  .meta({
    description:
      '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  })

export type MessageTagName = z.infer<typeof MessageTagNameSchema>

export const MessageTagValueSchema = z
  .string()
  .meta({
    description:
      '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
  })

export type MessageTagValue = z.infer<typeof MessageTagValueSchema>

export const MessageTagSchema = z
  .object({
    Name: z.intersection(
      MessageTagNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      MessageTagValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  })

export type MessageTag = z.infer<typeof MessageTagSchema>

export const EmailAddressListSchema = z.array(EmailAddressSchema)

export type EmailAddressList = z.infer<typeof EmailAddressListSchema>

export const DestinationSchema = z
  .object({
    ToAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains the email addresses of the "To" recipients for the email.',
          }),
      )
      .exactOptional(),
    CcAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
          }),
      )
      .exactOptional(),
    BccAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  })

export type Destination = z.infer<typeof DestinationSchema>

export const MessageTagListSchema = z
  .array(MessageTagSchema)
  .meta({ description: 'A list of message tags.' })

export type MessageTagList = z.infer<typeof MessageTagListSchema>

export const ReplacementTemplateSchema = z
  .object({
    ReplacementTemplateData: z
      .intersection(
        EmailTemplateDataSchema,
        z
          .any()
          .meta({
            description:
              'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object which contains <code>ReplacementTemplateData</code> to be used for a specific <code>BulkEmailEntry</code>.',
  })

export type ReplacementTemplate = z.infer<typeof ReplacementTemplateSchema>

export const ReplacementEmailContentSchema = z
  .object({
    ReplacementTemplate: z
      .intersection(
        ReplacementTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ReplacementTemplate</code> associated with <code>ReplacementEmailContent</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>ReplaceEmailContent</code> object to be used for a specific <code>BulkEmailEntry</code>. The <code>ReplacementTemplate</code> can be specified within this object.',
  })

export type ReplacementEmailContent = z.infer<typeof ReplacementEmailContentSchema>

export const BulkEmailEntrySchema = z.object({
  Destination: z.intersection(
    DestinationSchema,
    z
      .any()
      .meta({
        description:
          '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the local part of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the domain part of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      }),
  ),
  ReplacementTags: z
    .intersection(
      MessageTagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendBulkTemplatedEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        }),
    )
    .exactOptional(),
  ReplacementEmailContent: z
    .intersection(
      ReplacementEmailContentSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ReplacementEmailContent</code> associated with a <code>BulkEmailEntry</code>.',
        }),
    )
    .exactOptional(),
})

export type BulkEmailEntry = z.infer<typeof BulkEmailEntrySchema>

export const SendCustomVerificationEmailResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        OutboundMessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The following element is returned by the service.' })

export type SendCustomVerificationEmailResponse = z.infer<
  typeof SendCustomVerificationEmailResponseSchema
>

export const SendEmailResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        OutboundMessageIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique identifier for the message that is generated when the message is accepted.</p> <note> <p>It's possible for Amazon SES to accept a message without sending it. This can happen when the message that you're trying to send has an attachment contains a virus, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A unique message ID that you receive when an email is accepted for sending.',
  })

export type SendEmailResponse = z.infer<typeof SendEmailResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const RenderedEmailTemplateSchema = z
  .string()
  .meta({
    description:
      'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
  })

export type RenderedEmailTemplate = z.infer<typeof RenderedEmailTemplateSchema>

export const TestRenderEmailTemplateResponseSchema = z
  .object({
    RenderedTemplate: z.intersection(
      RenderedEmailTemplateSchema,
      z
        .any()
        .meta({
          description:
            'The complete MIME message rendered by applying the data in the <code>TemplateData</code> parameter to the template specified in the TemplateName parameter.',
        }),
    ),
  })
  .meta({ description: 'The following element is returned by the service.' })

export type TestRenderEmailTemplateResponse = z.infer<typeof TestRenderEmailTemplateResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type UpdateConfigurationSetEventDestinationResponse = z.infer<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const UpdateContactResponseSchema = z.object({})

export type UpdateContactResponse = z.infer<typeof UpdateContactResponseSchema>

export const UpdateContactListResponseSchema = z.object({})

export type UpdateContactListResponse = z.infer<typeof UpdateContactListResponseSchema>

export const UpdateCustomVerificationEmailTemplateResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })

export type UpdateCustomVerificationEmailTemplateResponse = z.infer<
  typeof UpdateCustomVerificationEmailTemplateResponseSchema
>

export const UpdateEmailIdentityPolicyResponseSchema = z
  .object({})
  .meta({
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  })

export type UpdateEmailIdentityPolicyResponse = z.infer<
  typeof UpdateEmailIdentityPolicyResponseSchema
>

export const UpdateEmailTemplateResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })

export type UpdateEmailTemplateResponse = z.infer<typeof UpdateEmailTemplateResponseSchema>

export const BatchGetMetricDataQueriesSchema = z.array(BatchGetMetricDataQuerySchema).min(1).max(10)

export type BatchGetMetricDataQueries = z.infer<typeof BatchGetMetricDataQueriesSchema>

export const BatchGetMetricDataRequestSchema = z
  .object({
    Queries: z.intersection(
      BatchGetMetricDataQueriesSchema,
      z.any().meta({ description: 'A list of queries for metrics to be retrieved.' }),
    ),
  })
  .meta({ description: 'Represents a request to retrieve a batch of metric data.' })

export type BatchGetMetricDataRequest = z.infer<typeof BatchGetMetricDataRequestSchema>

export const BlacklistItemNamesSchema = z.array(BlacklistItemNameSchema)

export type BlacklistItemNames = z.infer<typeof BlacklistItemNamesSchema>

export const BulkEmailContentSchema = z
  .object({
    Template: z
      .intersection(
        TemplateSchema,
        z.any().meta({ description: 'The template to use for the bulk email message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the body of the message. You can specify a template message.',
  })

export type BulkEmailContent = z.infer<typeof BulkEmailContentSchema>

export const BulkEmailEntryListSchema = z
  .array(BulkEmailEntrySchema)
  .meta({ description: 'A list of <code>BulkEmailEntry</code> objects.' })

export type BulkEmailEntryList = z.infer<typeof BulkEmailEntryListSchema>

export const EventDestinationDefinitionSchema = z
  .object({
    Enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
          }),
      )
      .exactOptional(),
    MatchingEventTypes: z
      .intersection(
        EventTypesSchema,
        z
          .any()
          .meta({
            description:
              'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
          }),
      )
      .exactOptional(),
    KinesisFirehoseDestination: z
      .intersection(
        KinesisFirehoseDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
          }),
      )
      .exactOptional(),
    CloudWatchDestination: z
      .intersection(
        CloudWatchDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
          }),
      )
      .exactOptional(),
    SnsDestination: z
      .intersection(
        SnsDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
          }),
      )
      .exactOptional(),
    PinpointDestination: z
      .intersection(
        PinpointDestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  })

export type EventDestinationDefinition = z.infer<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = z
  .object({
    EventDestinationName: z.intersection(
      EventDestinationNameSchema,
      z
        .any()
        .meta({
          description: 'A name that identifies the event destination within the configuration set.',
        }),
    ),
    EventDestination: z.intersection(
      EventDestinationDefinitionSchema,
      z.any().meta({ description: 'An object that defines the event destination.' }),
    ),
  })
  .meta({ description: 'A request to add an event destination to a configuration set.' })

export type CreateConfigurationSetEventDestinationRequest = z.infer<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = z
  .object({
    ConfigurationSetName: z.intersection(
      ConfigurationSetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration set. The name can contain up to 64 alphanumeric characters, including letters, numbers, hyphens (-) and underscores (_) only.',
        }),
    ),
    TrackingOptions: z
      .intersection(
        TrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the open and click tracking options for emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    DeliveryOptions: z
      .intersection(
        DeliveryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
    ReputationOptions: z
      .intersection(
        ReputationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
          }),
      )
      .exactOptional(),
    SendingOptions: z
      .intersection(
        SendingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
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
              'An array of objects that define the tags (keys and values) to associate with the configuration set.',
          }),
      )
      .exactOptional(),
    SuppressionOptions: SuppressionOptionsSchema.exactOptional(),
    VdmOptions: z
      .intersection(
        VdmOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the VDM options for emails that you send using the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to create a configuration set.' })

export type CreateConfigurationSetRequest = z.infer<typeof CreateConfigurationSetRequestSchema>

export const CreateContactListRequestSchema = z.object({
  ContactListName: z.intersection(
    ContactListNameSchema,
    z.any().meta({ description: 'The name of the contact list.' }),
  ),
  Topics: z
    .intersection(
      TopicsSchema,
      z
        .any()
        .meta({
          description:
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of what the contact list is about.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with a contact list.' }),
    )
    .exactOptional(),
})

export type CreateContactListRequest = z.infer<typeof CreateContactListRequestSchema>

export const CreateContactRequestSchema = z.object({
  EmailAddress: z.intersection(
    EmailAddressSchema,
    z.any().meta({ description: "The contact's email address." }),
  ),
  TopicPreferences: z
    .intersection(
      TopicPreferenceListSchema,
      z
        .any()
        .meta({
          description: "The contact's preferences for being opted-in to or opted-out of topics.",
        }),
    )
    .exactOptional(),
  UnsubscribeAll: z
    .intersection(
      UnsubscribeAllSchema,
      z
        .any()
        .meta({
          description:
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        }),
    )
    .exactOptional(),
  AttributesData: z
    .intersection(
      AttributesDataSchema,
      z.any().meta({ description: 'The attribute data attached to a contact.' }),
    )
    .exactOptional(),
})

export type CreateContactRequest = z.infer<typeof CreateContactRequestSchema>

export const CreateCustomVerificationEmailTemplateRequestSchema = z
  .object({
    TemplateName: z.intersection(
      EmailTemplateNameSchema,
      z.any().meta({ description: 'The name of the custom verification email template.' }),
    ),
    FromEmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description: 'The email address that the custom verification email is sent from.',
        }),
    ),
    TemplateSubject: z.intersection(
      EmailTemplateSubjectSchema,
      z.any().meta({ description: 'The subject line of the custom verification email.' }),
    ),
    TemplateContent: z.intersection(
      TemplateContentSchema,
      z
        .any()
        .meta({
          description:
            'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
        }),
    ),
    SuccessRedirectionURL: z.intersection(
      SuccessRedirectionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
    ),
    FailureRedirectionURL: z.intersection(
      FailureRedirectionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
    ),
  })
  .meta({ description: 'Represents a request to create a custom verification email template.' })

export type CreateCustomVerificationEmailTemplateRequest = z.infer<
  typeof CreateCustomVerificationEmailTemplateRequestSchema
>

export const CreateDedicatedIpPoolRequestSchema = z
  .object({
    PoolName: z.intersection(
      PoolNameSchema,
      z.any().meta({ description: 'The name of the dedicated IP pool.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the tags (keys and values) that you want to associate with the pool.',
          }),
      )
      .exactOptional(),
    ScalingMode: z
      .intersection(ScalingModeSchema, z.any().meta({ description: 'The type of scaling mode.' }))
      .exactOptional(),
  })
  .meta({ description: 'A request to create a new dedicated IP pool.' })

export type CreateDedicatedIpPoolRequest = z.infer<typeof CreateDedicatedIpPoolRequestSchema>

export const EmailContentSchema = z
  .object({
    Simple: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The simple email message. The message consists of a subject and a message body.',
          }),
      )
      .exactOptional(),
    Raw: z
      .intersection(
        RawMessageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Template: z
      .intersection(
        TemplateSchema,
        z.any().meta({ description: 'The template to use for the email message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  })

export type EmailContent = z.infer<typeof EmailContentSchema>

export const CreateDeliverabilityTestReportRequestSchema = z
  .object({
    ReportName: z
      .intersection(
        ReportNameSchema,
        z
          .any()
          .meta({
            description:
              'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
          }),
      )
      .exactOptional(),
    FromEmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description:
            'The email address that the predictive inbox placement test email was sent from.',
        }),
    ),
    Content: z.intersection(
      EmailContentSchema,
      z
        .any()
        .meta({
          description:
            'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. We send that message to special email addresses spread across several major email providers around the world. The test takes about 24 hours to complete. When the test is complete, you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  })

export type CreateDeliverabilityTestReportRequest = z.infer<
  typeof CreateDeliverabilityTestReportRequestSchema
>

export const PolicyNameSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({
    description:
      '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
  })

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const CreateEmailIdentityPolicyRequestSchema = z
  .object({
    Policy: z.intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to create a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  })

export type CreateEmailIdentityPolicyRequest = z.infer<
  typeof CreateEmailIdentityPolicyRequestSchema
>

export const DkimSigningAttributesSchema = z
  .object({
    DomainSigningSelector: z
      .intersection(
        SelectorSchema,
        z
          .any()
          .meta({
            description:
              "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
          }),
      )
      .exactOptional(),
    DomainSigningPrivateKey: z
      .intersection(
        PrivateKeySchema,
        z
          .any()
          .meta({
            description:
              "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
          }),
      )
      .exactOptional(),
    NextSigningKeyLength: z
      .intersection(
        DkimSigningKeyLengthSchema,
        z
          .any()
          .meta({
            description:
              '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
  })

export type DkimSigningAttributes = z.infer<typeof DkimSigningAttributesSchema>

export const CreateEmailIdentityRequestSchema = z
  .object({
    EmailIdentity: z.intersection(
      IdentitySchema,
      z.any().meta({ description: 'The email address or domain to verify.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that define the tags (keys and values) to associate with the email identity.',
          }),
      )
      .exactOptional(),
    DkimSigningAttributes: z
      .intersection(
        DkimSigningAttributesSchema,
        z
          .any()
          .meta({
            description:
              '<p>If your request includes this object, Amazon SES configures the identity to use Bring Your Own DKIM (BYODKIM) for DKIM authentication purposes, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> <p>You can only specify this object if the email identity is a domain, as opposed to an address.</p>',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The configuration set to use by default when sending from this identity. Note that any configuration set defined in the email sending request takes precedence. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to begin the verification process for an email identity (an email address or domain).',
  })

export type CreateEmailIdentityRequest = z.infer<typeof CreateEmailIdentityRequestSchema>

export const CreateEmailTemplateRequestSchema = z
  .object({
    TemplateName: z.intersection(
      EmailTemplateNameSchema,
      z.any().meta({ description: 'The name of the template.' }),
    ),
    TemplateContent: z.intersection(
      EmailTemplateContentSchema,
      z
        .any()
        .meta({
          description:
            'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type CreateEmailTemplateRequest = z.infer<typeof CreateEmailTemplateRequestSchema>

export const CreateImportJobRequestSchema = z
  .object({
    ImportDestination: z.intersection(
      ImportDestinationSchema,
      z.any().meta({ description: 'The destination for the import job.' }),
    ),
    ImportDataSource: z.intersection(
      ImportDataSourceSchema,
      z.any().meta({ description: 'The data source for the import job.' }),
    ),
  })
  .meta({
    description:
      'Represents a request to create an import job from a data source for a data destination.',
  })

export type CreateImportJobRequest = z.infer<typeof CreateImportJobRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete an event destination from a configuration set.' })

export type DeleteConfigurationSetEventDestinationRequest = z.infer<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a configuration set.' })

export type DeleteConfigurationSetRequest = z.infer<typeof DeleteConfigurationSetRequestSchema>

export const DeleteContactListRequestSchema = z.object({})

export type DeleteContactListRequest = z.infer<typeof DeleteContactListRequestSchema>

export const DeleteContactRequestSchema = z.object({})

export type DeleteContactRequest = z.infer<typeof DeleteContactRequestSchema>

export const DeleteCustomVerificationEmailTemplateRequestSchema = z
  .object({})
  .meta({
    description: 'Represents a request to delete an existing custom verification email template.',
  })

export type DeleteCustomVerificationEmailTemplateRequest = z.infer<
  typeof DeleteCustomVerificationEmailTemplateRequestSchema
>

export const DeleteDedicatedIpPoolRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a dedicated IP pool.' })

export type DeleteDedicatedIpPoolRequest = z.infer<typeof DeleteDedicatedIpPoolRequestSchema>

export const DeleteEmailIdentityPolicyRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteEmailIdentityPolicyRequest = z.infer<
  typeof DeleteEmailIdentityPolicyRequestSchema
>

export const DeleteEmailIdentityRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to delete an existing email identity. When you delete an identity, you lose the ability to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  })

export type DeleteEmailIdentityRequest = z.infer<typeof DeleteEmailIdentityRequestSchema>

export const DeleteEmailTemplateRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type DeleteEmailTemplateRequest = z.infer<typeof DeleteEmailTemplateRequestSchema>

export const DeleteSuppressedDestinationRequestSchema = z
  .object({})
  .meta({
    description: 'A request to remove an email address from the suppression list for your account.',
  })

export type DeleteSuppressedDestinationRequest = z.infer<
  typeof DeleteSuppressedDestinationRequestSchema
>

export const EnabledWrapperSchema = z.boolean()

export type EnabledWrapper = z.infer<typeof EnabledWrapperSchema>

export const GetAccountRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to obtain information about the email-sending capabilities of your Amazon SES account.',
  })

export type GetAccountRequest = z.infer<typeof GetAccountRequestSchema>

export const GetBlacklistReportsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  })

export type GetBlacklistReportsRequest = z.infer<typeof GetBlacklistReportsRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to obtain information about the event destinations for a configuration set.',
  })

export type GetConfigurationSetEventDestinationsRequest = z.infer<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const GetConfigurationSetRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain information about a configuration set.' })

export type GetConfigurationSetRequest = z.infer<typeof GetConfigurationSetRequestSchema>

export const GetContactListRequestSchema = z.object({})

export type GetContactListRequest = z.infer<typeof GetContactListRequestSchema>

export const GetContactRequestSchema = z.object({})

export type GetContactRequest = z.infer<typeof GetContactRequestSchema>

export const GetCustomVerificationEmailTemplateRequestSchema = z
  .object({})
  .meta({
    description: 'Represents a request to retrieve an existing custom verification email template.',
  })

export type GetCustomVerificationEmailTemplateRequest = z.infer<
  typeof GetCustomVerificationEmailTemplateRequestSchema
>

export const GetDedicatedIpPoolRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain more information about a dedicated IP pool.' })

export type GetDedicatedIpPoolRequest = z.infer<typeof GetDedicatedIpPoolRequestSchema>

export const GetDedicatedIpRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain more information about a dedicated IP address.' })

export type GetDedicatedIpRequest = z.infer<typeof GetDedicatedIpRequestSchema>

export const MaxItemsSchema = z.int()

export type MaxItems = z.infer<typeof MaxItemsSchema>

export const GetDedicatedIpsRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain more information about dedicated IP pools.' })

export type GetDedicatedIpsRequest = z.infer<typeof GetDedicatedIpsRequestSchema>

export const GetDeliverabilityDashboardOptionsRequestSchema = z
  .object({})
  .meta({
    description:
      '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Web Services account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for your domains. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  })

export type GetDeliverabilityDashboardOptionsRequest = z.infer<
  typeof GetDeliverabilityDashboardOptionsRequestSchema
>

export const GetDeliverabilityTestReportRequestSchema = z
  .object({})
  .meta({ description: 'A request to retrieve the results of a predictive inbox placement test.' })

export type GetDeliverabilityTestReportRequest = z.infer<
  typeof GetDeliverabilityTestReportRequestSchema
>

export const GetDomainDeliverabilityCampaignRequestSchema = z
  .object({})
  .meta({
    description:
      'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  })

export type GetDomainDeliverabilityCampaignRequest = z.infer<
  typeof GetDomainDeliverabilityCampaignRequestSchema
>

export const GetDomainStatisticsReportRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain deliverability metrics for a domain.' })

export type GetDomainStatisticsReportRequest = z.infer<
  typeof GetDomainStatisticsReportRequestSchema
>

export const GetEmailIdentityPoliciesRequestSchema = z
  .object({})
  .meta({ description: 'A request to return the policies of an email identity.' })

export type GetEmailIdentityPoliciesRequest = z.infer<typeof GetEmailIdentityPoliciesRequestSchema>

export const GetEmailIdentityRequestSchema = z
  .object({})
  .meta({ description: 'A request to return details about an email identity.' })

export type GetEmailIdentityRequest = z.infer<typeof GetEmailIdentityRequestSchema>

export const GetEmailTemplateRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request to display the template object (which includes the subject line, HTML part and text part) for the template you specify.',
  })

export type GetEmailTemplateRequest = z.infer<typeof GetEmailTemplateRequestSchema>

export const GetImportJobRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request for information about an import job using the import job ID.',
  })

export type GetImportJobRequest = z.infer<typeof GetImportJobRequestSchema>

export const GetSuppressedDestinationRequestSchema = z
  .object({})
  .meta({
    description:
      "A request to retrieve information about an email address that's on the suppression list for your account.",
  })

export type GetSuppressedDestinationRequest = z.infer<typeof GetSuppressedDestinationRequestSchema>

export const ImportDestinationTypeSchema = z
  .enum(['SUPPRESSION_LIST', 'CONTACT_LIST'])
  .meta({
    description:
      'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
  })

export type ImportDestinationType = z.infer<typeof ImportDestinationTypeSchema>

export const ListConfigurationSetsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to obtain a list of configuration sets for your Amazon SES account in the current Amazon Web Services Region.',
  })

export type ListConfigurationSetsRequest = z.infer<typeof ListConfigurationSetsRequestSchema>

export const ListContactListsRequestSchema = z.object({})

export type ListContactListsRequest = z.infer<typeof ListContactListsRequestSchema>

export const ListContactsFilterSchema = z
  .object({
    FilteredStatus: z
      .intersection(
        SubscriptionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
          }),
      )
      .exactOptional(),
    TopicFilter: z
      .intersection(
        TopicFilterSchema,
        z.any().meta({ description: 'Used for filtering by a specific topic preference.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter that can be applied to a list of contacts.' })

export type ListContactsFilter = z.infer<typeof ListContactsFilterSchema>

export const ListContactsRequestSchema = z.object({
  Filter: z
    .intersection(
      ListContactsFilterSchema,
      z.any().meta({ description: 'A filter that can be applied to a list of contacts.' }),
    )
    .exactOptional(),
})

export type ListContactsRequest = z.infer<typeof ListContactsRequestSchema>

export const ListCustomVerificationEmailTemplatesRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request to list the existing custom verification email templates for your account.',
  })

export type ListCustomVerificationEmailTemplatesRequest = z.infer<
  typeof ListCustomVerificationEmailTemplatesRequestSchema
>

export const ListDedicatedIpPoolsRequestSchema = z
  .object({})
  .meta({ description: 'A request to obtain a list of dedicated IP pools.' })

export type ListDedicatedIpPoolsRequest = z.infer<typeof ListDedicatedIpPoolsRequestSchema>

export const ListDeliverabilityTestReportsRequestSchema = z
  .object({})
  .meta({
    description:
      "A request to list all of the predictive inbox placement tests that you've performed.",
  })

export type ListDeliverabilityTestReportsRequest = z.infer<
  typeof ListDeliverabilityTestReportsRequestSchema
>

export const ListDomainDeliverabilityCampaignsRequestSchema = z
  .object({})
  .meta({
    description:
      'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard.',
  })

export type ListDomainDeliverabilityCampaignsRequest = z.infer<
  typeof ListDomainDeliverabilityCampaignsRequestSchema
>

export const ListEmailIdentitiesRequestSchema = z
  .object({})
  .meta({
    description:
      "A request to list all of the email identities associated with your Amazon Web Services account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  })

export type ListEmailIdentitiesRequest = z.infer<typeof ListEmailIdentitiesRequestSchema>

export const ListEmailTemplatesRequestSchema = z
  .object({})
  .meta({
    description:
      'Represents a request to list the email templates present in your Amazon SES account in the current Amazon Web Services Region. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type ListEmailTemplatesRequest = z.infer<typeof ListEmailTemplatesRequestSchema>

export const ListImportJobsRequestSchema = z
  .object({
    ImportDestinationType: z
      .intersection(
        ImportDestinationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to list all of the import jobs for a data destination within the specified maximum number of import jobs.',
  })

export type ListImportJobsRequest = z.infer<typeof ListImportJobsRequestSchema>

export const ListManagementOptionsSchema = z
  .object({
    ContactListName: z.intersection(
      ContactListNameSchema,
      z.any().meta({ description: 'The name of the contact list.' }),
    ),
    TopicName: z
      .intersection(TopicNameSchema, z.any().meta({ description: 'The name of the topic.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
  })

export type ListManagementOptions = z.infer<typeof ListManagementOptionsSchema>

export const ListRecommendationsFilterSchema = z
  .record(z.string(), ListRecommendationFilterValueSchema)
  .meta({
    description:
      'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
  })

export type ListRecommendationsFilter = z.infer<typeof ListRecommendationsFilterSchema>

export const ListRecommendationsFilterKeySchema = z
  .enum(['TYPE', 'IMPACT', 'STATUS', 'RESOURCE_ARN'])
  .meta({
    description:
      '<p>The <code>ListRecommendations</code> filter type. This can be one of the following:</p> <ul> <li> <p> <code>TYPE</code> – The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.</p> </li> <li> <p> <code>IMPACT</code> – The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.</p> </li> <li> <p> <code>STATUS</code> – The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.</p> </li> <li> <p> <code>RESOURCE_ARN</code> – The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> </li> </ul>',
  })

export type ListRecommendationsFilterKey = z.infer<typeof ListRecommendationsFilterKeySchema>

export const ListRecommendationsRequestSchema = z
  .object({
    Filter: z
      .intersection(
        ListRecommendationsFilterSchema,
        z
          .any()
          .meta({
            description:
              'Filters applied when retrieving recommendations. Can eiter be an individual filter, or combinations of <code>STATUS</code> and <code>IMPACT</code> or <code>STATUS</code> and <code>TYPE</code> ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        MaxItemsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a request to list the existing recommendations for your account.',
  })

export type ListRecommendationsRequest = z.infer<typeof ListRecommendationsRequestSchema>

export const ListSuppressedDestinationsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to obtain a list of email destinations that are on the suppression list for your account.',
  })

export type ListSuppressedDestinationsRequest = z.infer<
  typeof ListSuppressedDestinationsRequestSchema
>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const MetricDimensionNameSchema = z
  .enum(['EMAIL_IDENTITY', 'CONFIGURATION_SET', 'ISP'])
  .meta({
    description:
      '<p>The <code>BatchGetMetricDataQuery</code> dimension name. This can be one of the following:</p> <ul> <li> <p> <code>EMAIL_IDENTITY</code> – The email identity used when sending messages.</p> </li> <li> <p> <code>CONFIGURATION_SET</code> – The configuration set used when sending messages (if one was used).</p> </li> <li> <p> <code>ISP</code> – The recipient ISP (e.g. <code>Gmail</code>, <code>Yahoo</code>, etc.).</p> </li> </ul>',
  })

export type MetricDimensionName = z.infer<typeof MetricDimensionNameSchema>

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = z
  .object({
    AutoWarmupEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to enable or disable the automatic IP address warm-up feature.' })

export type PutAccountDedicatedIpWarmupAttributesRequest = z.infer<
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema
>

export const PutAccountDetailsRequestSchema = z
  .object({
    MailType: z.intersection(
      MailTypeSchema,
      z.any().meta({ description: 'The type of email your account will send.' }),
    ),
    WebsiteURL: z.intersection(
      WebsiteURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL of your website. This information helps us better understand the type of content that you plan to send.',
        }),
    ),
    ContactLanguage: z
      .intersection(
        ContactLanguageSchema,
        z.any().meta({ description: 'The language you would prefer to be contacted with.' }),
      )
      .exactOptional(),
    UseCaseDescription: z.intersection(
      UseCaseDescriptionSchema,
      z.any().meta({ description: 'A description of the types of email that you plan to send.' }),
    ),
    AdditionalContactEmailAddresses: z
      .intersection(
        AdditionalContactEmailAddressesSchema,
        z
          .any()
          .meta({
            description:
              'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
          }),
      )
      .exactOptional(),
    ProductionAccessEnabled: z
      .intersection(
        EnabledWrapperSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to submit new account details.' })

export type PutAccountDetailsRequest = z.infer<typeof PutAccountDetailsRequestSchema>

export const PutAccountSendingAttributesRequestSchema = z
  .object({
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to change the ability of your account to send email.' })

export type PutAccountSendingAttributesRequest = z.infer<
  typeof PutAccountSendingAttributesRequestSchema
>

export const PutAccountSuppressionAttributesRequestSchema = z
  .object({
    SuppressedReasons: z
      .intersection(
        SuppressionListReasonsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "A request to change your account's suppression preferences." })

export type PutAccountSuppressionAttributesRequest = z.infer<
  typeof PutAccountSuppressionAttributesRequestSchema
>

export const PutAccountVdmAttributesRequestSchema = z
  .object({
    VdmAttributes: z.intersection(
      VdmAttributesSchema,
      z
        .any()
        .meta({
          description: 'The VDM attributes that you wish to apply to your Amazon SES account.',
        }),
    ),
  })
  .meta({ description: 'A request to submit new account VDM attributes.' })

export type PutAccountVdmAttributesRequest = z.infer<typeof PutAccountVdmAttributesRequestSchema>

export const SendingPoolNameSchema = z
  .string()
  .meta({
    description: 'The name of the dedicated IP pool to associate with the configuration set.',
  })

export type SendingPoolName = z.infer<typeof SendingPoolNameSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = z
  .object({
    TlsPolicy: z
      .intersection(
        TlsPolicySchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          }),
      )
      .exactOptional(),
    SendingPoolName: z
      .intersection(
        SendingPoolNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the dedicated IP pool to associate with the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to associate a configuration set with a dedicated IP pool.' })

export type PutConfigurationSetDeliveryOptionsRequest = z.infer<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutConfigurationSetReputationOptionsRequestSchema = z
  .object({
    ReputationMetricsEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to enable or disable tracking of reputation metrics for a configuration set.',
  })

export type PutConfigurationSetReputationOptionsRequest = z.infer<
  typeof PutConfigurationSetReputationOptionsRequestSchema
>

export const PutConfigurationSetSendingOptionsRequestSchema = z
  .object({
    SendingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to enable or disable the ability of Amazon SES to send emails that use a specific configuration set.',
  })

export type PutConfigurationSetSendingOptionsRequest = z.infer<
  typeof PutConfigurationSetSendingOptionsRequestSchema
>

export const PutConfigurationSetSuppressionOptionsRequestSchema = z
  .object({
    SuppressedReasons: z
      .intersection(
        SuppressionListReasonsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to change the account suppression list preferences for a specific configuration set.',
  })

export type PutConfigurationSetSuppressionOptionsRequest = z.infer<
  typeof PutConfigurationSetSuppressionOptionsRequestSchema
>

export const PutConfigurationSetTrackingOptionsRequestSchema = z
  .object({
    CustomRedirectDomain: z
      .intersection(
        CustomRedirectDomainSchema,
        z.any().meta({ description: 'The domain to use to track open and click events.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to add a custom domain for tracking open and click events to a configuration set.',
  })

export type PutConfigurationSetTrackingOptionsRequest = z.infer<
  typeof PutConfigurationSetTrackingOptionsRequestSchema
>

export const PutConfigurationSetVdmOptionsRequestSchema = z
  .object({
    VdmOptions: z
      .intersection(
        VdmOptionsSchema,
        z.any().meta({ description: 'The VDM options to apply to the configuration set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to add specific VDM settings to a configuration set.' })

export type PutConfigurationSetVdmOptionsRequest = z.infer<
  typeof PutConfigurationSetVdmOptionsRequestSchema
>

export const PutDedicatedIpInPoolRequestSchema = z
  .object({
    DestinationPoolName: z.intersection(
      PoolNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
        }),
    ),
  })
  .meta({ description: 'A request to move a dedicated IP address to a dedicated IP pool.' })

export type PutDedicatedIpInPoolRequest = z.infer<typeof PutDedicatedIpInPoolRequestSchema>

export const PutDedicatedIpPoolScalingAttributesRequestSchema = z
  .object({
    ScalingMode: z.intersection(
      ScalingModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'A request to convert a dedicated IP pool to a different scaling mode.' })

export type PutDedicatedIpPoolScalingAttributesRequest = z.infer<
  typeof PutDedicatedIpPoolScalingAttributesRequestSchema
>

export const PutDedicatedIpWarmupAttributesRequestSchema = z
  .object({
    WarmupPercentage: z.intersection(
      Percentage100WrapperSchema,
      z
        .any()
        .meta({
          description:
            'The warm-up percentage that you want to associate with the dedicated IP address.',
        }),
    ),
  })
  .meta({
    description:
      'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  })

export type PutDedicatedIpWarmupAttributesRequest = z.infer<
  typeof PutDedicatedIpWarmupAttributesRequestSchema
>

export const PutDeliverabilityDashboardOptionRequestSchema = z
  .object({
    DashboardEnabled: z.intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
        }),
    ),
    SubscribedDomains: z
      .intersection(
        DomainDeliverabilityTrackingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon SES API v2. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  })

export type PutDeliverabilityDashboardOptionRequest = z.infer<
  typeof PutDeliverabilityDashboardOptionRequestSchema
>

export const PutEmailIdentityConfigurationSetAttributesRequestSchema = z
  .object({
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z.any().meta({ description: 'The configuration set to associate with an email identity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to associate a configuration set with an email identity.' })

export type PutEmailIdentityConfigurationSetAttributesRequest = z.infer<
  typeof PutEmailIdentityConfigurationSetAttributesRequestSchema
>

export const PutEmailIdentityDkimAttributesRequestSchema = z
  .object({
    SigningEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to enable or disable DKIM signing of email that you send from an email identity.',
  })

export type PutEmailIdentityDkimAttributesRequest = z.infer<
  typeof PutEmailIdentityDkimAttributesRequestSchema
>

export const PutEmailIdentityDkimSigningAttributesRequestSchema = z
  .object({
    SigningAttributesOrigin: z.intersection(
      DkimSigningAttributesOriginSchema,
      z
        .any()
        .meta({
          description:
            '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
        }),
    ),
    SigningAttributes: z
      .intersection(
        DkimSigningAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the private key and selector that you want to use to configure DKIM for the identity for Bring Your Own DKIM (BYODKIM) for the identity, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to change the DKIM attributes for an email identity.' })

export type PutEmailIdentityDkimSigningAttributesRequest = z.infer<
  typeof PutEmailIdentityDkimSigningAttributesRequestSchema
>

export const PutEmailIdentityFeedbackAttributesRequestSchema = z
  .object({
    EmailForwardingEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to set the attributes that control how bounce and complaint events are processed.',
  })

export type PutEmailIdentityFeedbackAttributesRequest = z.infer<
  typeof PutEmailIdentityFeedbackAttributesRequestSchema
>

export const PutEmailIdentityMailFromAttributesRequestSchema = z
  .object({
    MailFromDomain: z
      .intersection(
        MailFromDomainNameSchema,
        z
          .any()
          .meta({
            description:
              '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    BehaviorOnMxFailure: z
      .intersection(
        BehaviorOnMxFailureSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to take if the required MX record isn't found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A request to configure the custom MAIL FROM domain for a verified identity.',
  })

export type PutEmailIdentityMailFromAttributesRequest = z.infer<
  typeof PutEmailIdentityMailFromAttributesRequestSchema
>

export const PutSuppressedDestinationRequestSchema = z
  .object({
    EmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description:
            'The email address that should be added to the suppression list for your account.',
        }),
    ),
    Reason: z.intersection(
      SuppressionListReasonSchema,
      z
        .any()
        .meta({
          description:
            'The factors that should cause the email address to be added to the suppression list for your account.',
        }),
    ),
  })
  .meta({
    description: 'A request to add an email destination to the suppression list for your account.',
  })

export type PutSuppressedDestinationRequest = z.infer<typeof PutSuppressedDestinationRequestSchema>

export const SendBulkEmailRequestSchema = z
  .object({
    FromEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
          }),
      )
      .exactOptional(),
    FromEmailAddressIdentityArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    ReplyToAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          }),
      )
      .exactOptional(),
    FeedbackForwardingEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The address that you want bounce and complaint notifications to be sent to.',
          }),
      )
      .exactOptional(),
    FeedbackForwardingEmailAddressIdentityArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    DefaultEmailTags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
          }),
      )
      .exactOptional(),
    DefaultContent: z.intersection(
      BulkEmailContentSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the body of the message. You can specify a template message.',
        }),
    ),
    BulkEmailEntries: z.intersection(
      BulkEmailEntryListSchema,
      z.any().meta({ description: 'The list of bulk email entry objects.' }),
    ),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the configuration set to use when sending the email.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to send email messages to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type SendBulkEmailRequest = z.infer<typeof SendBulkEmailRequestSchema>

export const SendCustomVerificationEmailRequestSchema = z
  .object({
    EmailAddress: z.intersection(
      EmailAddressSchema,
      z.any().meta({ description: 'The email address to verify.' }),
    ),
    TemplateName: z.intersection(
      EmailTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the custom verification email template to use when sending the verification email.',
        }),
    ),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description: 'Name of a configuration set to use when sending the verification email.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to send a custom verification email to a specified recipient.',
  })

export type SendCustomVerificationEmailRequest = z.infer<
  typeof SendCustomVerificationEmailRequestSchema
>

export const SendEmailRequestSchema = z
  .object({
    FromEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
          }),
      )
      .exactOptional(),
    FromEmailAddressIdentityArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        DestinationSchema,
        z
          .any()
          .meta({ description: 'An object that contains the recipients of the email message.' }),
      )
      .exactOptional(),
    ReplyToAddresses: z
      .intersection(
        EmailAddressListSchema,
        z
          .any()
          .meta({
            description:
              'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
          }),
      )
      .exactOptional(),
    FeedbackForwardingEmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The address that you want bounce and complaint notifications to be sent to.',
          }),
      )
      .exactOptional(),
    FeedbackForwardingEmailAddressIdentityArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    Content: z.intersection(
      EmailContentSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the body of the message. You can send either a Simple message Raw message or a template Message.',
        }),
    ),
    EmailTags: z
      .intersection(
        MessageTagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
          }),
      )
      .exactOptional(),
    ConfigurationSetName: z
      .intersection(
        ConfigurationSetNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the configuration set to use when sending the email.',
          }),
      )
      .exactOptional(),
    ListManagementOptions: z
      .intersection(
        ListManagementOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  })

export type SendEmailRequest = z.infer<typeof SendEmailRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestRenderEmailTemplateRequestSchema = z
  .object({
    TemplateData: z.intersection(
      EmailTemplateDataSchema,
      z
        .any()
        .meta({
          description:
            'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
        }),
    ),
  })
  .meta({
    description:
      '&gt;Represents a request to create a preview of the MIME content of an email when provided with a template and a set of replacement data.',
  })

export type TestRenderEmailTemplateRequest = z.infer<typeof TestRenderEmailTemplateRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = z
  .object({
    EventDestination: z.intersection(
      EventDestinationDefinitionSchema,
      z.any().meta({ description: 'An object that defines the event destination.' }),
    ),
  })
  .meta({
    description:
      'A request to change the settings for an event destination for a configuration set.',
  })

export type UpdateConfigurationSetEventDestinationRequest = z.infer<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const UpdateContactListRequestSchema = z.object({
  Topics: z
    .intersection(
      TopicsSchema,
      z
        .any()
        .meta({
          description:
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of what the contact list is about.' }),
    )
    .exactOptional(),
})

export type UpdateContactListRequest = z.infer<typeof UpdateContactListRequestSchema>

export const UpdateContactRequestSchema = z.object({
  TopicPreferences: z
    .intersection(
      TopicPreferenceListSchema,
      z
        .any()
        .meta({
          description: "The contact's preference for being opted-in to or opted-out of a topic.",
        }),
    )
    .exactOptional(),
  UnsubscribeAll: z
    .intersection(
      UnsubscribeAllSchema,
      z
        .any()
        .meta({
          description:
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        }),
    )
    .exactOptional(),
  AttributesData: z
    .intersection(
      AttributesDataSchema,
      z.any().meta({ description: 'The attribute data attached to a contact.' }),
    )
    .exactOptional(),
})

export type UpdateContactRequest = z.infer<typeof UpdateContactRequestSchema>

export const UpdateCustomVerificationEmailTemplateRequestSchema = z
  .object({
    FromEmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description: 'The email address that the custom verification email is sent from.',
        }),
    ),
    TemplateSubject: z.intersection(
      EmailTemplateSubjectSchema,
      z.any().meta({ description: 'The subject line of the custom verification email.' }),
    ),
    TemplateContent: z.intersection(
      TemplateContentSchema,
      z
        .any()
        .meta({
          description:
            'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
        }),
    ),
    SuccessRedirectionURL: z.intersection(
      SuccessRedirectionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
    ),
    FailureRedirectionURL: z.intersection(
      FailureRedirectionURLSchema,
      z
        .any()
        .meta({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
    ),
  })
  .meta({
    description: 'Represents a request to update an existing custom verification email template.',
  })

export type UpdateCustomVerificationEmailTemplateRequest = z.infer<
  typeof UpdateCustomVerificationEmailTemplateRequestSchema
>

export const UpdateEmailIdentityPolicyRequestSchema = z
  .object({
    Policy: z.intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p> For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  })

export type UpdateEmailIdentityPolicyRequest = z.infer<
  typeof UpdateEmailIdentityPolicyRequestSchema
>

export const UpdateEmailTemplateRequestSchema = z
  .object({
    TemplateContent: z.intersection(
      EmailTemplateContentSchema,
      z
        .any()
        .meta({
          description:
            'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a request to update an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  })

export type UpdateEmailTemplateRequest = z.infer<typeof UpdateEmailTemplateRequestSchema>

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

export const postV2EmailMetricsBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Queries: z
      .array(BatchGetMetricDataQuerySchema)
      .min(1)
      .max(10)
      .meta({ description: 'A list of queries for metrics to be retrieved.' }),
  }),
  response: BatchGetMetricDataResponseSchema,
})

export const getV2EmailConfigurationSetsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ListConfigurationSetsResponseSchema,
})

export const postV2EmailConfigurationSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
    TrackingOptions: z
      .object({
        CustomRedirectDomain: z
          .intersection(
            CustomRedirectDomainSchema,
            z.any().meta({ description: 'The domain to use for tracking open and click events.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
      })
      .exactOptional(),
    DeliveryOptions: z
      .object({
        TlsPolicy: z
          .intersection(
            TlsPolicySchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
              }),
          )
          .exactOptional(),
        SendingPoolName: z
          .intersection(
            PoolNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the dedicated IP pool to associate with the configuration set.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Used to associate a configuration set with a dedicated IP pool.' })
      .exactOptional(),
    ReputationOptions: z
      .object({
        ReputationMetricsEnabled: z
          .intersection(
            EnabledSchema,
            z
              .any()
              .meta({
                description:
                  'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
              }),
          )
          .exactOptional(),
        LastFreshStart: z
          .intersection(
            LastFreshStartSchema,
            z
              .any()
              .meta({
                description:
                  'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
      })
      .exactOptional(),
    SendingOptions: z
      .object({
        SendingEnabled: z
          .intersection(
            EnabledSchema,
            z
              .any()
              .meta({
                description:
                  'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'An array of objects that define the tags (keys and values) to associate with the configuration set.',
      })
      .exactOptional(),
    SuppressionOptions: z
      .object({
        SuppressedReasons: z
          .intersection(
            SuppressionListReasonsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains information about the suppression list preferences for your account.',
      })
      .exactOptional(),
    VdmOptions: z
      .object({
        DashboardOptions: z
          .intersection(
            DashboardOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
              }),
          )
          .exactOptional(),
        GuardianOptions: z
          .intersection(
            GuardianOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
      })
      .exactOptional(),
  }),
  response: CreateConfigurationSetResponseSchema,
})

export const getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: z.object({
      ConfigurationSetName: z
        .string()
        .meta({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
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
    response: GetConfigurationSetEventDestinationsResponseSchema,
  })

export const postV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler =
  defineHandler({
    param: z.object({
      ConfigurationSetName: z
        .string()
        .meta({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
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
    json: z.object({
      EventDestinationName: z
        .string()
        .meta({
          description:
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        }),
      EventDestination: z
        .object({
          Enabled: z
            .intersection(
              EnabledSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                }),
            )
            .exactOptional(),
          MatchingEventTypes: z
            .intersection(
              EventTypesSchema,
              z
                .any()
                .meta({
                  description:
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                }),
            )
            .exactOptional(),
          KinesisFirehoseDestination: z
            .intersection(
              KinesisFirehoseDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                }),
            )
            .exactOptional(),
          CloudWatchDestination: z
            .intersection(
              CloudWatchDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                }),
            )
            .exactOptional(),
          SnsDestination: z
            .intersection(
              SnsDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                }),
            )
            .exactOptional(),
          PinpointDestination: z
            .intersection(
              PinpointDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        }),
    }),
    response: CreateConfigurationSetEventDestinationResponseSchema,
  })

export const getV2EmailContactListsContactListNameContactsHandler = defineHandler({
  param: z.object({ ContactListName: z.string() }),
  query: z.object({
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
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
  json: z.object({
    Filter: z
      .object({
        FilteredStatus: z
          .intersection(
            SubscriptionStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
              }),
          )
          .exactOptional(),
        TopicFilter: z
          .intersection(
            TopicFilterSchema,
            z.any().meta({ description: 'Used for filtering by a specific topic preference.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A filter that can be applied to a list of contacts.' })
      .exactOptional(),
  }),
  response: ListContactsResponseSchema,
})

export const postV2EmailContactListsContactListNameContactsHandler = defineHandler({
  param: z.object({ ContactListName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailAddress: z.string().meta({ description: "The contact's email address." }),
    TopicPreferences: z
      .array(TopicPreferenceSchema)
      .meta({
        description: "The contact's preferences for being opted-in to or opted-out of topics.",
      })
      .exactOptional(),
    UnsubscribeAll: z
      .boolean()
      .meta({
        description:
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
      })
      .exactOptional(),
    AttributesData: z
      .string()
      .meta({ description: 'The attribute data attached to a contact.' })
      .exactOptional(),
  }),
  response: CreateContactResponseSchema,
})

export const getV2EmailContactListsHandler = defineHandler({
  query: z.object({
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: ListContactListsResponseSchema,
})

export const postV2EmailContactListsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ContactListName: z.string().meta({ description: 'The name of the contact list.' }),
    Topics: z
      .array(TopicSchema)
      .meta({
        description:
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
      })
      .exactOptional(),
    Description: z
      .string()
      .meta({ description: 'A description of what the contact list is about.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags associated with a contact list.' })
      .exactOptional(),
  }),
  response: CreateContactListResponseSchema,
})

export const getV2EmailCustomVerificationEmailTemplatesHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ListCustomVerificationEmailTemplatesResponseSchema,
})

export const postV2EmailCustomVerificationEmailTemplatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
    FromEmailAddress: z
      .string()
      .meta({ description: 'The email address that the custom verification email is sent from.' }),
    TemplateSubject: z.string().meta({ description: 'The subject line of the email.' }),
    TemplateContent: z
      .string()
      .meta({ description: 'The content of the custom verification email template.' }),
    SuccessRedirectionURL: z
      .string()
      .meta({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      }),
    FailureRedirectionURL: z
      .string()
      .meta({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      }),
  }),
  response: CreateCustomVerificationEmailTemplateResponseSchema,
})

export const getV2EmailDedicatedIpPoolsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ListDedicatedIpPoolsResponseSchema,
})

export const postV2EmailDedicatedIpPoolsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }),
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'An object that defines the tags (keys and values) that you want to associate with the pool.',
      })
      .exactOptional(),
    ScalingMode: z
      .enum(['STANDARD', 'MANAGED'])
      .meta({ description: 'The type of scaling mode.' })
      .exactOptional(),
  }),
  response: CreateDedicatedIpPoolResponseSchema,
})

export const postV2EmailDeliverabilityDashboardTestHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ReportName: z
      .string()
      .meta({
        description:
          'A name that helps you identify a report generated by the Deliverability dashboard.',
      })
      .exactOptional(),
    FromEmailAddress: z
      .string()
      .meta({
        description:
          'The email address that the predictive inbox placement test email was sent from.',
      }),
    Content: z
      .object({
        Simple: z
          .intersection(
            MessageSchema,
            z
              .any()
              .meta({
                description:
                  'The simple email message. The message consists of a subject and a message body.',
              }),
          )
          .exactOptional(),
        Raw: z
          .intersection(
            RawMessageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        Template: z
          .intersection(
            TemplateSchema,
            z.any().meta({ description: 'The template to use for the email message.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      }),
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
      })
      .exactOptional(),
  }),
  response: CreateDeliverabilityTestReportResponseSchema,
})

export const getV2EmailIdentitiesHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ListEmailIdentitiesResponseSchema,
})

export const postV2EmailIdentitiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailIdentity: z
      .string()
      .min(1)
      .meta({ description: 'The email address or domain to verify.' }),
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'An array of objects that define the tags (keys and values) to associate with the email identity.',
      })
      .exactOptional(),
    DkimSigningAttributes: z
      .object({
        DomainSigningSelector: z
          .intersection(
            SelectorSchema,
            z
              .any()
              .meta({
                description:
                  "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
              }),
          )
          .exactOptional(),
        DomainSigningPrivateKey: z
          .intersection(
            PrivateKeySchema,
            z
              .any()
              .meta({
                description:
                  "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
              }),
          )
          .exactOptional(),
        NextSigningKeyLength: z
          .intersection(
            DkimSigningKeyLengthSchema,
            z
              .any()
              .meta({
                description:
                  '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
      })
      .exactOptional(),
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      })
      .exactOptional(),
  }),
  response: CreateEmailIdentityResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    EmailIdentity: z.string().min(1),
    PolicyName: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
      }),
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
  json: z.object({
    Policy: z
      .string()
      .min(1)
      .meta({
        description:
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      }),
  }),
  response: UpdateEmailIdentityPolicyResponseSchema,
})

export const postV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    EmailIdentity: z.string().min(1),
    PolicyName: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
      }),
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
  json: z.object({
    Policy: z
      .string()
      .min(1)
      .meta({
        description:
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      }),
  }),
  response: CreateEmailIdentityPolicyResponseSchema,
})

export const deleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    EmailIdentity: z.string().min(1),
    PolicyName: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
      }),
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
  response: DeleteEmailIdentityPolicyResponseSchema,
})

export const getV2EmailTemplatesHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ListEmailTemplatesResponseSchema,
})

export const postV2EmailTemplatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
    TemplateContent: z
      .object({
        Subject: z
          .intersection(
            EmailTemplateSubjectSchema,
            z.any().meta({ description: 'The subject line of the email.' }),
          )
          .exactOptional(),
        Text: z
          .intersection(
            EmailTemplateTextSchema,
            z
              .any()
              .meta({
                description:
                  'The email body that will be visible to recipients whose email clients do not display HTML.',
              }),
          )
          .exactOptional(),
        Html: z
          .intersection(
            EmailTemplateHtmlSchema,
            z.any().meta({ description: 'The HTML body of the email.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      }),
  }),
  response: CreateEmailTemplateResponseSchema,
})

export const getV2EmailImportJobsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  json: z.object({
    ImportDestinationType: z
      .enum(['SUPPRESSION_LIST', 'CONTACT_LIST'])
      .meta({
        description:
          'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
      })
      .exactOptional(),
  }),
  response: ListImportJobsResponseSchema,
})

export const postV2EmailImportJobsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ImportDestination: z
      .object({
        SuppressionListDestination: z
          .intersection(
            SuppressionListDestinationSchema,
            z
              .any()
              .meta({
                description:
                  'An object that contains the action of the import job towards suppression list.',
              }),
          )
          .exactOptional(),
        ContactListDestination: z
          .intersection(
            ContactListDestinationSchema,
            z
              .any()
              .meta({
                description:
                  'An object that contains the action of the import job towards a contact list.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains details about the resource destination the import job is going to target.',
      }),
    ImportDataSource: z
      .object({
        S3Url: z
          .intersection(
            S3UrlSchema,
            z
              .any()
              .meta({
                description:
                  'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
              }),
          )
          .exactOptional(),
        DataFormat: z
          .intersection(
            DataFormatSchema,
            z.any().meta({ description: "The data format of the import job's data source." }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'An object that contains details about the data source of the import job.',
      }),
  }),
  response: CreateImportJobResponseSchema,
})

export const getV2EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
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
  response: GetConfigurationSetResponseSchema,
})

export const deleteV2EmailConfigurationSetsConfigurationSetNameHandler = defineHandler({
  param: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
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
  response: DeleteConfigurationSetResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: z.object({
      ConfigurationSetName: z
        .string()
        .meta({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      EventDestinationName: z
        .string()
        .meta({
          description:
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        }),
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
    json: z.object({
      EventDestination: z
        .object({
          Enabled: z
            .intersection(
              EnabledSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
                }),
            )
            .exactOptional(),
          MatchingEventTypes: z
            .intersection(
              EventTypesSchema,
              z
                .any()
                .meta({
                  description:
                    'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
                }),
            )
            .exactOptional(),
          KinesisFirehoseDestination: z
            .intersection(
              KinesisFirehoseDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
                }),
            )
            .exactOptional(),
          CloudWatchDestination: z
            .intersection(
              CloudWatchDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
                }),
            )
            .exactOptional(),
          SnsDestination: z
            .intersection(
              SnsDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
                }),
            )
            .exactOptional(),
          PinpointDestination: z
            .intersection(
              PinpointDestinationSchema,
              z
                .any()
                .meta({
                  description:
                    'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
        }),
    }),
    response: UpdateConfigurationSetEventDestinationResponseSchema,
  })

export const deleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler =
  defineHandler({
    param: z.object({
      ConfigurationSetName: z
        .string()
        .meta({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
      EventDestinationName: z
        .string()
        .meta({
          description:
            '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
        }),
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
    response: DeleteConfigurationSetEventDestinationResponseSchema,
  })

export const getV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: z.object({ ContactListName: z.string(), EmailAddress: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetContactResponseSchema,
})

export const putV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: z.object({ ContactListName: z.string(), EmailAddress: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TopicPreferences: z
      .array(TopicPreferenceSchema)
      .meta({
        description: "The contact's preference for being opted-in to or opted-out of a topic.",
      })
      .exactOptional(),
    UnsubscribeAll: z
      .boolean()
      .meta({
        description:
          'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
      })
      .exactOptional(),
    AttributesData: z
      .string()
      .meta({ description: 'The attribute data attached to a contact.' })
      .exactOptional(),
  }),
  response: UpdateContactResponseSchema,
})

export const deleteV2EmailContactListsContactListNameContactsEmailAddressHandler = defineHandler({
  param: z.object({ ContactListName: z.string(), EmailAddress: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteContactResponseSchema,
})

export const getV2EmailContactListsContactListNameHandler = defineHandler({
  param: z.object({ ContactListName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetContactListResponseSchema,
})

export const putV2EmailContactListsContactListNameHandler = defineHandler({
  param: z.object({ ContactListName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Topics: z
      .array(TopicSchema)
      .meta({
        description:
          'An interest group, theme, or label within a list. A contact list can have multiple topics.',
      })
      .exactOptional(),
    Description: z
      .string()
      .meta({ description: 'A description of what the contact list is about.' })
      .exactOptional(),
  }),
  response: UpdateContactListResponseSchema,
})

export const deleteV2EmailContactListsContactListNameHandler = defineHandler({
  param: z.object({ ContactListName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteContactListResponseSchema,
})

export const getV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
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
  response: GetCustomVerificationEmailTemplateResponseSchema,
})

export const putV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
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
  json: z.object({
    FromEmailAddress: z
      .string()
      .meta({ description: 'The email address that the custom verification email is sent from.' }),
    TemplateSubject: z.string().meta({ description: 'The subject line of the email.' }),
    TemplateContent: z
      .string()
      .meta({ description: 'The content of the custom verification email template.' }),
    SuccessRedirectionURL: z
      .string()
      .meta({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      }),
    FailureRedirectionURL: z
      .string()
      .meta({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      }),
  }),
  response: UpdateCustomVerificationEmailTemplateResponseSchema,
})

export const deleteV2EmailCustomVerificationEmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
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
  response: DeleteCustomVerificationEmailTemplateResponseSchema,
})

export const getV2EmailDedicatedIpPoolsPoolNameHandler = defineHandler({
  param: z.object({
    PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }),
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
  response: GetDedicatedIpPoolResponseSchema,
})

export const deleteV2EmailDedicatedIpPoolsPoolNameHandler = defineHandler({
  param: z.object({
    PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }),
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
  response: DeleteDedicatedIpPoolResponseSchema,
})

export const getV2EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEmailIdentityResponseSchema,
})

export const deleteV2EmailIdentitiesEmailIdentityHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteEmailIdentityResponseSchema,
})

export const getV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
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
  response: GetEmailTemplateResponseSchema,
})

export const putV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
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
  json: z.object({
    TemplateContent: z
      .object({
        Subject: z
          .intersection(
            EmailTemplateSubjectSchema,
            z.any().meta({ description: 'The subject line of the email.' }),
          )
          .exactOptional(),
        Text: z
          .intersection(
            EmailTemplateTextSchema,
            z
              .any()
              .meta({
                description:
                  'The email body that will be visible to recipients whose email clients do not display HTML.',
              }),
          )
          .exactOptional(),
        Html: z
          .intersection(
            EmailTemplateHtmlSchema,
            z.any().meta({ description: 'The HTML body of the email.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      }),
  }),
  response: UpdateEmailTemplateResponseSchema,
})

export const deleteV2EmailTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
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
  response: DeleteEmailTemplateResponseSchema,
})

export const getV2EmailSuppressionAddressesEmailAddressHandler = defineHandler({
  param: z.object({ EmailAddress: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSuppressedDestinationResponseSchema,
})

export const deleteV2EmailSuppressionAddressesEmailAddressHandler = defineHandler({
  param: z.object({ EmailAddress: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSuppressedDestinationResponseSchema,
})

export const getV2EmailAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAccountResponseSchema,
})

export const getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler =
  defineHandler({
    query: z.object({
      BlacklistItemNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(BlacklistItemNameSchema),
      ),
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
    response: GetBlacklistReportsResponseSchema,
  })

export const getV2EmailDedicatedIpsIPHandler = defineHandler({
  param: z.object({ IP: z.string().meta({ description: 'An IPv4 address.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDedicatedIpResponseSchema,
})

export const getV2EmailDedicatedIpsHandler = defineHandler({
  query: z.object({
    PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }).exactOptional(),
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: GetDedicatedIpsResponseSchema,
})

export const getV2EmailDeliverabilityDashboardHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDeliverabilityDashboardOptionsResponseSchema,
})

export const putV2EmailDeliverabilityDashboardHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DashboardEnabled: z
      .boolean()
      .meta({
        description:
          'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
      }),
    SubscribedDomains: z
      .array(DomainDeliverabilityTrackingOptionSchema)
      .meta({
        description:
          'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
      })
      .exactOptional(),
  }),
  response: PutDeliverabilityDashboardOptionResponseSchema,
})

export const getV2EmailDeliverabilityDashboardTestReportsReportIdHandler = defineHandler({
  param: z.object({
    ReportId: z
      .string()
      .meta({ description: 'A unique string that identifies a Deliverability dashboard report.' }),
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
  response: GetDeliverabilityTestReportResponseSchema,
})

export const getV2EmailDeliverabilityDashboardCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ CampaignId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDomainDeliverabilityCampaignResponseSchema,
})

export const getV2EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler =
  defineHandler({
    param: z.object({ Domain: z.string().min(1) }),
    query: z.object({
      StartDate: z.iso.datetime({ offset: true }),
      EndDate: z.iso.datetime({ offset: true }),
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
    response: GetDomainStatisticsReportResponseSchema,
  })

export const getV2EmailIdentitiesEmailIdentityPoliciesHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEmailIdentityPoliciesResponseSchema,
})

export const getV2EmailImportJobsJobIdHandler = defineHandler({
  param: z.object({
    JobId: z.string().min(1).meta({ description: 'A string that represents the import job ID.' }),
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
  response: GetImportJobResponseSchema,
})

export const getV2EmailDeliverabilityDashboardTestReportsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ListDeliverabilityTestReportsResponseSchema,
})

export const getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler =
  defineHandler({
    param: z.object({ SubscribedDomain: z.string() }),
    query: z.object({
      StartDate: z.iso.datetime({ offset: true }),
      EndDate: z.iso.datetime({ offset: true }),
      NextToken: z.string().exactOptional(),
      PageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    response: ListDomainDeliverabilityCampaignsResponseSchema,
  })

export const postV2EmailVdmRecommendationsHandler = defineHandler({
  query: z.object({ PageSize: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Filter: z
      .record(z.string(), ListRecommendationFilterValueSchema)
      .meta({
        description:
          'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .meta({
        description:
          'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
      })
      .exactOptional(),
    PageSize: z
      .int()
      .meta({
        description:
          '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
      })
      .exactOptional(),
  }),
  response: ListRecommendationsResponseSchema,
})

export const getV2EmailSuppressionAddressesHandler = defineHandler({
  query: z.object({
    Reason: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SuppressionListReasonSchema),
      )
      .exactOptional(),
    StartDate: z.iso.datetime({ offset: true }).exactOptional(),
    EndDate: z.iso.datetime({ offset: true }).exactOptional(),
    NextToken: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ListSuppressedDestinationsResponseSchema,
})

export const putV2EmailSuppressionAddressesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailAddress: z
      .string()
      .meta({
        description:
          'The email address that should be added to the suppression list for your account.',
      }),
    Reason: z
      .enum(['BOUNCE', 'COMPLAINT'])
      .meta({
        description:
          '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
      }),
  }),
  response: PutSuppressedDestinationResponseSchema,
})

export const getV2EmailTagsResourceArnHandler = defineHandler({
  query: z.object({ ResourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const putV2EmailAccountDedicatedIpsWarmupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AutoWarmupEnabled: z
      .boolean()
      .meta({
        description:
          'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
      })
      .exactOptional(),
  }),
  response: PutAccountDedicatedIpWarmupAttributesResponseSchema,
})

export const postV2EmailAccountDetailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MailType: z
      .enum(['MARKETING', 'TRANSACTIONAL'])
      .meta({ description: 'The type of email your account will send.' }),
    WebsiteURL: z
      .string()
      .regex(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)
      .min(1)
      .max(1000)
      .meta({
        description:
          'The URL of your website. This information helps us better understand the type of content that you plan to send.',
      }),
    ContactLanguage: z
      .enum(['EN', 'JA'])
      .meta({ description: 'The language you would prefer to be contacted with.' })
      .exactOptional(),
    UseCaseDescription: z
      .string()
      .min(1)
      .max(5000)
      .meta({ description: 'A description of the types of email that you plan to send.' }),
    AdditionalContactEmailAddresses: z
      .array(AdditionalContactEmailAddressSchema)
      .min(1)
      .max(4)
      .meta({
        description:
          'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
      })
      .exactOptional(),
    ProductionAccessEnabled: z
      .boolean()
      .meta({
        description:
          '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
      })
      .exactOptional(),
  }),
  response: PutAccountDetailsResponseSchema,
})

export const putV2EmailAccountSendingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SendingEnabled: z
      .boolean()
      .meta({
        description:
          "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
      })
      .exactOptional(),
  }),
  response: PutAccountSendingAttributesResponseSchema,
})

export const putV2EmailAccountSuppressionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SuppressedReasons: z
      .array(SuppressionListReasonSchema)
      .meta({
        description:
          '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: PutAccountSuppressionAttributesResponseSchema,
})

export const putV2EmailAccountVdmHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    VdmAttributes: z
      .object({
        VdmEnabled: z
          .intersection(
            FeatureStatusSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        DashboardAttributes: z
          .intersection(
            DashboardAttributesSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
              }),
          )
          .exactOptional(),
        GuardianAttributes: z
          .intersection(
            GuardianAttributesSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The VDM attributes that apply to your Amazon SES account.' }),
  }),
  response: PutAccountVdmAttributesResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler = defineHandler({
  param: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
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
  json: z.object({
    TlsPolicy: z
      .enum(['REQUIRE', 'OPTIONAL'])
      .meta({
        description:
          "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
      })
      .exactOptional(),
    SendingPoolName: z
      .string()
      .meta({
        description: 'The name of the dedicated IP pool to associate with the configuration set.',
      })
      .exactOptional(),
  }),
  response: PutConfigurationSetDeliveryOptionsResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler =
  defineHandler({
    param: z.object({
      ConfigurationSetName: z
        .string()
        .meta({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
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
    json: z.object({
      ReputationMetricsEnabled: z
        .boolean()
        .meta({
          description:
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
        })
        .exactOptional(),
    }),
    response: PutConfigurationSetReputationOptionsResponseSchema,
  })

export const putV2EmailConfigurationSetsConfigurationSetNameSendingHandler = defineHandler({
  param: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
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
  json: z.object({
    SendingEnabled: z
      .boolean()
      .meta({
        description:
          'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
      })
      .exactOptional(),
  }),
  response: PutConfigurationSetSendingOptionsResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsHandler =
  defineHandler({
    param: z.object({
      ConfigurationSetName: z
        .string()
        .meta({
          description:
            '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
        }),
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
    json: z.object({
      SuppressedReasons: z
        .array(SuppressionListReasonSchema)
        .meta({
          description:
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
        })
        .exactOptional(),
    }),
    response: PutConfigurationSetSuppressionOptionsResponseSchema,
  })

export const putV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler = defineHandler({
  param: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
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
  json: z.object({
    CustomRedirectDomain: z
      .string()
      .meta({ description: 'The domain to use for tracking open and click events.' })
      .exactOptional(),
  }),
  response: PutConfigurationSetTrackingOptionsResponseSchema,
})

export const putV2EmailConfigurationSetsConfigurationSetNameVdmOptionsHandler = defineHandler({
  param: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      }),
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
  json: z.object({
    VdmOptions: z
      .object({
        DashboardOptions: z
          .intersection(
            DashboardOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
              }),
          )
          .exactOptional(),
        GuardianOptions: z
          .intersection(
            GuardianOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
      })
      .exactOptional(),
  }),
  response: PutConfigurationSetVdmOptionsResponseSchema,
})

export const putV2EmailDedicatedIpsIPPoolHandler = defineHandler({
  param: z.object({ IP: z.string().meta({ description: 'An IPv4 address.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DestinationPoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }),
  }),
  response: PutDedicatedIpInPoolResponseSchema,
})

export const putV2EmailDedicatedIpPoolsPoolNameScalingHandler = defineHandler({
  param: z.object({
    PoolName: z.string().meta({ description: 'The name of a dedicated IP pool.' }),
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
  json: z.object({
    ScalingMode: z
      .enum(['STANDARD', 'MANAGED'])
      .meta({
        description:
          '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
      }),
  }),
  response: PutDedicatedIpPoolScalingAttributesResponseSchema,
})

export const putV2EmailDedicatedIpsIPWarmupHandler = defineHandler({
  param: z.object({ IP: z.string().meta({ description: 'An IPv4 address.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WarmupPercentage: z
      .int()
      .meta({
        description:
          'The warm-up percentage that you want to associate with the dedicated IP address.',
      }),
  }),
  response: PutDedicatedIpWarmupAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityConfigurationSetHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      })
      .exactOptional(),
  }),
  response: PutEmailIdentityConfigurationSetAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityDkimHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SigningEnabled: z
      .boolean()
      .meta({
        description:
          '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
      })
      .exactOptional(),
  }),
  response: PutEmailIdentityDkimAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityFeedbackHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailForwardingEnabled: z
      .boolean()
      .meta({
        description:
          "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
      })
      .exactOptional(),
  }),
  response: PutEmailIdentityFeedbackAttributesResponseSchema,
})

export const putV2EmailIdentitiesEmailIdentityMailFromHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MailFromDomain: z
      .string()
      .meta({ description: 'The domain to use as a MAIL FROM domain.' })
      .exactOptional(),
    BehaviorOnMxFailure: z
      .enum(['USE_DEFAULT_VALUE', 'REJECT_MESSAGE'])
      .meta({
        description:
          "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
      })
      .exactOptional(),
  }),
  response: PutEmailIdentityMailFromAttributesResponseSchema,
})

export const postV2EmailOutboundBulkEmailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    FromEmailAddress: z
      .string()
      .meta({
        description:
          'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
      })
      .exactOptional(),
    FromEmailAddressIdentityArn: z
      .string()
      .meta({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      })
      .exactOptional(),
    ReplyToAddresses: z
      .array(EmailAddressSchema)
      .meta({
        description:
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
      })
      .exactOptional(),
    FeedbackForwardingEmailAddress: z
      .string()
      .meta({
        description: 'The address that you want bounce and complaint notifications to be sent to.',
      })
      .exactOptional(),
    FeedbackForwardingEmailAddressIdentityArn: z
      .string()
      .meta({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      })
      .exactOptional(),
    DefaultEmailTags: z
      .array(MessageTagSchema)
      .meta({ description: 'A list of message tags.' })
      .exactOptional(),
    DefaultContent: z
      .object({
        Template: z
          .intersection(
            TemplateSchema,
            z.any().meta({ description: 'The template to use for the bulk email message.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains the body of the message. You can specify a template message.',
      }),
    BulkEmailEntries: z
      .array(BulkEmailEntrySchema)
      .meta({ description: 'A list of <code>BulkEmailEntry</code> objects.' }),
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      })
      .exactOptional(),
  }),
  response: SendBulkEmailResponseSchema,
})

export const postV2EmailOutboundCustomVerificationEmailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    EmailAddress: z.string().meta({ description: 'The email address to verify.' }),
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      })
      .exactOptional(),
  }),
  response: SendCustomVerificationEmailResponseSchema,
})

export const postV2EmailOutboundEmailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    FromEmailAddress: z
      .string()
      .meta({
        description:
          'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
      })
      .exactOptional(),
    FromEmailAddressIdentityArn: z
      .string()
      .meta({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
      })
      .exactOptional(),
    Destination: z
      .object({
        ToAddresses: z
          .intersection(
            EmailAddressListSchema,
            z
              .any()
              .meta({
                description:
                  'An array that contains the email addresses of the "To" recipients for the email.',
              }),
          )
          .exactOptional(),
        CcAddresses: z
          .intersection(
            EmailAddressListSchema,
            z
              .any()
              .meta({
                description:
                  'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
              }),
          )
          .exactOptional(),
        BccAddresses: z
          .intersection(
            EmailAddressListSchema,
            z
              .any()
              .meta({
                description:
                  'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      })
      .exactOptional(),
    ReplyToAddresses: z
      .array(EmailAddressSchema)
      .meta({
        description:
          'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
      })
      .exactOptional(),
    FeedbackForwardingEmailAddress: z
      .string()
      .meta({
        description: 'The address that you want bounce and complaint notifications to be sent to.',
      })
      .exactOptional(),
    FeedbackForwardingEmailAddressIdentityArn: z
      .string()
      .meta({
        description:
          '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
      })
      .exactOptional(),
    Content: z
      .object({
        Simple: z
          .intersection(
            MessageSchema,
            z
              .any()
              .meta({
                description:
                  'The simple email message. The message consists of a subject and a message body.',
              }),
          )
          .exactOptional(),
        Raw: z
          .intersection(
            RawMessageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        Template: z
          .intersection(
            TemplateSchema,
            z.any().meta({ description: 'The template to use for the email message.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
      }),
    EmailTags: z
      .array(MessageTagSchema)
      .meta({ description: 'A list of message tags.' })
      .exactOptional(),
    ConfigurationSetName: z
      .string()
      .meta({
        description:
          '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
      })
      .exactOptional(),
    ListManagementOptions: z
      .object({
        ContactListName: z
          .intersection(
            ContactListNameSchema,
            z.any().meta({ description: 'The name of the contact list.' }),
          )
          .exactOptional(),
        TopicName: z
          .intersection(TopicNameSchema, z.any().meta({ description: 'The name of the topic.' }))
          .exactOptional(),
      })
      .meta({
        description:
          'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
      })
      .exactOptional(),
  }),
  response: SendEmailResponseSchema,
})

export const postV2EmailTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      }),
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const postV2EmailTemplatesTemplateNameRenderHandler = defineHandler({
  param: z.object({
    TemplateName: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
      }),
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
  json: z.object({
    TemplateData: z
      .string()
      .max(262144)
      .meta({
        description:
          'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
      }),
  }),
  response: TestRenderEmailTemplateResponseSchema,
})

export const deleteV2EmailTagsResourceArnTagKeysHandler = defineHandler({
  query: z.object({
    ResourceArn: z.string(),
    TagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema),
    ),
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
  response: UntagResourceResponseSchema,
})

export const putV1EmailIdentitiesEmailIdentityDkimSigningHandler = defineHandler({
  param: z.object({ EmailIdentity: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SigningAttributesOrigin: z
      .enum(['AWS_SES', 'EXTERNAL'])
      .meta({
        description:
          '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
      }),
    SigningAttributes: z
      .object({
        DomainSigningSelector: z
          .intersection(
            SelectorSchema,
            z
              .any()
              .meta({
                description:
                  "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
              }),
          )
          .exactOptional(),
        DomainSigningPrivateKey: z
          .intersection(
            PrivateKeySchema,
            z
              .any()
              .meta({
                description:
                  "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
              }),
          )
          .exactOptional(),
        NextSigningKeyLength: z
          .intersection(
            DkimSigningKeyLengthSchema,
            z
              .any()
              .meta({
                description:
                  '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
      })
      .exactOptional(),
  }),
  response: PutEmailIdentityDkimSigningAttributesResponseSchema,
})
