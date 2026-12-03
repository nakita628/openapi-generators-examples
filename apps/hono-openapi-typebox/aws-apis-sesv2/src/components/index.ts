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

export const QueryIdentifierSchema = Type.String({
  ref: 'QueryIdentifier',
  minLength: 1,
  maxLength: 255,
})

export type QueryIdentifier = Static<typeof QueryIdentifierSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimestampListSchema = Type.Array(TimestampSchema, { ref: 'TimestampList' })

export type TimestampList = Static<typeof TimestampListSchema>

export const CounterSchema = Type.Integer({ ref: 'Counter' })

export type Counter = Static<typeof CounterSchema>

export const MetricValueListSchema = Type.Array(CounterSchema, { ref: 'MetricValueList' })

export type MetricValueList = Static<typeof MetricValueListSchema>

export const MetricDataResultSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([QueryIdentifierSchema, Type.Any({ description: 'The query identifier.' })]),
    ),
    Timestamps: Type.Optional(
      Type.Intersect([
        TimestampListSchema,
        Type.Any({ description: 'A list of timestamps for the metric data results.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        MetricValueListSchema,
        Type.Any({
          description: 'A list of values (cumulative / sum) for the metric data results.',
        }),
      ]),
    ),
  },
  { ref: 'MetricDataResult', description: 'The result of a single metric data query.' },
)

export type MetricDataResult = Static<typeof MetricDataResultSchema>

export const MetricDataResultListSchema = Type.Array(MetricDataResultSchema, {
  ref: 'MetricDataResultList',
})

export type MetricDataResultList = Static<typeof MetricDataResultListSchema>

export const QueryErrorCodeSchema = Type.Union(
  [Type.Literal('INTERNAL_FAILURE'), Type.Literal('ACCESS_DENIED')],
  { ref: 'QueryErrorCode' },
)

export type QueryErrorCode = Static<typeof QueryErrorCodeSchema>

export const QueryErrorMessageSchema = Type.String({ ref: 'QueryErrorMessage' })

export type QueryErrorMessage = Static<typeof QueryErrorMessageSchema>

export const MetricDataErrorSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([QueryIdentifierSchema, Type.Any({ description: 'The query identifier.' })]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        QueryErrorCodeSchema,
        Type.Any({
          description:
            '<p>The query error code. Can be one of:</p> <ul> <li> <p> <code>INTERNAL_FAILURE</code> – Amazon SES has failed to process one of the queries.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – You have insufficient access to retrieve metrics based on the given query.</p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        QueryErrorMessageSchema,
        Type.Any({ description: 'The error message associated with the current query error.' }),
      ]),
    ),
  },
  {
    ref: 'MetricDataError',
    description:
      'An error corresponding to the unsuccessful processing of a single metric data query.',
  },
)

export type MetricDataError = Static<typeof MetricDataErrorSchema>

export const MetricDataErrorListSchema = Type.Array(MetricDataErrorSchema, {
  ref: 'MetricDataErrorList',
})

export type MetricDataErrorList = Static<typeof MetricDataErrorListSchema>

export const BatchGetMetricDataResponseSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        MetricDataResultListSchema,
        Type.Any({
          description: 'A list of successfully retrieved <code>MetricDataResult</code>.',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        MetricDataErrorListSchema,
        Type.Any({
          description:
            'A list of <code>MetricDataError</code> encountered while processing your metric data batch request.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetMetricDataResponse',
    description: 'Represents the result of processing your metric data batch request',
  },
)

export type BatchGetMetricDataResponse = Static<typeof BatchGetMetricDataResponseSchema>

export const MetricNamespaceSchema = Type.Literal('VDM', { ref: 'MetricNamespace' })

export type MetricNamespace = Static<typeof MetricNamespaceSchema>

export const MetricSchema = Type.Union(
  [
    Type.Literal('SEND'),
    Type.Literal('COMPLAINT'),
    Type.Literal('PERMANENT_BOUNCE'),
    Type.Literal('TRANSIENT_BOUNCE'),
    Type.Literal('OPEN'),
    Type.Literal('CLICK'),
    Type.Literal('DELIVERY'),
    Type.Literal('DELIVERY_OPEN'),
    Type.Literal('DELIVERY_CLICK'),
    Type.Literal('DELIVERY_COMPLAINT'),
  ],
  { ref: 'Metric' },
)

export type Metric = Static<typeof MetricSchema>

export const MetricDimensionValueSchema = Type.String({ ref: 'MetricDimensionValue' })

export type MetricDimensionValue = Static<typeof MetricDimensionValueSchema>

export const DimensionsSchema = Type.Record(Type.String(), MetricDimensionValueSchema, {
  ref: 'Dimensions',
  minProperties: 1,
  maxProperties: 3,
})

export type Dimensions = Static<typeof DimensionsSchema>

export const BatchGetMetricDataQuerySchema = Type.Object(
  {
    Id: Type.Intersect([QueryIdentifierSchema, Type.Any({ description: 'The query identifier.' })]),
    Namespace: Type.Intersect([
      MetricNamespaceSchema,
      Type.Any({ description: 'The query namespace - e.g. <code>VDM</code> ' }),
    ]),
    Metric: Type.Intersect([
      MetricSchema,
      Type.Any({
        description:
          '<p>The queried metric. This can be one of the following:</p> <ul> <li> <p> <code>SEND</code> – Emails sent eligible for tracking in the VDM dashboard. This excludes emails sent to the mailbox simulator and emails addressed to more than one recipient.</p> </li> <li> <p> <code>COMPLAINT</code> – Complaints received for your account. This excludes complaints from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient</p> </li> <li> <p> <code>PERMANENT_BOUNCE</code> – Permanent bounces - i.e. feedback received for emails sent to non-existent mailboxes. Excludes bounces from the mailbox simulator, those originating from your account-level suppression list (if enabled), and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>TRANSIENT_BOUNCE</code> – Transient bounces - i.e. feedback received for delivery failures excluding issues with non-existent mailboxes. Excludes bounces from the mailbox simulator, and those for emails addressed to more than one recipient.</p> </li> <li> <p> <code>OPEN</code> – Unique open events for emails including open trackers. Excludes opens for emails addressed to more than one recipient.</p> </li> <li> <p> <code>CLICK</code> – Unique click events for emails including wrapped links. Excludes clicks for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator and for emails addressed to more than one recipient.</p> </li> <li> <p> <code>DELIVERY_OPEN</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without open trackers.</p> </li> <li> <p> <code>DELIVERY_CLICK</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails without click trackers.</p> </li> <li> <p> <code>DELIVERY_COMPLAINT</code> – Successful deliveries for email sending attempts. Excludes deliveries to the mailbox simulator, for emails addressed to more than one recipient, and emails addressed to recipients hosted by ISPs with which Amazon SES does not have a feedback loop agreement.</p> </li> </ul>',
      }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            'An object that contains mapping between <code>MetricDimensionName</code> and <code>MetricDimensionValue</code> to filter metrics by.',
        }),
      ]),
    ),
    StartDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Represents the start date for the query interval.' }),
    ]),
    EndDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Represents the end date for the query interval.' }),
    ]),
  },
  {
    ref: 'BatchGetMetricDataQuery',
    description: 'Represents a single metric data query to include in a batch.',
  },
)

export type BatchGetMetricDataQuery = Static<typeof BatchGetMetricDataQuerySchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Any({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const CreateConfigurationSetResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateConfigurationSetResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateConfigurationSetResponse = Static<typeof CreateConfigurationSetResponseSchema>

export const CustomRedirectDomainSchema = Type.String({
  ref: 'CustomRedirectDomain',
  description: 'The domain to use for tracking open and click events.',
})

export type CustomRedirectDomain = Static<typeof CustomRedirectDomainSchema>

export const TlsPolicySchema = Type.Union([Type.Literal('REQUIRE'), Type.Literal('OPTIONAL')], {
  ref: 'TlsPolicy',
  description:
    "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
})

export type TlsPolicy = Static<typeof TlsPolicySchema>

export const PoolNameSchema = Type.String({
  ref: 'PoolName',
  description: 'The name of a dedicated IP pool.',
})

export type PoolName = Static<typeof PoolNameSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const LastFreshStartSchema = Type.String({
  ref: 'LastFreshStart',
  format: 'date-time',
  description:
    'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
})

export type LastFreshStart = Static<typeof LastFreshStartSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want a resource to have a specific tag value, don't specify a value for this parameter. If you don't specify a value, Amazon SES sets the value to an empty string.",
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      "<p>An object that defines the tags that are associated with a resource. A <i>tag</i> is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by Amazon Web Services; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. Tags that use this prefix don’t count against the limit of 50 tags per resource.</p> </li> <li> <p>You can associate tags with public or shared resources, but the tags are available only for your Amazon Web Services account, not any other accounts that share the resource. In addition, the tags are available only for resources that are located in the specified Amazon Web Services Region for your Amazon Web Services account.</p> </li> </ul>",
  },
)

export type Tag = Static<typeof TagSchema>

export const SuppressionListReasonSchema = Type.Union(
  [Type.Literal('BOUNCE'), Type.Literal('COMPLAINT')],
  {
    ref: 'SuppressionListReason',
    description:
      '<p>The reason that the address was added to the suppression list for your account. The value can be one of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES added an email address to the suppression list for your account because a message sent to that address results in a hard bounce.</p> </li> </ul>',
  },
)

export type SuppressionListReason = Static<typeof SuppressionListReasonSchema>

export const SuppressionListReasonsSchema = Type.Array(SuppressionListReasonSchema, {
  ref: 'SuppressionListReasons',
})

export type SuppressionListReasons = Static<typeof SuppressionListReasonsSchema>

export const FeatureStatusSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'FeatureStatus',
})

export type FeatureStatus = Static<typeof FeatureStatusSchema>

export const DashboardOptionsSchema = Type.Object(
  {
    EngagementMetrics: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description:
            '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for the configuration set.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DashboardOptions',
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  },
)

export type DashboardOptions = Static<typeof DashboardOptionsSchema>

export const GuardianOptionsSchema = Type.Object(
  {
    OptimizedSharedDelivery: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description:
            '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for the configuration set.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for the configuration set.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GuardianOptions',
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  },
)

export type GuardianOptions = Static<typeof GuardianOptionsSchema>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const CreateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateConfigurationSetEventDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateConfigurationSetEventDestinationResponse = Static<
  typeof CreateConfigurationSetEventDestinationResponseSchema
>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('SEND'),
    Type.Literal('REJECT'),
    Type.Literal('BOUNCE'),
    Type.Literal('COMPLAINT'),
    Type.Literal('DELIVERY'),
    Type.Literal('OPEN'),
    Type.Literal('CLICK'),
    Type.Literal('RENDERING_FAILURE'),
    Type.Literal('DELIVERY_DELAY'),
    Type.Literal('SUBSCRIPTION'),
  ],
  {
    ref: 'EventType',
    description:
      'An email sending event type. For example, email sends, opens, and bounces are all email events.',
  },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypesSchema = Type.Array(EventTypeSchema, { ref: 'EventTypes' })

export type EventTypes = Static<typeof EventTypesSchema>

export const AmazonResourceNameSchema = Type.String({ ref: 'AmazonResourceName' })

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const KinesisFirehoseDestinationSchema = Type.Object(
  {
    IamRoleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that the Amazon SES API v2 uses to send email events to the Amazon Kinesis Data Firehose stream.',
      }),
    ]),
    DeliveryStreamArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Kinesis Data Firehose stream that the Amazon SES API v2 sends email events to.',
      }),
    ]),
  },
  {
    ref: 'KinesisFirehoseDestination',
    description:
      'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
  },
)

export type KinesisFirehoseDestination = Static<typeof KinesisFirehoseDestinationSchema>

export const DimensionNameSchema = Type.String({
  ref: 'DimensionName',
  description:
    '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export type DimensionName = Static<typeof DimensionNameSchema>

export const DimensionValueSourceSchema = Type.Union(
  [Type.Literal('MESSAGE_TAG'), Type.Literal('EMAIL_HEADER'), Type.Literal('LINK_TAG')],
  {
    ref: 'DimensionValueSource',
    description:
      'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
  },
)

export type DimensionValueSource = Static<typeof DimensionValueSourceSchema>

export const DefaultDimensionValueSchema = Type.String({
  ref: 'DefaultDimensionValue',
  description:
    "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
})

export type DefaultDimensionValue = Static<typeof DefaultDimensionValueSchema>

export const CloudWatchDimensionConfigurationSchema = Type.Object(
  {
    DimensionName: Type.Intersect([
      DimensionNameSchema,
      Type.Any({
        description:
          '<p>The name of an Amazon CloudWatch dimension associated with an email sending metric. The name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
      }),
    ]),
    DimensionValueSource: Type.Intersect([
      DimensionValueSourceSchema,
      Type.Any({
        description:
          'The location where the Amazon SES API v2 finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an <code>X-SES-MESSAGE-TAGS</code> header or a parameter to the <code>SendEmail</code> or <code>SendRawEmail</code> API, choose <code>messageTag</code>. To use your own email headers, choose <code>emailHeader</code>. To use link tags, choose <code>linkTags</code>.',
      }),
    ]),
    DefaultDimensionValue: Type.Intersect([
      DefaultDimensionValueSchema,
      Type.Any({
        description:
          "<p>The default value of the dimension that is published to Amazon CloudWatch if you don't provide the value of the dimension when you send an email. This value has to meet the following criteria:</p> <ul> <li> <p>Can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-), at signs (@), and periods (.).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'CloudWatchDimensionConfiguration',
    description:
      'An object that defines the dimension configuration to use when you send email events to Amazon CloudWatch.',
  },
)

export type CloudWatchDimensionConfiguration = Static<typeof CloudWatchDimensionConfigurationSchema>

export const CloudWatchDimensionConfigurationsSchema = Type.Array(
  CloudWatchDimensionConfigurationSchema,
  { ref: 'CloudWatchDimensionConfigurations' },
)

export type CloudWatchDimensionConfigurations = Static<
  typeof CloudWatchDimensionConfigurationsSchema
>

export const CloudWatchDestinationSchema = Type.Object(
  {
    DimensionConfigurations: Type.Intersect([
      CloudWatchDimensionConfigurationsSchema,
      Type.Any({
        description:
          'An array of objects that define the dimensions to use when you send email events to Amazon CloudWatch.',
      }),
    ]),
  },
  {
    ref: 'CloudWatchDestination',
    description:
      'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
  },
)

export type CloudWatchDestination = Static<typeof CloudWatchDestinationSchema>

export const SnsDestinationSchema = Type.Object(
  {
    TopicArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic to publish email events to. For more information about Amazon SNS topics, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Amazon SNS Developer Guide</a>.',
      }),
    ]),
  },
  {
    ref: 'SnsDestination',
    description:
      'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
  },
)

export type SnsDestination = Static<typeof SnsDestinationSchema>

export const PinpointDestinationSchema = Type.Object(
  {
    ApplicationArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Pinpoint project to send email events to.',
        }),
      ]),
    ),
  },
  {
    ref: 'PinpointDestination',
    description:
      'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
  },
)

export type PinpointDestination = Static<typeof PinpointDestinationSchema>

export const CreateContactResponseSchema = Type.Object({}, { ref: 'CreateContactResponse' })

export type CreateContactResponse = Static<typeof CreateContactResponseSchema>

export const TopicNameSchema = Type.String({ ref: 'TopicName' })

export type TopicName = Static<typeof TopicNameSchema>

export const SubscriptionStatusSchema = Type.Union(
  [Type.Literal('OPT_IN'), Type.Literal('OPT_OUT')],
  { ref: 'SubscriptionStatus' },
)

export type SubscriptionStatus = Static<typeof SubscriptionStatusSchema>

export const TopicPreferenceSchema = Type.Object(
  {
    TopicName: Type.Intersect([
      TopicNameSchema,
      Type.Any({ description: 'The name of the topic.' }),
    ]),
    SubscriptionStatus: Type.Intersect([
      SubscriptionStatusSchema,
      Type.Any({
        description:
          "The contact's subscription status to a topic which is either <code>OPT_IN</code> or <code>OPT_OUT</code>.",
      }),
    ]),
  },
  {
    ref: 'TopicPreference',
    description: "The contact's preference for being opted-in to or opted-out of a topic.",
  },
)

export type TopicPreference = Static<typeof TopicPreferenceSchema>

export const CreateContactListResponseSchema = Type.Object({}, { ref: 'CreateContactListResponse' })

export type CreateContactListResponse = Static<typeof CreateContactListResponseSchema>

export const DisplayNameSchema = Type.String({ ref: 'DisplayName' })

export type DisplayName = Static<typeof DisplayNameSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const TopicSchema = Type.Object(
  {
    TopicName: Type.Intersect([
      TopicNameSchema,
      Type.Any({ description: 'The name of the topic.' }),
    ]),
    DisplayName: Type.Intersect([
      DisplayNameSchema,
      Type.Any({ description: 'The name of the topic the contact will see.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: 'A description of what the topic is about, which the contact will see.',
        }),
      ]),
    ),
    DefaultSubscriptionStatus: Type.Intersect([
      SubscriptionStatusSchema,
      Type.Any({
        description:
          'The default subscription status to be applied to a contact if the contact has not noted their preference for subscribing to a topic.',
      }),
    ]),
  },
  {
    ref: 'Topic',
    description:
      'An interest group, theme, or label within a list. Lists can have multiple topics.',
  },
)

export type Topic = Static<typeof TopicSchema>

export const CreateCustomVerificationEmailTemplateResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateCustomVerificationEmailTemplateResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type CreateCustomVerificationEmailTemplateResponse = Static<
  typeof CreateCustomVerificationEmailTemplateResponseSchema
>

export const CreateDedicatedIpPoolResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateDedicatedIpPoolResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateDedicatedIpPoolResponse = Static<typeof CreateDedicatedIpPoolResponseSchema>

export const ReportIdSchema = Type.String({
  ref: 'ReportId',
  description: 'A unique string that identifies a Deliverability dashboard report.',
})

export type ReportId = Static<typeof ReportIdSchema>

export const DeliverabilityTestStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED')],
  {
    ref: 'DeliverabilityTestStatus',
    description:
      'The status of a predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  },
)

export type DeliverabilityTestStatus = Static<typeof DeliverabilityTestStatusSchema>

export const CreateDeliverabilityTestReportResponseSchema = Type.Object(
  {
    ReportId: Type.Intersect([
      ReportIdSchema,
      Type.Any({
        description: 'A unique string that identifies the predictive inbox placement test.',
      }),
    ]),
    DeliverabilityTestStatus: Type.Intersect([
      DeliverabilityTestStatusSchema,
      Type.Any({
        description:
          'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
      }),
    ]),
  },
  {
    ref: 'CreateDeliverabilityTestReportResponse',
    description: 'Information about the predictive inbox placement test that you created.',
  },
)

export type CreateDeliverabilityTestReportResponse = Static<
  typeof CreateDeliverabilityTestReportResponseSchema
>

export const MessageDataSchema = Type.String({ ref: 'MessageData' })

export type MessageData = Static<typeof MessageDataSchema>

export const CharsetSchema = Type.String({ ref: 'Charset' })

export type Charset = Static<typeof CharsetSchema>

export const ContentSchema = Type.Object(
  {
    Data: Type.Intersect([
      MessageDataSchema,
      Type.Any({ description: 'The content of the message itself.' }),
    ]),
    Charset: Type.Optional(
      Type.Intersect([
        CharsetSchema,
        Type.Any({
          description:
            'The character set for the content. Because of the constraints of the SMTP protocol, Amazon SES uses 7-bit ASCII by default. If the text includes characters outside of the ASCII range, you have to specify a character set. For example, you could specify <code>UTF-8</code>, <code>ISO-8859-1</code>, or <code>Shift_JIS</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Content',
    description:
      'An object that represents the content of the email, and optionally a character set specification.',
  },
)

export type Content = Static<typeof ContentSchema>

export const BodySchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        ContentSchema,
        Type.Any({
          description:
            "An object that represents the version of the message that is displayed in email clients that don't support HTML, or clients where the recipient has disabled HTML rendering.",
        }),
      ]),
    ),
    Html: Type.Optional(
      Type.Intersect([
        ContentSchema,
        Type.Any({
          description:
            'An object that represents the version of the message that is displayed in email clients that support HTML. HTML messages can include formatted text, hyperlinks, images, and more. ',
        }),
      ]),
    ),
  },
  { ref: 'Body', description: 'Represents the body of the email message.' },
)

export type Body = Static<typeof BodySchema>

export const MessageSchema = Type.Object(
  {
    Subject: Type.Intersect([
      ContentSchema,
      Type.Any({
        description:
          'The subject line of the email. The subject line can only contain 7-bit ASCII characters. However, you can specify non-ASCII characters in the subject line by using encoded-word syntax, as described in <a href="https://tools.ietf.org/html/rfc2047">RFC 2047</a>.',
      }),
    ]),
    Body: Type.Intersect([
      BodySchema,
      Type.Any({
        description:
          'The body of the message. You can specify an HTML version of the message, a text-only version of the message, or both.',
      }),
    ]),
  },
  {
    ref: 'Message',
    description:
      "Represents the email message that you're sending. The <code>Message</code> object consists of a subject line and a message body.",
  },
)

export type Message = Static<typeof MessageSchema>

export const RawMessageDataSchema = Type.String({
  ref: 'RawMessageData',
  description:
    '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
})

export type RawMessageData = Static<typeof RawMessageDataSchema>

export const RawMessageSchema = Type.Object(
  {
    Data: Type.Intersect([
      RawMessageDataSchema,
      Type.Any({
        description:
          '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be in a file format that the Amazon SES supports.</p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'RawMessage', description: 'Represents the raw content of an email message.' },
)

export type RawMessage = Static<typeof RawMessageSchema>

export const EmailTemplateNameSchema = Type.String({
  ref: 'EmailTemplateName',
  minLength: 1,
  description:
    'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
})

export type EmailTemplateName = Static<typeof EmailTemplateNameSchema>

export const EmailTemplateDataSchema = Type.String({
  ref: 'EmailTemplateData',
  maxLength: 262144,
  description:
    'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
})

export type EmailTemplateData = Static<typeof EmailTemplateDataSchema>

export const TemplateSchema = Type.Object(
  {
    TemplateName: Type.Optional(
      Type.Intersect([
        EmailTemplateNameSchema,
        Type.Any({
          description:
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations. ',
        }),
      ]),
    ),
    TemplateArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      ]),
    ),
    TemplateData: Type.Optional(
      Type.Intersect([
        EmailTemplateDataSchema,
        Type.Any({
          description:
            'An object that defines the values to use for message variables in the template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the value to use for that variable.',
        }),
      ]),
    ),
  },
  {
    ref: 'Template',
    description:
      'An object that defines the email template to use for an email message, and the values to use for any message variables in that template. An <i>email template</i> is a type of message template that contains content that you want to define, save, and reuse in email messages that you send.',
  },
)

export type Template = Static<typeof TemplateSchema>

export const AccountSuspendedExceptionSchema = Type.Any({ ref: 'AccountSuspendedException' })

export type AccountSuspendedException = Static<typeof AccountSuspendedExceptionSchema>

export const SendingPausedExceptionSchema = Type.Any({ ref: 'SendingPausedException' })

export type SendingPausedException = Static<typeof SendingPausedExceptionSchema>

export const MessageRejectedSchema = Type.Any({ ref: 'MessageRejected' })

export type MessageRejected = Static<typeof MessageRejectedSchema>

export const MailFromDomainNotVerifiedExceptionSchema = Type.Any({
  ref: 'MailFromDomainNotVerifiedException',
})

export type MailFromDomainNotVerifiedException = Static<
  typeof MailFromDomainNotVerifiedExceptionSchema
>

export const IdentityTypeSchema = Type.Union(
  [Type.Literal('EMAIL_ADDRESS'), Type.Literal('DOMAIN'), Type.Literal('MANAGED_DOMAIN')],
  { ref: 'IdentityType' },
)

export type IdentityType = Static<typeof IdentityTypeSchema>

export const DkimStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('TEMPORARY_FAILURE'),
    Type.Literal('NOT_STARTED'),
  ],
  {
    ref: 'DkimStatus',
    description:
      "<p>The DKIM authentication status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
  },
)

export type DkimStatus = Static<typeof DkimStatusSchema>

export const DnsTokenSchema = Type.String({ ref: 'DnsToken' })

export type DnsToken = Static<typeof DnsTokenSchema>

export const DnsTokenListSchema = Type.Array(DnsTokenSchema, { ref: 'DnsTokenList' })

export type DnsTokenList = Static<typeof DnsTokenListSchema>

export const DkimSigningAttributesOriginSchema = Type.Union(
  [Type.Literal('AWS_SES'), Type.Literal('EXTERNAL')],
  { ref: 'DkimSigningAttributesOrigin' },
)

export type DkimSigningAttributesOrigin = Static<typeof DkimSigningAttributesOriginSchema>

export const DkimSigningKeyLengthSchema = Type.Union(
  [Type.Literal('RSA_1024_BIT'), Type.Literal('RSA_2048_BIT')],
  { ref: 'DkimSigningKeyLength' },
)

export type DkimSigningKeyLength = Static<typeof DkimSigningKeyLengthSchema>

export const DkimAttributesSchema = Type.Object(
  {
    SigningEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "If the value is <code>true</code>, then the messages that you send from the identity are signed using DKIM. If the value is <code>false</code>, then the messages that you send from the identity aren't DKIM-signed.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DkimStatusSchema,
        Type.Any({
          description:
            "<p>Describes whether or not Amazon SES has successfully located the DKIM records in the DNS records for the domain. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
        }),
      ]),
    ),
    Tokens: Type.Optional(
      Type.Intersect([
        DnsTokenListSchema,
        Type.Any({
          description:
            '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector for the public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
        }),
      ]),
    ),
    SigningAttributesOrigin: Type.Optional(
      Type.Intersect([
        DkimSigningAttributesOriginSchema,
        Type.Any({
          description:
            '<p>A string that indicates how DKIM was configured for the identity. These are the possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Indicates that DKIM was configured for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Indicates that DKIM was configured for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
        }),
      ]),
    ),
    NextSigningKeyLength: Type.Optional(
      Type.Intersect([
        DkimSigningKeyLengthSchema,
        Type.Any({
          description:
            '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
        }),
      ]),
    ),
    CurrentSigningKeyLength: Type.Optional(
      Type.Intersect([
        DkimSigningKeyLengthSchema,
        Type.Any({ description: '[Easy DKIM] The key length of the DKIM key pair in use.' }),
      ]),
    ),
    LastKeyGenerationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: '[Easy DKIM] The last time a key pair was generated for this identity.',
        }),
      ]),
    ),
  },
  {
    ref: 'DkimAttributes',
    description:
      '<p>An object that contains information about the DKIM authentication status for an email identity.</p> <p>Amazon SES determines the authentication status by searching for specific records in the DNS configuration for the domain. If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain. If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that\'s paired with the private key that you specified in the process of creating the identity</p>',
  },
)

export type DkimAttributes = Static<typeof DkimAttributesSchema>

export const CreateEmailIdentityResponseSchema = Type.Object(
  {
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
        }),
      ]),
    ),
    VerifiedForSendingStatus: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
        }),
      ]),
    ),
    DkimAttributes: Type.Optional(
      Type.Intersect([
        DkimAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the DKIM attributes for the identity.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateEmailIdentityResponse',
    description:
      '<p>If the email identity is a domain, this object contains information about the DKIM verification status for the domain.</p> <p>If the email identity is an email address, this object is empty. </p>',
  },
)

export type CreateEmailIdentityResponse = Static<typeof CreateEmailIdentityResponseSchema>

export const SelectorSchema = Type.String({
  ref: 'Selector',
  pattern: '^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9]))$',
  minLength: 1,
  maxLength: 63,
})

export type Selector = Static<typeof SelectorSchema>

export const PrivateKeySchema = Type.String({
  ref: 'PrivateKey',
  pattern: '^[a-zA-Z0-9+\\/]+={0,2}$',
  minLength: 1,
  maxLength: 20480,
})

export type PrivateKey = Static<typeof PrivateKeySchema>

export const CreateEmailIdentityPolicyResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateEmailIdentityPolicyResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateEmailIdentityPolicyResponse = Static<
  typeof CreateEmailIdentityPolicyResponseSchema
>

export const CreateEmailTemplateResponseSchema = Type.Object(
  {},
  {
    ref: 'CreateEmailTemplateResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type CreateEmailTemplateResponse = Static<typeof CreateEmailTemplateResponseSchema>

export const EmailTemplateSubjectSchema = Type.String({
  ref: 'EmailTemplateSubject',
  description: 'The subject line of the email.',
})

export type EmailTemplateSubject = Static<typeof EmailTemplateSubjectSchema>

export const EmailTemplateTextSchema = Type.String({
  ref: 'EmailTemplateText',
  description:
    'The email body that will be visible to recipients whose email clients do not display HTML.',
})

export type EmailTemplateText = Static<typeof EmailTemplateTextSchema>

export const EmailTemplateHtmlSchema = Type.String({
  ref: 'EmailTemplateHtml',
  description: 'The HTML body of the email.',
})

export type EmailTemplateHtml = Static<typeof EmailTemplateHtmlSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  minLength: 1,
  description: 'A string that represents the import job ID.',
})

export type JobId = Static<typeof JobIdSchema>

export const CreateImportJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'A string that represents the import job ID.' }),
      ]),
    ),
  },
  {
    ref: 'CreateImportJobResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type CreateImportJobResponse = Static<typeof CreateImportJobResponseSchema>

export const SuppressionListImportActionSchema = Type.Union(
  [Type.Literal('DELETE'), Type.Literal('PUT')],
  {
    ref: 'SuppressionListImportAction',
    description:
      '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list.</p> </li> <li> <p>DELETE: remove the address from the suppression list.</p> </li> </ul>',
  },
)

export type SuppressionListImportAction = Static<typeof SuppressionListImportActionSchema>

export const SuppressionListDestinationSchema = Type.Object(
  {
    SuppressionListImportAction: Type.Intersect([
      SuppressionListImportActionSchema,
      Type.Any({
        description:
          '<p>The type of action to perform on the address. The following are possible values:</p> <ul> <li> <p>PUT: add the addresses to the suppression list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the suppression list.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'SuppressionListDestination',
    description: 'An object that contains details about the action of suppression list.',
  },
)

export type SuppressionListDestination = Static<typeof SuppressionListDestinationSchema>

export const ContactListNameSchema = Type.String({ ref: 'ContactListName' })

export type ContactListName = Static<typeof ContactListNameSchema>

export const ContactListImportActionSchema = Type.Union(
  [Type.Literal('DELETE'), Type.Literal('PUT')],
  { ref: 'ContactListImportAction' },
)

export type ContactListImportAction = Static<typeof ContactListImportActionSchema>

export const ContactListDestinationSchema = Type.Object(
  {
    ContactListName: Type.Intersect([
      ContactListNameSchema,
      Type.Any({ description: 'The name of the contact list.' }),
    ]),
    ContactListImportAction: Type.Intersect([
      ContactListImportActionSchema,
      Type.Any({
        description:
          '<p>&gt;The type of action to perform on the addresses. The following are the possible values:</p> <ul> <li> <p>PUT: add the addresses to the contact list. If the record already exists, it will override it with the new value.</p> </li> <li> <p>DELETE: remove the addresses from the contact list.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ContactListDestination',
    description: 'An object that contains details about the action of a contact list.',
  },
)

export type ContactListDestination = Static<typeof ContactListDestinationSchema>

export const S3UrlSchema = Type.String({
  ref: 'S3Url',
  pattern: '^s3:\\/\\/([^\\/]+)\\/(.*?([^\\/]+)\\/?)$',
  description:
    'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
})

export type S3Url = Static<typeof S3UrlSchema>

export const DataFormatSchema = Type.Union([Type.Literal('CSV'), Type.Literal('JSON')], {
  ref: 'DataFormat',
  description: "The data format of the import job's data source.",
})

export type DataFormat = Static<typeof DataFormatSchema>

export const DeleteConfigurationSetResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteConfigurationSetResponse = Static<typeof DeleteConfigurationSetResponseSchema>

export const DeleteConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetEventDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteConfigurationSetEventDestinationResponse = Static<
  typeof DeleteConfigurationSetEventDestinationResponseSchema
>

export const DeleteContactResponseSchema = Type.Object({}, { ref: 'DeleteContactResponse' })

export type DeleteContactResponse = Static<typeof DeleteContactResponseSchema>

export const DeleteContactListResponseSchema = Type.Object({}, { ref: 'DeleteContactListResponse' })

export type DeleteContactListResponse = Static<typeof DeleteContactListResponseSchema>

export const DeleteCustomVerificationEmailTemplateResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteCustomVerificationEmailTemplateResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type DeleteCustomVerificationEmailTemplateResponse = Static<
  typeof DeleteCustomVerificationEmailTemplateResponseSchema
>

export const DeleteDedicatedIpPoolResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteDedicatedIpPoolResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteDedicatedIpPoolResponse = Static<typeof DeleteDedicatedIpPoolResponseSchema>

export const DeleteEmailIdentityResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailIdentityResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteEmailIdentityResponse = Static<typeof DeleteEmailIdentityResponseSchema>

export const DeleteEmailIdentityPolicyResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailIdentityPolicyResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteEmailIdentityPolicyResponse = Static<
  typeof DeleteEmailIdentityPolicyResponseSchema
>

export const DeleteEmailTemplateResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailTemplateResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type DeleteEmailTemplateResponse = Static<typeof DeleteEmailTemplateResponseSchema>

export const DeleteSuppressedDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteSuppressedDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type DeleteSuppressedDestinationResponse = Static<
  typeof DeleteSuppressedDestinationResponseSchema
>

export const GeneralEnforcementStatusSchema = Type.String({ ref: 'GeneralEnforcementStatus' })

export type GeneralEnforcementStatus = Static<typeof GeneralEnforcementStatusSchema>

export const Max24HourSendSchema = Type.Number({ ref: 'Max24HourSend' })

export type Max24HourSend = Static<typeof Max24HourSendSchema>

export const MaxSendRateSchema = Type.Number({ ref: 'MaxSendRate' })

export type MaxSendRate = Static<typeof MaxSendRateSchema>

export const SentLast24HoursSchema = Type.Number({ ref: 'SentLast24Hours' })

export type SentLast24Hours = Static<typeof SentLast24HoursSchema>

export const SendQuotaSchema = Type.Object(
  {
    Max24HourSend: Type.Optional(
      Type.Intersect([
        Max24HourSendSchema,
        Type.Any({
          description:
            'The maximum number of emails that you can send in the current Amazon Web Services Region over a 24-hour period. A value of -1 signifies an unlimited quota. (This value is also referred to as your <i>sending quota</i>.)',
        }),
      ]),
    ),
    MaxSendRate: Type.Optional(
      Type.Intersect([
        MaxSendRateSchema,
        Type.Any({
          description:
            'The maximum number of emails that you can send per second in the current Amazon Web Services Region. This value is also called your <i>maximum sending rate</i> or your <i>maximum TPS (transactions per second) rate</i>.',
        }),
      ]),
    ),
    SentLast24Hours: Type.Optional(
      Type.Intersect([
        SentLast24HoursSchema,
        Type.Any({
          description:
            'The number of emails sent from your Amazon SES account in the current Amazon Web Services Region over the past 24 hours.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendQuota',
    description:
      'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export type SendQuota = Static<typeof SendQuotaSchema>

export const SuppressionAttributesSchema = Type.Object(
  {
    SuppressedReasons: Type.Optional(
      Type.Intersect([
        SuppressionListReasonsSchema,
        Type.Any({
          description:
            '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SuppressionAttributes',
    description:
      'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
  },
)

export type SuppressionAttributes = Static<typeof SuppressionAttributesSchema>

export const MailTypeSchema = Type.Union(
  [Type.Literal('MARKETING'), Type.Literal('TRANSACTIONAL')],
  { ref: 'MailType' },
)

export type MailType = Static<typeof MailTypeSchema>

export const WebsiteURLSchema = Type.String({
  ref: 'WebsiteURL',
  pattern: '^(([^:/?#]+):)?(//([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?',
  minLength: 1,
  maxLength: 1000,
})

export type WebsiteURL = Static<typeof WebsiteURLSchema>

export const ContactLanguageSchema = Type.Union([Type.Literal('EN'), Type.Literal('JA')], {
  ref: 'ContactLanguage',
})

export type ContactLanguage = Static<typeof ContactLanguageSchema>

export const UseCaseDescriptionSchema = Type.String({
  ref: 'UseCaseDescription',
  minLength: 1,
  maxLength: 5000,
})

export type UseCaseDescription = Static<typeof UseCaseDescriptionSchema>

export const AdditionalContactEmailAddressSchema = Type.String({
  ref: 'AdditionalContactEmailAddress',
  pattern: '^(.+)@(.+)$',
  minLength: 6,
  maxLength: 254,
})

export type AdditionalContactEmailAddress = Static<typeof AdditionalContactEmailAddressSchema>

export const AdditionalContactEmailAddressesSchema = Type.Array(
  AdditionalContactEmailAddressSchema,
  { ref: 'AdditionalContactEmailAddresses', minItems: 1, maxItems: 4 },
)

export type AdditionalContactEmailAddresses = Static<typeof AdditionalContactEmailAddressesSchema>

export const ReviewStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('FAILED'),
    Type.Literal('GRANTED'),
    Type.Literal('DENIED'),
  ],
  { ref: 'ReviewStatus' },
)

export type ReviewStatus = Static<typeof ReviewStatusSchema>

export const CaseIdSchema = Type.String({ ref: 'CaseId' })

export type CaseId = Static<typeof CaseIdSchema>

export const ReviewDetailsSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ReviewStatusSchema,
        Type.Any({
          description:
            "<p>The status of the latest review of your account. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – We have received your appeal and are in the process of reviewing it.</p> </li> <li> <p> <code>GRANTED</code> – Your appeal has been reviewed and your production access has been granted.</p> </li> <li> <p> <code>DENIED</code> – Your appeal has been reviewed and your production access has been denied.</p> </li> <li> <p> <code>FAILED</code> – An internal error occurred and we didn't receive your appeal. You can submit your appeal again.</p> </li> </ul>",
        }),
      ]),
    ),
    CaseId: Type.Optional(
      Type.Intersect([
        CaseIdSchema,
        Type.Any({ description: 'The associated support center case ID (if any).' }),
      ]),
    ),
  },
  {
    ref: 'ReviewDetails',
    description: 'An object that contains information about your account details review.',
  },
)

export type ReviewDetails = Static<typeof ReviewDetailsSchema>

export const AccountDetailsSchema = Type.Object(
  {
    MailType: Type.Optional(
      Type.Intersect([
        MailTypeSchema,
        Type.Any({
          description:
            '<p>The type of email your account is sending. The mail type can be one of the following:</p> <ul> <li> <p> <code>MARKETING</code> – Most of your sending traffic is to keep your customers informed of your latest offering.</p> </li> <li> <p> <code>TRANSACTIONAL</code> – Most of your sending traffic is to communicate during a transaction with a customer.</p> </li> </ul>',
        }),
      ]),
    ),
    WebsiteURL: Type.Optional(
      Type.Intersect([
        WebsiteURLSchema,
        Type.Any({
          description:
            'The URL of your website. This information helps us better understand the type of content that you plan to send.',
        }),
      ]),
    ),
    ContactLanguage: Type.Optional(
      Type.Intersect([
        ContactLanguageSchema,
        Type.Any({
          description:
            'The language you would prefer for the case. The contact language can be one of <code>ENGLISH</code> or <code>JAPANESE</code>.',
        }),
      ]),
    ),
    UseCaseDescription: Type.Optional(
      Type.Intersect([
        UseCaseDescriptionSchema,
        Type.Any({ description: 'A description of the types of email that you plan to send.' }),
      ]),
    ),
    AdditionalContactEmailAddresses: Type.Optional(
      Type.Intersect([
        AdditionalContactEmailAddressesSchema,
        Type.Any({
          description:
            'Additional email addresses where updates are sent about your account review process.',
        }),
      ]),
    ),
    ReviewDetails: Type.Optional(
      Type.Intersect([
        ReviewDetailsSchema,
        Type.Any({
          description: 'Information about the review of the latest details you submitted.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountDetails',
    description: 'An object that contains information about your account details.',
  },
)

export type AccountDetails = Static<typeof AccountDetailsSchema>

export const DashboardAttributesSchema = Type.Object(
  {
    EngagementMetrics: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description:
            '<p>Specifies the status of your VDM engagement metrics collection. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables engagement metrics for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables engagement metrics for your account.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DashboardAttributes',
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Dashboard.',
  },
)

export type DashboardAttributes = Static<typeof DashboardAttributesSchema>

export const GuardianAttributesSchema = Type.Object(
  {
    OptimizedSharedDelivery: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description:
            '<p>Specifies the status of your VDM optimized shared delivery. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables optimized shared delivery for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables optimized shared delivery for your account.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GuardianAttributes',
    description:
      'An object containing additional settings for your VDM configuration as applicable to the Guardian.',
  },
)

export type GuardianAttributes = Static<typeof GuardianAttributesSchema>

export const VdmAttributesSchema = Type.Object(
  {
    VdmEnabled: Type.Intersect([
      FeatureStatusSchema,
      Type.Any({
        description:
          '<p>Specifies the status of your VDM configuration. Can be one of the following:</p> <ul> <li> <p> <code>ENABLED</code> – Amazon SES enables VDM for your account.</p> </li> <li> <p> <code>DISABLED</code> – Amazon SES disables VDM for your account.</p> </li> </ul>',
      }),
    ]),
    DashboardAttributes: Type.Optional(
      Type.Intersect([
        DashboardAttributesSchema,
        Type.Any({
          description:
            'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
        }),
      ]),
    ),
    GuardianAttributes: Type.Optional(
      Type.Intersect([
        GuardianAttributesSchema,
        Type.Any({
          description:
            'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
        }),
      ]),
    ),
  },
  {
    ref: 'VdmAttributes',
    description: 'The VDM attributes that apply to your Amazon SES account.',
  },
)

export type VdmAttributes = Static<typeof VdmAttributesSchema>

export const GetAccountResponseSchema = Type.Object(
  {
    DedicatedIpAutoWarmupEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Indicates whether or not the automatic warm-up feature is enabled for dedicated IP addresses that are associated with your account.',
        }),
      ]),
    ),
    EnforcementStatus: Type.Optional(
      Type.Intersect([
        GeneralEnforcementStatusSchema,
        Type.Any({
          description:
            "<p>The reputation status of your Amazon SES account. The status can be one of the following:</p> <ul> <li> <p> <code>HEALTHY</code> – There are no reputation-related issues that currently impact your account.</p> </li> <li> <p> <code>PROBATION</code> – We've identified potential issues with your Amazon SES account. We're placing your account under review while you work on correcting these issues.</p> </li> <li> <p> <code>SHUTDOWN</code> – Your account's ability to send email is currently paused because of an issue with the email sent from your account. When you correct the issue, you can contact us and request that your account's ability to send email is resumed.</p> </li> </ul>",
        }),
      ]),
    ),
    ProductionAccessEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>Indicates whether or not your account has production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
        }),
      ]),
    ),
    SendQuota: Type.Optional(
      Type.Intersect([
        SendQuotaSchema,
        Type.Any({
          description:
            'An object that contains information about the per-day and per-second sending limits for your Amazon SES account in the current Amazon Web Services Region.',
        }),
      ]),
    ),
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Indicates whether or not email sending is enabled for your Amazon SES account in the current Amazon Web Services Region.',
        }),
      ]),
    ),
    SuppressionAttributes: Type.Optional(
      Type.Intersect([
        SuppressionAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the email address suppression preferences for your account in the current Amazon Web Services Region.',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        AccountDetailsSchema,
        Type.Any({ description: 'An object that defines your account details.' }),
      ]),
    ),
    VdmAttributes: Type.Optional(
      Type.Intersect([
        VdmAttributesSchema,
        Type.Any({ description: 'The VDM attributes that apply to your Amazon SES account.' }),
      ]),
    ),
  },
  {
    ref: 'GetAccountResponse',
    description:
      'A list of details about the email-sending capabilities of your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export type GetAccountResponse = Static<typeof GetAccountResponseSchema>

export const RblNameSchema = Type.String({
  ref: 'RblName',
  description: 'The name of a blacklist that an IP address was found on.',
})

export type RblName = Static<typeof RblNameSchema>

export const BlacklistingDescriptionSchema = Type.String({
  ref: 'BlacklistingDescription',
  description: 'A description of the blacklisting event.',
})

export type BlacklistingDescription = Static<typeof BlacklistingDescriptionSchema>

export const BlacklistEntrySchema = Type.Object(
  {
    RblName: Type.Optional(
      Type.Intersect([
        RblNameSchema,
        Type.Any({ description: 'The name of the blacklist that the IP address appears on.' }),
      ]),
    ),
    ListingTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the blacklisting event occurred.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        BlacklistingDescriptionSchema,
        Type.Any({
          description:
            'Additional information about the blacklisting event, as provided by the blacklist maintainer.',
        }),
      ]),
    ),
  },
  {
    ref: 'BlacklistEntry',
    description:
      'An object that contains information about a blacklisting event that impacts one of the dedicated IP addresses that is associated with your account.',
  },
)

export type BlacklistEntry = Static<typeof BlacklistEntrySchema>

export const BlacklistEntriesSchema = Type.Array(BlacklistEntrySchema, { ref: 'BlacklistEntries' })

export type BlacklistEntries = Static<typeof BlacklistEntriesSchema>

export const BlacklistReportSchema = Type.Record(Type.String(), BlacklistEntriesSchema, {
  ref: 'BlacklistReport',
})

export type BlacklistReport = Static<typeof BlacklistReportSchema>

export const GetBlacklistReportsResponseSchema = Type.Object(
  {
    BlacklistReport: Type.Intersect([
      BlacklistReportSchema,
      Type.Any({
        description:
          'An object that contains information about a blacklist that one of your dedicated IP addresses appears on.',
      }),
    ]),
  },
  {
    ref: 'GetBlacklistReportsResponse',
    description: 'An object that contains information about blacklist events.',
  },
)

export type GetBlacklistReportsResponse = Static<typeof GetBlacklistReportsResponseSchema>

export const BlacklistItemNameSchema = Type.String({
  ref: 'BlacklistItemName',
  description: 'An IP address that you want to obtain blacklist information for.',
})

export type BlacklistItemName = Static<typeof BlacklistItemNameSchema>

export const ConfigurationSetNameSchema = Type.String({
  ref: 'ConfigurationSetName',
  description:
    '<p>The name of a configuration set.</p> <p> <i>Configuration sets</i> are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email.</p>',
})

export type ConfigurationSetName = Static<typeof ConfigurationSetNameSchema>

export const TrackingOptionsSchema = Type.Object(
  {
    CustomRedirectDomain: Type.Intersect([
      CustomRedirectDomainSchema,
      Type.Any({ description: 'The domain to use for tracking open and click events.' }),
    ]),
  },
  {
    ref: 'TrackingOptions',
    description:
      "<p>An object that defines the tracking options for a configuration set. When you use the Amazon SES API v2 to send an email, it contains an invisible image that's used to track when recipients open your email. If your email contains links, those links are changed slightly in order to track when recipients click them.</p> <p>These images and links include references to a domain operated by Amazon Web Services. You can optionally configure the Amazon SES to use a domain that you operate for these images and links.</p>",
  },
)

export type TrackingOptions = Static<typeof TrackingOptionsSchema>

export const DeliveryOptionsSchema = Type.Object(
  {
    TlsPolicy: Type.Optional(
      Type.Intersect([
        TlsPolicySchema,
        Type.Any({
          description:
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        }),
      ]),
    ),
    SendingPoolName: Type.Optional(
      Type.Intersect([
        PoolNameSchema,
        Type.Any({
          description: 'The name of the dedicated IP pool to associate with the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeliveryOptions',
    description: 'Used to associate a configuration set with a dedicated IP pool.',
  },
)

export type DeliveryOptions = Static<typeof DeliveryOptionsSchema>

export const ReputationOptionsSchema = Type.Object(
  {
    ReputationMetricsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
        }),
      ]),
    ),
    LastFreshStart: Type.Optional(
      Type.Intersect([
        LastFreshStartSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) when the reputation metrics were last given a fresh start. When your account is given a fresh start, your reputation metrics are calculated starting from the date of the fresh start.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReputationOptions',
    description:
      'Enable or disable collection of reputation metrics for emails that you send using this configuration set in the current Amazon Web Services Region. ',
  },
)

export type ReputationOptions = Static<typeof ReputationOptionsSchema>

export const SendingOptionsSchema = Type.Object(
  {
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendingOptions',
    description:
      'Used to enable or disable email sending for messages that use this configuration set in the current Amazon Web Services Region.',
  },
)

export type SendingOptions = Static<typeof SendingOptionsSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const SuppressionOptionsSchema = Type.Object(
  {
    SuppressedReasons: Type.Optional(
      Type.Intersect([
        SuppressionListReasonsSchema,
        Type.Any({
          description:
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SuppressionOptions',
    description:
      'An object that contains information about the suppression list preferences for your account.',
  },
)

export type SuppressionOptions = Static<typeof SuppressionOptionsSchema>

export const VdmOptionsSchema = Type.Object(
  {
    DashboardOptions: Type.Optional(
      Type.Intersect([
        DashboardOptionsSchema,
        Type.Any({
          description:
            'Specifies additional settings for your VDM configuration as applicable to the Dashboard.',
        }),
      ]),
    ),
    GuardianOptions: Type.Optional(
      Type.Intersect([
        GuardianOptionsSchema,
        Type.Any({
          description:
            'Specifies additional settings for your VDM configuration as applicable to the Guardian.',
        }),
      ]),
    ),
  },
  {
    ref: 'VdmOptions',
    description:
      'An object that defines the VDM settings that apply to emails that you send using the configuration set.',
  },
)

export type VdmOptions = Static<typeof VdmOptionsSchema>

export const GetConfigurationSetResponseSchema = Type.Object(
  {
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({ description: 'The name of the configuration set.' }),
      ]),
    ),
    TrackingOptions: Type.Optional(
      Type.Intersect([
        TrackingOptionsSchema,
        Type.Any({
          description:
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
        }),
      ]),
    ),
    DeliveryOptions: Type.Optional(
      Type.Intersect([
        DeliveryOptionsSchema,
        Type.Any({
          description:
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
        }),
      ]),
    ),
    ReputationOptions: Type.Optional(
      Type.Intersect([
        ReputationOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
        }),
      ]),
    ),
    SendingOptions: Type.Optional(
      Type.Intersect([
        SendingOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that are associated with the configuration set.',
        }),
      ]),
    ),
    SuppressionOptions: Type.Optional(
      Type.Intersect([
        SuppressionOptionsSchema,
        Type.Any({
          description:
            'An object that contains information about the suppression list preferences for your account.',
        }),
      ]),
    ),
    VdmOptions: Type.Optional(
      Type.Intersect([
        VdmOptionsSchema,
        Type.Any({
          description:
            'An object that contains information about the VDM preferences for your configuration set.',
        }),
      ]),
    ),
  },
  { ref: 'GetConfigurationSetResponse', description: 'Information about a configuration set.' },
)

export type GetConfigurationSetResponse = Static<typeof GetConfigurationSetResponseSchema>

export const EventDestinationNameSchema = Type.String({
  ref: 'EventDestinationName',
  description:
    '<p>The name of an event destination.</p> <p> <i>Events</i> include message sends, deliveries, opens, clicks, bounces, and complaints. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.</p>',
})

export type EventDestinationName = Static<typeof EventDestinationNameSchema>

export const EventDestinationSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventDestinationNameSchema,
      Type.Any({ description: 'A name that identifies the event destination.' }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
        }),
      ]),
    ),
    MatchingEventTypes: Type.Intersect([
      EventTypesSchema,
      Type.Any({
        description:
          '<p>The types of events that Amazon SES sends to the specified event destinations.</p> <ul> <li> <p> <code>SEND</code> - The send request was successful and SES will attempt to deliver the message to the recipient’s mail server. (If account-level or global suppression is being used, SES will still count it as a send, but delivery is suppressed.)</p> </li> <li> <p> <code>REJECT</code> - SES accepted the email, but determined that it contained a virus and didn’t attempt to deliver it to the recipient’s mail server.</p> </li> <li> <p> <code>BOUNCE</code> - (<i>Hard bounce</i>) The recipient\'s mail server permanently rejected the email. (<i>Soft bounces</i> are only included when SES fails to deliver the email after retrying for a period of time.)</p> </li> <li> <p> <code>COMPLAINT</code> - The email was successfully delivered to the recipient’s mail server, but the recipient marked it as spam.</p> </li> <li> <p> <code>DELIVERY</code> - SES successfully delivered the email to the recipient\'s mail server.</p> </li> <li> <p> <code>OPEN</code> - The recipient received the message and opened it in their email client.</p> </li> <li> <p> <code>CLICK</code> - The recipient clicked one or more links in the email.</p> </li> <li> <p> <code>RENDERING_FAILURE</code> - The email wasn\'t sent because of a template rendering issue. This event type can occur when template data is missing, or when there is a mismatch between template parameters and data. (This event type only occurs when you send email using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendTemplatedEmail.html"> <code>SendTemplatedEmail</code> </a> or <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_SendBulkTemplatedEmail.html"> <code>SendBulkTemplatedEmail</code> </a> API operations.) </p> </li> <li> <p> <code>DELIVERY_DELAY</code> - The email couldn\'t be delivered to the recipient’s mail server because a temporary issue occurred. Delivery delays can occur, for example, when the recipient\'s inbox is full, or when the receiving email server experiences a transient issue.</p> </li> <li> <p> <code>SUBSCRIPTION</code> - The email was successfully delivered, but the recipient updated their subscription preferences by clicking on an <i>unsubscribe</i> link as part of your <a href="https://docs.aws.amazon.com/ses/latest/dg/sending-email-subscription-management.html">subscription management</a>.</p> </li> </ul>',
      }),
    ]),
    KinesisFirehoseDestination: Type.Optional(
      Type.Intersect([
        KinesisFirehoseDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
        }),
      ]),
    ),
    CloudWatchDestination: Type.Optional(
      Type.Intersect([
        CloudWatchDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
        }),
      ]),
    ),
    SnsDestination: Type.Optional(
      Type.Intersect([
        SnsDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
        }),
      ]),
    ),
    PinpointDestination: Type.Optional(
      Type.Intersect([
        PinpointDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventDestination',
    description:
      'In the Amazon SES API v2, <i>events</i> include message sends, deliveries, opens, clicks, bounces, complaints and delivery delays. <i>Event destinations</i> are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage.',
  },
)

export type EventDestination = Static<typeof EventDestinationSchema>

export const EventDestinationsSchema = Type.Array(EventDestinationSchema, {
  ref: 'EventDestinations',
})

export type EventDestinations = Static<typeof EventDestinationsSchema>

export const GetConfigurationSetEventDestinationsResponseSchema = Type.Object(
  {
    EventDestinations: Type.Optional(
      Type.Intersect([
        EventDestinationsSchema,
        Type.Any({
          description:
            'An array that includes all of the events destinations that have been configured for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetConfigurationSetEventDestinationsResponse',
    description: 'Information about an event destination for a configuration set.',
  },
)

export type GetConfigurationSetEventDestinationsResponse = Static<
  typeof GetConfigurationSetEventDestinationsResponseSchema
>

export const EmailAddressSchema = Type.String({ ref: 'EmailAddress' })

export type EmailAddress = Static<typeof EmailAddressSchema>

export const TopicPreferenceListSchema = Type.Array(TopicPreferenceSchema, {
  ref: 'TopicPreferenceList',
})

export type TopicPreferenceList = Static<typeof TopicPreferenceListSchema>

export const UnsubscribeAllSchema = Type.Boolean({ ref: 'UnsubscribeAll' })

export type UnsubscribeAll = Static<typeof UnsubscribeAllSchema>

export const AttributesDataSchema = Type.String({ ref: 'AttributesData' })

export type AttributesData = Static<typeof AttributesDataSchema>

export const GetContactResponseSchema = Type.Object(
  {
    ContactListName: Type.Optional(
      Type.Intersect([
        ContactListNameSchema,
        Type.Any({ description: 'The name of the contact list to which the contact belongs.' }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({ description: "The contact's email address." }),
      ]),
    ),
    TopicPreferences: Type.Optional(
      Type.Intersect([
        TopicPreferenceListSchema,
        Type.Any({
          description:
            "The contact's preference for being opted-in to or opted-out of a topic.&gt;",
        }),
      ]),
    ),
    TopicDefaultPreferences: Type.Optional(
      Type.Intersect([
        TopicPreferenceListSchema,
        Type.Any({ description: 'The default topic preferences applied to the contact.' }),
      ]),
    ),
    UnsubscribeAll: Type.Optional(
      Type.Intersect([
        UnsubscribeAllSchema,
        Type.Any({
          description:
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        }),
      ]),
    ),
    AttributesData: Type.Optional(
      Type.Intersect([
        AttributesDataSchema,
        Type.Any({ description: 'The attribute data attached to a contact.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp noting when the contact was created.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: "A timestamp noting the last time the contact's information was updated.",
        }),
      ]),
    ),
  },
  { ref: 'GetContactResponse' },
)

export type GetContactResponse = Static<typeof GetContactResponseSchema>

export const TopicsSchema = Type.Array(TopicSchema, { ref: 'Topics' })

export type Topics = Static<typeof TopicsSchema>

export const GetContactListResponseSchema = Type.Object(
  {
    ContactListName: Type.Optional(
      Type.Intersect([
        ContactListNameSchema,
        Type.Any({ description: 'The name of the contact list.' }),
      ]),
    ),
    Topics: Type.Optional(
      Type.Intersect([
        TopicsSchema,
        Type.Any({
          description:
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of what the contact list is about.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp noting when the contact list was created.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp noting the last time the contact list was updated.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with a contact list.' }),
      ]),
    ),
  },
  { ref: 'GetContactListResponse' },
)

export type GetContactListResponse = Static<typeof GetContactListResponseSchema>

export const TemplateContentSchema = Type.String({
  ref: 'TemplateContent',
  description: 'The content of the custom verification email template.',
})

export type TemplateContent = Static<typeof TemplateContentSchema>

export const SuccessRedirectionURLSchema = Type.String({
  ref: 'SuccessRedirectionURL',
  description:
    'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
})

export type SuccessRedirectionURL = Static<typeof SuccessRedirectionURLSchema>

export const FailureRedirectionURLSchema = Type.String({
  ref: 'FailureRedirectionURL',
  description:
    'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
})

export type FailureRedirectionURL = Static<typeof FailureRedirectionURLSchema>

export const GetCustomVerificationEmailTemplateResponseSchema = Type.Object(
  {
    TemplateName: Type.Optional(
      Type.Intersect([
        EmailTemplateNameSchema,
        Type.Any({ description: 'The name of the custom verification email template.' }),
      ]),
    ),
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description: 'The email address that the custom verification email is sent from.',
        }),
      ]),
    ),
    TemplateSubject: Type.Optional(
      Type.Intersect([
        EmailTemplateSubjectSchema,
        Type.Any({ description: 'The subject line of the custom verification email.' }),
      ]),
    ),
    TemplateContent: Type.Optional(
      Type.Intersect([
        TemplateContentSchema,
        Type.Any({ description: 'The content of the custom verification email.' }),
      ]),
    ),
    SuccessRedirectionURL: Type.Optional(
      Type.Intersect([
        SuccessRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
      ]),
    ),
    FailureRedirectionURL: Type.Optional(
      Type.Intersect([
        FailureRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetCustomVerificationEmailTemplateResponse',
    description: 'The following elements are returned by the service.',
  },
)

export type GetCustomVerificationEmailTemplateResponse = Static<
  typeof GetCustomVerificationEmailTemplateResponseSchema
>

export const IpSchema = Type.String({ ref: 'Ip', description: 'An IPv4 address.' })

export type Ip = Static<typeof IpSchema>

export const WarmupStatusSchema = Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('DONE')], {
  ref: 'WarmupStatus',
  description: 'The warmup status of a dedicated IP.',
})

export type WarmupStatus = Static<typeof WarmupStatusSchema>

export const Percentage100WrapperSchema = Type.Integer({ ref: 'Percentage100Wrapper' })

export type Percentage100Wrapper = Static<typeof Percentage100WrapperSchema>

export const DedicatedIpSchema = Type.Object(
  {
    Ip: Type.Intersect([IpSchema, Type.Any({ description: 'An IPv4 address.' })]),
    WarmupStatus: Type.Intersect([
      WarmupStatusSchema,
      Type.Any({
        description:
          "<p>The warm-up status of a dedicated IP address. The status can have one of the following values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The IP address isn't ready to use because the dedicated IP warm-up process is ongoing.</p> </li> <li> <p> <code>DONE</code> – The dedicated IP warm-up process is complete, and the IP address is ready to use.</p> </li> </ul>",
      }),
    ]),
    WarmupPercentage: Type.Intersect([
      Percentage100WrapperSchema,
      Type.Any({
        description:
          'Indicates how complete the dedicated IP warm-up process is. When this value equals 1, the address has completed the warm-up process and is ready for use.',
      }),
    ]),
    PoolName: Type.Optional(
      Type.Intersect([
        PoolNameSchema,
        Type.Any({
          description: 'The name of the dedicated IP pool that the IP address is associated with.',
        }),
      ]),
    ),
  },
  {
    ref: 'DedicatedIp',
    description:
      '<p>Contains information about a dedicated IP address that is associated with your Amazon SES account.</p> <p>To learn more about requesting dedicated IP addresses, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/dedicated-ip-case.html">Requesting and Relinquishing Dedicated IP Addresses</a> in the <i>Amazon SES Developer Guide</i>.</p>',
  },
)

export type DedicatedIp = Static<typeof DedicatedIpSchema>

export const GetDedicatedIpResponseSchema = Type.Object(
  {
    DedicatedIp: Type.Optional(
      Type.Intersect([
        DedicatedIpSchema,
        Type.Any({
          description: 'An object that contains information about a dedicated IP address.',
        }),
      ]),
    ),
  },
  { ref: 'GetDedicatedIpResponse', description: 'Information about a dedicated IP address.' },
)

export type GetDedicatedIpResponse = Static<typeof GetDedicatedIpResponseSchema>

export const ScalingModeSchema = Type.Union([Type.Literal('STANDARD'), Type.Literal('MANAGED')], {
  ref: 'ScalingMode',
})

export type ScalingMode = Static<typeof ScalingModeSchema>

export const DedicatedIpPoolSchema = Type.Object(
  {
    PoolName: Type.Intersect([
      PoolNameSchema,
      Type.Any({ description: 'The name of the dedicated IP pool.' }),
    ]),
    ScalingMode: Type.Intersect([
      ScalingModeSchema,
      Type.Any({
        description:
          '<p>The type of the dedicated IP pool.</p> <ul> <li> <p> <code>STANDARD</code> – A dedicated IP pool where you can control which IPs are part of the pool.</p> </li> <li> <p> <code>MANAGED</code> – A dedicated IP pool where the reputation and number of IPs are automatically managed by Amazon SES.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DedicatedIpPool', description: 'Contains information about a dedicated IP pool.' },
)

export type DedicatedIpPool = Static<typeof DedicatedIpPoolSchema>

export const GetDedicatedIpPoolResponseSchema = Type.Object(
  {
    DedicatedIpPool: Type.Optional(
      Type.Intersect([
        DedicatedIpPoolSchema,
        Type.Any({ description: 'An object that contains information about a dedicated IP pool.' }),
      ]),
    ),
  },
  {
    ref: 'GetDedicatedIpPoolResponse',
    description: 'The following element is returned by the service.',
  },
)

export type GetDedicatedIpPoolResponse = Static<typeof GetDedicatedIpPoolResponseSchema>

export const DedicatedIpListSchema = Type.Array(DedicatedIpSchema, {
  ref: 'DedicatedIpList',
  description:
    'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
})

export type DedicatedIpList = Static<typeof DedicatedIpListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const GetDedicatedIpsResponseSchema = Type.Object(
  {
    DedicatedIps: Type.Optional(
      Type.Intersect([
        DedicatedIpListSchema,
        Type.Any({
          description:
            'A list of dedicated IP addresses that are associated with your Amazon Web Services account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional dedicated IP addresses to list. To view additional addresses, issue another request to <code>GetDedicatedIps</code>, passing this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDedicatedIpsResponse',
    description:
      'Information about the dedicated IP addresses that are associated with your Amazon Web Services account.',
  },
)

export type GetDedicatedIpsResponse = Static<typeof GetDedicatedIpsResponseSchema>

export const DeliverabilityDashboardAccountStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('PENDING_EXPIRATION'), Type.Literal('DISABLED')],
  {
    ref: 'DeliverabilityDashboardAccountStatus',
    description:
      'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
  },
)

export type DeliverabilityDashboardAccountStatus = Static<
  typeof DeliverabilityDashboardAccountStatusSchema
>

export const DomainSchema = Type.String({ ref: 'Domain' })

export type Domain = Static<typeof DomainSchema>

export const IspNameSchema = Type.String({
  ref: 'IspName',
  description: 'The name of an email provider.',
})

export type IspName = Static<typeof IspNameSchema>

export const IspNameListSchema = Type.Array(IspNameSchema, { ref: 'IspNameList' })

export type IspNameList = Static<typeof IspNameListSchema>

export const InboxPlacementTrackingOptionSchema = Type.Object(
  {
    Global: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description: 'Specifies whether inbox placement data is being tracked for the domain.',
        }),
      ]),
    ),
    TrackedIsps: Type.Optional(
      Type.Intersect([
        IspNameListSchema,
        Type.Any({
          description:
            'An array of strings, one for each major email provider that the inbox placement data applies to.',
        }),
      ]),
    ),
  },
  {
    ref: 'InboxPlacementTrackingOption',
    description:
      'An object that contains information about the inbox placement data settings for a verified domain that’s associated with your Amazon Web Services account. This data is available only if you enabled the Deliverability dashboard for the domain.',
  },
)

export type InboxPlacementTrackingOption = Static<typeof InboxPlacementTrackingOptionSchema>

export const DomainDeliverabilityTrackingOptionSchema = Type.Object(
  {
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'A verified domain that’s associated with your Amazon Web Services account and currently has an active Deliverability dashboard subscription.',
        }),
      ]),
    ),
    SubscriptionStartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date when you enabled the Deliverability dashboard for the domain.',
        }),
      ]),
    ),
    InboxPlacementTrackingOption: Type.Optional(
      Type.Intersect([
        InboxPlacementTrackingOptionSchema,
        Type.Any({
          description:
            'An object that contains information about the inbox placement data settings for the domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'DomainDeliverabilityTrackingOption',
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  },
)

export type DomainDeliverabilityTrackingOption = Static<
  typeof DomainDeliverabilityTrackingOptionSchema
>

export const DomainDeliverabilityTrackingOptionsSchema = Type.Array(
  DomainDeliverabilityTrackingOptionSchema,
  {
    ref: 'DomainDeliverabilityTrackingOptions',
    description:
      'An object that contains information about the Deliverability dashboard subscription for a verified domain that you use to send email and currently has an active Deliverability dashboard subscription. If a Deliverability dashboard subscription is active for a domain, you gain access to reputation, inbox placement, and other metrics for the domain.',
  },
)

export type DomainDeliverabilityTrackingOptions = Static<
  typeof DomainDeliverabilityTrackingOptionsSchema
>

export const GetDeliverabilityDashboardOptionsResponseSchema = Type.Object(
  {
    DashboardEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Specifies whether the Deliverability dashboard is enabled. If this value is <code>true</code>, the dashboard is enabled.',
      }),
    ]),
    SubscriptionExpiryDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date when your current subscription to the Deliverability dashboard is scheduled to expire, if your subscription is scheduled to expire at the end of the current calendar month. This value is null if you have an active subscription that isn’t due to expire at the end of the month.',
        }),
      ]),
    ),
    AccountStatus: Type.Optional(
      Type.Intersect([
        DeliverabilityDashboardAccountStatusSchema,
        Type.Any({
          description:
            'The current status of your Deliverability dashboard subscription. If this value is <code>PENDING_EXPIRATION</code>, your subscription is scheduled to expire at the end of the current calendar month.',
        }),
      ]),
    ),
    ActiveSubscribedDomains: Type.Optional(
      Type.Intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        Type.Any({
          description:
            'An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that isn’t scheduled to expire at the end of the current calendar month.',
        }),
      ]),
    ),
    PendingExpirationSubscribedDomains: Type.Optional(
      Type.Intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        Type.Any({
          description:
            "An array of objects, one for each verified domain that you use to send email and currently has an active Deliverability dashboard subscription that's scheduled to expire at the end of the current calendar month.",
        }),
      ]),
    ),
  },
  {
    ref: 'GetDeliverabilityDashboardOptionsResponse',
    description: 'An object that shows the status of the Deliverability dashboard.',
  },
)

export type GetDeliverabilityDashboardOptionsResponse = Static<
  typeof GetDeliverabilityDashboardOptionsResponseSchema
>

export const ReportNameSchema = Type.String({
  ref: 'ReportName',
  description: 'A name that helps you identify a report generated by the Deliverability dashboard.',
})

export type ReportName = Static<typeof ReportNameSchema>

export const DeliverabilityTestSubjectSchema = Type.String({
  ref: 'DeliverabilityTestSubject',
  description:
    'The subject line for an email that you submitted in a predictive inbox placement test.',
})

export type DeliverabilityTestSubject = Static<typeof DeliverabilityTestSubjectSchema>

export const DeliverabilityTestReportSchema = Type.Object(
  {
    ReportId: Type.Optional(
      Type.Intersect([
        ReportIdSchema,
        Type.Any({
          description: 'A unique string that identifies the predictive inbox placement test.',
        }),
      ]),
    ),
    ReportName: Type.Optional(
      Type.Intersect([
        ReportNameSchema,
        Type.Any({
          description: 'A name that helps you identify a predictive inbox placement test report.',
        }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        DeliverabilityTestSubjectSchema,
        Type.Any({
          description:
            'The subject line for an email that you submitted in a predictive inbox placement test.',
        }),
      ]),
    ),
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The sender address that you specified for the predictive inbox placement test.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time when the predictive inbox placement test was created.',
        }),
      ]),
    ),
    DeliverabilityTestStatus: Type.Optional(
      Type.Intersect([
        DeliverabilityTestStatusSchema,
        Type.Any({
          description:
            'The status of the predictive inbox placement test. If the status is <code>IN_PROGRESS</code>, then the predictive inbox placement test is currently running. Predictive inbox placement tests are usually complete within 24 hours of creating the test. If the status is <code>COMPLETE</code>, then the test is finished, and you can use the <code>GetDeliverabilityTestReport</code> to view the results of the test.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeliverabilityTestReport',
    description: 'An object that contains metadata related to a predictive inbox placement test.',
  },
)

export type DeliverabilityTestReport = Static<typeof DeliverabilityTestReportSchema>

export const PercentageSchema = Type.Number({
  ref: 'Percentage',
  description: 'An object that contains information about inbox placement percentages.',
})

export type Percentage = Static<typeof PercentageSchema>

export const PlacementStatisticsSchema = Type.Object(
  {
    InboxPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of emails that arrived in recipients' inboxes during the predictive inbox placement test.",
        }),
      ]),
    ),
    SpamPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of emails that arrived in recipients' spam or junk mail folders during the predictive inbox placement test.",
        }),
      ]),
    ),
    MissingPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of emails that didn't arrive in recipients' inboxes at all during the predictive inbox placement test.",
        }),
      ]),
    ),
    SpfPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of emails that were authenticated by using Sender Policy Framework (SPF) during the predictive inbox placement test.',
        }),
      ]),
    ),
    DkimPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of emails that were authenticated by using DomainKeys Identified Mail (DKIM) during the predictive inbox placement test.',
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementStatistics',
    description: 'An object that contains inbox placement data for an email provider.',
  },
)

export type PlacementStatistics = Static<typeof PlacementStatisticsSchema>

export const IspPlacementSchema = Type.Object(
  {
    IspName: Type.Optional(
      Type.Intersect([
        IspNameSchema,
        Type.Any({
          description: 'The name of the email provider that the inbox placement data applies to.',
        }),
      ]),
    ),
    PlacementStatistics: Type.Optional(
      Type.Intersect([
        PlacementStatisticsSchema,
        Type.Any({
          description:
            'An object that contains inbox placement metrics for a specific email provider.',
        }),
      ]),
    ),
  },
  {
    ref: 'IspPlacement',
    description:
      'An object that describes how email sent during the predictive inbox placement test was handled by a certain email provider.',
  },
)

export type IspPlacement = Static<typeof IspPlacementSchema>

export const IspPlacementsSchema = Type.Array(IspPlacementSchema, { ref: 'IspPlacements' })

export type IspPlacements = Static<typeof IspPlacementsSchema>

export const MessageContentSchema = Type.String({
  ref: 'MessageContent',
  description: 'The body of an email message.',
})

export type MessageContent = Static<typeof MessageContentSchema>

export const GetDeliverabilityTestReportResponseSchema = Type.Object(
  {
    DeliverabilityTestReport: Type.Intersect([
      DeliverabilityTestReportSchema,
      Type.Any({
        description: 'An object that contains the results of the predictive inbox placement test.',
      }),
    ]),
    OverallPlacement: Type.Intersect([
      PlacementStatisticsSchema,
      Type.Any({
        description:
          "An object that specifies how many test messages that were sent during the predictive inbox placement test were delivered to recipients' inboxes, how many were sent to recipients' spam folders, and how many weren't delivered.",
      }),
    ]),
    IspPlacements: Type.Intersect([
      IspPlacementsSchema,
      Type.Any({
        description:
          'An object that describes how the test email was handled by several email providers, including Gmail, Hotmail, Yahoo, AOL, and others.',
      }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        MessageContentSchema,
        Type.Any({
          description:
            'An object that contains the message that you sent when you performed this predictive inbox placement test.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that are associated with the predictive inbox placement test.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDeliverabilityTestReportResponse',
    description: 'The results of the predictive inbox placement test.',
  },
)

export type GetDeliverabilityTestReportResponse = Static<
  typeof GetDeliverabilityTestReportResponseSchema
>

export const CampaignIdSchema = Type.String({ ref: 'CampaignId' })

export type CampaignId = Static<typeof CampaignIdSchema>

export const ImageUrlSchema = Type.String({ ref: 'ImageUrl' })

export type ImageUrl = Static<typeof ImageUrlSchema>

export const SubjectSchema = Type.String({ ref: 'Subject' })

export type Subject = Static<typeof SubjectSchema>

export const IdentitySchema = Type.String({ ref: 'Identity', minLength: 1 })

export type Identity = Static<typeof IdentitySchema>

export const IpListSchema = Type.Array(IpSchema, { ref: 'IpList' })

export type IpList = Static<typeof IpListSchema>

export const VolumeSchema = Type.Integer({
  ref: 'Volume',
  description: 'An object that contains information about inbox placement volume.',
})

export type Volume = Static<typeof VolumeSchema>

export const EspSchema = Type.String({ ref: 'Esp' })

export type Esp = Static<typeof EspSchema>

export const EspsSchema = Type.Array(EspSchema, { ref: 'Esps' })

export type Esps = Static<typeof EspsSchema>

export const DomainDeliverabilityCampaignSchema = Type.Object(
  {
    CampaignId: Type.Optional(
      Type.Intersect([
        CampaignIdSchema,
        Type.Any({
          description:
            'The unique identifier for the campaign. The Deliverability dashboard automatically generates and assigns this identifier to a campaign.',
        }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        ImageUrlSchema,
        Type.Any({
          description:
            'The URL of an image that contains a snapshot of the email message that was sent.',
        }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({ description: 'The subject line, or title, of the email message.' }),
      ]),
    ),
    FromAddress: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description: 'The verified email address that the email message was sent from.',
        }),
      ]),
    ),
    SendingIps: Type.Optional(
      Type.Intersect([
        IpListSchema,
        Type.Any({ description: 'The IP addresses that were used to send the email message.' }),
      ]),
    ),
    FirstSeenDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The first time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
        }),
      ]),
    ),
    LastSeenDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The last time when the email message was delivered to any recipient's inbox. This value can help you determine how long it took for a campaign to deliver an email message.",
        }),
      ]),
    ),
    InboxCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description: 'The number of email messages that were delivered to recipients’ inboxes.',
        }),
      ]),
    ),
    SpamCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The number of email messages that were delivered to recipients' spam or junk mail folders.",
        }),
      ]),
    ),
    ReadRate: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of email messages that were opened by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
        }),
      ]),
    ),
    DeleteRate: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of email messages that were deleted by recipients, without being opened first. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
        }),
      ]),
    ),
    ReadDeleteRate: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of email messages that were opened and then deleted by recipients. Due to technical limitations, this value only includes recipients who opened the message by using an email client that supports images.',
        }),
      ]),
    ),
    ProjectedVolume: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description: 'The projected number of recipients that the email message was sent to.',
        }),
      ]),
    ),
    Esps: Type.Optional(
      Type.Intersect([
        EspsSchema,
        Type.Any({ description: 'The major email providers who handled the email message.' }),
      ]),
    ),
  },
  {
    ref: 'DomainDeliverabilityCampaign',
    description:
      'An object that contains the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export type DomainDeliverabilityCampaign = Static<typeof DomainDeliverabilityCampaignSchema>

export const GetDomainDeliverabilityCampaignResponseSchema = Type.Object(
  {
    DomainDeliverabilityCampaign: Type.Intersect([
      DomainDeliverabilityCampaignSchema,
      Type.Any({
        description: 'An object that contains the deliverability data for the campaign.',
      }),
    ]),
  },
  {
    ref: 'GetDomainDeliverabilityCampaignResponse',
    description:
      'An object that contains all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for.',
  },
)

export type GetDomainDeliverabilityCampaignResponse = Static<
  typeof GetDomainDeliverabilityCampaignResponseSchema
>

export const VolumeStatisticsSchema = Type.Object(
  {
    InboxRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description: "The total number of emails that arrived in recipients' inboxes.",
        }),
      ]),
    ),
    SpamRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The total number of emails that arrived in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
    ProjectedInbox: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' inboxes.",
        }),
      ]),
    ),
    ProjectedSpam: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "An estimate of the percentage of emails sent from the current domain that will arrive in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeStatistics',
    description:
      'An object that contains information about the amount of email that was delivered to recipients.',
  },
)

export type VolumeStatistics = Static<typeof VolumeStatisticsSchema>

export const DomainIspPlacementSchema = Type.Object(
  {
    IspName: Type.Optional(
      Type.Intersect([
        IspNameSchema,
        Type.Any({
          description: 'The name of the email provider that the inbox placement data applies to.',
        }),
      ]),
    ),
    InboxRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
        }),
      ]),
    ),
    SpamRawCount: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            "The total number of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
    InboxPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' inboxes.",
        }),
      ]),
    ),
    SpamPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            "The percentage of messages that were sent from the selected domain to the specified email provider that arrived in recipients' spam or junk mail folders.",
        }),
      ]),
    ),
  },
  {
    ref: 'DomainIspPlacement',
    description:
      'An object that contains inbox placement data for email sent from one of your email domains to a specific email provider.',
  },
)

export type DomainIspPlacement = Static<typeof DomainIspPlacementSchema>

export const DomainIspPlacementsSchema = Type.Array(DomainIspPlacementSchema, {
  ref: 'DomainIspPlacements',
})

export type DomainIspPlacements = Static<typeof DomainIspPlacementsSchema>

export const OverallVolumeSchema = Type.Object(
  {
    VolumeStatistics: Type.Optional(
      Type.Intersect([
        VolumeStatisticsSchema,
        Type.Any({
          description:
            "An object that contains information about the numbers of messages that arrived in recipients' inboxes and junk mail folders.",
        }),
      ]),
    ),
    ReadRatePercent: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of emails that were sent from the domain that were read by their recipients.',
        }),
      ]),
    ),
    DomainIspPlacements: Type.Optional(
      Type.Intersect([
        DomainIspPlacementsSchema,
        Type.Any({
          description:
            'An object that contains inbox and junk mail placement metrics for individual email providers.',
        }),
      ]),
    ),
  },
  {
    ref: 'OverallVolume',
    description:
      'An object that contains information about email that was sent from the selected domain.',
  },
)

export type OverallVolume = Static<typeof OverallVolumeSchema>

export const DailyVolumeSchema = Type.Object(
  {
    StartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the DailyVolume metrics apply to, in Unix time.' }),
      ]),
    ),
    VolumeStatistics: Type.Optional(
      Type.Intersect([
        VolumeStatisticsSchema,
        Type.Any({
          description:
            'An object that contains inbox placement metrics for a specific day in the analysis period.',
        }),
      ]),
    ),
    DomainIspPlacements: Type.Optional(
      Type.Intersect([
        DomainIspPlacementsSchema,
        Type.Any({
          description:
            "An object that contains inbox placement metrics for a specified day in the analysis period, broken out by the recipient's email provider.",
        }),
      ]),
    ),
  },
  {
    ref: 'DailyVolume',
    description:
      'An object that contains information about the volume of email sent on each day of the analysis period.',
  },
)

export type DailyVolume = Static<typeof DailyVolumeSchema>

export const DailyVolumesSchema = Type.Array(DailyVolumeSchema, { ref: 'DailyVolumes' })

export type DailyVolumes = Static<typeof DailyVolumesSchema>

export const GetDomainStatisticsReportResponseSchema = Type.Object(
  {
    OverallVolume: Type.Intersect([
      OverallVolumeSchema,
      Type.Any({
        description:
          'An object that contains deliverability metrics for the domain that you specified. The data in this object is a summary of all of the data that was collected from the <code>StartDate</code> to the <code>EndDate</code>.',
      }),
    ]),
    DailyVolumes: Type.Intersect([
      DailyVolumesSchema,
      Type.Any({
        description:
          'An object that contains deliverability metrics for the domain that you specified. This object contains data for each day, starting on the <code>StartDate</code> and ending on the <code>EndDate</code>.',
      }),
    ]),
  },
  {
    ref: 'GetDomainStatisticsReportResponse',
    description:
      'An object that includes statistics that are related to the domain that you specified.',
  },
)

export type GetDomainStatisticsReportResponse = Static<
  typeof GetDomainStatisticsReportResponseSchema
>

export const MailFromDomainNameSchema = Type.String({
  ref: 'MailFromDomainName',
  description: 'The domain to use as a MAIL FROM domain.',
})

export type MailFromDomainName = Static<typeof MailFromDomainNameSchema>

export const MailFromDomainStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('TEMPORARY_FAILURE'),
  ],
  {
    ref: 'MailFromDomainStatus',
    description:
      "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
  },
)

export type MailFromDomainStatus = Static<typeof MailFromDomainStatusSchema>

export const BehaviorOnMxFailureSchema = Type.Union(
  [Type.Literal('USE_DEFAULT_VALUE'), Type.Literal('REJECT_MESSAGE')],
  {
    ref: 'BehaviorOnMxFailure',
    description:
      "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
  },
)

export type BehaviorOnMxFailure = Static<typeof BehaviorOnMxFailureSchema>

export const MailFromAttributesSchema = Type.Object(
  {
    MailFromDomain: Type.Intersect([
      MailFromDomainNameSchema,
      Type.Any({
        description:
          'The name of a domain that an email identity uses as a custom MAIL FROM domain.',
      }),
    ]),
    MailFromDomainStatus: Type.Intersect([
      MailFromDomainStatusSchema,
      Type.Any({
        description:
          "<p>The status of the MAIL FROM domain. This status can have the following values:</p> <ul> <li> <p> <code>PENDING</code> – Amazon SES hasn't started searching for the MX record yet.</p> </li> <li> <p> <code>SUCCESS</code> – Amazon SES detected the required MX record for the MAIL FROM domain.</p> </li> <li> <p> <code>FAILED</code> – Amazon SES can't find the required MX record, or the record no longer exists.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue occurred, which prevented Amazon SES from determining the status of the MAIL FROM domain.</p> </li> </ul>",
      }),
    ]),
    BehaviorOnMxFailure: Type.Intersect([
      BehaviorOnMxFailureSchema,
      Type.Any({
        description:
          "<p>The action to take if the required MX record can't be found when you send an email. When you set this value to <code>USE_DEFAULT_VALUE</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>REJECT_MESSAGE</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
      }),
    ]),
  },
  {
    ref: 'MailFromAttributes',
    description: 'A list of attributes that are associated with a MAIL FROM domain.',
  },
)

export type MailFromAttributes = Static<typeof MailFromAttributesSchema>

export const PolicySchema = Type.String({
  ref: 'Policy',
  minLength: 1,
  description:
    '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
})

export type Policy = Static<typeof PolicySchema>

export const PolicyMapSchema = Type.Record(Type.String(), PolicySchema, {
  ref: 'PolicyMap',
  description:
    'An object that contains mapping between <code>PolicyName</code> and <code>Policy</code> text.',
})

export type PolicyMap = Static<typeof PolicyMapSchema>

export const VerificationStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('TEMPORARY_FAILURE'),
    Type.Literal('NOT_STARTED'),
  ],
  { ref: 'VerificationStatus' },
)

export type VerificationStatus = Static<typeof VerificationStatusSchema>

export const GetEmailIdentityResponseSchema = Type.Object(
  {
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            'The email identity type. Note: the <code>MANAGED_DOMAIN</code> identity type is not supported.',
        }),
      ]),
    ),
    FeedbackForwardingStatus: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>The feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
        }),
      ]),
    ),
    VerifiedForSendingStatus: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Specifies whether or not the identity is verified. You can only send email from verified email addresses or domains. For more information about verifying identities, see the <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/channels-email-manage-verify.html">Amazon Pinpoint User Guide</a>.',
        }),
      ]),
    ),
    DkimAttributes: Type.Optional(
      Type.Intersect([
        DkimAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the DKIM attributes for the identity.',
        }),
      ]),
    ),
    MailFromAttributes: Type.Optional(
      Type.Intersect([
        MailFromAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the Mail-From attributes for the email identity.',
        }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        PolicyMapSchema,
        Type.Any({ description: 'A map of policy names to policies.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that are associated with the email identity.',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description: 'The configuration set used by default when sending from this identity.',
        }),
      ]),
    ),
    VerificationStatus: Type.Optional(
      Type.Intersect([
        VerificationStatusSchema,
        Type.Any({
          description:
            "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'GetEmailIdentityResponse', description: 'Details about an email identity.' },
)

export type GetEmailIdentityResponse = Static<typeof GetEmailIdentityResponseSchema>

export const GetEmailIdentityPoliciesResponseSchema = Type.Object(
  {
    Policies: Type.Optional(
      Type.Intersect([
        PolicyMapSchema,
        Type.Any({ description: 'A map of policy names to policies.' }),
      ]),
    ),
  },
  {
    ref: 'GetEmailIdentityPoliciesResponse',
    description: 'Identity policies associated with email identity.',
  },
)

export type GetEmailIdentityPoliciesResponse = Static<typeof GetEmailIdentityPoliciesResponseSchema>

export const EmailTemplateContentSchema = Type.Object(
  {
    Subject: Type.Optional(
      Type.Intersect([
        EmailTemplateSubjectSchema,
        Type.Any({ description: 'The subject line of the email.' }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        EmailTemplateTextSchema,
        Type.Any({
          description:
            'The email body that will be visible to recipients whose email clients do not display HTML.',
        }),
      ]),
    ),
    Html: Type.Optional(
      Type.Intersect([
        EmailTemplateHtmlSchema,
        Type.Any({ description: 'The HTML body of the email.' }),
      ]),
    ),
  },
  {
    ref: 'EmailTemplateContent',
    description:
      'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
  },
)

export type EmailTemplateContent = Static<typeof EmailTemplateContentSchema>

export const GetEmailTemplateResponseSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      EmailTemplateNameSchema,
      Type.Any({ description: 'The name of the template.' }),
    ]),
    TemplateContent: Type.Intersect([
      EmailTemplateContentSchema,
      Type.Any({
        description:
          'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
      }),
    ]),
  },
  {
    ref: 'GetEmailTemplateResponse',
    description: 'The following element is returned by the service.',
  },
)

export type GetEmailTemplateResponse = Static<typeof GetEmailTemplateResponseSchema>

export const ImportDestinationSchema = Type.Object(
  {
    SuppressionListDestination: Type.Optional(
      Type.Intersect([
        SuppressionListDestinationSchema,
        Type.Any({
          description:
            'An object that contains the action of the import job towards suppression list.',
        }),
      ]),
    ),
    ContactListDestination: Type.Optional(
      Type.Intersect([
        ContactListDestinationSchema,
        Type.Any({
          description:
            'An object that contains the action of the import job towards a contact list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportDestination',
    description:
      'An object that contains details about the resource destination the import job is going to target.',
  },
)

export type ImportDestination = Static<typeof ImportDestinationSchema>

export const ImportDataSourceSchema = Type.Object(
  {
    S3Url: Type.Intersect([
      S3UrlSchema,
      Type.Any({
        description:
          'An Amazon S3 URL in the format s3://<i>&lt;bucket_name&gt;</i>/<i>&lt;object&gt;</i>.',
      }),
    ]),
    DataFormat: Type.Intersect([
      DataFormatSchema,
      Type.Any({ description: "The data format of the import job's data source." }),
    ]),
  },
  {
    ref: 'ImportDataSource',
    description: 'An object that contains details about the data source of the import job.',
  },
)

export type ImportDataSource = Static<typeof ImportDataSourceSchema>

export const FailedRecordsS3UrlSchema = Type.String({ ref: 'FailedRecordsS3Url' })

export type FailedRecordsS3Url = Static<typeof FailedRecordsS3UrlSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const FailureInfoSchema = Type.Object(
  {
    FailedRecordsS3Url: Type.Optional(
      Type.Intersect([
        FailedRecordsS3UrlSchema,
        Type.Any({
          description:
            'An Amazon S3 presigned URL that contains all the failed records and related information.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message about why the import job failed.' }),
      ]),
    ),
  },
  {
    ref: 'FailureInfo',
    description: 'An object that contains the failure details about an import job.',
  },
)

export type FailureInfo = Static<typeof FailureInfoSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('PROCESSING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'JobStatus', description: 'The status of the import job.' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const ProcessedRecordsCountSchema = Type.Integer({ ref: 'ProcessedRecordsCount' })

export type ProcessedRecordsCount = Static<typeof ProcessedRecordsCountSchema>

export const FailedRecordsCountSchema = Type.Integer({ ref: 'FailedRecordsCount' })

export type FailedRecordsCount = Static<typeof FailedRecordsCountSchema>

export const GetImportJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'A string that represents the import job ID.' }),
      ]),
    ),
    ImportDestination: Type.Optional(
      Type.Intersect([
        ImportDestinationSchema,
        Type.Any({ description: 'The destination of the import job.' }),
      ]),
    ),
    ImportDataSource: Type.Optional(
      Type.Intersect([
        ImportDataSourceSchema,
        Type.Any({ description: 'The data source of the import job.' }),
      ]),
    ),
    FailureInfo: Type.Optional(
      Type.Intersect([
        FailureInfoSchema,
        Type.Any({ description: 'The failure details about an import job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([JobStatusSchema, Type.Any({ description: 'The status of the import job.' })]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp of when the import job was created.' }),
      ]),
    ),
    CompletedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp of when the import job was completed.' }),
      ]),
    ),
    ProcessedRecordsCount: Type.Optional(
      Type.Intersect([
        ProcessedRecordsCountSchema,
        Type.Any({ description: 'The current number of records processed.' }),
      ]),
    ),
    FailedRecordsCount: Type.Optional(
      Type.Intersect([
        FailedRecordsCountSchema,
        Type.Any({
          description:
            'The number of records that failed processing because of invalid input or other reasons.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetImportJobResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type GetImportJobResponse = Static<typeof GetImportJobResponseSchema>

export const OutboundMessageIdSchema = Type.String({ ref: 'OutboundMessageId' })

export type OutboundMessageId = Static<typeof OutboundMessageIdSchema>

export const FeedbackIdSchema = Type.String({ ref: 'FeedbackId' })

export type FeedbackId = Static<typeof FeedbackIdSchema>

export const SuppressedDestinationAttributesSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        OutboundMessageIdSchema,
        Type.Any({
          description:
            'The unique identifier of the email message that caused the email address to be added to the suppression list for your account.',
        }),
      ]),
    ),
    FeedbackId: Type.Optional(
      Type.Intersect([
        FeedbackIdSchema,
        Type.Any({
          description:
            "A unique identifier that's generated when an email address is added to the suppression list for your account.",
        }),
      ]),
    ),
  },
  {
    ref: 'SuppressedDestinationAttributes',
    description:
      'An object that contains additional attributes that are related an email address that is on the suppression list for your account.',
  },
)

export type SuppressedDestinationAttributes = Static<typeof SuppressedDestinationAttributesSchema>

export const SuppressedDestinationSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description: 'The email address that is on the suppression list for your account.',
      }),
    ]),
    Reason: Type.Intersect([
      SuppressionListReasonSchema,
      Type.Any({
        description:
          'The reason that the address was added to the suppression list for your account.',
      }),
    ]),
    LastUpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time when the suppressed destination was last updated, shown in Unix time format.',
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        SuppressedDestinationAttributesSchema,
        Type.Any({
          description:
            'An optional value that can contain additional information about the reasons that the address was added to the suppression list for your account.',
        }),
      ]),
    ),
  },
  {
    ref: 'SuppressedDestination',
    description:
      'An object that contains information about an email address that is on the suppression list for your account.',
  },
)

export type SuppressedDestination = Static<typeof SuppressedDestinationSchema>

export const GetSuppressedDestinationResponseSchema = Type.Object(
  {
    SuppressedDestination: Type.Intersect([
      SuppressedDestinationSchema,
      Type.Any({
        description: 'An object containing information about the suppressed email address.',
      }),
    ]),
  },
  {
    ref: 'GetSuppressedDestinationResponse',
    description: 'Information about the suppressed email address.',
  },
)

export type GetSuppressedDestinationResponse = Static<typeof GetSuppressedDestinationResponseSchema>

export const ConfigurationSetNameListSchema = Type.Array(ConfigurationSetNameSchema, {
  ref: 'ConfigurationSetNameList',
})

export type ConfigurationSetNameList = Static<typeof ConfigurationSetNameListSchema>

export const ListConfigurationSetsResponseSchema = Type.Object(
  {
    ConfigurationSets: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameListSchema,
        Type.Any({
          description:
            'An array that contains all of the configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListConfigurationSets</code>, and pass this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListConfigurationSetsResponse',
    description:
      'A list of configuration sets in your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export type ListConfigurationSetsResponse = Static<typeof ListConfigurationSetsResponseSchema>

export const ContactListSchema = Type.Object(
  {
    ContactListName: Type.Optional(
      Type.Intersect([
        ContactListNameSchema,
        Type.Any({ description: 'The name of the contact list.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp noting the last time the contact list was updated.' }),
      ]),
    ),
  },
  {
    ref: 'ContactList',
    description:
      'A list that contains contacts that have subscribed to a particular topic or topics.',
  },
)

export type ContactList = Static<typeof ContactListSchema>

export const ListOfContactListsSchema = Type.Array(ContactListSchema, { ref: 'ListOfContactLists' })

export type ListOfContactLists = Static<typeof ListOfContactListsSchema>

export const ListContactListsResponseSchema = Type.Object(
  {
    ContactLists: Type.Optional(
      Type.Intersect([
        ListOfContactListsSchema,
        Type.Any({ description: 'The available contact lists.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string token indicating that there might be additional contact lists available to be listed. Copy this token to a subsequent call to <code>ListContactLists</code> with the same parameters to retrieve the next page of contact lists.',
        }),
      ]),
    ),
  },
  { ref: 'ListContactListsResponse' },
)

export type ListContactListsResponse = Static<typeof ListContactListsResponseSchema>

export const ContactSchema = Type.Object(
  {
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({ description: "The contact's email address." }),
      ]),
    ),
    TopicPreferences: Type.Optional(
      Type.Intersect([
        TopicPreferenceListSchema,
        Type.Any({
          description: "The contact's preference for being opted-in to or opted-out of a topic.",
        }),
      ]),
    ),
    TopicDefaultPreferences: Type.Optional(
      Type.Intersect([
        TopicPreferenceListSchema,
        Type.Any({ description: 'The default topic preferences applied to the contact.' }),
      ]),
    ),
    UnsubscribeAll: Type.Optional(
      Type.Intersect([
        UnsubscribeAllSchema,
        Type.Any({
          description:
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: "A timestamp noting the last time the contact's information was updated.",
        }),
      ]),
    ),
  },
  { ref: 'Contact', description: 'A contact is the end-user who is receiving the email.' },
)

export type Contact = Static<typeof ContactSchema>

export const ListOfContactsSchema = Type.Array(ContactSchema, { ref: 'ListOfContacts' })

export type ListOfContacts = Static<typeof ListOfContactsSchema>

export const ListContactsResponseSchema = Type.Object(
  {
    Contacts: Type.Optional(
      Type.Intersect([
        ListOfContactsSchema,
        Type.Any({ description: 'The contacts present in a specific contact list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string token indicating that there might be additional contacts available to be listed. Copy this token to a subsequent call to <code>ListContacts</code> with the same parameters to retrieve the next page of contacts.',
        }),
      ]),
    ),
  },
  { ref: 'ListContactsResponse' },
)

export type ListContactsResponse = Static<typeof ListContactsResponseSchema>

export const UseDefaultIfPreferenceUnavailableSchema = Type.Boolean({
  ref: 'UseDefaultIfPreferenceUnavailable',
})

export type UseDefaultIfPreferenceUnavailable = Static<
  typeof UseDefaultIfPreferenceUnavailableSchema
>

export const TopicFilterSchema = Type.Object(
  {
    TopicName: Type.Optional(
      Type.Intersect([
        TopicNameSchema,
        Type.Any({ description: 'The name of a topic on which you wish to apply the filter.' }),
      ]),
    ),
    UseDefaultIfPreferenceUnavailable: Type.Optional(
      Type.Intersect([
        UseDefaultIfPreferenceUnavailableSchema,
        Type.Any({
          description:
            'Notes that the default subscription status should be applied to a contact because the contact has not noted their preference for subscribing to a topic.',
        }),
      ]),
    ),
  },
  { ref: 'TopicFilter', description: 'Used for filtering by a specific topic preference.' },
)

export type TopicFilter = Static<typeof TopicFilterSchema>

export const CustomVerificationEmailTemplateMetadataSchema = Type.Object(
  {
    TemplateName: Type.Optional(
      Type.Intersect([
        EmailTemplateNameSchema,
        Type.Any({ description: 'The name of the custom verification email template.' }),
      ]),
    ),
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description: 'The email address that the custom verification email is sent from.',
        }),
      ]),
    ),
    TemplateSubject: Type.Optional(
      Type.Intersect([
        EmailTemplateSubjectSchema,
        Type.Any({ description: 'The subject line of the custom verification email.' }),
      ]),
    ),
    SuccessRedirectionURL: Type.Optional(
      Type.Intersect([
        SuccessRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
        }),
      ]),
    ),
    FailureRedirectionURL: Type.Optional(
      Type.Intersect([
        FailureRedirectionURLSchema,
        Type.Any({
          description:
            'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomVerificationEmailTemplateMetadata',
    description: 'Contains information about a custom verification email template.',
  },
)

export type CustomVerificationEmailTemplateMetadata = Static<
  typeof CustomVerificationEmailTemplateMetadataSchema
>

export const CustomVerificationEmailTemplatesListSchema = Type.Array(
  CustomVerificationEmailTemplateMetadataSchema,
  {
    ref: 'CustomVerificationEmailTemplatesList',
    description: 'A list of the custom verification email templates that exist in your account.',
  },
)

export type CustomVerificationEmailTemplatesList = Static<
  typeof CustomVerificationEmailTemplatesListSchema
>

export const ListCustomVerificationEmailTemplatesResponseSchema = Type.Object(
  {
    CustomVerificationEmailTemplates: Type.Optional(
      Type.Intersect([
        CustomVerificationEmailTemplatesListSchema,
        Type.Any({
          description:
            'A list of the custom verification email templates that exist in your account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token indicating that there are additional custom verification email templates available to be listed. Pass this token to a subsequent call to <code>ListCustomVerificationEmailTemplates</code> to retrieve the next 50 custom verification email templates.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListCustomVerificationEmailTemplatesResponse',
    description: 'The following elements are returned by the service.',
  },
)

export type ListCustomVerificationEmailTemplatesResponse = Static<
  typeof ListCustomVerificationEmailTemplatesResponseSchema
>

export const ListOfDedicatedIpPoolsSchema = Type.Array(PoolNameSchema, {
  ref: 'ListOfDedicatedIpPools',
  description:
    'A list of dedicated IP pools that are associated with your Amazon Web Services account.',
})

export type ListOfDedicatedIpPools = Static<typeof ListOfDedicatedIpPoolsSchema>

export const ListDedicatedIpPoolsResponseSchema = Type.Object(
  {
    DedicatedIpPools: Type.Optional(
      Type.Intersect([
        ListOfDedicatedIpPoolsSchema,
        Type.Any({
          description:
            'A list of all of the dedicated IP pools that are associated with your Amazon Web Services account in the current Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional IP pools to list. To view additional IP pools, issue another request to <code>ListDedicatedIpPools</code>, passing this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'ListDedicatedIpPoolsResponse', description: 'A list of dedicated IP pools.' },
)

export type ListDedicatedIpPoolsResponse = Static<typeof ListDedicatedIpPoolsResponseSchema>

export const DeliverabilityTestReportsSchema = Type.Array(DeliverabilityTestReportSchema, {
  ref: 'DeliverabilityTestReports',
})

export type DeliverabilityTestReports = Static<typeof DeliverabilityTestReportsSchema>

export const ListDeliverabilityTestReportsResponseSchema = Type.Object(
  {
    DeliverabilityTestReports: Type.Intersect([
      DeliverabilityTestReportsSchema,
      Type.Any({
        description:
          "An object that contains a lists of predictive inbox placement tests that you've performed.",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional predictive inbox placement tests to list. To view additional predictive inbox placement tests, issue another request to <code>ListDeliverabilityTestReports</code>, and pass this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeliverabilityTestReportsResponse',
    description:
      'A list of the predictive inbox placement test reports that are available for your account, regardless of whether or not those tests are complete.',
  },
)

export type ListDeliverabilityTestReportsResponse = Static<
  typeof ListDeliverabilityTestReportsResponseSchema
>

export const DomainDeliverabilityCampaignListSchema = Type.Array(
  DomainDeliverabilityCampaignSchema,
  { ref: 'DomainDeliverabilityCampaignList', description: '<p/>' },
)

export type DomainDeliverabilityCampaignList = Static<typeof DomainDeliverabilityCampaignListSchema>

export const ListDomainDeliverabilityCampaignsResponseSchema = Type.Object(
  {
    DomainDeliverabilityCampaigns: Type.Intersect([
      DomainDeliverabilityCampaignListSchema,
      Type.Any({
        description:
          'An array of responses, one for each campaign that used the domain to send email during the specified time range.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that’s returned from a previous call to the <code>ListDomainDeliverabilityCampaigns</code> operation. This token indicates the position of the campaign in the list of campaigns.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDomainDeliverabilityCampaignsResponse',
    description:
      'An array of objects that provide deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain.',
  },
)

export type ListDomainDeliverabilityCampaignsResponse = Static<
  typeof ListDomainDeliverabilityCampaignsResponseSchema
>

export const IdentityInfoSchema = Type.Object(
  {
    IdentityType: Type.Optional(
      Type.Intersect([
        IdentityTypeSchema,
        Type.Any({
          description:
            'The email identity type. Note: the <code>MANAGED_DOMAIN</code> type is not supported for email identity types.',
        }),
      ]),
    ),
    IdentityName: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The address or domain of the identity.' }),
      ]),
    ),
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>Indicates whether or not you can send email from the identity.</p> <p>An <i>identity</i> is an email address or domain that you send email from. Before you can send email from an identity, you have to demostrate that you own the identity, and that you authorize Amazon SES to send email from that identity.</p>',
        }),
      ]),
    ),
    VerificationStatus: Type.Optional(
      Type.Intersect([
        VerificationStatusSchema,
        Type.Any({
          description:
            "<p>The verification status of the identity. The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet been able to verify the identity.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the verification status of the identity.</p> </li> <li> <p> <code>NOT_STARTED</code> – The verification process hasn't been initiated for the identity.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'IdentityInfo', description: 'Information about an email identity.' },
)

export type IdentityInfo = Static<typeof IdentityInfoSchema>

export const IdentityInfoListSchema = Type.Array(IdentityInfoSchema, { ref: 'IdentityInfoList' })

export type IdentityInfoList = Static<typeof IdentityInfoListSchema>

export const ListEmailIdentitiesResponseSchema = Type.Object(
  {
    EmailIdentities: Type.Optional(
      Type.Intersect([
        IdentityInfoListSchema,
        Type.Any({
          description:
            'An array that includes all of the email identities associated with your Amazon Web Services account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional configuration sets to list. To view additional configuration sets, issue another request to <code>ListEmailIdentities</code>, and pass this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListEmailIdentitiesResponse',
    description:
      "A list of all of the identities that you've attempted to verify, regardless of whether or not those identities were successfully verified.",
  },
)

export type ListEmailIdentitiesResponse = Static<typeof ListEmailIdentitiesResponseSchema>

export const EmailTemplateMetadataSchema = Type.Object(
  {
    TemplateName: Type.Optional(
      Type.Intersect([
        EmailTemplateNameSchema,
        Type.Any({ description: 'The name of the template.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time and date the template was created.' }),
      ]),
    ),
  },
  { ref: 'EmailTemplateMetadata', description: 'Contains information about an email template.' },
)

export type EmailTemplateMetadata = Static<typeof EmailTemplateMetadataSchema>

export const EmailTemplateMetadataListSchema = Type.Array(EmailTemplateMetadataSchema, {
  ref: 'EmailTemplateMetadataList',
  description: 'A list of the EmailTemplateMetadata object.',
})

export type EmailTemplateMetadataList = Static<typeof EmailTemplateMetadataListSchema>

export const ListEmailTemplatesResponseSchema = Type.Object(
  {
    TemplatesMetadata: Type.Optional(
      Type.Intersect([
        EmailTemplateMetadataListSchema,
        Type.Any({
          description:
            'An array the contains the name and creation time stamp for each template in your Amazon SES account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token indicating that there are additional email templates available to be listed. Pass this token to a subsequent <code>ListEmailTemplates</code> call to retrieve the next 10 email templates.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListEmailTemplatesResponse',
    description: 'The following elements are returned by the service.',
  },
)

export type ListEmailTemplatesResponse = Static<typeof ListEmailTemplatesResponseSchema>

export const ImportJobSummarySchema = Type.Object(
  {
    JobId: Type.Optional(JobIdSchema),
    ImportDestination: Type.Optional(ImportDestinationSchema),
    JobStatus: Type.Optional(JobStatusSchema),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the import job was created.' }),
      ]),
    ),
    ProcessedRecordsCount: Type.Optional(
      Type.Intersect([
        ProcessedRecordsCountSchema,
        Type.Any({ description: 'The current number of records processed.' }),
      ]),
    ),
    FailedRecordsCount: Type.Optional(
      Type.Intersect([
        FailedRecordsCountSchema,
        Type.Any({
          description:
            'The number of records that failed processing because of invalid input or other reasons.',
        }),
      ]),
    ),
  },
  { ref: 'ImportJobSummary', description: 'A summary of the import job.' },
)

export type ImportJobSummary = Static<typeof ImportJobSummarySchema>

export const ImportJobSummaryListSchema = Type.Array(ImportJobSummarySchema, {
  ref: 'ImportJobSummaryList',
  description: 'A list of the import job summaries.',
})

export type ImportJobSummaryList = Static<typeof ImportJobSummaryListSchema>

export const ListImportJobsResponseSchema = Type.Object(
  {
    ImportJobs: Type.Optional(
      Type.Intersect([
        ImportJobSummaryListSchema,
        Type.Any({ description: 'A list of the import job summaries.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string token indicating that there might be additional import jobs available to be listed. Copy this token to a subsequent call to <code>ListImportJobs</code> with the same parameters to retrieve the next page of import jobs.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListImportJobsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type ListImportJobsResponse = Static<typeof ListImportJobsResponseSchema>

export const RecommendationTypeSchema = Type.Union(
  [Type.Literal('DKIM'), Type.Literal('DMARC'), Type.Literal('SPF'), Type.Literal('BIMI')],
  { ref: 'RecommendationType' },
)

export type RecommendationType = Static<typeof RecommendationTypeSchema>

export const RecommendationDescriptionSchema = Type.String({ ref: 'RecommendationDescription' })

export type RecommendationDescription = Static<typeof RecommendationDescriptionSchema>

export const RecommendationStatusSchema = Type.Union(
  [Type.Literal('OPEN'), Type.Literal('FIXED')],
  { ref: 'RecommendationStatus' },
)

export type RecommendationStatus = Static<typeof RecommendationStatusSchema>

export const RecommendationImpactSchema = Type.Union([Type.Literal('LOW'), Type.Literal('HIGH')], {
  ref: 'RecommendationImpact',
})

export type RecommendationImpact = Static<typeof RecommendationImpactSchema>

export const RecommendationSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RecommendationTypeSchema,
        Type.Any({
          description:
            'The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RecommendationDescriptionSchema,
        Type.Any({
          description:
            'The recommendation description / disambiguator - e.g. <code>DKIM1</code> and <code>DKIM2</code> are different recommendations about your DKIM setup.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RecommendationStatusSchema,
        Type.Any({
          description:
            'The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The first time this issue was encountered and the recommendation was generated.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the recommendation was updated.' }),
      ]),
    ),
    Impact: Type.Optional(
      Type.Intersect([
        RecommendationImpactSchema,
        Type.Any({
          description:
            'The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Recommendation', description: 'A recommendation generated for your account.' },
)

export type Recommendation = Static<typeof RecommendationSchema>

export const RecommendationsListSchema = Type.Array(RecommendationSchema, {
  ref: 'RecommendationsList',
})

export type RecommendationsList = Static<typeof RecommendationsListSchema>

export const ListRecommendationsResponseSchema = Type.Object(
  {
    Recommendations: Type.Optional(
      Type.Intersect([
        RecommendationsListSchema,
        Type.Any({ description: 'The recommendations applicable to your account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string token indicating that there might be additional recommendations available to be listed. Use the token provided in the <code>ListRecommendationsResponse</code> to use in the subsequent call to <code>ListRecommendations</code> with the same parameters to retrieve the next page of recommendations.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRecommendationsResponse',
    description:
      'Contains the response to your request to retrieve the list of recommendations for your account.',
  },
)

export type ListRecommendationsResponse = Static<typeof ListRecommendationsResponseSchema>

export const ListRecommendationFilterValueSchema = Type.String({
  ref: 'ListRecommendationFilterValue',
  minLength: 1,
  maxLength: 512,
})

export type ListRecommendationFilterValue = Static<typeof ListRecommendationFilterValueSchema>

export const SuppressedDestinationSummarySchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description: "The email address that's on the suppression list for your account.",
      }),
    ]),
    Reason: Type.Intersect([
      SuppressionListReasonSchema,
      Type.Any({
        description:
          'The reason that the address was added to the suppression list for your account.',
      }),
    ]),
    LastUpdateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time when the suppressed destination was last updated, shown in Unix time format.',
      }),
    ]),
  },
  {
    ref: 'SuppressedDestinationSummary',
    description: 'A summary that describes the suppressed email address.',
  },
)

export type SuppressedDestinationSummary = Static<typeof SuppressedDestinationSummarySchema>

export const SuppressedDestinationSummariesSchema = Type.Array(SuppressedDestinationSummarySchema, {
  ref: 'SuppressedDestinationSummaries',
})

export type SuppressedDestinationSummaries = Static<typeof SuppressedDestinationSummariesSchema>

export const ListSuppressedDestinationsResponseSchema = Type.Object(
  {
    SuppressedDestinationSummaries: Type.Optional(
      Type.Intersect([
        SuppressedDestinationSummariesSchema,
        Type.Any({
          description:
            'A list of summaries, each containing a summary for a suppressed email destination.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there are additional email addresses on the suppression list for your account. To view additional suppressed addresses, issue another request to <code>ListSuppressedDestinations</code>, and pass this token in the <code>NextToken</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSuppressedDestinationsResponse',
    description: 'A list of suppressed email addresses.',
  },
)

export type ListSuppressedDestinationsResponse = Static<
  typeof ListSuppressedDestinationsResponseSchema
>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'An array that lists all the tags that are associated with the resource. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>)',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutAccountDedicatedIpWarmupAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutAccountDedicatedIpWarmupAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutAccountDedicatedIpWarmupAttributesResponse = Static<
  typeof PutAccountDedicatedIpWarmupAttributesResponseSchema
>

export const PutAccountDetailsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutAccountDetailsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutAccountDetailsResponse = Static<typeof PutAccountDetailsResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const PutAccountSendingAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutAccountSendingAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutAccountSendingAttributesResponse = Static<
  typeof PutAccountSendingAttributesResponseSchema
>

export const PutAccountSuppressionAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutAccountSuppressionAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutAccountSuppressionAttributesResponse = Static<
  typeof PutAccountSuppressionAttributesResponseSchema
>

export const PutAccountVdmAttributesResponseSchema = Type.Object(
  {},
  { ref: 'PutAccountVdmAttributesResponse' },
)

export type PutAccountVdmAttributesResponse = Static<typeof PutAccountVdmAttributesResponseSchema>

export const PutConfigurationSetDeliveryOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetDeliveryOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetDeliveryOptionsResponse = Static<
  typeof PutConfigurationSetDeliveryOptionsResponseSchema
>

export const PutConfigurationSetReputationOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetReputationOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetReputationOptionsResponse = Static<
  typeof PutConfigurationSetReputationOptionsResponseSchema
>

export const PutConfigurationSetSendingOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetSendingOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetSendingOptionsResponse = Static<
  typeof PutConfigurationSetSendingOptionsResponseSchema
>

export const PutConfigurationSetSuppressionOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetSuppressionOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetSuppressionOptionsResponse = Static<
  typeof PutConfigurationSetSuppressionOptionsResponseSchema
>

export const PutConfigurationSetTrackingOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetTrackingOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetTrackingOptionsResponse = Static<
  typeof PutConfigurationSetTrackingOptionsResponseSchema
>

export const PutConfigurationSetVdmOptionsResponseSchema = Type.Object(
  {},
  {
    ref: 'PutConfigurationSetVdmOptionsResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutConfigurationSetVdmOptionsResponse = Static<
  typeof PutConfigurationSetVdmOptionsResponseSchema
>

export const PutDedicatedIpInPoolResponseSchema = Type.Object(
  {},
  {
    ref: 'PutDedicatedIpInPoolResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutDedicatedIpInPoolResponse = Static<typeof PutDedicatedIpInPoolResponseSchema>

export const PutDedicatedIpPoolScalingAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutDedicatedIpPoolScalingAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
    examples: [{}],
  },
)

export type PutDedicatedIpPoolScalingAttributesResponse = Static<
  typeof PutDedicatedIpPoolScalingAttributesResponseSchema
>

export const PutDedicatedIpWarmupAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutDedicatedIpWarmupAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutDedicatedIpWarmupAttributesResponse = Static<
  typeof PutDedicatedIpWarmupAttributesResponseSchema
>

export const PutDeliverabilityDashboardOptionResponseSchema = Type.Object(
  {},
  {
    ref: 'PutDeliverabilityDashboardOptionResponse',
    description: 'A response that indicates whether the Deliverability dashboard is enabled.',
  },
)

export type PutDeliverabilityDashboardOptionResponse = Static<
  typeof PutDeliverabilityDashboardOptionResponseSchema
>

export const PutEmailIdentityConfigurationSetAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutEmailIdentityConfigurationSetAttributesResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type PutEmailIdentityConfigurationSetAttributesResponse = Static<
  typeof PutEmailIdentityConfigurationSetAttributesResponseSchema
>

export const PutEmailIdentityDkimAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutEmailIdentityDkimAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutEmailIdentityDkimAttributesResponse = Static<
  typeof PutEmailIdentityDkimAttributesResponseSchema
>

export const PutEmailIdentityDkimSigningAttributesResponseSchema = Type.Object(
  {
    DkimStatus: Type.Optional(
      Type.Intersect([
        DkimStatusSchema,
        Type.Any({
          description:
            "<p>The DKIM authentication status of the identity. Amazon SES determines the authentication status by searching for specific records in the DNS configuration for your domain. If you used <a href=\"https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html\">Easy DKIM</a> to set up DKIM authentication, Amazon SES tries to find three unique CNAME records in the DNS configuration for your domain.</p> <p>If you provided a public key to perform DKIM authentication, Amazon SES tries to find a TXT record that uses the selector that you specified. The value of the TXT record must be a public key that's paired with the private key that you specified in the process of creating the identity.</p> <p>The status can be one of the following:</p> <ul> <li> <p> <code>PENDING</code> – The verification process was initiated, but Amazon SES hasn't yet detected the DKIM records in the DNS configuration for the domain.</p> </li> <li> <p> <code>SUCCESS</code> – The verification process completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The verification process failed. This typically occurs when Amazon SES fails to find the DKIM records in the DNS configuration of the domain.</p> </li> <li> <p> <code>TEMPORARY_FAILURE</code> – A temporary issue is preventing Amazon SES from determining the DKIM authentication status of the domain.</p> </li> <li> <p> <code>NOT_STARTED</code> – The DKIM verification process hasn't been initiated for the domain.</p> </li> </ul>",
        }),
      ]),
    ),
    DkimTokens: Type.Optional(
      Type.Intersect([
        DnsTokenListSchema,
        Type.Any({
          description:
            '<p>If you used <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a> to configure DKIM authentication for the domain, then this object contains a set of unique strings that you use to create a set of CNAME records that you add to the DNS configuration for your domain. When Amazon SES detects these records in the DNS configuration for your domain, the DKIM authentication process is complete.</p> <p>If you configured DKIM authentication for the domain by providing your own public-private key pair, then this object contains the selector that\'s associated with your public key.</p> <p>Regardless of the DKIM authentication method you use, Amazon SES searches for the appropriate records in the DNS configuration of the domain for up to 72 hours.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityDkimSigningAttributesResponse',
    description:
      '<p>If the action is successful, the service sends back an HTTP 200 response.</p> <p>The following data is returned in JSON format by the service.</p>',
  },
)

export type PutEmailIdentityDkimSigningAttributesResponse = Static<
  typeof PutEmailIdentityDkimSigningAttributesResponseSchema
>

export const PutEmailIdentityFeedbackAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutEmailIdentityFeedbackAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutEmailIdentityFeedbackAttributesResponse = Static<
  typeof PutEmailIdentityFeedbackAttributesResponseSchema
>

export const PutEmailIdentityMailFromAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'PutEmailIdentityMailFromAttributesResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutEmailIdentityMailFromAttributesResponse = Static<
  typeof PutEmailIdentityMailFromAttributesResponseSchema
>

export const PutSuppressedDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'PutSuppressedDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type PutSuppressedDestinationResponse = Static<typeof PutSuppressedDestinationResponseSchema>

export const BulkEmailStatusSchema = Type.Union(
  [
    Type.Literal('SUCCESS'),
    Type.Literal('MESSAGE_REJECTED'),
    Type.Literal('MAIL_FROM_DOMAIN_NOT_VERIFIED'),
    Type.Literal('CONFIGURATION_SET_NOT_FOUND'),
    Type.Literal('TEMPLATE_NOT_FOUND'),
    Type.Literal('ACCOUNT_SUSPENDED'),
    Type.Literal('ACCOUNT_THROTTLED'),
    Type.Literal('ACCOUNT_DAILY_QUOTA_EXCEEDED'),
    Type.Literal('INVALID_SENDING_POOL_NAME'),
    Type.Literal('ACCOUNT_SENDING_PAUSED'),
    Type.Literal('CONFIGURATION_SET_SENDING_PAUSED'),
    Type.Literal('INVALID_PARAMETER'),
    Type.Literal('TRANSIENT_FAILURE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'BulkEmailStatus' },
)

export type BulkEmailStatus = Static<typeof BulkEmailStatusSchema>

export const BulkEmailEntryResultSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BulkEmailStatusSchema,
        Type.Any({
          description:
            '<p>The status of a message sent using the <code>SendBulkTemplatedEmail</code> operation.</p> <p>Possible values for this parameter include:</p> <ul> <li> <p>SUCCESS: Amazon SES accepted the message, and will attempt to deliver it to the recipients.</p> </li> <li> <p>MESSAGE_REJECTED: The message was rejected because it contained a virus.</p> </li> <li> <p>MAIL_FROM_DOMAIN_NOT_VERIFIED: The sender\'s email address or domain was not verified.</p> </li> <li> <p>CONFIGURATION_SET_DOES_NOT_EXIST: The configuration set you specified does not exist.</p> </li> <li> <p>TEMPLATE_DOES_NOT_EXIST: The template you specified does not exist.</p> </li> <li> <p>ACCOUNT_SUSPENDED: Your account has been shut down because of issues related to your email sending practices.</p> </li> <li> <p>ACCOUNT_THROTTLED: The number of emails you can send has been reduced because your account has exceeded its allocated sending limit.</p> </li> <li> <p>ACCOUNT_DAILY_QUOTA_EXCEEDED: You have reached or exceeded the maximum number of emails you can send from your account in a 24-hour period.</p> </li> <li> <p>INVALID_SENDING_POOL_NAME: The configuration set you specified refers to an IP pool that does not exist.</p> </li> <li> <p>ACCOUNT_SENDING_PAUSED: Email sending for the Amazon SES account was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateAccountSendingEnabled.html">UpdateAccountSendingEnabled</a> operation.</p> </li> <li> <p>CONFIGURATION_SET_SENDING_PAUSED: Email sending for this configuration set was disabled using the <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_UpdateConfigurationSetSendingEnabled.html">UpdateConfigurationSetSendingEnabled</a> operation.</p> </li> <li> <p>INVALID_PARAMETER_VALUE: One or more of the parameters you specified when calling this operation was invalid. See the error message for additional information.</p> </li> <li> <p>TRANSIENT_FAILURE: Amazon SES was unable to process your request because of a temporary issue.</p> </li> <li> <p>FAILED: Amazon SES was unable to process your request. See the error message for additional information.</p> </li> </ul>',
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'A description of an error that prevented a message being sent using the <code>SendBulkTemplatedEmail</code> operation.',
        }),
      ]),
    ),
    MessageId: Type.Optional(
      Type.Intersect([
        OutboundMessageIdSchema,
        Type.Any({
          description:
            'The unique message identifier returned from the <code>SendBulkTemplatedEmail</code> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'BulkEmailEntryResult',
    description:
      'The result of the <code>SendBulkEmail</code> operation of each specified <code>BulkEmailEntry</code>.',
  },
)

export type BulkEmailEntryResult = Static<typeof BulkEmailEntryResultSchema>

export const BulkEmailEntryResultListSchema = Type.Array(BulkEmailEntryResultSchema, {
  ref: 'BulkEmailEntryResultList',
  description: 'A list of <code>BulkMailEntry</code> objects.',
})

export type BulkEmailEntryResultList = Static<typeof BulkEmailEntryResultListSchema>

export const SendBulkEmailResponseSchema = Type.Object(
  {
    BulkEmailEntryResults: Type.Intersect([
      BulkEmailEntryResultListSchema,
      Type.Any({
        description:
          'One object per intended recipient. Check each response object and retry any messages with a failure status.',
      }),
    ]),
  },
  {
    ref: 'SendBulkEmailResponse',
    description: 'The following data is returned in JSON format by the service.',
  },
)

export type SendBulkEmailResponse = Static<typeof SendBulkEmailResponseSchema>

export const MessageTagNameSchema = Type.String({
  ref: 'MessageTagName',
  description:
    '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export type MessageTagName = Static<typeof MessageTagNameSchema>

export const MessageTagValueSchema = Type.String({
  ref: 'MessageTagValue',
  description:
    '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
})

export type MessageTagValue = Static<typeof MessageTagValueSchema>

export const MessageTagSchema = Type.Object(
  {
    Name: Type.Intersect([
      MessageTagNameSchema,
      Type.Any({
        description:
          '<p>The name of the message tag. The message tag name has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      MessageTagValueSchema,
      Type.Any({
        description:
          '<p>The value of the message tag. The message tag value has to meet the following criteria:</p> <ul> <li> <p>It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-).</p> </li> <li> <p>It can contain no more than 256 characters.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'MessageTag',
    description:
      'Contains the name and value of a tag that you apply to an email. You can use message tags when you publish email sending events. ',
  },
)

export type MessageTag = Static<typeof MessageTagSchema>

export const EmailAddressListSchema = Type.Array(EmailAddressSchema, { ref: 'EmailAddressList' })

export type EmailAddressList = Static<typeof EmailAddressListSchema>

export const DestinationSchema = Type.Object(
  {
    ToAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'An array that contains the email addresses of the "To" recipients for the email.',
        }),
      ]),
    ),
    CcAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'An array that contains the email addresses of the "CC" (carbon copy) recipients for the email.',
        }),
      ]),
    ),
    BccAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'An array that contains the email addresses of the "BCC" (blind carbon copy) recipients for the email.',
        }),
      ]),
    ),
  },
  {
    ref: 'Destination',
    description:
      '<p>An object that describes the recipients for an email.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const MessageTagListSchema = Type.Array(MessageTagSchema, {
  ref: 'MessageTagList',
  description: 'A list of message tags.',
})

export type MessageTagList = Static<typeof MessageTagListSchema>

export const ReplacementTemplateSchema = Type.Object(
  {
    ReplacementTemplateData: Type.Optional(
      Type.Intersect([
        EmailTemplateDataSchema,
        Type.Any({
          description:
            'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplacementTemplate',
    description:
      'An object which contains <code>ReplacementTemplateData</code> to be used for a specific <code>BulkEmailEntry</code>.',
  },
)

export type ReplacementTemplate = Static<typeof ReplacementTemplateSchema>

export const ReplacementEmailContentSchema = Type.Object(
  {
    ReplacementTemplate: Type.Optional(
      Type.Intersect([
        ReplacementTemplateSchema,
        Type.Any({
          description:
            'The <code>ReplacementTemplate</code> associated with <code>ReplacementEmailContent</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplacementEmailContent',
    description:
      'The <code>ReplaceEmailContent</code> object to be used for a specific <code>BulkEmailEntry</code>. The <code>ReplacementTemplate</code> can be specified within this object.',
  },
)

export type ReplacementEmailContent = Static<typeof ReplacementEmailContentSchema>

export const BulkEmailEntrySchema = Type.Object(
  {
    Destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description:
          '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the local part of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the domain part of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
      }),
    ]),
    ReplacementTags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendBulkTemplatedEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        }),
      ]),
    ),
    ReplacementEmailContent: Type.Optional(
      Type.Intersect([
        ReplacementEmailContentSchema,
        Type.Any({
          description:
            'The <code>ReplacementEmailContent</code> associated with a <code>BulkEmailEntry</code>.',
        }),
      ]),
    ),
  },
  { ref: 'BulkEmailEntry' },
)

export type BulkEmailEntry = Static<typeof BulkEmailEntrySchema>

export const SendCustomVerificationEmailResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        OutboundMessageIdSchema,
        Type.Any({
          description:
            'The unique message identifier returned from the <code>SendCustomVerificationEmail</code> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendCustomVerificationEmailResponse',
    description: 'The following element is returned by the service.',
  },
)

export type SendCustomVerificationEmailResponse = Static<
  typeof SendCustomVerificationEmailResponseSchema
>

export const SendEmailResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        OutboundMessageIdSchema,
        Type.Any({
          description:
            "<p>A unique identifier for the message that is generated when the message is accepted.</p> <note> <p>It's possible for Amazon SES to accept a message without sending it. This can happen when the message that you're trying to send has an attachment contains a virus, or when you send a templated email that contains invalid personalization content, for example.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'SendEmailResponse',
    description: 'A unique message ID that you receive when an email is accepted for sending.',
  },
)

export type SendEmailResponse = Static<typeof SendEmailResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const RenderedEmailTemplateSchema = Type.String({
  ref: 'RenderedEmailTemplate',
  description:
    'The complete MIME message rendered by applying the data in the TemplateData parameter to the template specified in the TemplateName parameter.',
})

export type RenderedEmailTemplate = Static<typeof RenderedEmailTemplateSchema>

export const TestRenderEmailTemplateResponseSchema = Type.Object(
  {
    RenderedTemplate: Type.Intersect([
      RenderedEmailTemplateSchema,
      Type.Any({
        description:
          'The complete MIME message rendered by applying the data in the <code>TemplateData</code> parameter to the template specified in the TemplateName parameter.',
      }),
    ]),
  },
  {
    ref: 'TestRenderEmailTemplateResponse',
    description: 'The following element is returned by the service.',
  },
)

export type TestRenderEmailTemplateResponse = Static<typeof TestRenderEmailTemplateResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateConfigurationSetEventDestinationResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateConfigurationSetEventDestinationResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type UpdateConfigurationSetEventDestinationResponse = Static<
  typeof UpdateConfigurationSetEventDestinationResponseSchema
>

export const UpdateContactResponseSchema = Type.Object({}, { ref: 'UpdateContactResponse' })

export type UpdateContactResponse = Static<typeof UpdateContactResponseSchema>

export const UpdateContactListResponseSchema = Type.Object({}, { ref: 'UpdateContactListResponse' })

export type UpdateContactListResponse = Static<typeof UpdateContactListResponseSchema>

export const UpdateCustomVerificationEmailTemplateResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateCustomVerificationEmailTemplateResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type UpdateCustomVerificationEmailTemplateResponse = Static<
  typeof UpdateCustomVerificationEmailTemplateResponseSchema
>

export const UpdateEmailIdentityPolicyResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateEmailIdentityPolicyResponse',
    description:
      'An HTTP 200 response if the request succeeds, or an error message if the request fails.',
  },
)

export type UpdateEmailIdentityPolicyResponse = Static<
  typeof UpdateEmailIdentityPolicyResponseSchema
>

export const UpdateEmailTemplateResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateEmailTemplateResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type UpdateEmailTemplateResponse = Static<typeof UpdateEmailTemplateResponseSchema>

export const BatchGetMetricDataQueriesSchema = Type.Array(BatchGetMetricDataQuerySchema, {
  ref: 'BatchGetMetricDataQueries',
  minItems: 1,
  maxItems: 10,
})

export type BatchGetMetricDataQueries = Static<typeof BatchGetMetricDataQueriesSchema>

export const BatchGetMetricDataRequestSchema = Type.Object(
  {
    Queries: Type.Intersect([
      BatchGetMetricDataQueriesSchema,
      Type.Any({ description: 'A list of queries for metrics to be retrieved.' }),
    ]),
  },
  {
    ref: 'BatchGetMetricDataRequest',
    description: 'Represents a request to retrieve a batch of metric data.',
  },
)

export type BatchGetMetricDataRequest = Static<typeof BatchGetMetricDataRequestSchema>

export const BlacklistItemNamesSchema = Type.Array(BlacklistItemNameSchema, {
  ref: 'BlacklistItemNames',
})

export type BlacklistItemNames = Static<typeof BlacklistItemNamesSchema>

export const BulkEmailContentSchema = Type.Object(
  {
    Template: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({ description: 'The template to use for the bulk email message.' }),
      ]),
    ),
  },
  {
    ref: 'BulkEmailContent',
    description:
      'An object that contains the body of the message. You can specify a template message.',
  },
)

export type BulkEmailContent = Static<typeof BulkEmailContentSchema>

export const BulkEmailEntryListSchema = Type.Array(BulkEmailEntrySchema, {
  ref: 'BulkEmailEntryList',
  description: 'A list of <code>BulkEmailEntry</code> objects.',
})

export type BulkEmailEntryList = Static<typeof BulkEmailEntryListSchema>

export const EventDestinationDefinitionSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>If <code>true</code>, the event destination is enabled. When the event destination is enabled, the specified event types are sent to the destinations in this <code>EventDestinationDefinition</code>.</p> <p>If <code>false</code>, the event destination is disabled. When the event destination is disabled, events aren't sent to the specified destinations.</p>",
        }),
      ]),
    ),
    MatchingEventTypes: Type.Optional(
      Type.Intersect([
        EventTypesSchema,
        Type.Any({
          description:
            'An array that specifies which events the Amazon SES API v2 should send to the destinations in this <code>EventDestinationDefinition</code>.',
        }),
      ]),
    ),
    KinesisFirehoseDestination: Type.Optional(
      Type.Intersect([
        KinesisFirehoseDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon Kinesis Data Firehose destination for email events. You can use Amazon Kinesis Data Firehose to stream data to other services, such as Amazon S3 and Amazon Redshift.',
        }),
      ]),
    ),
    CloudWatchDestination: Type.Optional(
      Type.Intersect([
        CloudWatchDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon CloudWatch destination for email events. You can use Amazon CloudWatch to monitor and gain insights on your email sending metrics.',
        }),
      ]),
    ),
    SnsDestination: Type.Optional(
      Type.Intersect([
        SnsDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon SNS destination for email events. You can use Amazon SNS to send notification when certain email events occur.',
        }),
      ]),
    ),
    PinpointDestination: Type.Optional(
      Type.Intersect([
        PinpointDestinationSchema,
        Type.Any({
          description:
            'An object that defines an Amazon Pinpoint project destination for email events. You can send email event data to a Amazon Pinpoint project to view metrics using the Transactional Messaging dashboards that are built in to Amazon Pinpoint. For more information, see <a href="https://docs.aws.amazon.com/pinpoint/latest/userguide/analytics-transactional-messages.html">Transactional Messaging Charts</a> in the <i>Amazon Pinpoint User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventDestinationDefinition',
    description:
      'An object that defines the event destination. Specifically, it defines which services receive events from emails sent using the configuration set that the event destination is associated with. Also defines the types of events that are sent to the event destination.',
  },
)

export type EventDestinationDefinition = Static<typeof EventDestinationDefinitionSchema>

export const CreateConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    EventDestinationName: Type.Intersect([
      EventDestinationNameSchema,
      Type.Any({
        description: 'A name that identifies the event destination within the configuration set.',
      }),
    ]),
    EventDestination: Type.Intersect([
      EventDestinationDefinitionSchema,
      Type.Any({ description: 'An object that defines the event destination.' }),
    ]),
  },
  {
    ref: 'CreateConfigurationSetEventDestinationRequest',
    description: 'A request to add an event destination to a configuration set.',
  },
)

export type CreateConfigurationSetEventDestinationRequest = Static<
  typeof CreateConfigurationSetEventDestinationRequestSchema
>

export const CreateConfigurationSetRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Intersect([
      ConfigurationSetNameSchema,
      Type.Any({
        description:
          'The name of the configuration set. The name can contain up to 64 alphanumeric characters, including letters, numbers, hyphens (-) and underscores (_) only.',
      }),
    ]),
    TrackingOptions: Type.Optional(
      Type.Intersect([
        TrackingOptionsSchema,
        Type.Any({
          description:
            'An object that defines the open and click tracking options for emails that you send using the configuration set.',
        }),
      ]),
    ),
    DeliveryOptions: Type.Optional(
      Type.Intersect([
        DeliveryOptionsSchema,
        Type.Any({
          description:
            'An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.',
        }),
      ]),
    ),
    ReputationOptions: Type.Optional(
      Type.Intersect([
        ReputationOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.',
        }),
      ]),
    ),
    SendingOptions: Type.Optional(
      Type.Intersect([
        SendingOptionsSchema,
        Type.Any({
          description:
            'An object that defines whether or not Amazon SES can send email that you send using the configuration set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) to associate with the configuration set.',
        }),
      ]),
    ),
    SuppressionOptions: Type.Optional(SuppressionOptionsSchema),
    VdmOptions: Type.Optional(
      Type.Intersect([
        VdmOptionsSchema,
        Type.Any({
          description:
            'An object that defines the VDM options for emails that you send using the configuration set.',
        }),
      ]),
    ),
  },
  { ref: 'CreateConfigurationSetRequest', description: 'A request to create a configuration set.' },
)

export type CreateConfigurationSetRequest = Static<typeof CreateConfigurationSetRequestSchema>

export const CreateContactListRequestSchema = Type.Object(
  {
    ContactListName: Type.Intersect([
      ContactListNameSchema,
      Type.Any({ description: 'The name of the contact list.' }),
    ]),
    Topics: Type.Optional(
      Type.Intersect([
        TopicsSchema,
        Type.Any({
          description:
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of what the contact list is about.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with a contact list.' }),
      ]),
    ),
  },
  { ref: 'CreateContactListRequest' },
)

export type CreateContactListRequest = Static<typeof CreateContactListRequestSchema>

export const CreateContactRequestSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({ description: "The contact's email address." }),
    ]),
    TopicPreferences: Type.Optional(
      Type.Intersect([
        TopicPreferenceListSchema,
        Type.Any({
          description: "The contact's preferences for being opted-in to or opted-out of topics.",
        }),
      ]),
    ),
    UnsubscribeAll: Type.Optional(
      Type.Intersect([
        UnsubscribeAllSchema,
        Type.Any({
          description:
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        }),
      ]),
    ),
    AttributesData: Type.Optional(
      Type.Intersect([
        AttributesDataSchema,
        Type.Any({ description: 'The attribute data attached to a contact.' }),
      ]),
    ),
  },
  { ref: 'CreateContactRequest' },
)

export type CreateContactRequest = Static<typeof CreateContactRequestSchema>

export const CreateCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      EmailTemplateNameSchema,
      Type.Any({ description: 'The name of the custom verification email template.' }),
    ]),
    FromEmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description: 'The email address that the custom verification email is sent from.',
      }),
    ]),
    TemplateSubject: Type.Intersect([
      EmailTemplateSubjectSchema,
      Type.Any({ description: 'The subject line of the custom verification email.' }),
    ]),
    TemplateContent: Type.Intersect([
      TemplateContentSchema,
      Type.Any({
        description:
          'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
      }),
    ]),
    SuccessRedirectionURL: Type.Intersect([
      SuccessRedirectionURLSchema,
      Type.Any({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      }),
    ]),
    FailureRedirectionURL: Type.Intersect([
      FailureRedirectionURLSchema,
      Type.Any({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      }),
    ]),
  },
  {
    ref: 'CreateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to create a custom verification email template.',
  },
)

export type CreateCustomVerificationEmailTemplateRequest = Static<
  typeof CreateCustomVerificationEmailTemplateRequestSchema
>

export const CreateDedicatedIpPoolRequestSchema = Type.Object(
  {
    PoolName: Type.Intersect([
      PoolNameSchema,
      Type.Any({ description: 'The name of the dedicated IP pool.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An object that defines the tags (keys and values) that you want to associate with the pool.',
        }),
      ]),
    ),
    ScalingMode: Type.Optional(
      Type.Intersect([ScalingModeSchema, Type.Any({ description: 'The type of scaling mode.' })]),
    ),
  },
  {
    ref: 'CreateDedicatedIpPoolRequest',
    description: 'A request to create a new dedicated IP pool.',
  },
)

export type CreateDedicatedIpPoolRequest = Static<typeof CreateDedicatedIpPoolRequestSchema>

export const EmailContentSchema = Type.Object(
  {
    Simple: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The simple email message. The message consists of a subject and a message body.',
        }),
      ]),
    ),
    Raw: Type.Optional(
      Type.Intersect([
        RawMessageSchema,
        Type.Any({
          description:
            '<p>The raw email message. The message has to meet the following criteria:</p> <ul> <li> <p>The message has to contain a header and a body, separated by one blank line.</p> </li> <li> <p>All of the required header fields must be present in the message.</p> </li> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>If you include attachments, they must be in a file format that the Amazon SES API v2 supports. </p> </li> <li> <p>The entire message must be Base64 encoded.</p> </li> <li> <p>If any of the MIME parts in your message contain content that is outside of the 7-bit ASCII character range, you should encode that content to ensure that recipients\' email clients render the message properly.</p> </li> <li> <p>The length of any single line of text in the message can\'t exceed 1,000 characters. This restriction is defined in <a href="https://tools.ietf.org/html/rfc5321">RFC 5321</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    Template: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({ description: 'The template to use for the email message.' }),
      ]),
    ),
  },
  {
    ref: 'EmailContent',
    description:
      'An object that defines the entire content of the email, including the message headers and the body content. You can create a simple email message, in which you specify the subject and the text and HTML versions of the message body. You can also create raw messages, in which you specify a complete MIME-formatted message. Raw messages can include attachments and custom headers.',
  },
)

export type EmailContent = Static<typeof EmailContentSchema>

export const CreateDeliverabilityTestReportRequestSchema = Type.Object(
  {
    ReportName: Type.Optional(
      Type.Intersect([
        ReportNameSchema,
        Type.Any({
          description:
            'A unique name that helps you to identify the predictive inbox placement test when you retrieve the results.',
        }),
      ]),
    ),
    FromEmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description:
          'The email address that the predictive inbox placement test email was sent from.',
      }),
    ]),
    Content: Type.Intersect([
      EmailContentSchema,
      Type.Any({
        description:
          'The HTML body of the message that you sent when you performed the predictive inbox placement test.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) that you want to associate with the predictive inbox placement test.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeliverabilityTestReportRequest',
    description:
      'A request to perform a predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. We send that message to special email addresses spread across several major email providers around the world. The test takes about 24 hours to complete. When the test is complete, you can use the <code>GetDeliverabilityTestReport</code> operation to view the results of the test.',
  },
)

export type CreateDeliverabilityTestReportRequest = Static<
  typeof CreateDeliverabilityTestReportRequestSchema
>

export const PolicyNameSchema = Type.String({
  ref: 'PolicyName',
  minLength: 1,
  maxLength: 64,
  description:
    '<p>The name of the policy.</p> <p>The policy name cannot exceed 64 characters and can only include alphanumeric characters, dashes, and underscores.</p>',
})

export type PolicyName = Static<typeof PolicyNameSchema>

export const CreateEmailIdentityPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p>For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
      }),
    ]),
  },
  {
    ref: 'CreateEmailIdentityPolicyRequest',
    description:
      'Represents a request to create a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateEmailIdentityPolicyRequest = Static<typeof CreateEmailIdentityPolicyRequestSchema>

export const DkimSigningAttributesSchema = Type.Object(
  {
    DomainSigningSelector: Type.Optional(
      Type.Intersect([
        SelectorSchema,
        Type.Any({
          description:
            "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
        }),
      ]),
    ),
    DomainSigningPrivateKey: Type.Optional(
      Type.Intersect([
        PrivateKeySchema,
        Type.Any({
          description:
            "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
        }),
      ]),
    ),
    NextSigningKeyLength: Type.Optional(
      Type.Intersect([
        DkimSigningKeyLengthSchema,
        Type.Any({
          description:
            '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
        }),
      ]),
    ),
  },
  {
    ref: 'DkimSigningAttributes',
    description:
      'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
  },
)

export type DkimSigningAttributes = Static<typeof DkimSigningAttributesSchema>

export const CreateEmailIdentityRequestSchema = Type.Object(
  {
    EmailIdentity: Type.Intersect([
      IdentitySchema,
      Type.Any({ description: 'The email address or domain to verify.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of objects that define the tags (keys and values) to associate with the email identity.',
        }),
      ]),
    ),
    DkimSigningAttributes: Type.Optional(
      Type.Intersect([
        DkimSigningAttributesSchema,
        Type.Any({
          description:
            '<p>If your request includes this object, Amazon SES configures the identity to use Bring Your Own DKIM (BYODKIM) for DKIM authentication purposes, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> <p>You can only specify this object if the email identity is a domain, as opposed to an address.</p>',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description:
            'The configuration set to use by default when sending from this identity. Note that any configuration set defined in the email sending request takes precedence. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateEmailIdentityRequest',
    description:
      'A request to begin the verification process for an email identity (an email address or domain).',
  },
)

export type CreateEmailIdentityRequest = Static<typeof CreateEmailIdentityRequestSchema>

export const CreateEmailTemplateRequestSchema = Type.Object(
  {
    TemplateName: Type.Intersect([
      EmailTemplateNameSchema,
      Type.Any({ description: 'The name of the template.' }),
    ]),
    TemplateContent: Type.Intersect([
      EmailTemplateContentSchema,
      Type.Any({
        description:
          'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
      }),
    ]),
  },
  {
    ref: 'CreateEmailTemplateRequest',
    description:
      'Represents a request to create an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type CreateEmailTemplateRequest = Static<typeof CreateEmailTemplateRequestSchema>

export const CreateImportJobRequestSchema = Type.Object(
  {
    ImportDestination: Type.Intersect([
      ImportDestinationSchema,
      Type.Any({ description: 'The destination for the import job.' }),
    ]),
    ImportDataSource: Type.Intersect([
      ImportDataSourceSchema,
      Type.Any({ description: 'The data source for the import job.' }),
    ]),
  },
  {
    ref: 'CreateImportJobRequest',
    description:
      'Represents a request to create an import job from a data source for a data destination.',
  },
)

export type CreateImportJobRequest = Static<typeof CreateImportJobRequestSchema>

export const DeleteConfigurationSetEventDestinationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteConfigurationSetEventDestinationRequest',
    description: 'A request to delete an event destination from a configuration set.',
  },
)

export type DeleteConfigurationSetEventDestinationRequest = Static<
  typeof DeleteConfigurationSetEventDestinationRequestSchema
>

export const DeleteConfigurationSetRequestSchema = Type.Object(
  {},
  { ref: 'DeleteConfigurationSetRequest', description: 'A request to delete a configuration set.' },
)

export type DeleteConfigurationSetRequest = Static<typeof DeleteConfigurationSetRequestSchema>

export const DeleteContactListRequestSchema = Type.Object({}, { ref: 'DeleteContactListRequest' })

export type DeleteContactListRequest = Static<typeof DeleteContactListRequestSchema>

export const DeleteContactRequestSchema = Type.Object({}, { ref: 'DeleteContactRequest' })

export type DeleteContactRequest = Static<typeof DeleteContactRequestSchema>

export const DeleteCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to delete an existing custom verification email template.',
  },
)

export type DeleteCustomVerificationEmailTemplateRequest = Static<
  typeof DeleteCustomVerificationEmailTemplateRequestSchema
>

export const DeleteDedicatedIpPoolRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDedicatedIpPoolRequest', description: 'A request to delete a dedicated IP pool.' },
)

export type DeleteDedicatedIpPoolRequest = Static<typeof DeleteDedicatedIpPoolRequestSchema>

export const DeleteEmailIdentityPolicyRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailIdentityPolicyRequest',
    description:
      'Represents a request to delete a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteEmailIdentityPolicyRequest = Static<typeof DeleteEmailIdentityPolicyRequestSchema>

export const DeleteEmailIdentityRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailIdentityRequest',
    description:
      'A request to delete an existing email identity. When you delete an identity, you lose the ability to send email from that identity. You can restore your ability to send email by completing the verification process for the identity again.',
  },
)

export type DeleteEmailIdentityRequest = Static<typeof DeleteEmailIdentityRequestSchema>

export const DeleteEmailTemplateRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteEmailTemplateRequest',
    description:
      'Represents a request to delete an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type DeleteEmailTemplateRequest = Static<typeof DeleteEmailTemplateRequestSchema>

export const DeleteSuppressedDestinationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteSuppressedDestinationRequest',
    description: 'A request to remove an email address from the suppression list for your account.',
  },
)

export type DeleteSuppressedDestinationRequest = Static<
  typeof DeleteSuppressedDestinationRequestSchema
>

export const EnabledWrapperSchema = Type.Boolean({ ref: 'EnabledWrapper' })

export type EnabledWrapper = Static<typeof EnabledWrapperSchema>

export const GetAccountRequestSchema = Type.Object(
  {},
  {
    ref: 'GetAccountRequest',
    description:
      'A request to obtain information about the email-sending capabilities of your Amazon SES account.',
  },
)

export type GetAccountRequest = Static<typeof GetAccountRequestSchema>

export const GetBlacklistReportsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetBlacklistReportsRequest',
    description:
      'A request to retrieve a list of the blacklists that your dedicated IP addresses appear on.',
  },
)

export type GetBlacklistReportsRequest = Static<typeof GetBlacklistReportsRequestSchema>

export const GetConfigurationSetEventDestinationsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetConfigurationSetEventDestinationsRequest',
    description:
      'A request to obtain information about the event destinations for a configuration set.',
  },
)

export type GetConfigurationSetEventDestinationsRequest = Static<
  typeof GetConfigurationSetEventDestinationsRequestSchema
>

export const GetConfigurationSetRequestSchema = Type.Object(
  {},
  {
    ref: 'GetConfigurationSetRequest',
    description: 'A request to obtain information about a configuration set.',
  },
)

export type GetConfigurationSetRequest = Static<typeof GetConfigurationSetRequestSchema>

export const GetContactListRequestSchema = Type.Object({}, { ref: 'GetContactListRequest' })

export type GetContactListRequest = Static<typeof GetContactListRequestSchema>

export const GetContactRequestSchema = Type.Object({}, { ref: 'GetContactRequest' })

export type GetContactRequest = Static<typeof GetContactRequestSchema>

export const GetCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {},
  {
    ref: 'GetCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to retrieve an existing custom verification email template.',
  },
)

export type GetCustomVerificationEmailTemplateRequest = Static<
  typeof GetCustomVerificationEmailTemplateRequestSchema
>

export const GetDedicatedIpPoolRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDedicatedIpPoolRequest',
    description: 'A request to obtain more information about a dedicated IP pool.',
  },
)

export type GetDedicatedIpPoolRequest = Static<typeof GetDedicatedIpPoolRequestSchema>

export const GetDedicatedIpRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDedicatedIpRequest',
    description: 'A request to obtain more information about a dedicated IP address.',
  },
)

export type GetDedicatedIpRequest = Static<typeof GetDedicatedIpRequestSchema>

export const MaxItemsSchema = Type.Integer({ ref: 'MaxItems' })

export type MaxItems = Static<typeof MaxItemsSchema>

export const GetDedicatedIpsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDedicatedIpsRequest',
    description: 'A request to obtain more information about dedicated IP pools.',
  },
)

export type GetDedicatedIpsRequest = Static<typeof GetDedicatedIpsRequestSchema>

export const GetDeliverabilityDashboardOptionsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDeliverabilityDashboardOptionsRequest',
    description:
      '<p>Retrieve information about the status of the Deliverability dashboard for your Amazon Web Services account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for your domains. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  },
)

export type GetDeliverabilityDashboardOptionsRequest = Static<
  typeof GetDeliverabilityDashboardOptionsRequestSchema
>

export const GetDeliverabilityTestReportRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDeliverabilityTestReportRequest',
    description: 'A request to retrieve the results of a predictive inbox placement test.',
  },
)

export type GetDeliverabilityTestReportRequest = Static<
  typeof GetDeliverabilityTestReportRequestSchema
>

export const GetDomainDeliverabilityCampaignRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDomainDeliverabilityCampaignRequest',
    description:
      'Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (<code>PutDeliverabilityDashboardOption</code> operation).',
  },
)

export type GetDomainDeliverabilityCampaignRequest = Static<
  typeof GetDomainDeliverabilityCampaignRequestSchema
>

export const GetDomainStatisticsReportRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDomainStatisticsReportRequest',
    description: 'A request to obtain deliverability metrics for a domain.',
  },
)

export type GetDomainStatisticsReportRequest = Static<typeof GetDomainStatisticsReportRequestSchema>

export const GetEmailIdentityPoliciesRequestSchema = Type.Object(
  {},
  {
    ref: 'GetEmailIdentityPoliciesRequest',
    description: 'A request to return the policies of an email identity.',
  },
)

export type GetEmailIdentityPoliciesRequest = Static<typeof GetEmailIdentityPoliciesRequestSchema>

export const GetEmailIdentityRequestSchema = Type.Object(
  {},
  {
    ref: 'GetEmailIdentityRequest',
    description: 'A request to return details about an email identity.',
  },
)

export type GetEmailIdentityRequest = Static<typeof GetEmailIdentityRequestSchema>

export const GetEmailTemplateRequestSchema = Type.Object(
  {},
  {
    ref: 'GetEmailTemplateRequest',
    description:
      'Represents a request to display the template object (which includes the subject line, HTML part and text part) for the template you specify.',
  },
)

export type GetEmailTemplateRequest = Static<typeof GetEmailTemplateRequestSchema>

export const GetImportJobRequestSchema = Type.Object(
  {},
  {
    ref: 'GetImportJobRequest',
    description:
      'Represents a request for information about an import job using the import job ID.',
  },
)

export type GetImportJobRequest = Static<typeof GetImportJobRequestSchema>

export const GetSuppressedDestinationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetSuppressedDestinationRequest',
    description:
      "A request to retrieve information about an email address that's on the suppression list for your account.",
  },
)

export type GetSuppressedDestinationRequest = Static<typeof GetSuppressedDestinationRequestSchema>

export const ImportDestinationTypeSchema = Type.Union(
  [Type.Literal('SUPPRESSION_LIST'), Type.Literal('CONTACT_LIST')],
  {
    ref: 'ImportDestinationType',
    description:
      'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
  },
)

export type ImportDestinationType = Static<typeof ImportDestinationTypeSchema>

export const ListConfigurationSetsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListConfigurationSetsRequest',
    description:
      'A request to obtain a list of configuration sets for your Amazon SES account in the current Amazon Web Services Region.',
  },
)

export type ListConfigurationSetsRequest = Static<typeof ListConfigurationSetsRequestSchema>

export const ListContactListsRequestSchema = Type.Object({}, { ref: 'ListContactListsRequest' })

export type ListContactListsRequest = Static<typeof ListContactListsRequestSchema>

export const ListContactsFilterSchema = Type.Object(
  {
    FilteredStatus: Type.Optional(
      Type.Intersect([
        SubscriptionStatusSchema,
        Type.Any({
          description:
            'The status by which you are filtering: <code>OPT_IN</code> or <code>OPT_OUT</code>.',
        }),
      ]),
    ),
    TopicFilter: Type.Optional(
      Type.Intersect([
        TopicFilterSchema,
        Type.Any({ description: 'Used for filtering by a specific topic preference.' }),
      ]),
    ),
  },
  { ref: 'ListContactsFilter', description: 'A filter that can be applied to a list of contacts.' },
)

export type ListContactsFilter = Static<typeof ListContactsFilterSchema>

export const ListContactsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ListContactsFilterSchema,
        Type.Any({ description: 'A filter that can be applied to a list of contacts.' }),
      ]),
    ),
  },
  { ref: 'ListContactsRequest' },
)

export type ListContactsRequest = Static<typeof ListContactsRequestSchema>

export const ListCustomVerificationEmailTemplatesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListCustomVerificationEmailTemplatesRequest',
    description:
      'Represents a request to list the existing custom verification email templates for your account.',
  },
)

export type ListCustomVerificationEmailTemplatesRequest = Static<
  typeof ListCustomVerificationEmailTemplatesRequestSchema
>

export const ListDedicatedIpPoolsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDedicatedIpPoolsRequest',
    description: 'A request to obtain a list of dedicated IP pools.',
  },
)

export type ListDedicatedIpPoolsRequest = Static<typeof ListDedicatedIpPoolsRequestSchema>

export const ListDeliverabilityTestReportsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDeliverabilityTestReportsRequest',
    description:
      "A request to list all of the predictive inbox placement tests that you've performed.",
  },
)

export type ListDeliverabilityTestReportsRequest = Static<
  typeof ListDeliverabilityTestReportsRequestSchema
>

export const ListDomainDeliverabilityCampaignsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDomainDeliverabilityCampaignsRequest',
    description:
      'Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard.',
  },
)

export type ListDomainDeliverabilityCampaignsRequest = Static<
  typeof ListDomainDeliverabilityCampaignsRequestSchema
>

export const ListEmailIdentitiesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListEmailIdentitiesRequest',
    description:
      "A request to list all of the email identities associated with your Amazon Web Services account. This list includes identities that you've already verified, identities that are unverified, and identities that were verified in the past, but are no longer verified.",
  },
)

export type ListEmailIdentitiesRequest = Static<typeof ListEmailIdentitiesRequestSchema>

export const ListEmailTemplatesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListEmailTemplatesRequest',
    description:
      'Represents a request to list the email templates present in your Amazon SES account in the current Amazon Web Services Region. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type ListEmailTemplatesRequest = Static<typeof ListEmailTemplatesRequestSchema>

export const ListImportJobsRequestSchema = Type.Object(
  {
    ImportDestinationType: Type.Optional(
      Type.Intersect([
        ImportDestinationTypeSchema,
        Type.Any({
          description:
            'The destination of the import job, which can be used to list import jobs that have a certain <code>ImportDestinationType</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListImportJobsRequest',
    description:
      'Represents a request to list all of the import jobs for a data destination within the specified maximum number of import jobs.',
  },
)

export type ListImportJobsRequest = Static<typeof ListImportJobsRequestSchema>

export const ListManagementOptionsSchema = Type.Object(
  {
    ContactListName: Type.Intersect([
      ContactListNameSchema,
      Type.Any({ description: 'The name of the contact list.' }),
    ]),
    TopicName: Type.Optional(
      Type.Intersect([TopicNameSchema, Type.Any({ description: 'The name of the topic.' })]),
    ),
  },
  {
    ref: 'ListManagementOptions',
    description:
      'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
  },
)

export type ListManagementOptions = Static<typeof ListManagementOptionsSchema>

export const ListRecommendationsFilterSchema = Type.Record(
  Type.String(),
  ListRecommendationFilterValueSchema,
  {
    ref: 'ListRecommendationsFilter',
    minProperties: 1,
    maxProperties: 2,
    description:
      'An object that contains mapping between <code>ListRecommendationsFilterKey</code> and <code>ListRecommendationFilterValue</code> to filter by.',
  },
)

export type ListRecommendationsFilter = Static<typeof ListRecommendationsFilterSchema>

export const ListRecommendationsFilterKeySchema = Type.Union(
  [
    Type.Literal('TYPE'),
    Type.Literal('IMPACT'),
    Type.Literal('STATUS'),
    Type.Literal('RESOURCE_ARN'),
  ],
  {
    ref: 'ListRecommendationsFilterKey',
    description:
      '<p>The <code>ListRecommendations</code> filter type. This can be one of the following:</p> <ul> <li> <p> <code>TYPE</code> – The recommendation type, with values like <code>DKIM</code>, <code>SPF</code>, <code>DMARC</code> or <code>BIMI</code>.</p> </li> <li> <p> <code>IMPACT</code> – The recommendation impact, with values like <code>HIGH</code> or <code>LOW</code>.</p> </li> <li> <p> <code>STATUS</code> – The recommendation status, with values like <code>OPEN</code> or <code>FIXED</code>.</p> </li> <li> <p> <code>RESOURCE_ARN</code> – The resource affected by the recommendation, with values like <code>arn:aws:ses:us-east-1:123456789012:identity/example.com</code>.</p> </li> </ul>',
  },
)

export type ListRecommendationsFilterKey = Static<typeof ListRecommendationsFilterKeySchema>

export const ListRecommendationsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ListRecommendationsFilterSchema,
        Type.Any({
          description:
            'Filters applied when retrieving recommendations. Can eiter be an individual filter, or combinations of <code>STATUS</code> and <code>IMPACT</code> or <code>STATUS</code> and <code>TYPE</code> ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from a previous call to <code>ListRecommendations</code> to indicate the position in the list of recommendations.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        MaxItemsSchema,
        Type.Any({
          description:
            '<p>The number of results to show in a single call to <code>ListRecommendations</code>. If the number of results is larger than the number you specified in this parameter, then the response includes a <code>NextToken</code> element, which you can use to obtain additional results.</p> <p>The value you specify has to be at least 1, and can be no more than 100.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRecommendationsRequest',
    description: 'Represents a request to list the existing recommendations for your account.',
  },
)

export type ListRecommendationsRequest = Static<typeof ListRecommendationsRequestSchema>

export const ListSuppressedDestinationsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListSuppressedDestinationsRequest',
    description:
      'A request to obtain a list of email destinations that are on the suppression list for your account.',
  },
)

export type ListSuppressedDestinationsRequest = Static<
  typeof ListSuppressedDestinationsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const MetricDimensionNameSchema = Type.Union(
  [Type.Literal('EMAIL_IDENTITY'), Type.Literal('CONFIGURATION_SET'), Type.Literal('ISP')],
  {
    ref: 'MetricDimensionName',
    description:
      '<p>The <code>BatchGetMetricDataQuery</code> dimension name. This can be one of the following:</p> <ul> <li> <p> <code>EMAIL_IDENTITY</code> – The email identity used when sending messages.</p> </li> <li> <p> <code>CONFIGURATION_SET</code> – The configuration set used when sending messages (if one was used).</p> </li> <li> <p> <code>ISP</code> – The recipient ISP (e.g. <code>Gmail</code>, <code>Yahoo</code>, etc.).</p> </li> </ul>',
  },
)

export type MetricDimensionName = Static<typeof MetricDimensionNameSchema>

export const PutAccountDedicatedIpWarmupAttributesRequestSchema = Type.Object(
  {
    AutoWarmupEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Enables or disables the automatic warm-up feature for dedicated IP addresses that are associated with your Amazon SES account in the current Amazon Web Services Region. Set to <code>true</code> to enable the automatic warm-up feature, or set to <code>false</code> to disable it.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutAccountDedicatedIpWarmupAttributesRequest',
    description: 'A request to enable or disable the automatic IP address warm-up feature.',
  },
)

export type PutAccountDedicatedIpWarmupAttributesRequest = Static<
  typeof PutAccountDedicatedIpWarmupAttributesRequestSchema
>

export const PutAccountDetailsRequestSchema = Type.Object(
  {
    MailType: Type.Intersect([
      MailTypeSchema,
      Type.Any({ description: 'The type of email your account will send.' }),
    ]),
    WebsiteURL: Type.Intersect([
      WebsiteURLSchema,
      Type.Any({
        description:
          'The URL of your website. This information helps us better understand the type of content that you plan to send.',
      }),
    ]),
    ContactLanguage: Type.Optional(
      Type.Intersect([
        ContactLanguageSchema,
        Type.Any({ description: 'The language you would prefer to be contacted with.' }),
      ]),
    ),
    UseCaseDescription: Type.Intersect([
      UseCaseDescriptionSchema,
      Type.Any({ description: 'A description of the types of email that you plan to send.' }),
    ]),
    AdditionalContactEmailAddresses: Type.Optional(
      Type.Intersect([
        AdditionalContactEmailAddressesSchema,
        Type.Any({
          description:
            'Additional email addresses that you would like to be notified regarding Amazon SES matters.',
        }),
      ]),
    ),
    ProductionAccessEnabled: Type.Optional(
      Type.Intersect([
        EnabledWrapperSchema,
        Type.Any({
          description:
            '<p>Indicates whether or not your account should have production access in the current Amazon Web Services Region.</p> <p>If the value is <code>false</code>, then your account is in the <i>sandbox</i>. When your account is in the sandbox, you can only send email to verified identities. Additionally, the maximum number of emails you can send in a 24-hour period (your sending quota) is 200, and the maximum number of emails you can send per second (your maximum sending rate) is 1.</p> <p>If the value is <code>true</code>, then your account has production access. When your account has production access, you can send email to any address. The sending quota and maximum sending rate for your account vary based on your specific use case.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutAccountDetailsRequest', description: 'A request to submit new account details.' },
)

export type PutAccountDetailsRequest = Static<typeof PutAccountDetailsRequestSchema>

export const PutAccountSendingAttributesRequestSchema = Type.Object(
  {
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>Enables or disables your account's ability to send email. Set to <code>true</code> to enable email sending, or set to <code>false</code> to disable email sending.</p> <note> <p>If Amazon Web Services paused your account's ability to send email, you can't use this operation to resume your account's ability to send email.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'PutAccountSendingAttributesRequest',
    description: 'A request to change the ability of your account to send email.',
  },
)

export type PutAccountSendingAttributesRequest = Static<
  typeof PutAccountSendingAttributesRequestSchema
>

export const PutAccountSuppressionAttributesRequestSchema = Type.Object(
  {
    SuppressedReasons: Type.Optional(
      Type.Intersect([
        SuppressionListReasonsSchema,
        Type.Any({
          description:
            '<p>A list that contains the reasons that email addresses will be automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PutAccountSuppressionAttributesRequest',
    description: "A request to change your account's suppression preferences.",
  },
)

export type PutAccountSuppressionAttributesRequest = Static<
  typeof PutAccountSuppressionAttributesRequestSchema
>

export const PutAccountVdmAttributesRequestSchema = Type.Object(
  {
    VdmAttributes: Type.Intersect([
      VdmAttributesSchema,
      Type.Any({
        description: 'The VDM attributes that you wish to apply to your Amazon SES account.',
      }),
    ]),
  },
  {
    ref: 'PutAccountVdmAttributesRequest',
    description: 'A request to submit new account VDM attributes.',
  },
)

export type PutAccountVdmAttributesRequest = Static<typeof PutAccountVdmAttributesRequestSchema>

export const SendingPoolNameSchema = Type.String({
  ref: 'SendingPoolName',
  description: 'The name of the dedicated IP pool to associate with the configuration set.',
})

export type SendingPoolName = Static<typeof SendingPoolNameSchema>

export const PutConfigurationSetDeliveryOptionsRequestSchema = Type.Object(
  {
    TlsPolicy: Type.Optional(
      Type.Intersect([
        TlsPolicySchema,
        Type.Any({
          description:
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
        }),
      ]),
    ),
    SendingPoolName: Type.Optional(
      Type.Intersect([
        SendingPoolNameSchema,
        Type.Any({
          description: 'The name of the dedicated IP pool to associate with the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetDeliveryOptionsRequest',
    description: 'A request to associate a configuration set with a dedicated IP pool.',
  },
)

export type PutConfigurationSetDeliveryOptionsRequest = Static<
  typeof PutConfigurationSetDeliveryOptionsRequestSchema
>

export const PutConfigurationSetReputationOptionsRequestSchema = Type.Object(
  {
    ReputationMetricsEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, tracking of reputation metrics is enabled for the configuration set. If <code>false</code>, tracking of reputation metrics is disabled for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetReputationOptionsRequest',
    description:
      'A request to enable or disable tracking of reputation metrics for a configuration set.',
  },
)

export type PutConfigurationSetReputationOptionsRequest = Static<
  typeof PutConfigurationSetReputationOptionsRequestSchema
>

export const PutConfigurationSetSendingOptionsRequestSchema = Type.Object(
  {
    SendingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, email sending is enabled for the configuration set. If <code>false</code>, email sending is disabled for the configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetSendingOptionsRequest',
    description:
      'A request to enable or disable the ability of Amazon SES to send emails that use a specific configuration set.',
  },
)

export type PutConfigurationSetSendingOptionsRequest = Static<
  typeof PutConfigurationSetSendingOptionsRequestSchema
>

export const PutConfigurationSetSuppressionOptionsRequestSchema = Type.Object(
  {
    SuppressedReasons: Type.Optional(
      Type.Intersect([
        SuppressionListReasonsSchema,
        Type.Any({
          description:
            '<p>A list that contains the reasons that email addresses are automatically added to the suppression list for your account. This list can contain any or all of the following:</p> <ul> <li> <p> <code>COMPLAINT</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a complaint.</p> </li> <li> <p> <code>BOUNCE</code> – Amazon SES adds an email address to the suppression list for your account when a message sent to that address results in a hard bounce.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetSuppressionOptionsRequest',
    description:
      'A request to change the account suppression list preferences for a specific configuration set.',
  },
)

export type PutConfigurationSetSuppressionOptionsRequest = Static<
  typeof PutConfigurationSetSuppressionOptionsRequestSchema
>

export const PutConfigurationSetTrackingOptionsRequestSchema = Type.Object(
  {
    CustomRedirectDomain: Type.Optional(
      Type.Intersect([
        CustomRedirectDomainSchema,
        Type.Any({ description: 'The domain to use to track open and click events.' }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetTrackingOptionsRequest',
    description:
      'A request to add a custom domain for tracking open and click events to a configuration set.',
  },
)

export type PutConfigurationSetTrackingOptionsRequest = Static<
  typeof PutConfigurationSetTrackingOptionsRequestSchema
>

export const PutConfigurationSetVdmOptionsRequestSchema = Type.Object(
  {
    VdmOptions: Type.Optional(
      Type.Intersect([
        VdmOptionsSchema,
        Type.Any({ description: 'The VDM options to apply to the configuration set.' }),
      ]),
    ),
  },
  {
    ref: 'PutConfigurationSetVdmOptionsRequest',
    description: 'A request to add specific VDM settings to a configuration set.',
  },
)

export type PutConfigurationSetVdmOptionsRequest = Static<
  typeof PutConfigurationSetVdmOptionsRequestSchema
>

export const PutDedicatedIpInPoolRequestSchema = Type.Object(
  {
    DestinationPoolName: Type.Intersect([
      PoolNameSchema,
      Type.Any({
        description:
          'The name of the IP pool that you want to add the dedicated IP address to. You have to specify an IP pool that already exists.',
      }),
    ]),
  },
  {
    ref: 'PutDedicatedIpInPoolRequest',
    description: 'A request to move a dedicated IP address to a dedicated IP pool.',
  },
)

export type PutDedicatedIpInPoolRequest = Static<typeof PutDedicatedIpInPoolRequestSchema>

export const PutDedicatedIpPoolScalingAttributesRequestSchema = Type.Object(
  {
    ScalingMode: Type.Intersect([
      ScalingModeSchema,
      Type.Any({
        description:
          '<p>The scaling mode to apply to the dedicated IP pool.</p> <note> <p>Changing the scaling mode from <code>MANAGED</code> to <code>STANDARD</code> is not supported.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'PutDedicatedIpPoolScalingAttributesRequest',
    description: 'A request to convert a dedicated IP pool to a different scaling mode.',
  },
)

export type PutDedicatedIpPoolScalingAttributesRequest = Static<
  typeof PutDedicatedIpPoolScalingAttributesRequestSchema
>

export const PutDedicatedIpWarmupAttributesRequestSchema = Type.Object(
  {
    WarmupPercentage: Type.Intersect([
      Percentage100WrapperSchema,
      Type.Any({
        description:
          'The warm-up percentage that you want to associate with the dedicated IP address.',
      }),
    ]),
  },
  {
    ref: 'PutDedicatedIpWarmupAttributesRequest',
    description:
      'A request to change the warm-up attributes for a dedicated IP address. This operation is useful when you want to resume the warm-up process for an existing IP address.',
  },
)

export type PutDedicatedIpWarmupAttributesRequest = Static<
  typeof PutDedicatedIpWarmupAttributesRequestSchema
>

export const PutDeliverabilityDashboardOptionRequestSchema = Type.Object(
  {
    DashboardEnabled: Type.Intersect([
      EnabledSchema,
      Type.Any({
        description:
          'Specifies whether to enable the Deliverability dashboard. To enable the dashboard, set this value to <code>true</code>.',
      }),
    ]),
    SubscribedDomains: Type.Optional(
      Type.Intersect([
        DomainDeliverabilityTrackingOptionsSchema,
        Type.Any({
          description:
            'An array of objects, one for each verified domain that you use to send email and enabled the Deliverability dashboard for.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutDeliverabilityDashboardOptionRequest',
    description:
      '<p>Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon SES API v2. You also gain the ability to perform predictive inbox placement tests.</p> <p>When you use the Deliverability dashboard, you pay a monthly subscription charge, in addition to any other fees that you accrue by using Amazon SES and other Amazon Web Services services. For more information about the features and cost of a Deliverability dashboard subscription, see <a href="http://aws.amazon.com/pinpoint/pricing/">Amazon Pinpoint Pricing</a>.</p>',
  },
)

export type PutDeliverabilityDashboardOptionRequest = Static<
  typeof PutDeliverabilityDashboardOptionRequestSchema
>

export const PutEmailIdentityConfigurationSetAttributesRequestSchema = Type.Object(
  {
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({ description: 'The configuration set to associate with an email identity.' }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityConfigurationSetAttributesRequest',
    description: 'A request to associate a configuration set with an email identity.',
  },
)

export type PutEmailIdentityConfigurationSetAttributesRequest = Static<
  typeof PutEmailIdentityConfigurationSetAttributesRequestSchema
>

export const PutEmailIdentityDkimAttributesRequestSchema = Type.Object(
  {
    SigningEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>Sets the DKIM signing configuration for the identity.</p> <p>When you set this value <code>true</code>, then the messages that are sent from the identity are signed using DKIM. If you set this value to <code>false</code>, your messages are sent without DKIM signing.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityDkimAttributesRequest',
    description:
      'A request to enable or disable DKIM signing of email that you send from an email identity.',
  },
)

export type PutEmailIdentityDkimAttributesRequest = Static<
  typeof PutEmailIdentityDkimAttributesRequestSchema
>

export const PutEmailIdentityDkimSigningAttributesRequestSchema = Type.Object(
  {
    SigningAttributesOrigin: Type.Intersect([
      DkimSigningAttributesOriginSchema,
      Type.Any({
        description:
          '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
      }),
    ]),
    SigningAttributes: Type.Optional(
      Type.Intersect([
        DkimSigningAttributesSchema,
        Type.Any({
          description:
            'An object that contains information about the private key and selector that you want to use to configure DKIM for the identity for Bring Your Own DKIM (BYODKIM) for the identity, or, configures the key length to be used for <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityDkimSigningAttributesRequest',
    description: 'A request to change the DKIM attributes for an email identity.',
  },
)

export type PutEmailIdentityDkimSigningAttributesRequest = Static<
  typeof PutEmailIdentityDkimSigningAttributesRequestSchema
>

export const PutEmailIdentityFeedbackAttributesRequestSchema = Type.Object(
  {
    EmailForwardingEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            "<p>Sets the feedback forwarding configuration for the identity.</p> <p>If the value is <code>true</code>, you receive email notifications when bounce or complaint events occur. These notifications are sent to the address that you specified in the <code>Return-Path</code> header of the original email.</p> <p>You're required to have a method of tracking bounces and complaints. If you haven't set up another mechanism for receiving bounce or complaint notifications (for example, by setting up an event destination), you receive an email notification when these events occur (even if this setting is disabled).</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityFeedbackAttributesRequest',
    description:
      'A request to set the attributes that control how bounce and complaint events are processed.',
  },
)

export type PutEmailIdentityFeedbackAttributesRequest = Static<
  typeof PutEmailIdentityFeedbackAttributesRequestSchema
>

export const PutEmailIdentityMailFromAttributesRequestSchema = Type.Object(
  {
    MailFromDomain: Type.Optional(
      Type.Intersect([
        MailFromDomainNameSchema,
        Type.Any({
          description:
            '<p> The custom MAIL FROM domain that you want the verified identity to use. The MAIL FROM domain must meet the following criteria:</p> <ul> <li> <p>It has to be a subdomain of the verified identity.</p> </li> <li> <p>It can\'t be used to receive email.</p> </li> <li> <p>It can\'t be used in a "From" address if the MAIL FROM domain is a destination for feedback forwarding emails.</p> </li> </ul>',
        }),
      ]),
    ),
    BehaviorOnMxFailure: Type.Optional(
      Type.Intersect([
        BehaviorOnMxFailureSchema,
        Type.Any({
          description:
            "<p>The action to take if the required MX record isn't found when you send an email. When you set this value to <code>UseDefaultValue</code>, the mail is sent using <i>amazonses.com</i> as the MAIL FROM domain. When you set this value to <code>RejectMessage</code>, the Amazon SES API v2 returns a <code>MailFromDomainNotVerified</code> error, and doesn't attempt to deliver the email.</p> <p>These behaviors are taken when the custom MAIL FROM domain configuration is in the <code>Pending</code>, <code>Failed</code>, and <code>TemporaryFailure</code> states.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PutEmailIdentityMailFromAttributesRequest',
    description: 'A request to configure the custom MAIL FROM domain for a verified identity.',
  },
)

export type PutEmailIdentityMailFromAttributesRequest = Static<
  typeof PutEmailIdentityMailFromAttributesRequestSchema
>

export const PutSuppressedDestinationRequestSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description:
          'The email address that should be added to the suppression list for your account.',
      }),
    ]),
    Reason: Type.Intersect([
      SuppressionListReasonSchema,
      Type.Any({
        description:
          'The factors that should cause the email address to be added to the suppression list for your account.',
      }),
    ]),
  },
  {
    ref: 'PutSuppressedDestinationRequest',
    description: 'A request to add an email destination to the suppression list for your account.',
  },
)

export type PutSuppressedDestinationRequest = Static<typeof PutSuppressedDestinationRequestSchema>

export const SendBulkEmailRequestSchema = Type.Object(
  {
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address to use as the "From" address for the email. The address that you specify has to be verified.',
        }),
      ]),
    ),
    FromEmailAddressIdentityArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    ReplyToAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        }),
      ]),
    ),
    FeedbackForwardingEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The address that you want bounce and complaint notifications to be sent to.',
        }),
      ]),
    ),
    FeedbackForwardingEmailAddressIdentityArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    DefaultEmailTags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events.',
        }),
      ]),
    ),
    DefaultContent: Type.Intersect([
      BulkEmailContentSchema,
      Type.Any({
        description:
          'An object that contains the body of the message. You can specify a template message.',
      }),
    ]),
    BulkEmailEntries: Type.Intersect([
      BulkEmailEntryListSchema,
      Type.Any({ description: 'The list of bulk email entry objects.' }),
    ]),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description: 'The name of the configuration set to use when sending the email.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendBulkEmailRequest',
    description:
      'Represents a request to send email messages to multiple destinations using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type SendBulkEmailRequest = Static<typeof SendBulkEmailRequestSchema>

export const SendCustomVerificationEmailRequestSchema = Type.Object(
  {
    EmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({ description: 'The email address to verify.' }),
    ]),
    TemplateName: Type.Intersect([
      EmailTemplateNameSchema,
      Type.Any({
        description:
          'The name of the custom verification email template to use when sending the verification email.',
      }),
    ]),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description: 'Name of a configuration set to use when sending the verification email.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendCustomVerificationEmailRequest',
    description:
      'Represents a request to send a custom verification email to a specified recipient.',
  },
)

export type SendCustomVerificationEmailRequest = Static<
  typeof SendCustomVerificationEmailRequestSchema
>

export const SendEmailRequestSchema = Type.Object(
  {
    FromEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address to use as the "From" address for the email. The address that you specify has to be verified. ',
        }),
      ]),
    ),
    FromEmailAddressIdentityArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FromEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use sender@example.com, then you would specify the <code>FromEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FromEmailAddress</code> to be sender@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>For Raw emails, the <code>FromEmailAddressIdentityArn</code> value overrides the X-SES-SOURCE-ARN and X-SES-FROM-ARN headers specified in raw email message content.</p>',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DestinationSchema,
        Type.Any({ description: 'An object that contains the recipients of the email message.' }),
      ]),
    ),
    ReplyToAddresses: Type.Optional(
      Type.Intersect([
        EmailAddressListSchema,
        Type.Any({
          description:
            'The "Reply-to" email addresses for the message. When the recipient replies to the message, each Reply-to address receives the reply.',
        }),
      ]),
    ),
    FeedbackForwardingEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The address that you want bounce and complaint notifications to be sent to.',
        }),
      ]),
    ),
    FeedbackForwardingEmailAddressIdentityArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            '<p>This parameter is used only for sending authorization. It is the ARN of the identity that is associated with the sending authorization policy that permits you to use the email address specified in the <code>FeedbackForwardingEmailAddress</code> parameter.</p> <p>For example, if the owner of example.com (which has ARN arn:aws:ses:us-east-1:123456789012:identity/example.com) attaches a policy to it that authorizes you to use feedback@example.com, then you would specify the <code>FeedbackForwardingEmailAddressIdentityArn</code> to be arn:aws:ses:us-east-1:123456789012:identity/example.com, and the <code>FeedbackForwardingEmailAddress</code> to be feedback@example.com.</p> <p>For more information about sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p>',
        }),
      ]),
    ),
    Content: Type.Intersect([
      EmailContentSchema,
      Type.Any({
        description:
          'An object that contains the body of the message. You can send either a Simple message Raw message or a template Message.',
      }),
    ]),
    EmailTags: Type.Optional(
      Type.Intersect([
        MessageTagListSchema,
        Type.Any({
          description:
            'A list of tags, in the form of name/value pairs, to apply to an email that you send using the <code>SendEmail</code> operation. Tags correspond to characteristics of the email that you define, so that you can publish email sending events. ',
        }),
      ]),
    ),
    ConfigurationSetName: Type.Optional(
      Type.Intersect([
        ConfigurationSetNameSchema,
        Type.Any({
          description: 'The name of the configuration set to use when sending the email.',
        }),
      ]),
    ),
    ListManagementOptions: Type.Optional(
      Type.Intersect([
        ListManagementOptionsSchema,
        Type.Any({
          description:
            'An object used to specify a list or topic to which an email belongs, which will be used when a contact chooses to unsubscribe.',
        }),
      ]),
    ),
  },
  {
    ref: 'SendEmailRequest',
    description:
      'Represents a request to send a single formatted email using Amazon SES. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-email-formatted.html">Amazon SES Developer Guide</a>.',
  },
)

export type SendEmailRequest = Static<typeof SendEmailRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add one or more tags to.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of the tags that you want to add to the resource. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestRenderEmailTemplateRequestSchema = Type.Object(
  {
    TemplateData: Type.Intersect([
      EmailTemplateDataSchema,
      Type.Any({
        description:
          'A list of replacement values to apply to the template. This parameter is a JSON object, typically consisting of key-value pairs in which the keys correspond to replacement tags in the email template.',
      }),
    ]),
  },
  {
    ref: 'TestRenderEmailTemplateRequest',
    description:
      '&gt;Represents a request to create a preview of the MIME content of an email when provided with a template and a set of replacement data.',
  },
)

export type TestRenderEmailTemplateRequest = Static<typeof TestRenderEmailTemplateRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateConfigurationSetEventDestinationRequestSchema = Type.Object(
  {
    EventDestination: Type.Intersect([
      EventDestinationDefinitionSchema,
      Type.Any({ description: 'An object that defines the event destination.' }),
    ]),
  },
  {
    ref: 'UpdateConfigurationSetEventDestinationRequest',
    description:
      'A request to change the settings for an event destination for a configuration set.',
  },
)

export type UpdateConfigurationSetEventDestinationRequest = Static<
  typeof UpdateConfigurationSetEventDestinationRequestSchema
>

export const UpdateContactListRequestSchema = Type.Object(
  {
    Topics: Type.Optional(
      Type.Intersect([
        TopicsSchema,
        Type.Any({
          description:
            'An interest group, theme, or label within a list. A contact list can have multiple topics.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of what the contact list is about.' }),
      ]),
    ),
  },
  { ref: 'UpdateContactListRequest' },
)

export type UpdateContactListRequest = Static<typeof UpdateContactListRequestSchema>

export const UpdateContactRequestSchema = Type.Object(
  {
    TopicPreferences: Type.Optional(
      Type.Intersect([
        TopicPreferenceListSchema,
        Type.Any({
          description: "The contact's preference for being opted-in to or opted-out of a topic.",
        }),
      ]),
    ),
    UnsubscribeAll: Type.Optional(
      Type.Intersect([
        UnsubscribeAllSchema,
        Type.Any({
          description:
            'A boolean value status noting if the contact is unsubscribed from all contact list topics.',
        }),
      ]),
    ),
    AttributesData: Type.Optional(
      Type.Intersect([
        AttributesDataSchema,
        Type.Any({ description: 'The attribute data attached to a contact.' }),
      ]),
    ),
  },
  { ref: 'UpdateContactRequest' },
)

export type UpdateContactRequest = Static<typeof UpdateContactRequestSchema>

export const UpdateCustomVerificationEmailTemplateRequestSchema = Type.Object(
  {
    FromEmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description: 'The email address that the custom verification email is sent from.',
      }),
    ]),
    TemplateSubject: Type.Intersect([
      EmailTemplateSubjectSchema,
      Type.Any({ description: 'The subject line of the custom verification email.' }),
    ]),
    TemplateContent: Type.Intersect([
      TemplateContentSchema,
      Type.Any({
        description:
          'The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html#send-email-verify-address-custom-faq">Custom verification email frequently asked questions</a> in the <i>Amazon SES Developer Guide</i>.',
      }),
    ]),
    SuccessRedirectionURL: Type.Intersect([
      SuccessRedirectionURLSchema,
      Type.Any({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is successfully verified.',
      }),
    ]),
    FailureRedirectionURL: Type.Intersect([
      FailureRedirectionURLSchema,
      Type.Any({
        description:
          'The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.',
      }),
    ]),
  },
  {
    ref: 'UpdateCustomVerificationEmailTemplateRequest',
    description: 'Represents a request to update an existing custom verification email template.',
  },
)

export type UpdateCustomVerificationEmailTemplateRequest = Static<
  typeof UpdateCustomVerificationEmailTemplateRequestSchema
>

export const UpdateEmailIdentityPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>The text of the policy in JSON format. The policy cannot exceed 4 KB.</p> <p> For information about the syntax of sending authorization policies, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-policies.html">Amazon SES Developer Guide</a>.</p>',
      }),
    ]),
  },
  {
    ref: 'UpdateEmailIdentityPolicyRequest',
    description:
      'Represents a request to update a sending authorization policy for an identity. Sending authorization is an Amazon SES feature that enables you to authorize other senders to use your identities. For information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization-identity-owner-tasks-management.html">Amazon SES Developer Guide</a>.',
  },
)

export type UpdateEmailIdentityPolicyRequest = Static<typeof UpdateEmailIdentityPolicyRequestSchema>

export const UpdateEmailTemplateRequestSchema = Type.Object(
  {
    TemplateContent: Type.Intersect([
      EmailTemplateContentSchema,
      Type.Any({
        description:
          'The content of the email template, composed of a subject line, an HTML part, and a text-only part.',
      }),
    ]),
  },
  {
    ref: 'UpdateEmailTemplateRequest',
    description:
      'Represents a request to update an email template. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.',
  },
)

export type UpdateEmailTemplateRequest = Static<typeof UpdateEmailTemplateRequestSchema>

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
