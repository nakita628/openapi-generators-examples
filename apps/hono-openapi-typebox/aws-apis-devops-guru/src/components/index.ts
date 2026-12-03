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

export const NotificationChannelIdSchema = Type.String({
  ref: 'NotificationChannelId',
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type NotificationChannelId = Static<typeof NotificationChannelIdSchema>

export const AddNotificationChannelResponseSchema = Type.Object(
  {
    Id: Type.Intersect([
      NotificationChannelIdSchema,
      Type.Any({ description: ' The ID of the added notification channel. ' }),
    ]),
  },
  { ref: 'AddNotificationChannelResponse' },
)

export type AddNotificationChannelResponse = Static<typeof AddNotificationChannelResponseSchema>

export const TopicArnSchema = Type.String({
  ref: 'TopicArn',
  pattern: '^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\\d{12}:[^:]+$',
  minLength: 36,
  maxLength: 1024,
})

export type TopicArn = Static<typeof TopicArnSchema>

export const SnsChannelConfigSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        TopicArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SnsChannelConfig',
    description:
      '<p> Contains the Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
  },
)

export type SnsChannelConfig = Static<typeof SnsChannelConfigSchema>

export const InsightSeveritySchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH')],
  { ref: 'InsightSeverity' },
)

export type InsightSeverity = Static<typeof InsightSeveritySchema>

export const InsightSeveritiesSchema = Type.Array(InsightSeveritySchema, {
  ref: 'InsightSeverities',
  minItems: 0,
  maxItems: 3,
})

export type InsightSeverities = Static<typeof InsightSeveritiesSchema>

export const NotificationMessageTypeSchema = Type.Union(
  [
    Type.Literal('NEW_INSIGHT'),
    Type.Literal('CLOSED_INSIGHT'),
    Type.Literal('NEW_ASSOCIATION'),
    Type.Literal('SEVERITY_UPGRADED'),
    Type.Literal('NEW_RECOMMENDATION'),
  ],
  { ref: 'NotificationMessageType' },
)

export type NotificationMessageType = Static<typeof NotificationMessageTypeSchema>

export const NotificationMessageTypesSchema = Type.Array(NotificationMessageTypeSchema, {
  ref: 'NotificationMessageTypes',
  minItems: 0,
  maxItems: 5,
})

export type NotificationMessageTypes = Static<typeof NotificationMessageTypesSchema>

export const NotificationFilterConfigSchema = Type.Object(
  {
    Severities: Type.Optional(
      Type.Intersect([
        InsightSeveritiesSchema,
        Type.Any({
          description:
            ' The severity levels that you want to receive notifications for. For example, you can choose to receive notifications only for insights with <code>HIGH</code> and <code>MEDIUM</code> severity levels. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a>. ',
        }),
      ]),
    ),
    MessageTypes: Type.Optional(
      Type.Intersect([
        NotificationMessageTypesSchema,
        Type.Any({
          description:
            ' The events that you want to receive notifications for. For example, you can choose to receive notifications only when the severity level is upgraded or a new insight is created. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NotificationFilterConfig',
    description:
      ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. You can choose to specify which events or message types to receive notifications for. You can also choose to specify which severity levels to receive notifications for. ',
  },
)

export type NotificationFilterConfig = Static<typeof NotificationFilterConfigSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const DeleteInsightResponseSchema = Type.Object({}, { ref: 'DeleteInsightResponse' })

export type DeleteInsightResponse = Static<typeof DeleteInsightResponseSchema>

export const NumOpenReactiveInsightsSchema = Type.Integer({ ref: 'NumOpenReactiveInsights' })

export type NumOpenReactiveInsights = Static<typeof NumOpenReactiveInsightsSchema>

export const NumOpenProactiveInsightsSchema = Type.Integer({ ref: 'NumOpenProactiveInsights' })

export type NumOpenProactiveInsights = Static<typeof NumOpenProactiveInsightsSchema>

export const NumMetricsAnalyzedSchema = Type.Integer({ ref: 'NumMetricsAnalyzed' })

export type NumMetricsAnalyzed = Static<typeof NumMetricsAnalyzedSchema>

export const ResourceHoursSchema = Type.Integer({ ref: 'ResourceHours' })

export type ResourceHours = Static<typeof ResourceHoursSchema>

export const AnalyzedResourceCountSchema = Type.Integer({ ref: 'AnalyzedResourceCount' })

export type AnalyzedResourceCount = Static<typeof AnalyzedResourceCountSchema>

export const DescribeAccountHealthResponseSchema = Type.Object(
  {
    OpenReactiveInsights: Type.Intersect([
      NumOpenReactiveInsightsSchema,
      Type.Any({
        description:
          ' An integer that specifies the number of open reactive insights in your Amazon Web Services account. ',
      }),
    ]),
    OpenProactiveInsights: Type.Intersect([
      NumOpenProactiveInsightsSchema,
      Type.Any({
        description:
          ' An integer that specifies the number of open proactive insights in your Amazon Web Services account. ',
      }),
    ]),
    MetricsAnalyzed: Type.Intersect([
      NumMetricsAnalyzedSchema,
      Type.Any({
        description:
          ' An integer that specifies the number of metrics that have been analyzed in your Amazon Web Services account. ',
      }),
    ]),
    ResourceHours: Type.Intersect([
      ResourceHoursSchema,
      Type.Any({
        description:
          'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
      }),
    ]),
    AnalyzedResourceCount: Type.Optional(
      Type.Intersect([
        AnalyzedResourceCountSchema,
        Type.Any({
          description:
            ' Number of resources that DevOps Guru is monitoring in your Amazon Web Services account. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountHealthResponse' },
)

export type DescribeAccountHealthResponse = Static<typeof DescribeAccountHealthResponseSchema>

export const NumReactiveInsightsSchema = Type.Integer({ ref: 'NumReactiveInsights' })

export type NumReactiveInsights = Static<typeof NumReactiveInsightsSchema>

export const NumProactiveInsightsSchema = Type.Integer({ ref: 'NumProactiveInsights' })

export type NumProactiveInsights = Static<typeof NumProactiveInsightsSchema>

export const MeanTimeToRecoverInMillisecondsSchema = Type.Integer({
  ref: 'MeanTimeToRecoverInMilliseconds',
})

export type MeanTimeToRecoverInMilliseconds = Static<typeof MeanTimeToRecoverInMillisecondsSchema>

export const DescribeAccountOverviewResponseSchema = Type.Object(
  {
    ReactiveInsights: Type.Intersect([
      NumReactiveInsightsSchema,
      Type.Any({
        description:
          ' An integer that specifies the number of open reactive insights in your Amazon Web Services account that were created during the time range passed in. ',
      }),
    ]),
    ProactiveInsights: Type.Intersect([
      NumProactiveInsightsSchema,
      Type.Any({
        description:
          ' An integer that specifies the number of open proactive insights in your Amazon Web Services account that were created during the time range passed in. ',
      }),
    ]),
    MeanTimeToRecoverInMilliseconds: Type.Intersect([
      MeanTimeToRecoverInMillisecondsSchema,
      Type.Any({
        description:
          ' The Mean Time to Recover (MTTR) for all closed insights that were created during the time range passed in. ',
      }),
    ]),
  },
  { ref: 'DescribeAccountOverviewResponse' },
)

export type DescribeAccountOverviewResponse = Static<typeof DescribeAccountOverviewResponseSchema>

export const AnomalyIdSchema = Type.String({
  ref: 'AnomalyId',
  pattern: '^[\\w~.-]*$',
  minLength: 1,
  maxLength: 100,
})

export type AnomalyId = Static<typeof AnomalyIdSchema>

export const AnomalySeveritySchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH')],
  { ref: 'AnomalySeverity' },
)

export type AnomalySeverity = Static<typeof AnomalySeveritySchema>

export const AnomalyStatusSchema = Type.Union([Type.Literal('ONGOING'), Type.Literal('CLOSED')], {
  ref: 'AnomalyStatus',
})

export type AnomalyStatus = Static<typeof AnomalyStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AnomalyTimeRangeSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The time when the anomalous behavior started. ' }),
    ]),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the anomalous behavior ended. ' }),
      ]),
    ),
  },
  {
    ref: 'AnomalyTimeRange',
    description:
      ' A time range that specifies when the observed unusual behavior in an anomaly started and ended. This is different from <code>AnomalyReportedTimeRange</code>, which specifies the time range when DevOps Guru opens and then closes an anomaly. ',
  },
)

export type AnomalyTimeRange = Static<typeof AnomalyTimeRangeSchema>

export const AnomalyReportedTimeRangeSchema = Type.Object(
  {
    OpenTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The time when an anomaly is opened. ' }),
    ]),
    CloseTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when an anomaly is closed. ' }),
      ]),
    ),
  },
  {
    ref: 'AnomalyReportedTimeRange',
    description:
      ' A time range that specifies when DevOps Guru opens and then closes an anomaly. This is different from <code>AnomalyTimeRange</code>, which specifies the time range when DevOps Guru actually observes the anomalous behavior. ',
  },
)

export type AnomalyReportedTimeRange = Static<typeof AnomalyReportedTimeRangeSchema>

export const PredictionTimeRangeSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The time range during which a metric limit is expected to be exceeded. This applies to proactive insights only. ',
      }),
    ]),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' The time when the behavior in a proactive insight is expected to end. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictionTimeRange',
    description:
      ' The time range during which anomalous behavior in a proactive anomaly or an insight is expected to occur. ',
  },
)

export type PredictionTimeRange = Static<typeof PredictionTimeRangeSchema>

export const CloudWatchMetricsMetricNameSchema = Type.String({ ref: 'CloudWatchMetricsMetricName' })

export type CloudWatchMetricsMetricName = Static<typeof CloudWatchMetricsMetricNameSchema>

export const CloudWatchMetricsNamespaceSchema = Type.String({ ref: 'CloudWatchMetricsNamespace' })

export type CloudWatchMetricsNamespace = Static<typeof CloudWatchMetricsNamespaceSchema>

export const CloudWatchMetricsDimensionNameSchema = Type.String({
  ref: 'CloudWatchMetricsDimensionName',
})

export type CloudWatchMetricsDimensionName = Static<typeof CloudWatchMetricsDimensionNameSchema>

export const CloudWatchMetricsDimensionValueSchema = Type.String({
  ref: 'CloudWatchMetricsDimensionValue',
})

export type CloudWatchMetricsDimensionValue = Static<typeof CloudWatchMetricsDimensionValueSchema>

export const CloudWatchMetricsDimensionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsDimensionNameSchema,
        Type.Any({ description: ' The name of the CloudWatch dimension. ' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsDimensionValueSchema,
        Type.Any({ description: ' The value of the CloudWatch dimension. ' }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchMetricsDimension',
    description:
      ' The dimension of an Amazon CloudWatch metric that is used when DevOps Guru analyzes the resources in your account for operational problems and anomalous behavior. A dimension is a name/value pair that is part of the identity of a metric. A metric can have up to 10 dimensions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension">Dimensions</a> in the <i>Amazon CloudWatch User Guide</i>. ',
  },
)

export type CloudWatchMetricsDimension = Static<typeof CloudWatchMetricsDimensionSchema>

export const CloudWatchMetricsDimensionsSchema = Type.Array(CloudWatchMetricsDimensionSchema, {
  ref: 'CloudWatchMetricsDimensions',
})

export type CloudWatchMetricsDimensions = Static<typeof CloudWatchMetricsDimensionsSchema>

export const CloudWatchMetricsStatSchema = Type.Union(
  [
    Type.Literal('Sum'),
    Type.Literal('Average'),
    Type.Literal('SampleCount'),
    Type.Literal('Minimum'),
    Type.Literal('Maximum'),
    Type.Literal('p99'),
    Type.Literal('p90'),
    Type.Literal('p50'),
  ],
  { ref: 'CloudWatchMetricsStat' },
)

export type CloudWatchMetricsStat = Static<typeof CloudWatchMetricsStatSchema>

export const CloudWatchMetricsUnitSchema = Type.String({ ref: 'CloudWatchMetricsUnit' })

export type CloudWatchMetricsUnit = Static<typeof CloudWatchMetricsUnitSchema>

export const CloudWatchMetricsPeriodSchema = Type.Integer({ ref: 'CloudWatchMetricsPeriod' })

export type CloudWatchMetricsPeriod = Static<typeof CloudWatchMetricsPeriodSchema>

export const MetricValueSchema = Type.Number({ ref: 'MetricValue' })

export type MetricValue = Static<typeof MetricValueSchema>

export const TimestampMetricValuePairSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A <code>Timestamp</code> that specifies the time the event occurred. ',
        }),
      ]),
    ),
    MetricValue: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description: 'Value of the anomalous metric data point at respective Timestamp.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimestampMetricValuePair',
    description: 'A pair that contains metric values at the respective timestamp.',
  },
)

export type TimestampMetricValuePair = Static<typeof TimestampMetricValuePairSchema>

export const TimestampMetricValuePairListSchema = Type.Array(TimestampMetricValuePairSchema, {
  ref: 'TimestampMetricValuePairList',
})

export type TimestampMetricValuePairList = Static<typeof TimestampMetricValuePairListSchema>

export const CloudWatchMetricDataStatusCodeSchema = Type.Union(
  [Type.Literal('Complete'), Type.Literal('InternalError'), Type.Literal('PartialData')],
  { ref: 'CloudWatchMetricDataStatusCode' },
)

export type CloudWatchMetricDataStatusCode = Static<typeof CloudWatchMetricDataStatusCodeSchema>

export const CloudWatchMetricsDataSummarySchema = Type.Object(
  {
    TimestampMetricValuePairList: Type.Optional(
      Type.Intersect([
        TimestampMetricValuePairListSchema,
        Type.Any({
          description: 'This is a list of Amazon CloudWatch metric values at given timestamp.',
        }),
      ]),
    ),
    StatusCode: Type.Optional(
      Type.Intersect([
        CloudWatchMetricDataStatusCodeSchema,
        Type.Any({
          description:
            'This is an enum of the status showing whether the metric value pair list has partial or complete data, or if there was an error.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchMetricsDataSummary',
    description:
      'Contains information about the analyzed metrics that displayed anomalous behavior. ',
  },
)

export type CloudWatchMetricsDataSummary = Static<typeof CloudWatchMetricsDataSummarySchema>

export const CloudWatchMetricsDetailSchema = Type.Object(
  {
    MetricName: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsMetricNameSchema,
        Type.Any({ description: ' The name of the CloudWatch metric. ' }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsNamespaceSchema,
        Type.Any({
          description:
            ' The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics. ',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsDimensionsSchema,
        Type.Any({ description: ' An array of CloudWatch dimensions associated with ' }),
      ]),
    ),
    Stat: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsStatSchema,
        Type.Any({
          description:
            ' The type of statistic associated with the CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>. ',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsUnitSchema,
        Type.Any({
          description:
            ' The unit of measure used for the CloudWatch metric. For example, <code>Bytes</code>, <code>Seconds</code>, <code>Count</code>, and <code>Percent</code>. ',
        }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsPeriodSchema,
        Type.Any({
          description:
            ' The length of time associated with the CloudWatch metric in number of seconds. ',
        }),
      ]),
    ),
    MetricDataSummary: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsDataSummarySchema,
        Type.Any({ description: 'This object returns anomaly metric data.' }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchMetricsDetail',
    description: ' Information about an Amazon CloudWatch metric. ',
  },
)

export type CloudWatchMetricsDetail = Static<typeof CloudWatchMetricsDetailSchema>

export const CloudWatchMetricsDetailsSchema = Type.Array(CloudWatchMetricsDetailSchema, {
  ref: 'CloudWatchMetricsDetails',
})

export type CloudWatchMetricsDetails = Static<typeof CloudWatchMetricsDetailsSchema>

export const PerformanceInsightsMetricDisplayNameSchema = Type.String({
  ref: 'PerformanceInsightsMetricDisplayName',
})

export type PerformanceInsightsMetricDisplayName = Static<
  typeof PerformanceInsightsMetricDisplayNameSchema
>

export const PerformanceInsightsMetricUnitSchema = Type.String({
  ref: 'PerformanceInsightsMetricUnit',
})

export type PerformanceInsightsMetricUnit = Static<typeof PerformanceInsightsMetricUnitSchema>

export const PerformanceInsightsMetricNameSchema = Type.String({
  ref: 'PerformanceInsightsMetricName',
})

export type PerformanceInsightsMetricName = Static<typeof PerformanceInsightsMetricNameSchema>

export const PerformanceInsightsMetricGroupSchema = Type.String({
  ref: 'PerformanceInsightsMetricGroup',
})

export type PerformanceInsightsMetricGroup = Static<typeof PerformanceInsightsMetricGroupSchema>

export const PerformanceInsightsMetricDimensionSchema = Type.String({
  ref: 'PerformanceInsightsMetricDimension',
})

export type PerformanceInsightsMetricDimension = Static<
  typeof PerformanceInsightsMetricDimensionSchema
>

export const PerformanceInsightsMetricDimensionsSchema = Type.Array(
  PerformanceInsightsMetricDimensionSchema,
  { ref: 'PerformanceInsightsMetricDimensions' },
)

export type PerformanceInsightsMetricDimensions = Static<
  typeof PerformanceInsightsMetricDimensionsSchema
>

export const PerformanceInsightsMetricLimitIntegerSchema = Type.Integer({
  ref: 'PerformanceInsightsMetricLimitInteger',
  minimum: 1,
  maximum: 10,
})

export type PerformanceInsightsMetricLimitInteger = Static<
  typeof PerformanceInsightsMetricLimitIntegerSchema
>

export const PerformanceInsightsMetricDimensionGroupSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricGroupSchema,
        Type.Any({
          description:
            '<p>The name of the dimension group. Its valid values are:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql</code> - The SQL that is currently executing (all engines)</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines)</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines)</p> </li> </ul>',
        }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricDimensionsSchema,
        Type.Any({
          description:
            '<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines)</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql.id</code> - The SQL ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql.db_id</code> - The SQL ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql.statement</code> - The SQL text that is being executed (all engines)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The SQL digest ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - SQL digest ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The SQL digest text (all engines)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines)</p> </li> </ul>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricLimitIntegerSchema,
        Type.Any({ description: 'The maximum number of items to fetch for this dimension group.' }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsMetricDimensionGroup',
    description:
      '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions: <code>db.sql.id</code>, <code>db.sql.db_id</code>, <code>db.sql.statement</code>, and <code>db.sql.tokenized_id</code>.</p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  },
)

export type PerformanceInsightsMetricDimensionGroup = Static<
  typeof PerformanceInsightsMetricDimensionGroupSchema
>

export const PerformanceInsightsMetricFilterValueSchema = Type.String({
  ref: 'PerformanceInsightsMetricFilterValue',
})

export type PerformanceInsightsMetricFilterValue = Static<
  typeof PerformanceInsightsMetricFilterValueSchema
>

export const PerformanceInsightsMetricFilterMapSchema = Type.Record(
  Type.String(),
  PerformanceInsightsMetricFilterValueSchema,
  { ref: 'PerformanceInsightsMetricFilterMap' },
)

export type PerformanceInsightsMetricFilterMap = Static<
  typeof PerformanceInsightsMetricFilterMapSchema
>

export const PerformanceInsightsMetricQuerySchema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricNameSchema,
        Type.Any({
          description:
            '<p>The name of the meteric used used when querying an Performance Insights <code>GetResourceMetrics</code> API for anomaly metrics.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - a scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - the raw number of active sessions for the database engine.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
        }),
      ]),
    ),
    GroupBy: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricDimensionGroupSchema,
        Type.Any({
          description:
            'The specification for how to aggregate the data points from a Performance Insights <code>GetResourceMetrics</code> API query. The Performance Insights query returns all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricFilterMapSchema,
        Type.Any({
          description:
            '<p>One or more filters to apply to a Performance Insights <code>GetResourceMetrics</code> API query. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsMetricQuery',
    description:
      '<p>A single query to be processed. Use these parameters to query the Performance Insights <code>GetResourceMetrics</code> API to retrieve the metrics for an anomaly. For more information, see <code> <a href="https://docs.aws.amazon.com/performance-insights/latest/APIReference/API_GetResourceMetrics.html">GetResourceMetrics</a> </code> in the <i>Amazon RDS Performance Insights API Reference</i>.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  },
)

export type PerformanceInsightsMetricQuery = Static<typeof PerformanceInsightsMetricQuerySchema>

export const PerformanceInsightsReferenceNameSchema = Type.String({
  ref: 'PerformanceInsightsReferenceName',
})

export type PerformanceInsightsReferenceName = Static<typeof PerformanceInsightsReferenceNameSchema>

export const PerformanceInsightsValueDoubleSchema = Type.Number({
  ref: 'PerformanceInsightsValueDouble',
})

export type PerformanceInsightsValueDouble = Static<typeof PerformanceInsightsValueDoubleSchema>

export const PerformanceInsightsReferenceScalarSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        PerformanceInsightsValueDoubleSchema,
        Type.Any({ description: 'The reference value.' }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsReferenceScalar',
    description:
      'A reference value to compare Performance Insights metrics against to determine if the metrics demonstrate anomalous behavior.',
  },
)

export type PerformanceInsightsReferenceScalar = Static<
  typeof PerformanceInsightsReferenceScalarSchema
>

export const PerformanceInsightsReferenceMetricSchema = Type.Object(
  {
    MetricQuery: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricQuerySchema,
        Type.Any({ description: 'A query to be processed on the metric.' }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsReferenceMetric',
    description: 'Information about a reference metric used to evaluate Performance Insights.',
  },
)

export type PerformanceInsightsReferenceMetric = Static<
  typeof PerformanceInsightsReferenceMetricSchema
>

export const PerformanceInsightsReferenceComparisonValuesSchema = Type.Object(
  {
    ReferenceScalar: Type.Optional(
      Type.Intersect([
        PerformanceInsightsReferenceScalarSchema,
        Type.Any({
          description:
            'A scalar value DevOps Guru for a metric that DevOps Guru compares to actual metric values. This reference value is used to determine if an actual metric value should be considered anomalous.',
        }),
      ]),
    ),
    ReferenceMetric: Type.Optional(
      Type.Intersect([
        PerformanceInsightsReferenceMetricSchema,
        Type.Any({
          description:
            'A metric that DevOps Guru compares to actual metric values. This reference metric is used to determine if an actual metric should be considered anomalous.',
        }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsReferenceComparisonValues',
    description:
      'Reference scalar values and other metrics that DevOps Guru displays on a graph in its console along with the actual metrics it analyzed. Compare these reference values to your actual metrics to help you understand anomalous behavior that DevOps Guru detected.',
  },
)

export type PerformanceInsightsReferenceComparisonValues = Static<
  typeof PerformanceInsightsReferenceComparisonValuesSchema
>

export const PerformanceInsightsReferenceDataSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        PerformanceInsightsReferenceNameSchema,
        Type.Any({ description: 'The name of the reference data.' }),
      ]),
    ),
    ComparisonValues: Type.Optional(
      Type.Intersect([
        PerformanceInsightsReferenceComparisonValuesSchema,
        Type.Any({
          description:
            'The specific reference values used to evaluate the Performance Insights. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceComparisonValues.html">PerformanceInsightsReferenceComparisonValues</a> </code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsReferenceData',
    description:
      'Reference data used to evaluate Performance Insights to determine if its performance is anomalous or not.',
  },
)

export type PerformanceInsightsReferenceData = Static<typeof PerformanceInsightsReferenceDataSchema>

export const PerformanceInsightsReferenceDataListSchema = Type.Array(
  PerformanceInsightsReferenceDataSchema,
  { ref: 'PerformanceInsightsReferenceDataList' },
)

export type PerformanceInsightsReferenceDataList = Static<
  typeof PerformanceInsightsReferenceDataListSchema
>

export const PerformanceInsightsStatTypeSchema = Type.String({ ref: 'PerformanceInsightsStatType' })

export type PerformanceInsightsStatType = Static<typeof PerformanceInsightsStatTypeSchema>

export const PerformanceInsightsStatSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        PerformanceInsightsStatTypeSchema,
        Type.Any({ description: 'The statistic type.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        PerformanceInsightsValueDoubleSchema,
        Type.Any({ description: 'The value of the statistic.' }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsStat',
    description: 'A statistic in a Performance Insights collection.',
  },
)

export type PerformanceInsightsStat = Static<typeof PerformanceInsightsStatSchema>

export const PerformanceInsightsStatsSchema = Type.Array(PerformanceInsightsStatSchema, {
  ref: 'PerformanceInsightsStats',
})

export type PerformanceInsightsStats = Static<typeof PerformanceInsightsStatsSchema>

export const PerformanceInsightsMetricsDetailSchema = Type.Object(
  {
    MetricDisplayName: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricDisplayNameSchema,
        Type.Any({ description: 'The name used for a specific Performance Insights metric.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricUnitSchema,
        Type.Any({
          description: 'The unit of measure for a metric. For example, a session or a process.',
        }),
      ]),
    ),
    MetricQuery: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricQuerySchema,
        Type.Any({
          description:
            'A single query to be processed for the metric. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsMetricQuery.html">PerformanceInsightsMetricQuery</a> </code>.',
        }),
      ]),
    ),
    ReferenceData: Type.Optional(
      Type.Intersect([
        PerformanceInsightsReferenceDataListSchema,
        Type.Any({
          description:
            ' For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceData.html">PerformanceInsightsReferenceData</a> </code>. ',
        }),
      ]),
    ),
    StatsAtAnomaly: Type.Optional(
      Type.Intersect([
        PerformanceInsightsStatsSchema,
        Type.Any({
          description: 'The metric statistics during the anomalous period detected by DevOps Guru;',
        }),
      ]),
    ),
    StatsAtBaseline: Type.Optional(
      Type.Intersect([
        PerformanceInsightsStatsSchema,
        Type.Any({
          description:
            'Typical metric statistics that are not considered anomalous. When DevOps Guru analyzes metrics, it compares them to <code>StatsAtBaseline</code> to help determine if they are anomalous.',
        }),
      ]),
    ),
  },
  {
    ref: 'PerformanceInsightsMetricsDetail',
    description:
      '<p>Details about Performance Insights metrics.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  },
)

export type PerformanceInsightsMetricsDetail = Static<typeof PerformanceInsightsMetricsDetailSchema>

export const PerformanceInsightsMetricsDetailsSchema = Type.Array(
  PerformanceInsightsMetricsDetailSchema,
  { ref: 'PerformanceInsightsMetricsDetails' },
)

export type PerformanceInsightsMetricsDetails = Static<
  typeof PerformanceInsightsMetricsDetailsSchema
>

export const AnomalySourceDetailsSchema = Type.Object(
  {
    CloudWatchMetrics: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsDetailsSchema,
        Type.Any({
          description:
            'An array of <code>CloudWatchMetricsDetail</code> objects that contain information about analyzed CloudWatch metrics that show anomalous behavior. ',
        }),
      ]),
    ),
    PerformanceInsightsMetrics: Type.Optional(
      Type.Intersect([
        PerformanceInsightsMetricsDetailsSchema,
        Type.Any({
          description:
            'An array of <code>PerformanceInsightsMetricsDetail</code> objects that contain information about analyzed Performance Insights metrics that show anomalous behavior.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalySourceDetails',
    description:
      ' Details about the source of the anomalous operational data that triggered the anomaly.',
  },
)

export type AnomalySourceDetails = Static<typeof AnomalySourceDetailsSchema>

export const InsightIdSchema = Type.String({
  ref: 'InsightId',
  pattern: '^[\\w-]*$',
  minLength: 1,
  maxLength: 100,
})

export type InsightId = Static<typeof InsightIdSchema>

export const StackNameSchema = Type.String({
  ref: 'StackName',
  pattern: '^[a-zA-Z*]+[a-zA-Z0-9-]*$',
  minLength: 1,
  maxLength: 128,
})

export type StackName = Static<typeof StackNameSchema>

export const StackNamesSchema = Type.Array(StackNameSchema, { ref: 'StackNames' })

export type StackNames = Static<typeof StackNamesSchema>

export const CloudFormationCollectionSchema = Type.Object(
  {
    StackNames: Type.Optional(
      Type.Intersect([
        StackNamesSchema,
        Type.Any({ description: ' An array of CloudFormation stack names. ' }),
      ]),
    ),
  },
  {
    ref: 'CloudFormationCollection',
    description:
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
  },
)

export type CloudFormationCollection = Static<typeof CloudFormationCollectionSchema>

export const AppBoundaryKeySchema = Type.String({
  ref: 'AppBoundaryKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type AppBoundaryKey = Static<typeof AppBoundaryKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*|\\*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagValuesSchema = Type.Array(TagValueSchema, { ref: 'TagValues' })

export type TagValues = Static<typeof TagValuesSchema>

export const TagCollectionSchema = Type.Object(
  {
    AppBoundaryKey: Type.Intersect([
      AppBoundaryKeySchema,
      Type.Any({
        description:
          '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
      }),
    ]),
    TagValues: Type.Intersect([
      TagValuesSchema,
      Type.Any({
        description:
          "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
      }),
    ]),
  },
  {
    ref: 'TagCollection',
    description:
      '<p>A collection of Amazon Web Services tags.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
  },
)

export type TagCollection = Static<typeof TagCollectionSchema>

export const TagCollectionsSchema = Type.Array(TagCollectionSchema, { ref: 'TagCollections' })

export type TagCollections = Static<typeof TagCollectionsSchema>

export const ResourceCollectionSchema = Type.Object(
  {
    CloudFormation: Type.Optional(
      Type.Intersect([
        CloudFormationCollectionSchema,
        Type.Any({
          description:
            ' An array of the names of Amazon Web Services CloudFormation stacks. The stacks define Amazon Web Services resources that DevOps Guru analyzes. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagCollectionsSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceCollection',
    description:
      ' A collection of Amazon Web Services resources supported by DevOps Guru. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
  },
)

export type ResourceCollection = Static<typeof ResourceCollectionSchema>

export const AnomalyLimitSchema = Type.Number({ ref: 'AnomalyLimit' })

export type AnomalyLimit = Static<typeof AnomalyLimitSchema>

export const AnomalySourceSchema = Type.String({ ref: 'AnomalySource' })

export type AnomalySource = Static<typeof AnomalySourceSchema>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName' })

export type ResourceName = Static<typeof ResourceNameSchema>

export const ResourceTypeSchema = Type.String({
  ref: 'ResourceType',
  pattern: '^[a-zA-Z]+[a-zA-Z0-9-_:]*$',
  minLength: 1,
  maxLength: 256,
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const AnomalySourceMetadataSchema = Type.Object(
  {
    Source: Type.Optional(
      Type.Intersect([
        AnomalySourceSchema,
        Type.Any({ description: 'The source of the anomaly.' }),
      ]),
    ),
    SourceResourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: "The name of the anomaly's resource." }),
      ]),
    ),
    SourceResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: "The anomaly's resource type." }),
      ]),
    ),
  },
  {
    ref: 'AnomalySourceMetadata',
    description:
      'Metadata about the detection source that generates proactive anomalies. The anomaly is detected using analysis of the metric data&#x2028; over a period of time',
  },
)

export type AnomalySourceMetadata = Static<typeof AnomalySourceMetadataSchema>

export const AnomalyResourceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Amazon Web Services resource.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the Amazon Web Services resource.' }),
      ]),
    ),
  },
  {
    ref: 'AnomalyResource',
    description:
      'The Amazon Web Services resources in which DevOps Guru detected unusual behavior that resulted in the generation of an anomaly. When DevOps Guru detects multiple related anomalies, it creates and insight with details about the anomalous behavior and suggestions about how to correct the problem.',
  },
)

export type AnomalyResource = Static<typeof AnomalyResourceSchema>

export const AnomalyResourcesSchema = Type.Array(AnomalyResourceSchema, { ref: 'AnomalyResources' })

export type AnomalyResources = Static<typeof AnomalyResourcesSchema>

export const AnomalyDescriptionSchema = Type.String({ ref: 'AnomalyDescription' })

export type AnomalyDescription = Static<typeof AnomalyDescriptionSchema>

export const ProactiveAnomalySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        AnomalyIdSchema,
        Type.Any({ description: ' The ID of a proactive anomaly. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        AnomalySeveritySchema,
        Type.Any({
          description:
            'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AnomalyStatusSchema,
        Type.Any({ description: ' The status of a proactive anomaly. ' }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: " The time of the anomaly's most recent update. " }),
      ]),
    ),
    AnomalyTimeRange: Type.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: Type.Optional(
      Type.Intersect([
        AnomalyReportedTimeRangeSchema,
        Type.Any({
          description:
            ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
        }),
      ]),
    ),
    PredictionTimeRange: Type.Optional(PredictionTimeRangeSchema),
    SourceDetails: Type.Optional(
      Type.Intersect([
        AnomalySourceDetailsSchema,
        Type.Any({
          description:
            ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
        }),
      ]),
    ),
    AssociatedInsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({
          description:
            ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
        }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    Limit: Type.Optional(
      Type.Intersect([
        AnomalyLimitSchema,
        Type.Any({
          description:
            ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
        }),
      ]),
    ),
    SourceMetadata: Type.Optional(
      Type.Intersect([
        AnomalySourceMetadataSchema,
        Type.Any({ description: 'The metadata for the anomaly.' }),
      ]),
    ),
    AnomalyResources: Type.Optional(
      Type.Intersect([
        AnomalyResourcesSchema,
        Type.Any({
          description:
            'Information about a resource in which DevOps Guru detected anomalous behavior.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AnomalyDescriptionSchema,
        Type.Any({ description: ' A description of the proactive anomaly. ' }),
      ]),
    ),
  },
  {
    ref: 'ProactiveAnomaly',
    description:
      'Information about an anomaly. This object is returned by <code>ListAnomalies</code>.',
  },
)

export type ProactiveAnomaly = Static<typeof ProactiveAnomalySchema>

export const AnomalyTypeSchema = Type.Union([Type.Literal('CAUSAL'), Type.Literal('CONTEXTUAL')], {
  ref: 'AnomalyType',
})

export type AnomalyType = Static<typeof AnomalyTypeSchema>

export const AnomalyNameSchema = Type.String({ ref: 'AnomalyName' })

export type AnomalyName = Static<typeof AnomalyNameSchema>

export const ReactiveAnomalySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        AnomalyIdSchema,
        Type.Any({ description: 'The ID of the reactive anomaly. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        AnomalySeveritySchema,
        Type.Any({
          description:
            'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AnomalyStatusSchema,
        Type.Any({ description: ' The status of the anomaly. ' }),
      ]),
    ),
    AnomalyTimeRange: Type.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: Type.Optional(
      Type.Intersect([
        AnomalyReportedTimeRangeSchema,
        Type.Any({
          description:
            ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
        }),
      ]),
    ),
    SourceDetails: Type.Optional(
      Type.Intersect([
        AnomalySourceDetailsSchema,
        Type.Any({
          description:
            ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
        }),
      ]),
    ),
    AssociatedInsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({
          description:
            ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
        }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    Type: Type.Optional(
      Type.Intersect([
        AnomalyTypeSchema,
        Type.Any({
          description:
            '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AnomalyNameSchema,
        Type.Any({ description: 'The name of the reactive anomaly.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AnomalyDescriptionSchema,
        Type.Any({ description: 'A description of the reactive anomaly.' }),
      ]),
    ),
    CausalAnomalyId: Type.Optional(
      Type.Intersect([
        AnomalyIdSchema,
        Type.Any({
          description:
            'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
        }),
      ]),
    ),
    AnomalyResources: Type.Optional(
      Type.Intersect([
        AnomalyResourcesSchema,
        Type.Any({
          description:
            'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReactiveAnomaly',
    description:
      'Details about a reactive anomaly. This object is returned by <code>ListAnomalies</code>.',
  },
)

export type ReactiveAnomaly = Static<typeof ReactiveAnomalySchema>

export const DescribeAnomalyResponseSchema = Type.Object(
  {
    ProactiveAnomaly: Type.Optional(
      Type.Intersect([
        ProactiveAnomalySchema,
        Type.Any({
          description:
            ' A <code>ProactiveAnomaly</code> object that represents the requested anomaly. ',
        }),
      ]),
    ),
    ReactiveAnomaly: Type.Optional(
      Type.Intersect([
        ReactiveAnomalySchema,
        Type.Any({
          description:
            ' A <code>ReactiveAnomaly</code> object that represents the requested anomaly. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAnomalyResponse' },
)

export type DescribeAnomalyResponse = Static<typeof DescribeAnomalyResponseSchema>

export const EventSourceOptInStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'EventSourceOptInStatus' },
)

export type EventSourceOptInStatus = Static<typeof EventSourceOptInStatusSchema>

export const AmazonCodeGuruProfilerIntegrationSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        EventSourceOptInStatusSchema,
        Type.Any({
          description:
            'The status of the CodeGuru Profiler integration. Specifies if DevOps Guru is enabled to consume recommendations that are generated from Amazon CodeGuru Profiler.',
        }),
      ]),
    ),
  },
  {
    ref: 'AmazonCodeGuruProfilerIntegration',
    description:
      "Information about your account's integration with Amazon CodeGuru Profiler. This returns whether DevOps Guru is configured to consume recommendations generated from Amazon CodeGuru Profiler.",
  },
)

export type AmazonCodeGuruProfilerIntegration = Static<
  typeof AmazonCodeGuruProfilerIntegrationSchema
>

export const EventSourcesConfigSchema = Type.Object(
  {
    AmazonCodeGuruProfiler: Type.Optional(
      Type.Intersect([
        AmazonCodeGuruProfilerIntegrationSchema,
        Type.Any({
          description:
            'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventSourcesConfig',
    description:
      'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
  },
)

export type EventSourcesConfig = Static<typeof EventSourcesConfigSchema>

export const DescribeEventSourcesConfigResponseSchema = Type.Object(
  {
    EventSources: Type.Optional(
      Type.Intersect([
        EventSourcesConfigSchema,
        Type.Any({ description: 'Lists the event sources in the configuration.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventSourcesConfigResponse' },
)

export type DescribeEventSourcesConfigResponse = Static<
  typeof DescribeEventSourcesConfigResponseSchema
>

export const InsightFeedbackOptionSchema = Type.Union(
  [
    Type.Literal('VALID_COLLECTION'),
    Type.Literal('RECOMMENDATION_USEFUL'),
    Type.Literal('ALERT_TOO_SENSITIVE'),
    Type.Literal('DATA_NOISY_ANOMALY'),
    Type.Literal('DATA_INCORRECT'),
  ],
  { ref: 'InsightFeedbackOption' },
)

export type InsightFeedbackOption = Static<typeof InsightFeedbackOptionSchema>

export const InsightFeedbackSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([InsightIdSchema, Type.Any({ description: ' The insight feedback ID. ' })]),
    ),
    Feedback: Type.Optional(
      Type.Intersect([
        InsightFeedbackOptionSchema,
        Type.Any({ description: ' The feedback provided by the customer. ' }),
      ]),
    ),
  },
  {
    ref: 'InsightFeedback',
    description: ' Information about insight feedback received from a customer. ',
  },
)

export type InsightFeedback = Static<typeof InsightFeedbackSchema>

export const DescribeFeedbackResponseSchema = Type.Object(
  { InsightFeedback: Type.Optional(InsightFeedbackSchema) },
  { ref: 'DescribeFeedbackResponse' },
)

export type DescribeFeedbackResponse = Static<typeof DescribeFeedbackResponseSchema>

export const InsightNameSchema = Type.String({
  ref: 'InsightName',
  pattern: '^[\\s\\S]*$',
  minLength: 1,
  maxLength: 530,
})

export type InsightName = Static<typeof InsightNameSchema>

export const InsightStatusSchema = Type.Union([Type.Literal('ONGOING'), Type.Literal('CLOSED')], {
  ref: 'InsightStatus',
})

export type InsightStatus = Static<typeof InsightStatusSchema>

export const InsightTimeRangeSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The time when the behavior described in an insight started. ' }),
    ]),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the behavior described in an insight ended. ' }),
      ]),
    ),
  },
  {
    ref: 'InsightTimeRange',
    description:
      ' A time ranged that specifies when the observed behavior in an insight started and ended. ',
  },
)

export type InsightTimeRange = Static<typeof InsightTimeRangeSchema>

export const SsmOpsItemIdSchema = Type.String({
  ref: 'SsmOpsItemId',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 100,
})

export type SsmOpsItemId = Static<typeof SsmOpsItemIdSchema>

export const InsightDescriptionSchema = Type.String({ ref: 'InsightDescription' })

export type InsightDescription = Static<typeof InsightDescriptionSchema>

export const ProactiveInsightSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: 'The ID of the proactive insight. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        InsightNameSchema,
        Type.Any({ description: 'The name of the proactive insight. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        InsightSeveritySchema,
        Type.Any({
          description:
            'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InsightStatusSchema,
        Type.Any({ description: 'The status of the proactive insight. ' }),
      ]),
    ),
    InsightTimeRange: Type.Optional(InsightTimeRangeSchema),
    PredictionTimeRange: Type.Optional(PredictionTimeRangeSchema),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    SsmOpsItemId: Type.Optional(
      Type.Intersect([
        SsmOpsItemIdSchema,
        Type.Any({
          description:
            ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        InsightDescriptionSchema,
        Type.Any({ description: 'Describes the proactive insight.' }),
      ]),
    ),
  },
  {
    ref: 'ProactiveInsight',
    description:
      'Details about a proactive insight. This object is returned by <code>ListInsights</code>.',
  },
)

export type ProactiveInsight = Static<typeof ProactiveInsightSchema>

export const ReactiveInsightSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: ' The ID of a reactive insight. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        InsightNameSchema,
        Type.Any({ description: ' The name of a reactive insight. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        InsightSeveritySchema,
        Type.Any({
          description:
            'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InsightStatusSchema,
        Type.Any({ description: ' The status of a reactive insight. ' }),
      ]),
    ),
    InsightTimeRange: Type.Optional(InsightTimeRangeSchema),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    SsmOpsItemId: Type.Optional(
      Type.Intersect([
        SsmOpsItemIdSchema,
        Type.Any({
          description:
            ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        InsightDescriptionSchema,
        Type.Any({ description: 'Describes the reactive insight.' }),
      ]),
    ),
  },
  {
    ref: 'ReactiveInsight',
    description:
      ' Information about a reactive insight. This object is returned by <code>ListInsights</code>. ',
  },
)

export type ReactiveInsight = Static<typeof ReactiveInsightSchema>

export const DescribeInsightResponseSchema = Type.Object(
  {
    ProactiveInsight: Type.Optional(
      Type.Intersect([
        ProactiveInsightSchema,
        Type.Any({
          description:
            ' A <code>ProactiveInsight</code> object that represents the requested insight. ',
        }),
      ]),
    ),
    ReactiveInsight: Type.Optional(
      Type.Intersect([
        ReactiveInsightSchema,
        Type.Any({
          description:
            ' A <code>ReactiveInsight</code> object that represents the requested insight. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInsightResponse' },
)

export type DescribeInsightResponse = Static<typeof DescribeInsightResponseSchema>

export const DescribeOrganizationHealthResponseSchema = Type.Object(
  {
    OpenReactiveInsights: Type.Intersect([
      NumOpenReactiveInsightsSchema,
      Type.Any({
        description:
          'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
      }),
    ]),
    OpenProactiveInsights: Type.Intersect([
      NumOpenProactiveInsightsSchema,
      Type.Any({
        description:
          'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
      }),
    ]),
    MetricsAnalyzed: Type.Intersect([
      NumMetricsAnalyzedSchema,
      Type.Any({
        description:
          'An integer that specifies the number of metrics that have been analyzed in your organization.',
      }),
    ]),
    ResourceHours: Type.Intersect([
      ResourceHoursSchema,
      Type.Any({
        description:
          'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
      }),
    ]),
  },
  { ref: 'DescribeOrganizationHealthResponse' },
)

export type DescribeOrganizationHealthResponse = Static<
  typeof DescribeOrganizationHealthResponseSchema
>

export const AwsAccountIdSchema = Type.String({
  ref: 'AwsAccountId',
  pattern: '^\\d{12}$',
  minLength: 12,
  maxLength: 12,
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const OrganizationalUnitIdSchema = Type.String({
  ref: 'OrganizationalUnitId',
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  maxLength: 68,
})

export type OrganizationalUnitId = Static<typeof OrganizationalUnitIdSchema>

export const DescribeOrganizationOverviewResponseSchema = Type.Object(
  {
    ReactiveInsights: Type.Intersect([
      NumReactiveInsightsSchema,
      Type.Any({
        description:
          'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
      }),
    ]),
    ProactiveInsights: Type.Intersect([
      NumProactiveInsightsSchema,
      Type.Any({
        description:
          'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
      }),
    ]),
  },
  { ref: 'DescribeOrganizationOverviewResponse' },
)

export type DescribeOrganizationOverviewResponse = Static<
  typeof DescribeOrganizationOverviewResponseSchema
>

export const InsightHealthSchema = Type.Object(
  {
    OpenProactiveInsights: Type.Optional(
      Type.Intersect([
        NumOpenProactiveInsightsSchema,
        Type.Any({ description: ' The number of open proactive insights. ' }),
      ]),
    ),
    OpenReactiveInsights: Type.Optional(
      Type.Intersect([
        NumOpenReactiveInsightsSchema,
        Type.Any({ description: ' The number of open reactive insights. ' }),
      ]),
    ),
    MeanTimeToRecoverInMilliseconds: Type.Optional(
      Type.Intersect([
        MeanTimeToRecoverInMillisecondsSchema,
        Type.Any({ description: ' The Meant Time to Recover (MTTR) for the insight. ' }),
      ]),
    ),
  },
  {
    ref: 'InsightHealth',
    description:
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
  },
)

export type InsightHealth = Static<typeof InsightHealthSchema>

export const CloudFormationHealthSchema = Type.Object(
  {
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: ' The name of the CloudFormation stack. ' }),
      ]),
    ),
    Insight: Type.Optional(
      Type.Intersect([
        InsightHealthSchema,
        Type.Any({
          description:
            ' Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
        }),
      ]),
    ),
    AnalyzedResourceCount: Type.Optional(
      Type.Intersect([
        AnalyzedResourceCountSchema,
        Type.Any({
          description:
            ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services CloudFormation stack. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudFormationHealth',
    description:
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack. ',
  },
)

export type CloudFormationHealth = Static<typeof CloudFormationHealthSchema>

export const CloudFormationHealthsSchema = Type.Array(CloudFormationHealthSchema, {
  ref: 'CloudFormationHealths',
})

export type CloudFormationHealths = Static<typeof CloudFormationHealthsSchema>

export const ServiceNameSchema = Type.Union(
  [
    Type.Literal('API_GATEWAY'),
    Type.Literal('APPLICATION_ELB'),
    Type.Literal('AUTO_SCALING_GROUP'),
    Type.Literal('CLOUD_FRONT'),
    Type.Literal('DYNAMO_DB'),
    Type.Literal('EC2'),
    Type.Literal('ECS'),
    Type.Literal('EKS'),
    Type.Literal('ELASTIC_BEANSTALK'),
    Type.Literal('ELASTI_CACHE'),
    Type.Literal('ELB'),
    Type.Literal('ES'),
    Type.Literal('KINESIS'),
    Type.Literal('LAMBDA'),
    Type.Literal('NAT_GATEWAY'),
    Type.Literal('NETWORK_ELB'),
    Type.Literal('RDS'),
    Type.Literal('REDSHIFT'),
    Type.Literal('ROUTE_53'),
    Type.Literal('S3'),
    Type.Literal('SAGE_MAKER'),
    Type.Literal('SNS'),
    Type.Literal('SQS'),
    Type.Literal('STEP_FUNCTIONS'),
    Type.Literal('SWF'),
  ],
  { ref: 'ServiceName' },
)

export type ServiceName = Static<typeof ServiceNameSchema>

export const ServiceInsightHealthSchema = Type.Object(
  {
    OpenProactiveInsights: Type.Optional(
      Type.Intersect([
        NumOpenProactiveInsightsSchema,
        Type.Any({
          description: 'The number of open proactive insights in the Amazon Web Services service',
        }),
      ]),
    ),
    OpenReactiveInsights: Type.Optional(
      Type.Intersect([
        NumOpenReactiveInsightsSchema,
        Type.Any({
          description: 'The number of open reactive insights in the Amazon Web Services service',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceInsightHealth',
    description:
      'Contains the number of open proactive and reactive insights in an analyzed Amazon Web Services service.',
  },
)

export type ServiceInsightHealth = Static<typeof ServiceInsightHealthSchema>

export const ServiceHealthSchema = Type.Object(
  {
    ServiceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({ description: 'The name of the Amazon Web Services service.' }),
      ]),
    ),
    Insight: Type.Optional(
      Type.Intersect([
        ServiceInsightHealthSchema,
        Type.Any({
          description:
            'Represents the health of an Amazon Web Services service. This is a <code>ServiceInsightHealth</code> that contains the number of open proactive and reactive insights for this service.',
        }),
      ]),
    ),
    AnalyzedResourceCount: Type.Optional(
      Type.Intersect([
        AnalyzedResourceCountSchema,
        Type.Any({
          description:
            ' Number of resources that DevOps Guru is monitoring in an analyzed Amazon Web Services service. ',
        }),
      ]),
    ),
  },
  { ref: 'ServiceHealth', description: 'Represents the health of an Amazon Web Services service.' },
)

export type ServiceHealth = Static<typeof ServiceHealthSchema>

export const ServiceHealthsSchema = Type.Array(ServiceHealthSchema, { ref: 'ServiceHealths' })

export type ServiceHealths = Static<typeof ServiceHealthsSchema>

export const AccountInsightHealthSchema = Type.Object(
  {
    OpenProactiveInsights: Type.Optional(
      Type.Intersect([
        NumOpenProactiveInsightsSchema,
        Type.Any({
          description:
            'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
        }),
      ]),
    ),
    OpenReactiveInsights: Type.Optional(
      Type.Intersect([
        NumOpenReactiveInsightsSchema,
        Type.Any({
          description:
            'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountInsightHealth',
    description:
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
  },
)

export type AccountInsightHealth = Static<typeof AccountInsightHealthSchema>

export const AccountHealthSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account. ' }),
      ]),
    ),
    Insight: Type.Optional(
      Type.Intersect([
        AccountInsightHealthSchema,
        Type.Any({
          description:
            ' Information about the health of the Amazon Web Services resources in your account, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountHealth',
    description:
      ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
  },
)

export type AccountHealth = Static<typeof AccountHealthSchema>

export const AccountHealthsSchema = Type.Array(AccountHealthSchema, { ref: 'AccountHealths' })

export type AccountHealths = Static<typeof AccountHealthsSchema>

export const UuidNextTokenSchema = Type.String({
  ref: 'UuidNextToken',
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type UuidNextToken = Static<typeof UuidNextTokenSchema>

export const TagHealthSchema = Type.Object(
  {
    AppBoundaryKey: Type.Optional(
      Type.Intersect([
        AppBoundaryKeySchema,
        Type.Any({
          description:
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
      ]),
    ),
    TagValue: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            "<p>The value in an Amazon Web Services tag.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
        }),
      ]),
    ),
    Insight: Type.Optional(
      Type.Intersect([
        InsightHealthSchema,
        Type.Any({
          description:
            'Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services tag, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
        }),
      ]),
    ),
    AnalyzedResourceCount: Type.Optional(
      Type.Intersect([
        AnalyzedResourceCountSchema,
        Type.Any({
          description:
            ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services tag. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TagHealth',
    description:
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services tag <i>key</i>. ',
  },
)

export type TagHealth = Static<typeof TagHealthSchema>

export const TagHealthsSchema = Type.Array(TagHealthSchema, { ref: 'TagHealths' })

export type TagHealths = Static<typeof TagHealthsSchema>

export const DescribeOrganizationResourceCollectionHealthResponseSchema = Type.Object(
  {
    CloudFormation: Type.Optional(
      Type.Intersect([
        CloudFormationHealthsSchema,
        Type.Any({
          description:
            'The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information.',
        }),
      ]),
    ),
    Service: Type.Optional(
      Type.Intersect([
        ServiceHealthsSchema,
        Type.Any({
          description:
            'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
        }),
      ]),
    ),
    Account: Type.Optional(
      Type.Intersect([
        AccountHealthsSchema,
        Type.Any({ description: "The name of the organization's account." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagHealthsSchema,
        Type.Any({
          description:
            '<p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationResourceCollectionHealthResponse' },
)

export type DescribeOrganizationResourceCollectionHealthResponse = Static<
  typeof DescribeOrganizationResourceCollectionHealthResponseSchema
>

export const DescribeResourceCollectionHealthResponseSchema = Type.Object(
  {
    CloudFormation: Type.Optional(
      Type.Intersect([
        CloudFormationHealthsSchema,
        Type.Any({
          description:
            ' The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information. ',
        }),
      ]),
    ),
    Service: Type.Optional(
      Type.Intersect([
        ServiceHealthsSchema,
        Type.Any({
          description:
            'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagHealthsSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeResourceCollectionHealthResponse' },
)

export type DescribeResourceCollectionHealthResponse = Static<
  typeof DescribeResourceCollectionHealthResponseSchema
>

export const OptInStatusSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'OptInStatus',
  description:
    ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
})

export type OptInStatus = Static<typeof OptInStatusSchema>

export const OpsCenterIntegrationSchema = Type.Object(
  {
    OptInStatus: Type.Optional(
      Type.Intersect([
        OptInStatusSchema,
        Type.Any({
          description:
            ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OpsCenterIntegration',
    description:
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
  },
)

export type OpsCenterIntegration = Static<typeof OpsCenterIntegrationSchema>

export const LogsAnomalyDetectionIntegrationSchema = Type.Object(
  {
    OptInStatus: Type.Optional(
      Type.Intersect([
        OptInStatusSchema,
        Type.Any({
          description:
            'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'LogsAnomalyDetectionIntegration',
    description:
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. ',
  },
)

export type LogsAnomalyDetectionIntegration = Static<typeof LogsAnomalyDetectionIntegrationSchema>

export const ServiceIntegrationConfigSchema = Type.Object(
  {
    OpsCenter: Type.Optional(
      Type.Intersect([
        OpsCenterIntegrationSchema,
        Type.Any({
          description:
            ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
        }),
      ]),
    ),
    LogsAnomalyDetection: Type.Optional(
      Type.Intersect([
        LogsAnomalyDetectionIntegrationSchema,
        Type.Any({
          description:
            ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceIntegrationConfig',
    description:
      ' Information about the integration of DevOps Guru with another Amazon Web Services service, such as Amazon Web Services Systems Manager. ',
  },
)

export type ServiceIntegrationConfig = Static<typeof ServiceIntegrationConfigSchema>

export const DescribeServiceIntegrationResponseSchema = Type.Object(
  { ServiceIntegration: Type.Optional(ServiceIntegrationConfigSchema) },
  { ref: 'DescribeServiceIntegrationResponse' },
)

export type DescribeServiceIntegrationResponse = Static<
  typeof DescribeServiceIntegrationResponseSchema
>

export const CostEstimationStackNamesSchema = Type.Array(StackNameSchema, {
  ref: 'CostEstimationStackNames',
  minItems: 1,
  maxItems: 1,
})

export type CostEstimationStackNames = Static<typeof CostEstimationStackNamesSchema>

export const CloudFormationCostEstimationResourceCollectionFilterSchema = Type.Object(
  {
    StackNames: Type.Optional(
      Type.Intersect([
        CostEstimationStackNamesSchema,
        Type.Any({
          description: 'An array of CloudFormation stack names. Its size is fixed at 1 item.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudFormationCostEstimationResourceCollectionFilter',
    description:
      'Information about an Amazon Web Services CloudFormation stack used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of stacks you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
  },
)

export type CloudFormationCostEstimationResourceCollectionFilter = Static<
  typeof CloudFormationCostEstimationResourceCollectionFilterSchema
>

export const CostEstimationTagValuesSchema = Type.Array(TagValueSchema, {
  ref: 'CostEstimationTagValues',
  minItems: 1,
  maxItems: 1,
})

export type CostEstimationTagValues = Static<typeof CostEstimationTagValuesSchema>

export const TagCostEstimationResourceCollectionFilterSchema = Type.Object(
  {
    AppBoundaryKey: Type.Intersect([
      AppBoundaryKeySchema,
      Type.Any({
        description:
          '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
      }),
    ]),
    TagValues: Type.Intersect([
      CostEstimationTagValuesSchema,
      Type.Any({
        description:
          "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
      }),
    ]),
  },
  {
    ref: 'TagCostEstimationResourceCollectionFilter',
    description:
      'Information about a collection of Amazon Web Services resources that are identified by an Amazon Web Services tag. This collection of resources is used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of tags you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the tag. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
  },
)

export type TagCostEstimationResourceCollectionFilter = Static<
  typeof TagCostEstimationResourceCollectionFilterSchema
>

export const TagCostEstimationResourceCollectionFiltersSchema = Type.Array(
  TagCostEstimationResourceCollectionFilterSchema,
  { ref: 'TagCostEstimationResourceCollectionFilters' },
)

export type TagCostEstimationResourceCollectionFilters = Static<
  typeof TagCostEstimationResourceCollectionFiltersSchema
>

export const CostEstimationResourceCollectionFilterSchema = Type.Object(
  {
    CloudFormation: Type.Optional(
      Type.Intersect([
        CloudFormationCostEstimationResourceCollectionFilterSchema,
        Type.Any({
          description:
            'An object that specifies the CloudFormation stack that defines the Amazon Web Services resources used to create a monthly estimate for DevOps Guru.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagCostEstimationResourceCollectionFiltersSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services tags used to filter the resource collection that is used for a cost estimate.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'CostEstimationResourceCollectionFilter',
    description:
      'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
  },
)

export type CostEstimationResourceCollectionFilter = Static<
  typeof CostEstimationResourceCollectionFilterSchema
>

export const CostEstimationStatusSchema = Type.Union(
  [Type.Literal('ONGOING'), Type.Literal('COMPLETED')],
  { ref: 'CostEstimationStatus' },
)

export type CostEstimationStatus = Static<typeof CostEstimationStatusSchema>

export const CostEstimationServiceResourceStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'CostEstimationServiceResourceState' },
)

export type CostEstimationServiceResourceState = Static<
  typeof CostEstimationServiceResourceStateSchema
>

export const CostEstimationServiceResourceCountSchema = Type.Integer({
  ref: 'CostEstimationServiceResourceCount',
})

export type CostEstimationServiceResourceCount = Static<
  typeof CostEstimationServiceResourceCountSchema
>

export const CostSchema = Type.Number({ ref: 'Cost' })

export type Cost = Static<typeof CostSchema>

export const ServiceResourceCostSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the Amazon Web Services resource.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CostEstimationServiceResourceStateSchema,
        Type.Any({
          description:
            'The state of the resource. The resource is <code>ACTIVE</code> if it produces metrics, events, or logs within an hour, otherwise it is <code>INACTIVE</code>. You pay for the number of active Amazon Web Services resource hours analyzed for each resource. Inactive resources are not charged. ',
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        CostEstimationServiceResourceCountSchema,
        Type.Any({
          description:
            'The number of active resources analyzed for this service to create a monthly cost estimate.',
        }),
      ]),
    ),
    UnitCost: Type.Optional(
      Type.Intersect([
        CostSchema,
        Type.Any({
          description:
            'The price per hour to analyze the resources in the service. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
        }),
      ]),
    ),
    Cost: Type.Optional(
      Type.Intersect([
        CostSchema,
        Type.Any({
          description:
            'The total estimated monthly cost to analyze the active resources for this resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceResourceCost',
    description:
      'An object that contains information about the estimated monthly cost to analyze an Amazon Web Services resource. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
  },
)

export type ServiceResourceCost = Static<typeof ServiceResourceCostSchema>

export const ServiceResourceCostsSchema = Type.Array(ServiceResourceCostSchema, {
  ref: 'ServiceResourceCosts',
})

export type ServiceResourceCosts = Static<typeof ServiceResourceCostsSchema>

export const CostEstimationTimeRangeSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the cost estimation.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The end time of the cost estimation.' }),
      ]),
    ),
  },
  { ref: 'CostEstimationTimeRange', description: 'The time range of a cost estimation.' },
)

export type CostEstimationTimeRange = Static<typeof CostEstimationTimeRangeSchema>

export const GetCostEstimationResponseSchema = Type.Object(
  {
    ResourceCollection: Type.Optional(
      Type.Intersect([
        CostEstimationResourceCollectionFilterSchema,
        Type.Any({
          description:
            'The collection of the Amazon Web Services resources used to create your monthly DevOps Guru cost estimate.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CostEstimationStatusSchema,
        Type.Any({
          description:
            "The status of creating this cost estimate. If it's still in progress, the status <code>ONGOING</code> is returned. If it is finished, the status <code>COMPLETED</code> is returned.",
        }),
      ]),
    ),
    Costs: Type.Optional(
      Type.Intersect([
        ServiceResourceCostsSchema,
        Type.Any({
          description:
            'An array of <code>ResourceCost</code> objects that each contains details about the monthly cost estimate to analyze one of your Amazon Web Services resources.',
        }),
      ]),
    ),
    TimeRange: Type.Optional(
      Type.Intersect([
        CostEstimationTimeRangeSchema,
        Type.Any({ description: 'The start and end time of the cost estimation.' }),
      ]),
    ),
    TotalCost: Type.Optional(
      Type.Intersect([
        CostSchema,
        Type.Any({
          description:
            'The estimated monthly cost to analyze the Amazon Web Services resources. This value is the sum of the estimated costs to analyze each resource in the <code>Costs</code> object in this response.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostEstimationResponse' },
)

export type GetCostEstimationResponse = Static<typeof GetCostEstimationResponseSchema>

export const CloudFormationCollectionFilterSchema = Type.Object(
  {
    StackNames: Type.Optional(
      Type.Intersect([
        StackNamesSchema,
        Type.Any({ description: ' An array of CloudFormation stack names. ' }),
      ]),
    ),
  },
  {
    ref: 'CloudFormationCollectionFilter',
    description:
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
  },
)

export type CloudFormationCollectionFilter = Static<typeof CloudFormationCollectionFilterSchema>

export const TagCollectionFilterSchema = Type.Object(
  {
    AppBoundaryKey: Type.Intersect([
      AppBoundaryKeySchema,
      Type.Any({
        description:
          '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
      }),
    ]),
    TagValues: Type.Intersect([
      TagValuesSchema,
      Type.Any({
        description:
          "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
      }),
    ]),
  },
  {
    ref: 'TagCollectionFilter',
    description:
      'A collection of Amazon Web Services tags used to filter insights. This is used to return insights generated from only resources that contain the tags in the tag collection.',
  },
)

export type TagCollectionFilter = Static<typeof TagCollectionFilterSchema>

export const TagCollectionFiltersSchema = Type.Array(TagCollectionFilterSchema, {
  ref: 'TagCollectionFilters',
})

export type TagCollectionFilters = Static<typeof TagCollectionFiltersSchema>

export const ResourceCollectionFilterSchema = Type.Object(
  {
    CloudFormation: Type.Optional(
      Type.Intersect([
        CloudFormationCollectionFilterSchema,
        Type.Any({
          description:
            ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagCollectionFiltersSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceCollectionFilter',
    description:
      ' Information about a filter used to specify which Amazon Web Services resources are analyzed for anomalous behavior by DevOps Guru. ',
  },
)

export type ResourceCollectionFilter = Static<typeof ResourceCollectionFilterSchema>

export const GetResourceCollectionResponseSchema = Type.Object(
  {
    ResourceCollection: Type.Optional(
      Type.Intersect([
        ResourceCollectionFilterSchema,
        Type.Any({
          description:
            ' The requested list of Amazon Web Services resource collections. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceCollectionResponse' },
)

export type GetResourceCollectionResponse = Static<typeof GetResourceCollectionResponseSchema>

export const ProactiveAnomalySummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([AnomalyIdSchema, Type.Any({ description: 'The ID of the anomaly.' })]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        AnomalySeveritySchema,
        Type.Any({
          description:
            'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AnomalyStatusSchema,
        Type.Any({ description: 'The status of the anomaly.' }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: " The time of the anomaly's most recent update. " }),
      ]),
    ),
    AnomalyTimeRange: Type.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: Type.Optional(
      Type.Intersect([
        AnomalyReportedTimeRangeSchema,
        Type.Any({
          description:
            ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
        }),
      ]),
    ),
    PredictionTimeRange: Type.Optional(PredictionTimeRangeSchema),
    SourceDetails: Type.Optional(
      Type.Intersect([
        AnomalySourceDetailsSchema,
        Type.Any({
          description:
            ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
        }),
      ]),
    ),
    AssociatedInsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({
          description:
            ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
        }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    Limit: Type.Optional(
      Type.Intersect([
        AnomalyLimitSchema,
        Type.Any({
          description:
            ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
        }),
      ]),
    ),
    SourceMetadata: Type.Optional(
      Type.Intersect([
        AnomalySourceMetadataSchema,
        Type.Any({ description: 'The metadata of the source which detects proactive anomalies.' }),
      ]),
    ),
    AnomalyResources: Type.Optional(
      Type.Intersect([
        AnomalyResourcesSchema,
        Type.Any({
          description:
            'Information about a resource in which DevOps Guru detected anomalous behavior.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AnomalyDescriptionSchema,
        Type.Any({ description: ' A description of the proactive anomaly. ' }),
      ]),
    ),
  },
  {
    ref: 'ProactiveAnomalySummary',
    description:
      'Details about a proactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
  },
)

export type ProactiveAnomalySummary = Static<typeof ProactiveAnomalySummarySchema>

export const ProactiveAnomaliesSchema = Type.Array(ProactiveAnomalySummarySchema, {
  ref: 'ProactiveAnomalies',
})

export type ProactiveAnomalies = Static<typeof ProactiveAnomaliesSchema>

export const ReactiveAnomalySummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        AnomalyIdSchema,
        Type.Any({ description: ' The ID of the reactive anomaly. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        AnomalySeveritySchema,
        Type.Any({
          description:
            'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AnomalyStatusSchema,
        Type.Any({ description: ' The status of the reactive anomaly. ' }),
      ]),
    ),
    AnomalyTimeRange: Type.Optional(AnomalyTimeRangeSchema),
    AnomalyReportedTimeRange: Type.Optional(
      Type.Intersect([
        AnomalyReportedTimeRangeSchema,
        Type.Any({
          description:
            ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
        }),
      ]),
    ),
    SourceDetails: Type.Optional(
      Type.Intersect([
        AnomalySourceDetailsSchema,
        Type.Any({
          description:
            ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
        }),
      ]),
    ),
    AssociatedInsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({
          description:
            ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
        }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    Type: Type.Optional(
      Type.Intersect([
        AnomalyTypeSchema,
        Type.Any({
          description:
            '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AnomalyNameSchema,
        Type.Any({ description: 'The name of the reactive anomaly.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AnomalyDescriptionSchema,
        Type.Any({ description: 'A description of the reactive anomaly.' }),
      ]),
    ),
    CausalAnomalyId: Type.Optional(
      Type.Intersect([
        AnomalyIdSchema,
        Type.Any({
          description:
            'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
        }),
      ]),
    ),
    AnomalyResources: Type.Optional(
      Type.Intersect([
        AnomalyResourcesSchema,
        Type.Any({
          description:
            'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReactiveAnomalySummary',
    description:
      'Details about a reactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
  },
)

export type ReactiveAnomalySummary = Static<typeof ReactiveAnomalySummarySchema>

export const ReactiveAnomaliesSchema = Type.Array(ReactiveAnomalySummarySchema, {
  ref: 'ReactiveAnomalies',
})

export type ReactiveAnomalies = Static<typeof ReactiveAnomaliesSchema>

export const ListAnomaliesForInsightResponseSchema = Type.Object(
  {
    ProactiveAnomalies: Type.Optional(
      Type.Intersect([
        ProactiveAnomaliesSchema,
        Type.Any({
          description:
            ' An array of <code>ProactiveAnomalySummary</code> objects that represent the requested anomalies ',
        }),
      ]),
    ),
    ReactiveAnomalies: Type.Optional(
      Type.Intersect([
        ReactiveAnomaliesSchema,
        Type.Any({
          description:
            ' An array of <code>ReactiveAnomalySummary</code> objects that represent the requested anomalies ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListAnomaliesForInsightResponse' },
)

export type ListAnomaliesForInsightResponse = Static<typeof ListAnomaliesForInsightResponseSchema>

export const ServiceNamesSchema = Type.Array(ServiceNameSchema, { ref: 'ServiceNames' })

export type ServiceNames = Static<typeof ServiceNamesSchema>

export const ServiceCollectionSchema = Type.Object(
  {
    ServiceNames: Type.Optional(
      Type.Intersect([
        ServiceNamesSchema,
        Type.Any({
          description:
            'An array of strings that each specifies the name of an Amazon Web Services service.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceCollection',
    description: 'A collection of the names of Amazon Web Services services.',
  },
)

export type ServiceCollection = Static<typeof ServiceCollectionSchema>

export const LogGroupNameSchema = Type.String({ ref: 'LogGroupName', minLength: 1, maxLength: 512 })

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const NumberOfLogLinesScannedSchema = Type.Integer({ ref: 'NumberOfLogLinesScanned' })

export type NumberOfLogLinesScanned = Static<typeof NumberOfLogLinesScannedSchema>

export const LogStreamNameSchema = Type.String({
  ref: 'LogStreamName',
  minLength: 1,
  maxLength: 512,
})

export type LogStreamName = Static<typeof LogStreamNameSchema>

export const LogAnomalyTypeSchema = Type.Union(
  [
    Type.Literal('KEYWORD'),
    Type.Literal('KEYWORD_TOKEN'),
    Type.Literal('FORMAT'),
    Type.Literal('HTTP_CODE'),
    Type.Literal('BLOCK_FORMAT'),
    Type.Literal('NUMERICAL_POINT'),
    Type.Literal('NUMERICAL_NAN'),
    Type.Literal('NEW_FIELD_NAME'),
  ],
  { ref: 'LogAnomalyType' },
)

export type LogAnomalyType = Static<typeof LogAnomalyTypeSchema>

export const LogAnomalyTokenSchema = Type.String({
  ref: 'LogAnomalyToken',
  minLength: 1,
  maxLength: 2048,
})

export type LogAnomalyToken = Static<typeof LogAnomalyTokenSchema>

export const LogEventIdSchema = Type.String({ ref: 'LogEventId', minLength: 1, maxLength: 512 })

export type LogEventId = Static<typeof LogEventIdSchema>

export const ExplanationSchema = Type.String({ ref: 'Explanation', minLength: 1, maxLength: 2048 })

export type Explanation = Static<typeof ExplanationSchema>

export const NumberOfLogLinesOccurrencesSchema = Type.Integer({
  ref: 'NumberOfLogLinesOccurrences',
})

export type NumberOfLogLinesOccurrences = Static<typeof NumberOfLogLinesOccurrencesSchema>

export const LogAnomalyClassSchema = Type.Object(
  {
    LogStreamName: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({
          description:
            ' The name of the Amazon CloudWatch log stream that the anomalous log event belongs to. A log stream is a sequence of log events that share the same source. ',
        }),
      ]),
    ),
    LogAnomalyType: Type.Optional(
      Type.Intersect([
        LogAnomalyTypeSchema,
        Type.Any({ description: ' The type of log anomaly that has been detected. ' }),
      ]),
    ),
    LogAnomalyToken: Type.Optional(
      Type.Intersect([
        LogAnomalyTokenSchema,
        Type.Any({
          description:
            ' The token where the anomaly was detected. This may refer to an exception or another location, or it may be blank for log anomalies such as format anomalies. ',
        }),
      ]),
    ),
    LogEventId: Type.Optional(
      Type.Intersect([LogEventIdSchema, Type.Any({ description: ' The ID of the log event. ' })]),
    ),
    Explanation: Type.Optional(
      Type.Intersect([
        ExplanationSchema,
        Type.Any({
          description: ' The explanation for why the log event is considered an anomaly. ',
        }),
      ]),
    ),
    NumberOfLogLinesOccurrences: Type.Optional(
      Type.Intersect([
        NumberOfLogLinesOccurrencesSchema,
        Type.Any({
          description: ' The number of log lines where this anomalous log event occurs. ',
        }),
      ]),
    ),
    LogEventTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time of the first occurrence of the anomalous log event. ' }),
      ]),
    ),
  },
  {
    ref: 'LogAnomalyClass',
    description: ' Information about an anomalous log event found within a log group. ',
  },
)

export type LogAnomalyClass = Static<typeof LogAnomalyClassSchema>

export const LogAnomalyClassesSchema = Type.Array(LogAnomalyClassSchema, {
  ref: 'LogAnomalyClasses',
  minItems: 0,
  maxItems: 10,
})

export type LogAnomalyClasses = Static<typeof LogAnomalyClassesSchema>

export const LogAnomalyShowcaseSchema = Type.Object(
  {
    LogAnomalyClasses: Type.Optional(
      Type.Intersect([
        LogAnomalyClassesSchema,
        Type.Any({ description: ' A list of anomalous log events that may be related. ' }),
      ]),
    ),
  },
  {
    ref: 'LogAnomalyShowcase',
    description: ' A cluster of similar anomalous log events found within a log group. ',
  },
)

export type LogAnomalyShowcase = Static<typeof LogAnomalyShowcaseSchema>

export const LogAnomalyShowcasesSchema = Type.Array(LogAnomalyShowcaseSchema, {
  ref: 'LogAnomalyShowcases',
  minItems: 0,
  maxItems: 20,
})

export type LogAnomalyShowcases = Static<typeof LogAnomalyShowcasesSchema>

export const AnomalousLogGroupSchema = Type.Object(
  {
    LogGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({ description: ' The name of the CloudWatch log group. ' }),
      ]),
    ),
    ImpactStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The time the anomalous log events began. The impact start time indicates the time of the first log anomaly event that occurs. ',
        }),
      ]),
    ),
    ImpactEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time the anomalous log events stopped. ' }),
      ]),
    ),
    NumberOfLogLinesScanned: Type.Optional(
      Type.Intersect([
        NumberOfLogLinesScannedSchema,
        Type.Any({
          description: ' The number of log lines that were scanned for anomalous log events. ',
        }),
      ]),
    ),
    LogAnomalyShowcases: Type.Optional(
      Type.Intersect([
        LogAnomalyShowcasesSchema,
        Type.Any({
          description:
            ' The log anomalies in the log group. Each log anomaly displayed represents a cluster of similar anomalous log events. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalousLogGroup',
    description:
      ' An Amazon CloudWatch log group that contains log anomalies and is used to generate an insight. ',
  },
)

export type AnomalousLogGroup = Static<typeof AnomalousLogGroupSchema>

export const AnomalousLogGroupsSchema = Type.Array(AnomalousLogGroupSchema, {
  ref: 'AnomalousLogGroups',
})

export type AnomalousLogGroups = Static<typeof AnomalousLogGroupsSchema>

export const ListAnomalousLogGroupsResponseSchema = Type.Object(
  {
    InsightId: Type.Intersect([
      InsightIdSchema,
      Type.Any({ description: ' The ID of the insight containing the log groups. ' }),
    ]),
    AnomalousLogGroups: Type.Intersect([
      AnomalousLogGroupsSchema,
      Type.Any({
        description: ' The list of Amazon CloudWatch log groups that are related to an insight. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalousLogGroupsResponse' },
)

export type ListAnomalousLogGroupsResponse = Static<typeof ListAnomalousLogGroupsResponseSchema>

export const EventIdSchema = Type.String({ ref: 'EventId' })

export type EventId = Static<typeof EventIdSchema>

export const EventSourceSchema = Type.String({
  ref: 'EventSource',
  pattern: '^[a-z]+[a-z0-9]*\\.amazonaws\\.com|aws\\.events$',
  minLength: 10,
  maxLength: 50,
})

export type EventSource = Static<typeof EventSourceSchema>

export const EventNameSchema = Type.String({ ref: 'EventName', minLength: 0, maxLength: 50 })

export type EventName = Static<typeof EventNameSchema>

export const EventDataSourceSchema = Type.Union(
  [Type.Literal('AWS_CLOUD_TRAIL'), Type.Literal('AWS_CODE_DEPLOY')],
  { ref: 'EventDataSource' },
)

export type EventDataSource = Static<typeof EventDataSourceSchema>

export const EventClassSchema = Type.Union(
  [
    Type.Literal('INFRASTRUCTURE'),
    Type.Literal('DEPLOYMENT'),
    Type.Literal('SECURITY_CHANGE'),
    Type.Literal('CONFIG_CHANGE'),
    Type.Literal('SCHEMA_CHANGE'),
  ],
  { ref: 'EventClass' },
)

export type EventClass = Static<typeof EventClassSchema>

export const EventResourceTypeSchema = Type.String({
  ref: 'EventResourceType',
  pattern: '^.*$',
  minLength: 0,
  maxLength: 2048,
})

export type EventResourceType = Static<typeof EventResourceTypeSchema>

export const EventResourceNameSchema = Type.String({
  ref: 'EventResourceName',
  pattern: '^.*$',
  minLength: 0,
  maxLength: 2048,
})

export type EventResourceName = Static<typeof EventResourceNameSchema>

export const EventResourceArnSchema = Type.String({
  ref: 'EventResourceArn',
  pattern: '^arn:aws[-a-z]*:[a-z0-9-]*:[a-z0-9-]*:\\d{12}:.*$',
  minLength: 36,
  maxLength: 2048,
})

export type EventResourceArn = Static<typeof EventResourceArnSchema>

export const EventResourceSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        EventResourceTypeSchema,
        Type.Any({ description: ' The type of resource that emitted an event. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EventResourceNameSchema,
        Type.Any({ description: ' The name of the resource that emitted an event. ' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        EventResourceArnSchema,
        Type.Any({
          description: ' The Amazon Resource Name (ARN) of the resource that emitted an event. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EventResource',
    description:
      ' The Amazon Web Services resource that emitted an event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  },
)

export type EventResource = Static<typeof EventResourceSchema>

export const EventResourcesSchema = Type.Array(EventResourceSchema, { ref: 'EventResources' })

export type EventResources = Static<typeof EventResourcesSchema>

export const EventSchema = Type.Object(
  {
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    Id: Type.Optional(
      Type.Intersect([EventIdSchema, Type.Any({ description: ' The ID of the event. ' })]),
    ),
    Time: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' A <code>Timestamp</code> that specifies the time the event occurred. ',
        }),
      ]),
    ),
    EventSource: Type.Optional(
      Type.Intersect([
        EventSourceSchema,
        Type.Any({ description: ' The Amazon Web Services source that emitted the event. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([EventNameSchema, Type.Any({ description: ' The name of the event. ' })]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        EventDataSourceSchema,
        Type.Any({
          description:
            ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, where DevOps Guru analysis found the event. ',
        }),
      ]),
    ),
    EventClass: Type.Optional(
      Type.Intersect([
        EventClassSchema,
        Type.Any({
          description:
            ' The class of the event. The class specifies what the event is related to, such as an infrastructure change, a deployment, or a schema change. ',
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        EventResourcesSchema,
        Type.Any({
          description:
            ' An <code>EventResource</code> object that contains information about the resource that emitted the event. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Event',
    description:
      ' An Amazon Web Services resource event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  },
)

export type Event = Static<typeof EventSchema>

export const EventsSchema = Type.Array(EventSchema, { ref: 'Events' })

export type Events = Static<typeof EventsSchema>

export const ListEventsResponseSchema = Type.Object(
  {
    Events: Type.Intersect([
      EventsSchema,
      Type.Any({ description: ' A list of the requested events. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventsResponse' },
)

export type ListEventsResponse = Static<typeof ListEventsResponseSchema>

export const EventTimeRangeSchema = Type.Object(
  {
    FromTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The time when the event started. ' }),
    ]),
    ToTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The time when the event ended. ' }),
    ]),
  },
  {
    ref: 'EventTimeRange',
    description:
      ' The time range during which an Amazon Web Services event occurred. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  },
)

export type EventTimeRange = Static<typeof EventTimeRangeSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn', minLength: 20, maxLength: 2048 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const AssociatedResourceArnsSchema = Type.Array(ResourceArnSchema, {
  ref: 'AssociatedResourceArns',
})

export type AssociatedResourceArns = Static<typeof AssociatedResourceArnsSchema>

export const ProactiveInsightSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: 'The ID of the proactive insight. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        InsightNameSchema,
        Type.Any({ description: 'The name of the proactive insight. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        InsightSeveritySchema,
        Type.Any({
          description:
            'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InsightStatusSchema,
        Type.Any({ description: 'The status of the proactive insight. ' }),
      ]),
    ),
    InsightTimeRange: Type.Optional(InsightTimeRangeSchema),
    PredictionTimeRange: Type.Optional(PredictionTimeRangeSchema),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    ServiceCollection: Type.Optional(
      Type.Intersect([
        ServiceCollectionSchema,
        Type.Any({ description: 'A collection of the names of Amazon Web Services services.' }),
      ]),
    ),
    AssociatedResourceArns: Type.Optional(
      Type.Intersect([
        AssociatedResourceArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProactiveInsightSummary',
    description:
      'Details about a proactive insight. This object is returned by <code>DescribeInsight.</code> ',
  },
)

export type ProactiveInsightSummary = Static<typeof ProactiveInsightSummarySchema>

export const ProactiveInsightsSchema = Type.Array(ProactiveInsightSummarySchema, {
  ref: 'ProactiveInsights',
})

export type ProactiveInsights = Static<typeof ProactiveInsightsSchema>

export const ReactiveInsightSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: ' The ID of a reactive summary. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        InsightNameSchema,
        Type.Any({ description: ' The name of a reactive insight. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        InsightSeveritySchema,
        Type.Any({
          description:
            'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InsightStatusSchema,
        Type.Any({ description: ' The status of a reactive insight. ' }),
      ]),
    ),
    InsightTimeRange: Type.Optional(InsightTimeRangeSchema),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    ServiceCollection: Type.Optional(
      Type.Intersect([
        ServiceCollectionSchema,
        Type.Any({ description: 'A collection of the names of Amazon Web Services services.' }),
      ]),
    ),
    AssociatedResourceArns: Type.Optional(
      Type.Intersect([
        AssociatedResourceArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReactiveInsightSummary',
    description:
      ' Information about a reactive insight. This object is returned by <code>DescribeInsight.</code> ',
  },
)

export type ReactiveInsightSummary = Static<typeof ReactiveInsightSummarySchema>

export const ReactiveInsightsSchema = Type.Array(ReactiveInsightSummarySchema, {
  ref: 'ReactiveInsights',
})

export type ReactiveInsights = Static<typeof ReactiveInsightsSchema>

export const ListInsightsResponseSchema = Type.Object(
  {
    ProactiveInsights: Type.Optional(
      Type.Intersect([
        ProactiveInsightsSchema,
        Type.Any({ description: ' The returned list of proactive insights. ' }),
      ]),
    ),
    ReactiveInsights: Type.Optional(
      Type.Intersect([
        ReactiveInsightsSchema,
        Type.Any({ description: ' The returned list of reactive insights. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListInsightsResponse' },
)

export type ListInsightsResponse = Static<typeof ListInsightsResponseSchema>

export const InsightTypeSchema = Type.Union([Type.Literal('REACTIVE'), Type.Literal('PROACTIVE')], {
  ref: 'InsightType',
})

export type InsightType = Static<typeof InsightTypeSchema>

export const ListInsightsOngoingStatusFilterSchema = Type.Object(
  {
    Type: Type.Intersect([
      InsightTypeSchema,
      Type.Any({
        description:
          ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
      }),
    ]),
  },
  {
    ref: 'ListInsightsOngoingStatusFilter',
    description: ' Used to filter for insights that have the status <code>ONGOING</code>. ',
  },
)

export type ListInsightsOngoingStatusFilter = Static<typeof ListInsightsOngoingStatusFilterSchema>

export const EndTimeRangeSchema = Type.Object(
  {
    FromTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The earliest end time in the time range. ' }),
      ]),
    ),
    ToTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The latest end time in the time range. ' }),
      ]),
    ),
  },
  {
    ref: 'EndTimeRange',
    description:
      ' A range of time that specifies when anomalous behavior in an anomaly or insight ended. ',
  },
)

export type EndTimeRange = Static<typeof EndTimeRangeSchema>

export const ListInsightsClosedStatusFilterSchema = Type.Object(
  {
    Type: Type.Intersect([
      InsightTypeSchema,
      Type.Any({
        description:
          ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
      }),
    ]),
    EndTimeRange: Type.Intersect([
      EndTimeRangeSchema,
      Type.Any({
        description:
          ' A time range used to specify when the behavior of the filtered insights ended. ',
      }),
    ]),
  },
  {
    ref: 'ListInsightsClosedStatusFilter',
    description: ' Used to filter for insights that have the status <code>CLOSED</code>. ',
  },
)

export type ListInsightsClosedStatusFilter = Static<typeof ListInsightsClosedStatusFilterSchema>

export const StartTimeRangeSchema = Type.Object(
  {
    FromTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The start time of the time range. ' }),
      ]),
    ),
    ToTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The end time of the time range. ' }),
      ]),
    ),
  },
  {
    ref: 'StartTimeRange',
    description:
      ' A time range used to specify when the behavior of an insight or anomaly started. ',
  },
)

export type StartTimeRange = Static<typeof StartTimeRangeSchema>

export const ListInsightsAnyStatusFilterSchema = Type.Object(
  {
    Type: Type.Intersect([
      InsightTypeSchema,
      Type.Any({
        description:
          ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
      }),
    ]),
    StartTimeRange: Type.Intersect([
      StartTimeRangeSchema,
      Type.Any({
        description:
          ' A time range used to specify when the behavior of the filtered insights started. ',
      }),
    ]),
  },
  {
    ref: 'ListInsightsAnyStatusFilter',
    description: ' Used to filter for insights that have any status. ',
  },
)

export type ListInsightsAnyStatusFilter = Static<typeof ListInsightsAnyStatusFilterSchema>

export const MonitoredResourceNameSchema = Type.String({
  ref: 'MonitoredResourceName',
  pattern: '[\\.\\-_\\/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export type MonitoredResourceName = Static<typeof MonitoredResourceNameSchema>

export const ResourcePermissionSchema = Type.Union(
  [Type.Literal('FULL_PERMISSION'), Type.Literal('MISSING_PERMISSION')],
  { ref: 'ResourcePermission' },
)

export type ResourcePermission = Static<typeof ResourcePermissionSchema>

export const MonitoredResourceIdentifierSchema = Type.Object(
  {
    MonitoredResourceName: Type.Optional(
      Type.Intersect([
        MonitoredResourceNameSchema,
        Type.Any({ description: ' The name of the resource being monitored. ' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: ' The type of resource being monitored. ' }),
      ]),
    ),
    ResourcePermission: Type.Optional(
      Type.Intersect([
        ResourcePermissionSchema,
        Type.Any({ description: ' The permission status of a resource. ' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time at which DevOps Guru last updated this resource. ' }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
  },
  {
    ref: 'MonitoredResourceIdentifier',
    description:
      ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
  },
)

export type MonitoredResourceIdentifier = Static<typeof MonitoredResourceIdentifierSchema>

export const MonitoredResourceIdentifiersSchema = Type.Array(MonitoredResourceIdentifierSchema, {
  ref: 'MonitoredResourceIdentifiers',
})

export type MonitoredResourceIdentifiers = Static<typeof MonitoredResourceIdentifiersSchema>

export const ListMonitoredResourcesResponseSchema = Type.Object(
  {
    MonitoredResourceIdentifiers: Type.Intersect([
      MonitoredResourceIdentifiersSchema,
      Type.Any({
        description:
          ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListMonitoredResourcesResponse' },
)

export type ListMonitoredResourcesResponse = Static<typeof ListMonitoredResourcesResponseSchema>

export const ResourceTypeFilterSchema = Type.Union(
  [
    Type.Literal('LOG_GROUPS'),
    Type.Literal('CLOUDFRONT_DISTRIBUTION'),
    Type.Literal('DYNAMODB_TABLE'),
    Type.Literal('EC2_NAT_GATEWAY'),
    Type.Literal('ECS_CLUSTER'),
    Type.Literal('ECS_SERVICE'),
    Type.Literal('EKS_CLUSTER'),
    Type.Literal('ELASTIC_BEANSTALK_ENVIRONMENT'),
    Type.Literal('ELASTIC_LOAD_BALANCER_LOAD_BALANCER'),
    Type.Literal('ELASTIC_LOAD_BALANCING_V2_LOAD_BALANCER'),
    Type.Literal('ELASTIC_LOAD_BALANCING_V2_TARGET_GROUP'),
    Type.Literal('ELASTICACHE_CACHE_CLUSTER'),
    Type.Literal('ELASTICSEARCH_DOMAIN'),
    Type.Literal('KINESIS_STREAM'),
    Type.Literal('LAMBDA_FUNCTION'),
    Type.Literal('OPEN_SEARCH_SERVICE_DOMAIN'),
    Type.Literal('RDS_DB_INSTANCE'),
    Type.Literal('RDS_DB_CLUSTER'),
    Type.Literal('REDSHIFT_CLUSTER'),
    Type.Literal('ROUTE53_HOSTED_ZONE'),
    Type.Literal('ROUTE53_HEALTH_CHECK'),
    Type.Literal('S3_BUCKET'),
    Type.Literal('SAGEMAKER_ENDPOINT'),
    Type.Literal('SNS_TOPIC'),
    Type.Literal('SQS_QUEUE'),
    Type.Literal('STEP_FUNCTIONS_ACTIVITY'),
    Type.Literal('STEP_FUNCTIONS_STATE_MACHINE'),
  ],
  { ref: 'ResourceTypeFilter' },
)

export type ResourceTypeFilter = Static<typeof ResourceTypeFilterSchema>

export const ResourceTypeFiltersSchema = Type.Array(ResourceTypeFilterSchema, {
  ref: 'ResourceTypeFilters',
})

export type ResourceTypeFilters = Static<typeof ResourceTypeFiltersSchema>

export const NotificationChannelConfigSchema = Type.Object(
  {
    Sns: Type.Intersect([
      SnsChannelConfigSchema,
      Type.Any({
        description:
          '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        NotificationFilterConfigSchema,
        Type.Any({
          description:
            ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NotificationChannelConfig',
    description:
      ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
  },
)

export type NotificationChannelConfig = Static<typeof NotificationChannelConfigSchema>

export const NotificationChannelSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        NotificationChannelIdSchema,
        Type.Any({ description: ' The ID of a notification channel. ' }),
      ]),
    ),
    Config: Type.Optional(
      Type.Intersect([
        NotificationChannelConfigSchema,
        Type.Any({
          description:
            ' A <code>NotificationChannelConfig</code> object that contains information about configured notification channels. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NotificationChannel',
    description:
      '<p> Information about a notification channel. A notification channel is used to notify you when DevOps Guru creates an insight. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
  },
)

export type NotificationChannel = Static<typeof NotificationChannelSchema>

export const ChannelsSchema = Type.Array(NotificationChannelSchema, { ref: 'Channels' })

export type Channels = Static<typeof ChannelsSchema>

export const ListNotificationChannelsResponseSchema = Type.Object(
  {
    Channels: Type.Optional(
      Type.Intersect([
        ChannelsSchema,
        Type.Any({ description: ' An array that contains the requested notification channels. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListNotificationChannelsResponse' },
)

export type ListNotificationChannelsResponse = Static<typeof ListNotificationChannelsResponseSchema>

export const ProactiveOrganizationInsightSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: 'The ID of the insight summary.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account.' }),
      ]),
    ),
    OrganizationalUnitId: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdSchema,
        Type.Any({ description: 'The ID of the organizational unit.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        InsightNameSchema,
        Type.Any({ description: 'The name of the insight summary.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        InsightSeveritySchema,
        Type.Any({
          description:
            ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InsightStatusSchema,
        Type.Any({ description: ' An array of status values used to search for insights. ' }),
      ]),
    ),
    InsightTimeRange: Type.Optional(InsightTimeRangeSchema),
    PredictionTimeRange: Type.Optional(PredictionTimeRangeSchema),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    ServiceCollection: Type.Optional(ServiceCollectionSchema),
  },
  {
    ref: 'ProactiveOrganizationInsightSummary',
    description:
      'Details about a proactive insight. This object is returned by <code>DescribeInsight</code>.',
  },
)

export type ProactiveOrganizationInsightSummary = Static<
  typeof ProactiveOrganizationInsightSummarySchema
>

export const ProactiveOrganizationInsightsSchema = Type.Array(
  ProactiveOrganizationInsightSummarySchema,
  { ref: 'ProactiveOrganizationInsights' },
)

export type ProactiveOrganizationInsights = Static<typeof ProactiveOrganizationInsightsSchema>

export const ReactiveOrganizationInsightSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: 'The ID of the insight summary.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account. ' }),
      ]),
    ),
    OrganizationalUnitId: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdSchema,
        Type.Any({ description: 'The ID of the organizational unit.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        InsightNameSchema,
        Type.Any({ description: 'The name of the insight summary.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        InsightSeveritySchema,
        Type.Any({
          description:
            ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InsightStatusSchema,
        Type.Any({ description: ' An array of status values used to search for insights. ' }),
      ]),
    ),
    InsightTimeRange: Type.Optional(InsightTimeRangeSchema),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    ServiceCollection: Type.Optional(ServiceCollectionSchema),
  },
  {
    ref: 'ReactiveOrganizationInsightSummary',
    description:
      'Information about a reactive insight. This object is returned by <code>DescribeInsight</code>.',
  },
)

export type ReactiveOrganizationInsightSummary = Static<
  typeof ReactiveOrganizationInsightSummarySchema
>

export const ReactiveOrganizationInsightsSchema = Type.Array(
  ReactiveOrganizationInsightSummarySchema,
  { ref: 'ReactiveOrganizationInsights' },
)

export type ReactiveOrganizationInsights = Static<typeof ReactiveOrganizationInsightsSchema>

export const ListOrganizationInsightsResponseSchema = Type.Object(
  {
    ProactiveInsights: Type.Optional(
      Type.Intersect([
        ProactiveOrganizationInsightsSchema,
        Type.Any({
          description:
            'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
        }),
      ]),
    ),
    ReactiveInsights: Type.Optional(
      Type.Intersect([
        ReactiveOrganizationInsightsSchema,
        Type.Any({
          description:
            'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListOrganizationInsightsResponse' },
)

export type ListOrganizationInsightsResponse = Static<typeof ListOrganizationInsightsResponseSchema>

export const RecommendationDescriptionSchema = Type.String({ ref: 'RecommendationDescription' })

export type RecommendationDescription = Static<typeof RecommendationDescriptionSchema>

export const RecommendationLinkSchema = Type.String({ ref: 'RecommendationLink' })

export type RecommendationLink = Static<typeof RecommendationLinkSchema>

export const RecommendationNameSchema = Type.String({ ref: 'RecommendationName' })

export type RecommendationName = Static<typeof RecommendationNameSchema>

export const RecommendationReasonSchema = Type.String({ ref: 'RecommendationReason' })

export type RecommendationReason = Static<typeof RecommendationReasonSchema>

export const RecommendationRelatedEventNameSchema = Type.String({
  ref: 'RecommendationRelatedEventName',
})

export type RecommendationRelatedEventName = Static<typeof RecommendationRelatedEventNameSchema>

export const RecommendationRelatedEventResourceNameSchema = Type.String({
  ref: 'RecommendationRelatedEventResourceName',
})

export type RecommendationRelatedEventResourceName = Static<
  typeof RecommendationRelatedEventResourceNameSchema
>

export const RecommendationRelatedEventResourceTypeSchema = Type.String({
  ref: 'RecommendationRelatedEventResourceType',
})

export type RecommendationRelatedEventResourceType = Static<
  typeof RecommendationRelatedEventResourceTypeSchema
>

export const RecommendationRelatedEventResourceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        RecommendationRelatedEventResourceNameSchema,
        Type.Any({
          description:
            ' The name of the resource that emitted the event. This corresponds to the <code>Name</code> field in an <code>EventResource</code> object. ',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RecommendationRelatedEventResourceTypeSchema,
        Type.Any({
          description:
            ' The type of the resource that emitted the event. This corresponds to the <code>Type</code> field in an <code>EventResource</code> object. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationRelatedEventResource',
    description:
      ' Information about an Amazon Web Services resource that emitted and event that is related to a recommendation in an insight. ',
  },
)

export type RecommendationRelatedEventResource = Static<
  typeof RecommendationRelatedEventResourceSchema
>

export const RecommendationRelatedEventResourcesSchema = Type.Array(
  RecommendationRelatedEventResourceSchema,
  { ref: 'RecommendationRelatedEventResources' },
)

export type RecommendationRelatedEventResources = Static<
  typeof RecommendationRelatedEventResourcesSchema
>

export const RecommendationRelatedEventSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        RecommendationRelatedEventNameSchema,
        Type.Any({
          description:
            ' The name of the event. This corresponds to the <code>Name</code> field in an <code>Event</code> object. ',
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        RecommendationRelatedEventResourcesSchema,
        Type.Any({
          description:
            ' A <code>ResourceCollection</code> object that contains arrays of the names of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationRelatedEvent',
    description: ' Information about an event that is related to a recommendation. ',
  },
)

export type RecommendationRelatedEvent = Static<typeof RecommendationRelatedEventSchema>

export const RecommendationRelatedEventsSchema = Type.Array(RecommendationRelatedEventSchema, {
  ref: 'RecommendationRelatedEvents',
})

export type RecommendationRelatedEvents = Static<typeof RecommendationRelatedEventsSchema>

export const RecommendationRelatedAnomalyResourceNameSchema = Type.String({
  ref: 'RecommendationRelatedAnomalyResourceName',
})

export type RecommendationRelatedAnomalyResourceName = Static<
  typeof RecommendationRelatedAnomalyResourceNameSchema
>

export const RecommendationRelatedAnomalyResourceTypeSchema = Type.String({
  ref: 'RecommendationRelatedAnomalyResourceType',
})

export type RecommendationRelatedAnomalyResourceType = Static<
  typeof RecommendationRelatedAnomalyResourceTypeSchema
>

export const RecommendationRelatedAnomalyResourceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        RecommendationRelatedAnomalyResourceNameSchema,
        Type.Any({ description: ' The name of the resource. ' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RecommendationRelatedAnomalyResourceTypeSchema,
        Type.Any({
          description:
            ' The type of the resource. Resource types take the same form that is used by Amazon Web Services CloudFormation resource type identifiers, <code>service-provider::service-name::data-type-name</code>. For example, <code>AWS::RDS::DBCluster</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationRelatedAnomalyResource',
    description: ' Information about a resource in which DevOps Guru detected anomalous behavior. ',
  },
)

export type RecommendationRelatedAnomalyResource = Static<
  typeof RecommendationRelatedAnomalyResourceSchema
>

export const RecommendationRelatedAnomalyResourcesSchema = Type.Array(
  RecommendationRelatedAnomalyResourceSchema,
  { ref: 'RecommendationRelatedAnomalyResources' },
)

export type RecommendationRelatedAnomalyResources = Static<
  typeof RecommendationRelatedAnomalyResourcesSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema = Type.String({
  ref: 'RecommendationRelatedCloudWatchMetricsSourceMetricName',
})

export type RecommendationRelatedCloudWatchMetricsSourceMetricName = Static<
  typeof RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema = Type.String({
  ref: 'RecommendationRelatedCloudWatchMetricsSourceNamespace',
})

export type RecommendationRelatedCloudWatchMetricsSourceNamespace = Static<
  typeof RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceDetailSchema = Type.Object(
  {
    MetricName: Type.Optional(
      Type.Intersect([
        RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema,
        Type.Any({ description: 'The name of the CloudWatch metric.' }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema,
        Type.Any({
          description:
            'The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationRelatedCloudWatchMetricsSourceDetail',
    description:
      ' Information about an Amazon CloudWatch metric that is analyzed by DevOps Guru. It is one of many analyzed metrics that are used to generate insights. ',
  },
)

export type RecommendationRelatedCloudWatchMetricsSourceDetail = Static<
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceDetailsSchema = Type.Array(
  RecommendationRelatedCloudWatchMetricsSourceDetailSchema,
  { ref: 'RecommendationRelatedCloudWatchMetricsSourceDetails' },
)

export type RecommendationRelatedCloudWatchMetricsSourceDetails = Static<
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailsSchema
>

export const RecommendationRelatedAnomalySourceDetailSchema = Type.Object(
  {
    CloudWatchMetrics: Type.Optional(
      Type.Intersect([
        RecommendationRelatedCloudWatchMetricsSourceDetailsSchema,
        Type.Any({
          description:
            ' An array of <code>CloudWatchMetricsDetail</code> objects that contains information about the analyzed metrics that displayed anomalous behavior. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationRelatedAnomalySourceDetail',
    description:
      ' Contains an array of <code>RecommendationRelatedCloudWatchMetricsSourceDetail</code> objects that contain the name and namespace of an Amazon CloudWatch metric. ',
  },
)

export type RecommendationRelatedAnomalySourceDetail = Static<
  typeof RecommendationRelatedAnomalySourceDetailSchema
>

export const RelatedAnomalySourceDetailsSchema = Type.Array(
  RecommendationRelatedAnomalySourceDetailSchema,
  { ref: 'RelatedAnomalySourceDetails' },
)

export type RelatedAnomalySourceDetails = Static<typeof RelatedAnomalySourceDetailsSchema>

export const RecommendationRelatedAnomalySchema = Type.Object(
  {
    Resources: Type.Optional(
      Type.Intersect([
        RecommendationRelatedAnomalyResourcesSchema,
        Type.Any({
          description:
            ' An array of objects that represent resources in which DevOps Guru detected anomalous behavior. Each object contains the name and type of the resource. ',
        }),
      ]),
    ),
    SourceDetails: Type.Optional(
      Type.Intersect([
        RelatedAnomalySourceDetailsSchema,
        Type.Any({
          description:
            ' Information about where the anomalous behavior related the recommendation was found. For example, details in Amazon CloudWatch metrics. ',
        }),
      ]),
    ),
    AnomalyId: Type.Optional(
      Type.Intersect([
        AnomalyIdSchema,
        Type.Any({
          description: 'The ID of an anomaly that generated the insight with this recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationRelatedAnomaly',
    description: ' Information about an anomaly that is related to a recommendation. ',
  },
)

export type RecommendationRelatedAnomaly = Static<typeof RecommendationRelatedAnomalySchema>

export const RecommendationRelatedAnomaliesSchema = Type.Array(RecommendationRelatedAnomalySchema, {
  ref: 'RecommendationRelatedAnomalies',
})

export type RecommendationRelatedAnomalies = Static<typeof RecommendationRelatedAnomaliesSchema>

export const RecommendationCategorySchema = Type.String({ ref: 'RecommendationCategory' })

export type RecommendationCategory = Static<typeof RecommendationCategorySchema>

export const RecommendationSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        RecommendationDescriptionSchema,
        Type.Any({ description: ' A description of the problem. ' }),
      ]),
    ),
    Link: Type.Optional(
      Type.Intersect([
        RecommendationLinkSchema,
        Type.Any({ description: ' A hyperlink to information to help you address the problem. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        RecommendationNameSchema,
        Type.Any({ description: ' The name of the recommendation. ' }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        RecommendationReasonSchema,
        Type.Any({
          description: ' The reason DevOps Guru flagged the anomalous behavior as a problem. ',
        }),
      ]),
    ),
    RelatedEvents: Type.Optional(
      Type.Intersect([
        RecommendationRelatedEventsSchema,
        Type.Any({
          description:
            " Events that are related to the problem. Use these events to learn more about what's happening and to help address the issue. ",
        }),
      ]),
    ),
    RelatedAnomalies: Type.Optional(
      Type.Intersect([
        RecommendationRelatedAnomaliesSchema,
        Type.Any({
          description:
            " Anomalies that are related to the problem. Use these Anomalies to learn more about what's happening and to help address the issue. ",
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        RecommendationCategorySchema,
        Type.Any({ description: 'The category type of the recommendation.' }),
      ]),
    ),
  },
  {
    ref: 'Recommendation',
    description:
      ' Recommendation information to help you remediate detected anomalous behavior that generated an insight. ',
  },
)

export type Recommendation = Static<typeof RecommendationSchema>

export const RecommendationsSchema = Type.Array(RecommendationSchema, {
  ref: 'Recommendations',
  minItems: 0,
  maxItems: 10,
})

export type Recommendations = Static<typeof RecommendationsSchema>

export const ListRecommendationsResponseSchema = Type.Object(
  {
    Recommendations: Type.Optional(
      Type.Intersect([
        RecommendationsSchema,
        Type.Any({ description: ' An array of the requested recommendations. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecommendationsResponse' },
)

export type ListRecommendationsResponse = Static<typeof ListRecommendationsResponseSchema>

export const PutFeedbackResponseSchema = Type.Object({}, { ref: 'PutFeedbackResponse' })

export type PutFeedbackResponse = Static<typeof PutFeedbackResponseSchema>

export const RemoveNotificationChannelResponseSchema = Type.Object(
  {},
  { ref: 'RemoveNotificationChannelResponse' },
)

export type RemoveNotificationChannelResponse = Static<
  typeof RemoveNotificationChannelResponseSchema
>

export const SearchInsightsResponseSchema = Type.Object(
  {
    ProactiveInsights: Type.Optional(
      Type.Intersect([
        ProactiveInsightsSchema,
        Type.Any({ description: ' The returned proactive insights. ' }),
      ]),
    ),
    ReactiveInsights: Type.Optional(
      Type.Intersect([
        ReactiveInsightsSchema,
        Type.Any({ description: ' The returned reactive insights. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'SearchInsightsResponse' },
)

export type SearchInsightsResponse = Static<typeof SearchInsightsResponseSchema>

export const InsightStatusesSchema = Type.Array(InsightStatusSchema, {
  ref: 'InsightStatuses',
  minItems: 0,
  maxItems: 2,
})

export type InsightStatuses = Static<typeof InsightStatusesSchema>

export const SearchOrganizationInsightsResponseSchema = Type.Object(
  {
    ProactiveInsights: Type.Optional(
      Type.Intersect([
        ProactiveInsightsSchema,
        Type.Any({
          description:
            'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
        }),
      ]),
    ),
    ReactiveInsights: Type.Optional(
      Type.Intersect([
        ReactiveInsightsSchema,
        Type.Any({
          description:
            'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'SearchOrganizationInsightsResponse' },
)

export type SearchOrganizationInsightsResponse = Static<
  typeof SearchOrganizationInsightsResponseSchema
>

export const StartCostEstimationResponseSchema = Type.Object(
  {},
  { ref: 'StartCostEstimationResponse' },
)

export type StartCostEstimationResponse = Static<typeof StartCostEstimationResponseSchema>

export const UpdateEventSourcesConfigResponseSchema = Type.Object(
  {},
  { ref: 'UpdateEventSourcesConfigResponse' },
)

export type UpdateEventSourcesConfigResponse = Static<typeof UpdateEventSourcesConfigResponseSchema>

export const UpdateResourceCollectionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateResourceCollectionResponse' },
)

export type UpdateResourceCollectionResponse = Static<typeof UpdateResourceCollectionResponseSchema>

export const UpdateStackNamesSchema = Type.Array(StackNameSchema, {
  ref: 'UpdateStackNames',
  minItems: 0,
  maxItems: 100,
})

export type UpdateStackNames = Static<typeof UpdateStackNamesSchema>

export const UpdateCloudFormationCollectionFilterSchema = Type.Object(
  {
    StackNames: Type.Optional(
      Type.Intersect([
        UpdateStackNamesSchema,
        Type.Any({
          description:
            ' An array of the names of the Amazon Web Services CloudFormation stacks to update. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateCloudFormationCollectionFilter',
    description:
      ' Contains the names of Amazon Web Services CloudFormation stacks used to update a collection of stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks.',
  },
)

export type UpdateCloudFormationCollectionFilter = Static<
  typeof UpdateCloudFormationCollectionFilterSchema
>

export const UpdateTagValuesSchema = Type.Array(TagValueSchema, {
  ref: 'UpdateTagValues',
  minItems: 0,
  maxItems: 100,
})

export type UpdateTagValues = Static<typeof UpdateTagValuesSchema>

export const UpdateTagCollectionFilterSchema = Type.Object(
  {
    AppBoundaryKey: Type.Intersect([
      AppBoundaryKeySchema,
      Type.Any({
        description:
          '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
      }),
    ]),
    TagValues: Type.Intersect([
      UpdateTagValuesSchema,
      Type.Any({
        description:
          "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
      }),
    ]),
  },
  {
    ref: 'UpdateTagCollectionFilter',
    description:
      'A new collection of Amazon Web Services resources that are defined by an Amazon Web Services tag or tag <i>key</i>/<i>value</i> pair.',
  },
)

export type UpdateTagCollectionFilter = Static<typeof UpdateTagCollectionFilterSchema>

export const UpdateTagCollectionFiltersSchema = Type.Array(UpdateTagCollectionFilterSchema, {
  ref: 'UpdateTagCollectionFilters',
})

export type UpdateTagCollectionFilters = Static<typeof UpdateTagCollectionFiltersSchema>

export const UpdateServiceIntegrationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateServiceIntegrationResponse' },
)

export type UpdateServiceIntegrationResponse = Static<typeof UpdateServiceIntegrationResponseSchema>

export const OpsCenterIntegrationConfigSchema = Type.Object(
  {
    OptInStatus: Type.Optional(
      Type.Intersect([
        OptInStatusSchema,
        Type.Any({
          description:
            ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OpsCenterIntegrationConfig',
    description:
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. You can use this to update the configuration.',
  },
)

export type OpsCenterIntegrationConfig = Static<typeof OpsCenterIntegrationConfigSchema>

export const LogsAnomalyDetectionIntegrationConfigSchema = Type.Object(
  {
    OptInStatus: Type.Optional(
      Type.Intersect([
        OptInStatusSchema,
        Type.Any({
          description:
            'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'LogsAnomalyDetectionIntegrationConfig',
    description:
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. You can use this to update the configuration. ',
  },
)

export type LogsAnomalyDetectionIntegrationConfig = Static<
  typeof LogsAnomalyDetectionIntegrationConfigSchema
>

export const AccountIdListSchema = Type.Array(AwsAccountIdSchema, {
  ref: 'AccountIdList',
  minItems: 0,
  maxItems: 5,
})

export type AccountIdList = Static<typeof AccountIdListSchema>

export const AddNotificationChannelRequestSchema = Type.Object(
  {
    Config: Type.Intersect([
      NotificationChannelConfigSchema,
      Type.Any({
        description:
          ' A <code>NotificationChannelConfig</code> object that specifies what type of notification channel to add. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). ',
      }),
    ]),
  },
  { ref: 'AddNotificationChannelRequest' },
)

export type AddNotificationChannelRequest = Static<typeof AddNotificationChannelRequestSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*$',
  minLength: 1,
  maxLength: 100,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const DeleteInsightRequestSchema = Type.Object({}, { ref: 'DeleteInsightRequest' })

export type DeleteInsightRequest = Static<typeof DeleteInsightRequestSchema>

export const DescribeAccountHealthRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccountHealthRequest' },
)

export type DescribeAccountHealthRequest = Static<typeof DescribeAccountHealthRequestSchema>

export const DescribeAccountOverviewRequestSchema = Type.Object(
  {
    FromTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
      }),
    ]),
    ToTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountOverviewRequest' },
)

export type DescribeAccountOverviewRequest = Static<typeof DescribeAccountOverviewRequestSchema>

export const DescribeAnomalyRequestSchema = Type.Object({}, { ref: 'DescribeAnomalyRequest' })

export type DescribeAnomalyRequest = Static<typeof DescribeAnomalyRequestSchema>

export const DescribeEventSourcesConfigRequestSchema = Type.Object(
  {},
  { ref: 'DescribeEventSourcesConfigRequest' },
)

export type DescribeEventSourcesConfigRequest = Static<
  typeof DescribeEventSourcesConfigRequestSchema
>

export const DescribeFeedbackRequestSchema = Type.Object(
  {
    InsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: ' The ID of the insight for which the feedback was provided. ' }),
      ]),
    ),
  },
  { ref: 'DescribeFeedbackRequest' },
)

export type DescribeFeedbackRequest = Static<typeof DescribeFeedbackRequestSchema>

export const DescribeInsightRequestSchema = Type.Object({}, { ref: 'DescribeInsightRequest' })

export type DescribeInsightRequest = Static<typeof DescribeInsightRequestSchema>

export const OrganizationalUnitIdListSchema = Type.Array(OrganizationalUnitIdSchema, {
  ref: 'OrganizationalUnitIdList',
  minItems: 0,
  maxItems: 5,
})

export type OrganizationalUnitIdList = Static<typeof OrganizationalUnitIdListSchema>

export const DescribeOrganizationHealthRequestSchema = Type.Object(
  {
    AccountIds: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account.' }),
      ]),
    ),
    OrganizationalUnitIds: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdListSchema,
        Type.Any({ description: 'The ID of the organizational unit.' }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationHealthRequest' },
)

export type DescribeOrganizationHealthRequest = Static<
  typeof DescribeOrganizationHealthRequestSchema
>

export const DescribeOrganizationOverviewRequestSchema = Type.Object(
  {
    FromTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
      }),
    ]),
    ToTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
        }),
      ]),
    ),
    AccountIds: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account.' }),
      ]),
    ),
    OrganizationalUnitIds: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdListSchema,
        Type.Any({ description: 'The ID of the organizational unit.' }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationOverviewRequest' },
)

export type DescribeOrganizationOverviewRequest = Static<
  typeof DescribeOrganizationOverviewRequestSchema
>

export const OrganizationResourceCollectionTypeSchema = Type.Union(
  [
    Type.Literal('AWS_CLOUD_FORMATION'),
    Type.Literal('AWS_SERVICE'),
    Type.Literal('AWS_ACCOUNT'),
    Type.Literal('AWS_TAGS'),
  ],
  { ref: 'OrganizationResourceCollectionType' },
)

export type OrganizationResourceCollectionType = Static<
  typeof OrganizationResourceCollectionTypeSchema
>

export const OrganizationResourceCollectionMaxResultsSchema = Type.Integer({
  ref: 'OrganizationResourceCollectionMaxResults',
  minimum: 1,
  maximum: 500,
})

export type OrganizationResourceCollectionMaxResults = Static<
  typeof OrganizationResourceCollectionMaxResultsSchema
>

export const DescribeOrganizationResourceCollectionHealthRequestSchema = Type.Object(
  {
    OrganizationResourceCollectionType: Type.Intersect([
      OrganizationResourceCollectionTypeSchema,
      Type.Any({
        description:
          ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
      }),
    ]),
    AccountIds: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account.' }),
      ]),
    ),
    OrganizationalUnitIds: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdListSchema,
        Type.Any({ description: 'The ID of the organizational unit.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        OrganizationResourceCollectionMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationResourceCollectionHealthRequest' },
)

export type DescribeOrganizationResourceCollectionHealthRequest = Static<
  typeof DescribeOrganizationResourceCollectionHealthRequestSchema
>

export const ResourceCollectionTypeSchema = Type.Union(
  [Type.Literal('AWS_CLOUD_FORMATION'), Type.Literal('AWS_SERVICE'), Type.Literal('AWS_TAGS')],
  { ref: 'ResourceCollectionType' },
)

export type ResourceCollectionType = Static<typeof ResourceCollectionTypeSchema>

export const DescribeResourceCollectionHealthRequestSchema = Type.Object(
  {},
  { ref: 'DescribeResourceCollectionHealthRequest' },
)

export type DescribeResourceCollectionHealthRequest = Static<
  typeof DescribeResourceCollectionHealthRequestSchema
>

export const DescribeServiceIntegrationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeServiceIntegrationRequest' },
)

export type DescribeServiceIntegrationRequest = Static<
  typeof DescribeServiceIntegrationRequestSchema
>

export const GetCostEstimationRequestSchema = Type.Object({}, { ref: 'GetCostEstimationRequest' })

export type GetCostEstimationRequest = Static<typeof GetCostEstimationRequestSchema>

export const GetResourceCollectionRequestSchema = Type.Object(
  {},
  { ref: 'GetResourceCollectionRequest' },
)

export type GetResourceCollectionRequest = Static<typeof GetResourceCollectionRequestSchema>

export const ListAnomaliesForInsightFiltersSchema = Type.Object(
  { ServiceCollection: Type.Optional(ServiceCollectionSchema) },
  {
    ref: 'ListAnomaliesForInsightFilters',
    description: ' Specifies one or more service names that are used to list anomalies. ',
  },
)

export type ListAnomaliesForInsightFilters = Static<typeof ListAnomaliesForInsightFiltersSchema>

export const ListAnomaliesForInsightMaxResultsSchema = Type.Integer({
  ref: 'ListAnomaliesForInsightMaxResults',
  minimum: 1,
  maximum: 500,
})

export type ListAnomaliesForInsightMaxResults = Static<
  typeof ListAnomaliesForInsightMaxResultsSchema
>

export const ListAnomaliesForInsightRequestSchema = Type.Object(
  {
    StartTimeRange: Type.Optional(
      Type.Intersect([
        StartTimeRangeSchema,
        Type.Any({
          description:
            ' A time range used to specify when the requested anomalies started. All returned anomalies started during this time range. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListAnomaliesForInsightMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account. ' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        ListAnomaliesForInsightFiltersSchema,
        Type.Any({
          description: ' Specifies one or more service names that are used to list anomalies. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAnomaliesForInsightRequest' },
)

export type ListAnomaliesForInsightRequest = Static<typeof ListAnomaliesForInsightRequestSchema>

export const ListAnomalousLogGroupsMaxResultsSchema = Type.Integer({
  ref: 'ListAnomalousLogGroupsMaxResults',
  minimum: 1,
  maximum: 200,
})

export type ListAnomalousLogGroupsMaxResults = Static<typeof ListAnomalousLogGroupsMaxResultsSchema>

export const ListAnomalousLogGroupsRequestSchema = Type.Object(
  {
    InsightId: Type.Intersect([
      InsightIdSchema,
      Type.Any({ description: ' The ID of the insight containing the log groups. ' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListAnomalousLogGroupsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalousLogGroupsRequest' },
)

export type ListAnomalousLogGroupsRequest = Static<typeof ListAnomalousLogGroupsRequestSchema>

export const ListEventsFiltersSchema = Type.Object(
  {
    InsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({
          description:
            ' An ID of an insight that is related to the events you want to filter for. ',
        }),
      ]),
    ),
    EventTimeRange: Type.Optional(
      Type.Intersect([
        EventTimeRangeSchema,
        Type.Any({
          description: ' A time range during which you want the filtered events to have occurred. ',
        }),
      ]),
    ),
    EventClass: Type.Optional(
      Type.Intersect([
        EventClassSchema,
        Type.Any({
          description:
            ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
        }),
      ]),
    ),
    EventSource: Type.Optional(
      Type.Intersect([
        EventSourceSchema,
        Type.Any({
          description:
            ' The Amazon Web Services source that emitted the events you want to filter for. ',
        }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        EventDataSourceSchema,
        Type.Any({
          description:
            ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
        }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
  },
  {
    ref: 'ListEventsFilters',
    description:
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
  },
)

export type ListEventsFilters = Static<typeof ListEventsFiltersSchema>

export const ListEventsMaxResultsSchema = Type.Integer({
  ref: 'ListEventsMaxResults',
  minimum: 1,
  maximum: 200,
})

export type ListEventsMaxResults = Static<typeof ListEventsMaxResultsSchema>

export const ListEventsRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      ListEventsFiltersSchema,
      Type.Any({
        description:
          ' A <code>ListEventsFilters</code> object used to specify which events to return. ',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListEventsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account. ' }),
      ]),
    ),
  },
  { ref: 'ListEventsRequest' },
)

export type ListEventsRequest = Static<typeof ListEventsRequestSchema>

export const ListInsightsAccountIdListSchema = Type.Array(AwsAccountIdSchema, {
  ref: 'ListInsightsAccountIdList',
  minItems: 0,
  maxItems: 1,
})

export type ListInsightsAccountIdList = Static<typeof ListInsightsAccountIdListSchema>

export const ListInsightsMaxResultsSchema = Type.Integer({
  ref: 'ListInsightsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListInsightsMaxResults = Static<typeof ListInsightsMaxResultsSchema>

export const ListInsightsOrganizationalUnitIdListSchema = Type.Array(OrganizationalUnitIdSchema, {
  ref: 'ListInsightsOrganizationalUnitIdList',
  minItems: 0,
  maxItems: 1,
})

export type ListInsightsOrganizationalUnitIdList = Static<
  typeof ListInsightsOrganizationalUnitIdListSchema
>

export const ListInsightsStatusFilterSchema = Type.Object(
  {
    Ongoing: Type.Optional(
      Type.Intersect([
        ListInsightsOngoingStatusFilterSchema,
        Type.Any({
          description:
            ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
        }),
      ]),
    ),
    Closed: Type.Optional(
      Type.Intersect([
        ListInsightsClosedStatusFilterSchema,
        Type.Any({
          description:
            ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
        }),
      ]),
    ),
    Any: Type.Optional(
      Type.Intersect([
        ListInsightsAnyStatusFilterSchema,
        Type.Any({
          description:
            ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListInsightsStatusFilter',
    description:
      ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
  },
)

export type ListInsightsStatusFilter = Static<typeof ListInsightsStatusFilterSchema>

export const ListInsightsRequestSchema = Type.Object(
  {
    StatusFilter: Type.Intersect([
      ListInsightsStatusFilterSchema,
      Type.Any({
        description:
          ' A filter used to filter the returned insights by their status. You can specify one status filter. ',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListInsightsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListInsightsRequest' },
)

export type ListInsightsRequest = Static<typeof ListInsightsRequestSchema>

export const ListMonitoredResourcesFiltersSchema = Type.Object(
  {
    ResourcePermission: Type.Intersect([
      ResourcePermissionSchema,
      Type.Any({ description: ' The permission status of a resource. ' }),
    ]),
    ResourceTypeFilters: Type.Intersect([
      ResourceTypeFiltersSchema,
      Type.Any({
        description: ' The type of resource that you wish to retrieve, such as log groups. ',
      }),
    ]),
  },
  {
    ref: 'ListMonitoredResourcesFilters',
    description:
      ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
  },
)

export type ListMonitoredResourcesFilters = Static<typeof ListMonitoredResourcesFiltersSchema>

export const ListMonitoredResourcesMaxResultsSchema = Type.Integer({
  ref: 'ListMonitoredResourcesMaxResults',
  minimum: 1,
  maximum: 50,
})

export type ListMonitoredResourcesMaxResults = Static<typeof ListMonitoredResourcesMaxResultsSchema>

export const ListMonitoredResourcesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ListMonitoredResourcesFiltersSchema,
        Type.Any({
          description:
            ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListMonitoredResourcesMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListMonitoredResourcesRequest' },
)

export type ListMonitoredResourcesRequest = Static<typeof ListMonitoredResourcesRequestSchema>

export const ListNotificationChannelsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListNotificationChannelsRequest' },
)

export type ListNotificationChannelsRequest = Static<typeof ListNotificationChannelsRequestSchema>

export const ListOrganizationInsightsRequestSchema = Type.Object(
  {
    StatusFilter: ListInsightsStatusFilterSchema,
    MaxResults: Type.Optional(
      Type.Intersect([
        ListInsightsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    AccountIds: Type.Optional(
      Type.Intersect([
        ListInsightsAccountIdListSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account. ' }),
      ]),
    ),
    OrganizationalUnitIds: Type.Optional(
      Type.Intersect([
        ListInsightsOrganizationalUnitIdListSchema,
        Type.Any({ description: 'The ID of the organizational unit.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListOrganizationInsightsRequest' },
)

export type ListOrganizationInsightsRequest = Static<typeof ListOrganizationInsightsRequestSchema>

export const LocaleSchema = Type.Union(
  [
    Type.Literal('DE_DE'),
    Type.Literal('EN_US'),
    Type.Literal('EN_GB'),
    Type.Literal('ES_ES'),
    Type.Literal('FR_FR'),
    Type.Literal('IT_IT'),
    Type.Literal('JA_JP'),
    Type.Literal('KO_KR'),
    Type.Literal('PT_BR'),
    Type.Literal('ZH_CN'),
    Type.Literal('ZH_TW'),
  ],
  { ref: 'Locale' },
)

export type Locale = Static<typeof LocaleSchema>

export const ListRecommendationsRequestSchema = Type.Object(
  {
    InsightId: Type.Intersect([
      InsightIdSchema,
      Type.Any({ description: ' The ID of the requested insight. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    Locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description: 'A locale that specifies the language to use for recommendations.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account. ' }),
      ]),
    ),
  },
  { ref: 'ListRecommendationsRequest' },
)

export type ListRecommendationsRequest = Static<typeof ListRecommendationsRequestSchema>

export const PerformanceInsightsMetricFilterKeySchema = Type.String({
  ref: 'PerformanceInsightsMetricFilterKey',
})

export type PerformanceInsightsMetricFilterKey = Static<
  typeof PerformanceInsightsMetricFilterKeySchema
>

export const PutFeedbackRequestSchema = Type.Object(
  {
    InsightFeedback: Type.Optional(
      Type.Intersect([
        InsightFeedbackSchema,
        Type.Any({
          description:
            ' The feedback from customers is about the recommendations in this insight. ',
        }),
      ]),
    ),
  },
  { ref: 'PutFeedbackRequest' },
)

export type PutFeedbackRequest = Static<typeof PutFeedbackRequestSchema>

export const RemoveNotificationChannelRequestSchema = Type.Object(
  {},
  { ref: 'RemoveNotificationChannelRequest' },
)

export type RemoveNotificationChannelRequest = Static<typeof RemoveNotificationChannelRequestSchema>

export const SearchInsightsAccountIdListSchema = Type.Array(AwsAccountIdSchema, {
  ref: 'SearchInsightsAccountIdList',
  minItems: 1,
  maxItems: 1,
})

export type SearchInsightsAccountIdList = Static<typeof SearchInsightsAccountIdListSchema>

export const SearchInsightsFiltersSchema = Type.Object(
  {
    Severities: Type.Optional(
      Type.Intersect([
        InsightSeveritiesSchema,
        Type.Any({ description: ' An array of severity values used to search for insights. ' }),
      ]),
    ),
    Statuses: Type.Optional(
      Type.Intersect([
        InsightStatusesSchema,
        Type.Any({ description: ' An array of status values used to search for insights. ' }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    ServiceCollection: Type.Optional(
      Type.Intersect([
        ServiceCollectionSchema,
        Type.Any({ description: 'A collection of the names of Amazon Web Services services.' }),
      ]),
    ),
  },
  {
    ref: 'SearchInsightsFilters',
    description:
      'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
  },
)

export type SearchInsightsFilters = Static<typeof SearchInsightsFiltersSchema>

export const SearchInsightsMaxResultsSchema = Type.Integer({
  ref: 'SearchInsightsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type SearchInsightsMaxResults = Static<typeof SearchInsightsMaxResultsSchema>

export const SearchInsightsRequestSchema = Type.Object(
  {
    StartTimeRange: Type.Intersect([
      StartTimeRangeSchema,
      Type.Any({
        description:
          ' The start of the time range passed in. Returned insights occurred after this time. ',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        SearchInsightsFiltersSchema,
        Type.Any({
          description:
            ' A <code>SearchInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        SearchInsightsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      InsightTypeSchema,
      Type.Any({
        description:
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      }),
    ]),
  },
  { ref: 'SearchInsightsRequest' },
)

export type SearchInsightsRequest = Static<typeof SearchInsightsRequestSchema>

export const SearchOrganizationInsightsFiltersSchema = Type.Object(
  {
    Severities: Type.Optional(
      Type.Intersect([
        InsightSeveritiesSchema,
        Type.Any({ description: ' An array of severity values used to search for insights. ' }),
      ]),
    ),
    Statuses: Type.Optional(
      Type.Intersect([
        InsightStatusesSchema,
        Type.Any({ description: ' An array of status values used to search for insights. ' }),
      ]),
    ),
    ResourceCollection: Type.Optional(ResourceCollectionSchema),
    ServiceCollection: Type.Optional(ServiceCollectionSchema),
  },
  {
    ref: 'SearchOrganizationInsightsFilters',
    description:
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
  },
)

export type SearchOrganizationInsightsFilters = Static<
  typeof SearchOrganizationInsightsFiltersSchema
>

export const SearchOrganizationInsightsMaxResultsSchema = Type.Integer({
  ref: 'SearchOrganizationInsightsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type SearchOrganizationInsightsMaxResults = Static<
  typeof SearchOrganizationInsightsMaxResultsSchema
>

export const SearchOrganizationInsightsRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      SearchInsightsAccountIdListSchema,
      Type.Any({ description: 'The ID of the Amazon Web Services account. ' }),
    ]),
    StartTimeRange: StartTimeRangeSchema,
    Filters: Type.Optional(
      Type.Intersect([
        SearchOrganizationInsightsFiltersSchema,
        Type.Any({
          description:
            ' A <code>SearchOrganizationInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        SearchOrganizationInsightsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        UuidNextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      InsightTypeSchema,
      Type.Any({
        description:
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      }),
    ]),
  },
  { ref: 'SearchOrganizationInsightsRequest' },
)

export type SearchOrganizationInsightsRequest = Static<
  typeof SearchOrganizationInsightsRequestSchema
>

export const StartCostEstimationRequestSchema = Type.Object(
  {
    ResourceCollection: Type.Intersect([
      CostEstimationResourceCollectionFilterSchema,
      Type.Any({
        description:
          'The collection of Amazon Web Services resources used to create a monthly DevOps Guru cost estimate.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'The idempotency token used to identify each cost estimate request.',
        }),
      ]),
    ),
  },
  { ref: 'StartCostEstimationRequest' },
)

export type StartCostEstimationRequest = Static<typeof StartCostEstimationRequestSchema>

export const UpdateEventSourcesConfigRequestSchema = Type.Object(
  {
    EventSources: Type.Optional(
      Type.Intersect([
        EventSourcesConfigSchema,
        Type.Any({
          description:
            'Configuration information about the integration of DevOps Guru as the Consumer via EventBridge with another AWS Service.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEventSourcesConfigRequest' },
)

export type UpdateEventSourcesConfigRequest = Static<typeof UpdateEventSourcesConfigRequestSchema>

export const UpdateResourceCollectionActionSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('REMOVE')],
  { ref: 'UpdateResourceCollectionAction' },
)

export type UpdateResourceCollectionAction = Static<typeof UpdateResourceCollectionActionSchema>

export const UpdateResourceCollectionFilterSchema = Type.Object(
  {
    CloudFormation: Type.Optional(
      Type.Intersect([
        UpdateCloudFormationCollectionFilterSchema,
        Type.Any({
          description:
            ' A collection of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        UpdateTagCollectionFiltersSchema,
        Type.Any({
          description:
            '<p>The updated Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateResourceCollectionFilter',
    description:
      ' Contains information used to update a collection of Amazon Web Services resources. ',
  },
)

export type UpdateResourceCollectionFilter = Static<typeof UpdateResourceCollectionFilterSchema>

export const UpdateResourceCollectionRequestSchema = Type.Object(
  {
    Action: Type.Intersect([
      UpdateResourceCollectionActionSchema,
      Type.Any({
        description:
          ' Specifies if the resource collection in the request is added or deleted to the resource collection. ',
      }),
    ]),
    ResourceCollection: UpdateResourceCollectionFilterSchema,
  },
  { ref: 'UpdateResourceCollectionRequest' },
)

export type UpdateResourceCollectionRequest = Static<typeof UpdateResourceCollectionRequestSchema>

export const UpdateServiceIntegrationConfigSchema = Type.Object(
  {
    OpsCenter: Type.Optional(OpsCenterIntegrationConfigSchema),
    LogsAnomalyDetection: Type.Optional(
      Type.Intersect([
        LogsAnomalyDetectionIntegrationConfigSchema,
        Type.Any({
          description:
            ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateServiceIntegrationConfig',
    description:
      ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
  },
)

export type UpdateServiceIntegrationConfig = Static<typeof UpdateServiceIntegrationConfigSchema>

export const UpdateServiceIntegrationRequestSchema = Type.Object(
  {
    ServiceIntegration: Type.Intersect([
      UpdateServiceIntegrationConfigSchema,
      Type.Any({
        description:
          ' An <code>IntegratedServiceConfig</code> object used to specify the integrated service you want to update, and whether you want to update it to enabled or disabled. ',
      }),
    ]),
  },
  { ref: 'UpdateServiceIntegrationRequest' },
)

export type UpdateServiceIntegrationRequest = Static<typeof UpdateServiceIntegrationRequestSchema>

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
