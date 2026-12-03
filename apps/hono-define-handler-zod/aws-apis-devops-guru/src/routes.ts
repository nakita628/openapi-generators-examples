import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NotificationChannelIdSchema = z
  .string()
  .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .length(36)

export type NotificationChannelId = z.infer<typeof NotificationChannelIdSchema>

export const AddNotificationChannelResponseSchema = z.object({
  Id: z.intersection(
    NotificationChannelIdSchema,
    z.any().meta({ description: ' The ID of the added notification channel. ' }),
  ),
})

export type AddNotificationChannelResponse = z.infer<typeof AddNotificationChannelResponseSchema>

export const TopicArnSchema = z
  .string()
  .regex(/^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\d{12}:[^:]+$/)
  .min(36)
  .max(1024)

export type TopicArn = z.infer<typeof TopicArnSchema>

export const SnsChannelConfigSchema = z
  .object({
    TopicArn: z
      .intersection(
        TopicArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Contains the Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
  })

export type SnsChannelConfig = z.infer<typeof SnsChannelConfigSchema>

export const InsightSeveritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH'])

export type InsightSeverity = z.infer<typeof InsightSeveritySchema>

export const InsightSeveritiesSchema = z.array(InsightSeveritySchema).min(0).max(3)

export type InsightSeverities = z.infer<typeof InsightSeveritiesSchema>

export const NotificationMessageTypeSchema = z.enum([
  'NEW_INSIGHT',
  'CLOSED_INSIGHT',
  'NEW_ASSOCIATION',
  'SEVERITY_UPGRADED',
  'NEW_RECOMMENDATION',
])

export type NotificationMessageType = z.infer<typeof NotificationMessageTypeSchema>

export const NotificationMessageTypesSchema = z.array(NotificationMessageTypeSchema).min(0).max(5)

export type NotificationMessageTypes = z.infer<typeof NotificationMessageTypesSchema>

export const NotificationFilterConfigSchema = z
  .object({
    Severities: z
      .intersection(
        InsightSeveritiesSchema,
        z
          .any()
          .meta({
            description:
              ' The severity levels that you want to receive notifications for. For example, you can choose to receive notifications only for insights with <code>HIGH</code> and <code>MEDIUM</code> severity levels. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a>. ',
          }),
      )
      .exactOptional(),
    MessageTypes: z
      .intersection(
        NotificationMessageTypesSchema,
        z
          .any()
          .meta({
            description:
              ' The events that you want to receive notifications for. For example, you can choose to receive notifications only when the severity level is upgraded or a new insight is created. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. You can choose to specify which events or message types to receive notifications for. You can also choose to specify which severity levels to receive notifications for. ',
  })

export type NotificationFilterConfig = z.infer<typeof NotificationFilterConfigSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const DeleteInsightResponseSchema = z.object({})

export type DeleteInsightResponse = z.infer<typeof DeleteInsightResponseSchema>

export const NumOpenReactiveInsightsSchema = z.int()

export type NumOpenReactiveInsights = z.infer<typeof NumOpenReactiveInsightsSchema>

export const NumOpenProactiveInsightsSchema = z.int()

export type NumOpenProactiveInsights = z.infer<typeof NumOpenProactiveInsightsSchema>

export const NumMetricsAnalyzedSchema = z.int()

export type NumMetricsAnalyzed = z.infer<typeof NumMetricsAnalyzedSchema>

export const ResourceHoursSchema = z.int()

export type ResourceHours = z.infer<typeof ResourceHoursSchema>

export const AnalyzedResourceCountSchema = z.int()

export type AnalyzedResourceCount = z.infer<typeof AnalyzedResourceCountSchema>

export const DescribeAccountHealthResponseSchema = z.object({
  OpenReactiveInsights: z.intersection(
    NumOpenReactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          ' An integer that specifies the number of open reactive insights in your Amazon Web Services account. ',
      }),
  ),
  OpenProactiveInsights: z.intersection(
    NumOpenProactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          ' An integer that specifies the number of open proactive insights in your Amazon Web Services account. ',
      }),
  ),
  MetricsAnalyzed: z.intersection(
    NumMetricsAnalyzedSchema,
    z
      .any()
      .meta({
        description:
          ' An integer that specifies the number of metrics that have been analyzed in your Amazon Web Services account. ',
      }),
  ),
  ResourceHours: z.intersection(
    ResourceHoursSchema,
    z
      .any()
      .meta({
        description:
          'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
      }),
  ),
  AnalyzedResourceCount: z
    .intersection(
      AnalyzedResourceCountSchema,
      z
        .any()
        .meta({
          description:
            ' Number of resources that DevOps Guru is monitoring in your Amazon Web Services account. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountHealthResponse = z.infer<typeof DescribeAccountHealthResponseSchema>

export const NumReactiveInsightsSchema = z.int()

export type NumReactiveInsights = z.infer<typeof NumReactiveInsightsSchema>

export const NumProactiveInsightsSchema = z.int()

export type NumProactiveInsights = z.infer<typeof NumProactiveInsightsSchema>

export const MeanTimeToRecoverInMillisecondsSchema = z.int()

export type MeanTimeToRecoverInMilliseconds = z.infer<typeof MeanTimeToRecoverInMillisecondsSchema>

export const DescribeAccountOverviewResponseSchema = z.object({
  ReactiveInsights: z.intersection(
    NumReactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          ' An integer that specifies the number of open reactive insights in your Amazon Web Services account that were created during the time range passed in. ',
      }),
  ),
  ProactiveInsights: z.intersection(
    NumProactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          ' An integer that specifies the number of open proactive insights in your Amazon Web Services account that were created during the time range passed in. ',
      }),
  ),
  MeanTimeToRecoverInMilliseconds: z.intersection(
    MeanTimeToRecoverInMillisecondsSchema,
    z
      .any()
      .meta({
        description:
          ' The Mean Time to Recover (MTTR) for all closed insights that were created during the time range passed in. ',
      }),
  ),
})

export type DescribeAccountOverviewResponse = z.infer<typeof DescribeAccountOverviewResponseSchema>

export const AnomalyIdSchema = z
  .string()
  .regex(/^[\w~.-]*$/)
  .min(1)
  .max(100)

export type AnomalyId = z.infer<typeof AnomalyIdSchema>

export const AnomalySeveritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH'])

export type AnomalySeverity = z.infer<typeof AnomalySeveritySchema>

export const AnomalyStatusSchema = z.enum(['ONGOING', 'CLOSED'])

export type AnomalyStatus = z.infer<typeof AnomalyStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AnomalyTimeRangeSchema = z
  .object({
    StartTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: ' The time when the anomalous behavior started. ' }),
    ),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the anomalous behavior ended. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A time range that specifies when the observed unusual behavior in an anomaly started and ended. This is different from <code>AnomalyReportedTimeRange</code>, which specifies the time range when DevOps Guru opens and then closes an anomaly. ',
  })

export type AnomalyTimeRange = z.infer<typeof AnomalyTimeRangeSchema>

export const AnomalyReportedTimeRangeSchema = z
  .object({
    OpenTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: ' The time when an anomaly is opened. ' }),
    ),
    CloseTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when an anomaly is closed. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A time range that specifies when DevOps Guru opens and then closes an anomaly. This is different from <code>AnomalyTimeRange</code>, which specifies the time range when DevOps Guru actually observes the anomalous behavior. ',
  })

export type AnomalyReportedTimeRange = z.infer<typeof AnomalyReportedTimeRangeSchema>

export const PredictionTimeRangeSchema = z
  .object({
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The time range during which a metric limit is expected to be exceeded. This applies to proactive insights only. ',
        }),
    ),
    EndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' The time when the behavior in a proactive insight is expected to end. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The time range during which anomalous behavior in a proactive anomaly or an insight is expected to occur. ',
  })

export type PredictionTimeRange = z.infer<typeof PredictionTimeRangeSchema>

export const CloudWatchMetricsMetricNameSchema = z.string()

export type CloudWatchMetricsMetricName = z.infer<typeof CloudWatchMetricsMetricNameSchema>

export const CloudWatchMetricsNamespaceSchema = z.string()

export type CloudWatchMetricsNamespace = z.infer<typeof CloudWatchMetricsNamespaceSchema>

export const CloudWatchMetricsDimensionNameSchema = z.string()

export type CloudWatchMetricsDimensionName = z.infer<typeof CloudWatchMetricsDimensionNameSchema>

export const CloudWatchMetricsDimensionValueSchema = z.string()

export type CloudWatchMetricsDimensionValue = z.infer<typeof CloudWatchMetricsDimensionValueSchema>

export const CloudWatchMetricsDimensionSchema = z
  .object({
    Name: z
      .intersection(
        CloudWatchMetricsDimensionNameSchema,
        z.any().meta({ description: ' The name of the CloudWatch dimension. ' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        CloudWatchMetricsDimensionValueSchema,
        z.any().meta({ description: ' The value of the CloudWatch dimension. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The dimension of an Amazon CloudWatch metric that is used when DevOps Guru analyzes the resources in your account for operational problems and anomalous behavior. A dimension is a name/value pair that is part of the identity of a metric. A metric can have up to 10 dimensions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension">Dimensions</a> in the <i>Amazon CloudWatch User Guide</i>. ',
  })

export type CloudWatchMetricsDimension = z.infer<typeof CloudWatchMetricsDimensionSchema>

export const CloudWatchMetricsDimensionsSchema = z.array(CloudWatchMetricsDimensionSchema)

export type CloudWatchMetricsDimensions = z.infer<typeof CloudWatchMetricsDimensionsSchema>

export const CloudWatchMetricsStatSchema = z.enum([
  'Sum',
  'Average',
  'SampleCount',
  'Minimum',
  'Maximum',
  'p99',
  'p90',
  'p50',
])

export type CloudWatchMetricsStat = z.infer<typeof CloudWatchMetricsStatSchema>

export const CloudWatchMetricsUnitSchema = z.string()

export type CloudWatchMetricsUnit = z.infer<typeof CloudWatchMetricsUnitSchema>

export const CloudWatchMetricsPeriodSchema = z.int()

export type CloudWatchMetricsPeriod = z.infer<typeof CloudWatchMetricsPeriodSchema>

export const MetricValueSchema = z.number()

export type MetricValue = z.infer<typeof MetricValueSchema>

export const TimestampMetricValuePairSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A <code>Timestamp</code> that specifies the time the event occurred. ',
          }),
      )
      .exactOptional(),
    MetricValue: z
      .intersection(
        MetricValueSchema,
        z
          .any()
          .meta({
            description: 'Value of the anomalous metric data point at respective Timestamp.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A pair that contains metric values at the respective timestamp.' })

export type TimestampMetricValuePair = z.infer<typeof TimestampMetricValuePairSchema>

export const TimestampMetricValuePairListSchema = z.array(TimestampMetricValuePairSchema)

export type TimestampMetricValuePairList = z.infer<typeof TimestampMetricValuePairListSchema>

export const CloudWatchMetricDataStatusCodeSchema = z.enum([
  'Complete',
  'InternalError',
  'PartialData',
])

export type CloudWatchMetricDataStatusCode = z.infer<typeof CloudWatchMetricDataStatusCodeSchema>

export const CloudWatchMetricsDataSummarySchema = z
  .object({
    TimestampMetricValuePairList: z
      .intersection(
        TimestampMetricValuePairListSchema,
        z
          .any()
          .meta({
            description: 'This is a list of Amazon CloudWatch metric values at given timestamp.',
          }),
      )
      .exactOptional(),
    StatusCode: z
      .intersection(
        CloudWatchMetricDataStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'This is an enum of the status showing whether the metric value pair list has partial or complete data, or if there was an error.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the analyzed metrics that displayed anomalous behavior. ',
  })

export type CloudWatchMetricsDataSummary = z.infer<typeof CloudWatchMetricsDataSummarySchema>

export const CloudWatchMetricsDetailSchema = z
  .object({
    MetricName: z
      .intersection(
        CloudWatchMetricsMetricNameSchema,
        z.any().meta({ description: ' The name of the CloudWatch metric. ' }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        CloudWatchMetricsNamespaceSchema,
        z
          .any()
          .meta({
            description:
              ' The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics. ',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        CloudWatchMetricsDimensionsSchema,
        z.any().meta({ description: ' An array of CloudWatch dimensions associated with ' }),
      )
      .exactOptional(),
    Stat: z
      .intersection(
        CloudWatchMetricsStatSchema,
        z
          .any()
          .meta({
            description:
              ' The type of statistic associated with the CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>. ',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        CloudWatchMetricsUnitSchema,
        z
          .any()
          .meta({
            description:
              ' The unit of measure used for the CloudWatch metric. For example, <code>Bytes</code>, <code>Seconds</code>, <code>Count</code>, and <code>Percent</code>. ',
          }),
      )
      .exactOptional(),
    Period: z
      .intersection(
        CloudWatchMetricsPeriodSchema,
        z
          .any()
          .meta({
            description:
              ' The length of time associated with the CloudWatch metric in number of seconds. ',
          }),
      )
      .exactOptional(),
    MetricDataSummary: z
      .intersection(
        CloudWatchMetricsDataSummarySchema,
        z.any().meta({ description: 'This object returns anomaly metric data.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about an Amazon CloudWatch metric. ' })

export type CloudWatchMetricsDetail = z.infer<typeof CloudWatchMetricsDetailSchema>

export const CloudWatchMetricsDetailsSchema = z.array(CloudWatchMetricsDetailSchema)

export type CloudWatchMetricsDetails = z.infer<typeof CloudWatchMetricsDetailsSchema>

export const PerformanceInsightsMetricDisplayNameSchema = z.string()

export type PerformanceInsightsMetricDisplayName = z.infer<
  typeof PerformanceInsightsMetricDisplayNameSchema
>

export const PerformanceInsightsMetricUnitSchema = z.string()

export type PerformanceInsightsMetricUnit = z.infer<typeof PerformanceInsightsMetricUnitSchema>

export const PerformanceInsightsMetricNameSchema = z.string()

export type PerformanceInsightsMetricName = z.infer<typeof PerformanceInsightsMetricNameSchema>

export const PerformanceInsightsMetricGroupSchema = z.string()

export type PerformanceInsightsMetricGroup = z.infer<typeof PerformanceInsightsMetricGroupSchema>

export const PerformanceInsightsMetricDimensionSchema = z.string()

export type PerformanceInsightsMetricDimension = z.infer<
  typeof PerformanceInsightsMetricDimensionSchema
>

export const PerformanceInsightsMetricDimensionsSchema = z.array(
  PerformanceInsightsMetricDimensionSchema,
)

export type PerformanceInsightsMetricDimensions = z.infer<
  typeof PerformanceInsightsMetricDimensionsSchema
>

export const PerformanceInsightsMetricLimitIntegerSchema = z.int().min(1).max(10)

export type PerformanceInsightsMetricLimitInteger = z.infer<
  typeof PerformanceInsightsMetricLimitIntegerSchema
>

export const PerformanceInsightsMetricDimensionGroupSchema = z
  .object({
    Group: z
      .intersection(
        PerformanceInsightsMetricGroupSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the dimension group. Its valid values are:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql</code> - The SQL that is currently executing (all engines)</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines)</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines)</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        PerformanceInsightsMetricDimensionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines)</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql.id</code> - The SQL ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql.db_id</code> - The SQL ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql.statement</code> - The SQL text that is being executed (all engines)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The SQL digest ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - SQL digest ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The SQL digest text (all engines)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines)</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PerformanceInsightsMetricLimitIntegerSchema,
        z
          .any()
          .meta({ description: 'The maximum number of items to fetch for this dimension group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions: <code>db.sql.id</code>, <code>db.sql.db_id</code>, <code>db.sql.statement</code>, and <code>db.sql.tokenized_id</code>.</p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  })

export type PerformanceInsightsMetricDimensionGroup = z.infer<
  typeof PerformanceInsightsMetricDimensionGroupSchema
>

export const PerformanceInsightsMetricFilterValueSchema = z.string()

export type PerformanceInsightsMetricFilterValue = z.infer<
  typeof PerformanceInsightsMetricFilterValueSchema
>

export const PerformanceInsightsMetricFilterMapSchema = z.record(
  z.string(),
  PerformanceInsightsMetricFilterValueSchema,
)

export type PerformanceInsightsMetricFilterMap = z.infer<
  typeof PerformanceInsightsMetricFilterMapSchema
>

export const PerformanceInsightsMetricQuerySchema = z
  .object({
    Metric: z
      .intersection(
        PerformanceInsightsMetricNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the meteric used used when querying an Performance Insights <code>GetResourceMetrics</code> API for anomaly metrics.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - a scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - the raw number of active sessions for the database engine.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
          }),
      )
      .exactOptional(),
    GroupBy: z
      .intersection(
        PerformanceInsightsMetricDimensionGroupSchema,
        z
          .any()
          .meta({
            description:
              'The specification for how to aggregate the data points from a Performance Insights <code>GetResourceMetrics</code> API query. The Performance Insights query returns all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        PerformanceInsightsMetricFilterMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more filters to apply to a Performance Insights <code>GetResourceMetrics</code> API query. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A single query to be processed. Use these parameters to query the Performance Insights <code>GetResourceMetrics</code> API to retrieve the metrics for an anomaly. For more information, see <code> <a href="https://docs.aws.amazon.com/performance-insights/latest/APIReference/API_GetResourceMetrics.html">GetResourceMetrics</a> </code> in the <i>Amazon RDS Performance Insights API Reference</i>.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  })

export type PerformanceInsightsMetricQuery = z.infer<typeof PerformanceInsightsMetricQuerySchema>

export const PerformanceInsightsReferenceNameSchema = z.string()

export type PerformanceInsightsReferenceName = z.infer<
  typeof PerformanceInsightsReferenceNameSchema
>

export const PerformanceInsightsValueDoubleSchema = z.number()

export type PerformanceInsightsValueDouble = z.infer<typeof PerformanceInsightsValueDoubleSchema>

export const PerformanceInsightsReferenceScalarSchema = z
  .object({
    Value: z
      .intersection(
        PerformanceInsightsValueDoubleSchema,
        z.any().meta({ description: 'The reference value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A reference value to compare Performance Insights metrics against to determine if the metrics demonstrate anomalous behavior.',
  })

export type PerformanceInsightsReferenceScalar = z.infer<
  typeof PerformanceInsightsReferenceScalarSchema
>

export const PerformanceInsightsReferenceMetricSchema = z
  .object({
    MetricQuery: z
      .intersection(
        PerformanceInsightsMetricQuerySchema,
        z.any().meta({ description: 'A query to be processed on the metric.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a reference metric used to evaluate Performance Insights.',
  })

export type PerformanceInsightsReferenceMetric = z.infer<
  typeof PerformanceInsightsReferenceMetricSchema
>

export const PerformanceInsightsReferenceComparisonValuesSchema = z
  .object({
    ReferenceScalar: z
      .intersection(
        PerformanceInsightsReferenceScalarSchema,
        z
          .any()
          .meta({
            description:
              'A scalar value DevOps Guru for a metric that DevOps Guru compares to actual metric values. This reference value is used to determine if an actual metric value should be considered anomalous.',
          }),
      )
      .exactOptional(),
    ReferenceMetric: z
      .intersection(
        PerformanceInsightsReferenceMetricSchema,
        z
          .any()
          .meta({
            description:
              'A metric that DevOps Guru compares to actual metric values. This reference metric is used to determine if an actual metric should be considered anomalous.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Reference scalar values and other metrics that DevOps Guru displays on a graph in its console along with the actual metrics it analyzed. Compare these reference values to your actual metrics to help you understand anomalous behavior that DevOps Guru detected.',
  })

export type PerformanceInsightsReferenceComparisonValues = z.infer<
  typeof PerformanceInsightsReferenceComparisonValuesSchema
>

export const PerformanceInsightsReferenceDataSchema = z
  .object({
    Name: z
      .intersection(
        PerformanceInsightsReferenceNameSchema,
        z.any().meta({ description: 'The name of the reference data.' }),
      )
      .exactOptional(),
    ComparisonValues: z
      .intersection(
        PerformanceInsightsReferenceComparisonValuesSchema,
        z
          .any()
          .meta({
            description:
              'The specific reference values used to evaluate the Performance Insights. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceComparisonValues.html">PerformanceInsightsReferenceComparisonValues</a> </code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Reference data used to evaluate Performance Insights to determine if its performance is anomalous or not.',
  })

export type PerformanceInsightsReferenceData = z.infer<
  typeof PerformanceInsightsReferenceDataSchema
>

export const PerformanceInsightsReferenceDataListSchema = z.array(
  PerformanceInsightsReferenceDataSchema,
)

export type PerformanceInsightsReferenceDataList = z.infer<
  typeof PerformanceInsightsReferenceDataListSchema
>

export const PerformanceInsightsStatTypeSchema = z.string()

export type PerformanceInsightsStatType = z.infer<typeof PerformanceInsightsStatTypeSchema>

export const PerformanceInsightsStatSchema = z
  .object({
    Type: z
      .intersection(
        PerformanceInsightsStatTypeSchema,
        z.any().meta({ description: 'The statistic type.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        PerformanceInsightsValueDoubleSchema,
        z.any().meta({ description: 'The value of the statistic.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A statistic in a Performance Insights collection.' })

export type PerformanceInsightsStat = z.infer<typeof PerformanceInsightsStatSchema>

export const PerformanceInsightsStatsSchema = z.array(PerformanceInsightsStatSchema)

export type PerformanceInsightsStats = z.infer<typeof PerformanceInsightsStatsSchema>

export const PerformanceInsightsMetricsDetailSchema = z
  .object({
    MetricDisplayName: z
      .intersection(
        PerformanceInsightsMetricDisplayNameSchema,
        z.any().meta({ description: 'The name used for a specific Performance Insights metric.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        PerformanceInsightsMetricUnitSchema,
        z
          .any()
          .meta({
            description: 'The unit of measure for a metric. For example, a session or a process.',
          }),
      )
      .exactOptional(),
    MetricQuery: z
      .intersection(
        PerformanceInsightsMetricQuerySchema,
        z
          .any()
          .meta({
            description:
              'A single query to be processed for the metric. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsMetricQuery.html">PerformanceInsightsMetricQuery</a> </code>.',
          }),
      )
      .exactOptional(),
    ReferenceData: z
      .intersection(
        PerformanceInsightsReferenceDataListSchema,
        z
          .any()
          .meta({
            description:
              ' For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceData.html">PerformanceInsightsReferenceData</a> </code>. ',
          }),
      )
      .exactOptional(),
    StatsAtAnomaly: z
      .intersection(
        PerformanceInsightsStatsSchema,
        z
          .any()
          .meta({
            description:
              'The metric statistics during the anomalous period detected by DevOps Guru;',
          }),
      )
      .exactOptional(),
    StatsAtBaseline: z
      .intersection(
        PerformanceInsightsStatsSchema,
        z
          .any()
          .meta({
            description:
              'Typical metric statistics that are not considered anomalous. When DevOps Guru analyzes metrics, it compares them to <code>StatsAtBaseline</code> to help determine if they are anomalous.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Details about Performance Insights metrics.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
  })

export type PerformanceInsightsMetricsDetail = z.infer<
  typeof PerformanceInsightsMetricsDetailSchema
>

export const PerformanceInsightsMetricsDetailsSchema = z.array(
  PerformanceInsightsMetricsDetailSchema,
)

export type PerformanceInsightsMetricsDetails = z.infer<
  typeof PerformanceInsightsMetricsDetailsSchema
>

export const AnomalySourceDetailsSchema = z
  .object({
    CloudWatchMetrics: z
      .intersection(
        CloudWatchMetricsDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>CloudWatchMetricsDetail</code> objects that contain information about analyzed CloudWatch metrics that show anomalous behavior. ',
          }),
      )
      .exactOptional(),
    PerformanceInsightsMetrics: z
      .intersection(
        PerformanceInsightsMetricsDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>PerformanceInsightsMetricsDetail</code> objects that contain information about analyzed Performance Insights metrics that show anomalous behavior.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Details about the source of the anomalous operational data that triggered the anomaly.',
  })

export type AnomalySourceDetails = z.infer<typeof AnomalySourceDetailsSchema>

export const InsightIdSchema = z
  .string()
  .regex(/^[\w-]*$/)
  .min(1)
  .max(100)

export type InsightId = z.infer<typeof InsightIdSchema>

export const StackNameSchema = z
  .string()
  .regex(/^[a-zA-Z*]+[a-zA-Z0-9-]*$/)
  .min(1)
  .max(128)

export type StackName = z.infer<typeof StackNameSchema>

export const StackNamesSchema = z.array(StackNameSchema)

export type StackNames = z.infer<typeof StackNamesSchema>

export const CloudFormationCollectionSchema = z
  .object({
    StackNames: z
      .intersection(
        StackNamesSchema,
        z.any().meta({ description: ' An array of CloudFormation stack names. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
  })

export type CloudFormationCollection = z.infer<typeof CloudFormationCollectionSchema>

export const AppBoundaryKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type AppBoundaryKey = z.infer<typeof AppBoundaryKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*|\*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagValuesSchema = z.array(TagValueSchema)

export type TagValues = z.infer<typeof TagValuesSchema>

export const TagCollectionSchema = z
  .object({
    AppBoundaryKey: z.intersection(
      AppBoundaryKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
    ),
    TagValues: z.intersection(
      TagValuesSchema,
      z
        .any()
        .meta({
          description:
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
        }),
    ),
  })
  .meta({
    description:
      '<p>A collection of Amazon Web Services tags.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
  })

export type TagCollection = z.infer<typeof TagCollectionSchema>

export const TagCollectionsSchema = z.array(TagCollectionSchema)

export type TagCollections = z.infer<typeof TagCollectionsSchema>

export const ResourceCollectionSchema = z
  .object({
    CloudFormation: z
      .intersection(
        CloudFormationCollectionSchema,
        z
          .any()
          .meta({
            description:
              ' An array of the names of Amazon Web Services CloudFormation stacks. The stacks define Amazon Web Services resources that DevOps Guru analyzes. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagCollectionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A collection of Amazon Web Services resources supported by DevOps Guru. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
  })

export type ResourceCollection = z.infer<typeof ResourceCollectionSchema>

export const AnomalyLimitSchema = z.number()

export type AnomalyLimit = z.infer<typeof AnomalyLimitSchema>

export const AnomalySourceSchema = z.string()

export type AnomalySource = z.infer<typeof AnomalySourceSchema>

export const ResourceNameSchema = z.string()

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ResourceTypeSchema = z
  .string()
  .regex(/^[a-zA-Z]+[a-zA-Z0-9-_:]*$/)
  .min(1)
  .max(256)

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const AnomalySourceMetadataSchema = z
  .object({
    Source: z
      .intersection(
        AnomalySourceSchema,
        z.any().meta({ description: 'The source of the anomaly.' }),
      )
      .exactOptional(),
    SourceResourceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: "The name of the anomaly's resource." }),
      )
      .exactOptional(),
    SourceResourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: "The anomaly's resource type." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata about the detection source that generates proactive anomalies. The anomaly is detected using analysis of the metric data&#x2028; over a period of time',
  })

export type AnomalySourceMetadata = z.infer<typeof AnomalySourceMetadataSchema>

export const AnomalyResourceSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the Amazon Web Services resource.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the Amazon Web Services resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon Web Services resources in which DevOps Guru detected unusual behavior that resulted in the generation of an anomaly. When DevOps Guru detects multiple related anomalies, it creates and insight with details about the anomalous behavior and suggestions about how to correct the problem.',
  })

export type AnomalyResource = z.infer<typeof AnomalyResourceSchema>

export const AnomalyResourcesSchema = z.array(AnomalyResourceSchema)

export type AnomalyResources = z.infer<typeof AnomalyResourcesSchema>

export const AnomalyDescriptionSchema = z.string()

export type AnomalyDescription = z.infer<typeof AnomalyDescriptionSchema>

export const ProactiveAnomalySchema = z
  .object({
    Id: z
      .intersection(
        AnomalyIdSchema,
        z.any().meta({ description: ' The ID of a proactive anomaly. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        AnomalySeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AnomalyStatusSchema,
        z.any().meta({ description: ' The status of a proactive anomaly. ' }),
      )
      .exactOptional(),
    UpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: " The time of the anomaly's most recent update. " }),
      )
      .exactOptional(),
    AnomalyTimeRange: AnomalyTimeRangeSchema.exactOptional(),
    AnomalyReportedTimeRange: z
      .intersection(
        AnomalyReportedTimeRangeSchema,
        z
          .any()
          .meta({
            description:
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
          }),
      )
      .exactOptional(),
    PredictionTimeRange: PredictionTimeRangeSchema.exactOptional(),
    SourceDetails: z
      .intersection(
        AnomalySourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
          }),
      )
      .exactOptional(),
    AssociatedInsightId: z
      .intersection(
        InsightIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
          }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    Limit: z
      .intersection(
        AnomalyLimitSchema,
        z
          .any()
          .meta({
            description:
              ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
          }),
      )
      .exactOptional(),
    SourceMetadata: z
      .intersection(
        AnomalySourceMetadataSchema,
        z.any().meta({ description: 'The metadata for the anomaly.' }),
      )
      .exactOptional(),
    AnomalyResources: z
      .intersection(
        AnomalyResourcesSchema,
        z
          .any()
          .meta({
            description:
              'Information about a resource in which DevOps Guru detected anomalous behavior.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AnomalyDescriptionSchema,
        z.any().meta({ description: ' A description of the proactive anomaly. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an anomaly. This object is returned by <code>ListAnomalies</code>.',
  })

export type ProactiveAnomaly = z.infer<typeof ProactiveAnomalySchema>

export const AnomalyTypeSchema = z.enum(['CAUSAL', 'CONTEXTUAL'])

export type AnomalyType = z.infer<typeof AnomalyTypeSchema>

export const AnomalyNameSchema = z.string()

export type AnomalyName = z.infer<typeof AnomalyNameSchema>

export const ReactiveAnomalySchema = z
  .object({
    Id: z
      .intersection(
        AnomalyIdSchema,
        z.any().meta({ description: 'The ID of the reactive anomaly. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        AnomalySeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AnomalyStatusSchema,
        z.any().meta({ description: ' The status of the anomaly. ' }),
      )
      .exactOptional(),
    AnomalyTimeRange: AnomalyTimeRangeSchema.exactOptional(),
    AnomalyReportedTimeRange: z
      .intersection(
        AnomalyReportedTimeRangeSchema,
        z
          .any()
          .meta({
            description:
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
          }),
      )
      .exactOptional(),
    SourceDetails: z
      .intersection(
        AnomalySourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
          }),
      )
      .exactOptional(),
    AssociatedInsightId: z
      .intersection(
        InsightIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
          }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    Type: z
      .intersection(
        AnomalyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AnomalyNameSchema,
        z.any().meta({ description: 'The name of the reactive anomaly.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AnomalyDescriptionSchema,
        z.any().meta({ description: 'A description of the reactive anomaly.' }),
      )
      .exactOptional(),
    CausalAnomalyId: z
      .intersection(
        AnomalyIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
          }),
      )
      .exactOptional(),
    AnomalyResources: z
      .intersection(
        AnomalyResourcesSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a reactive anomaly. This object is returned by <code>ListAnomalies</code>.',
  })

export type ReactiveAnomaly = z.infer<typeof ReactiveAnomalySchema>

export const DescribeAnomalyResponseSchema = z.object({
  ProactiveAnomaly: z
    .intersection(
      ProactiveAnomalySchema,
      z
        .any()
        .meta({
          description:
            ' A <code>ProactiveAnomaly</code> object that represents the requested anomaly. ',
        }),
    )
    .exactOptional(),
  ReactiveAnomaly: z
    .intersection(
      ReactiveAnomalySchema,
      z
        .any()
        .meta({
          description:
            ' A <code>ReactiveAnomaly</code> object that represents the requested anomaly. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAnomalyResponse = z.infer<typeof DescribeAnomalyResponseSchema>

export const EventSourceOptInStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type EventSourceOptInStatus = z.infer<typeof EventSourceOptInStatusSchema>

export const AmazonCodeGuruProfilerIntegrationSchema = z
  .object({
    Status: z
      .intersection(
        EventSourceOptInStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the CodeGuru Profiler integration. Specifies if DevOps Guru is enabled to consume recommendations that are generated from Amazon CodeGuru Profiler.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Information about your account's integration with Amazon CodeGuru Profiler. This returns whether DevOps Guru is configured to consume recommendations generated from Amazon CodeGuru Profiler.",
  })

export type AmazonCodeGuruProfilerIntegration = z.infer<
  typeof AmazonCodeGuruProfilerIntegrationSchema
>

export const EventSourcesConfigSchema = z
  .object({
    AmazonCodeGuruProfiler: z
      .intersection(
        AmazonCodeGuruProfilerIntegrationSchema,
        z
          .any()
          .meta({
            description:
              'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
  })

export type EventSourcesConfig = z.infer<typeof EventSourcesConfigSchema>

export const DescribeEventSourcesConfigResponseSchema = z.object({
  EventSources: z
    .intersection(
      EventSourcesConfigSchema,
      z.any().meta({ description: 'Lists the event sources in the configuration.' }),
    )
    .exactOptional(),
})

export type DescribeEventSourcesConfigResponse = z.infer<
  typeof DescribeEventSourcesConfigResponseSchema
>

export const InsightFeedbackOptionSchema = z.enum([
  'VALID_COLLECTION',
  'RECOMMENDATION_USEFUL',
  'ALERT_TOO_SENSITIVE',
  'DATA_NOISY_ANOMALY',
  'DATA_INCORRECT',
])

export type InsightFeedbackOption = z.infer<typeof InsightFeedbackOptionSchema>

export const InsightFeedbackSchema = z
  .object({
    Id: z
      .intersection(InsightIdSchema, z.any().meta({ description: ' The insight feedback ID. ' }))
      .exactOptional(),
    Feedback: z
      .intersection(
        InsightFeedbackOptionSchema,
        z.any().meta({ description: ' The feedback provided by the customer. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about insight feedback received from a customer. ' })

export type InsightFeedback = z.infer<typeof InsightFeedbackSchema>

export const DescribeFeedbackResponseSchema = z.object({
  InsightFeedback: InsightFeedbackSchema.exactOptional(),
})

export type DescribeFeedbackResponse = z.infer<typeof DescribeFeedbackResponseSchema>

export const InsightNameSchema = z
  .string()
  .regex(/^[\s\S]*$/)
  .min(1)
  .max(530)

export type InsightName = z.infer<typeof InsightNameSchema>

export const InsightStatusSchema = z.enum(['ONGOING', 'CLOSED'])

export type InsightStatus = z.infer<typeof InsightStatusSchema>

export const InsightTimeRangeSchema = z
  .object({
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: ' The time when the behavior described in an insight started. ' }),
    ),
    EndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: ' The time when the behavior described in an insight ended. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A time ranged that specifies when the observed behavior in an insight started and ended. ',
  })

export type InsightTimeRange = z.infer<typeof InsightTimeRangeSchema>

export const SsmOpsItemIdSchema = z.string().regex(/^.*$/).min(1).max(100)

export type SsmOpsItemId = z.infer<typeof SsmOpsItemIdSchema>

export const InsightDescriptionSchema = z.string()

export type InsightDescription = z.infer<typeof InsightDescriptionSchema>

export const ProactiveInsightSchema = z
  .object({
    Id: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: 'The ID of the proactive insight. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        InsightNameSchema,
        z.any().meta({ description: 'The name of the proactive insight. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        InsightSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InsightStatusSchema,
        z.any().meta({ description: 'The status of the proactive insight. ' }),
      )
      .exactOptional(),
    InsightTimeRange: InsightTimeRangeSchema.exactOptional(),
    PredictionTimeRange: PredictionTimeRangeSchema.exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    SsmOpsItemId: z
      .intersection(
        SsmOpsItemIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        InsightDescriptionSchema,
        z.any().meta({ description: 'Describes the proactive insight.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a proactive insight. This object is returned by <code>ListInsights</code>.',
  })

export type ProactiveInsight = z.infer<typeof ProactiveInsightSchema>

export const ReactiveInsightSchema = z
  .object({
    Id: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: ' The ID of a reactive insight. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        InsightNameSchema,
        z.any().meta({ description: ' The name of a reactive insight. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        InsightSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InsightStatusSchema,
        z.any().meta({ description: ' The status of a reactive insight. ' }),
      )
      .exactOptional(),
    InsightTimeRange: InsightTimeRangeSchema.exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    SsmOpsItemId: z
      .intersection(
        SsmOpsItemIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        InsightDescriptionSchema,
        z.any().meta({ description: 'Describes the reactive insight.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a reactive insight. This object is returned by <code>ListInsights</code>. ',
  })

export type ReactiveInsight = z.infer<typeof ReactiveInsightSchema>

export const DescribeInsightResponseSchema = z.object({
  ProactiveInsight: z
    .intersection(
      ProactiveInsightSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>ProactiveInsight</code> object that represents the requested insight. ',
        }),
    )
    .exactOptional(),
  ReactiveInsight: z
    .intersection(
      ReactiveInsightSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>ReactiveInsight</code> object that represents the requested insight. ',
        }),
    )
    .exactOptional(),
})

export type DescribeInsightResponse = z.infer<typeof DescribeInsightResponseSchema>

export const DescribeOrganizationHealthResponseSchema = z.object({
  OpenReactiveInsights: z.intersection(
    NumOpenReactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
      }),
  ),
  OpenProactiveInsights: z.intersection(
    NumOpenProactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
      }),
  ),
  MetricsAnalyzed: z.intersection(
    NumMetricsAnalyzedSchema,
    z
      .any()
      .meta({
        description:
          'An integer that specifies the number of metrics that have been analyzed in your organization.',
      }),
  ),
  ResourceHours: z.intersection(
    ResourceHoursSchema,
    z
      .any()
      .meta({
        description:
          'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
      }),
  ),
})

export type DescribeOrganizationHealthResponse = z.infer<
  typeof DescribeOrganizationHealthResponseSchema
>

export const AwsAccountIdSchema = z
  .string()
  .regex(/^\d{12}$/)
  .length(12)

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const OrganizationalUnitIdSchema = z
  .string()
  .regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .max(68)

export type OrganizationalUnitId = z.infer<typeof OrganizationalUnitIdSchema>

export const DescribeOrganizationOverviewResponseSchema = z.object({
  ReactiveInsights: z.intersection(
    NumReactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
      }),
  ),
  ProactiveInsights: z.intersection(
    NumProactiveInsightsSchema,
    z
      .any()
      .meta({
        description:
          'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
      }),
  ),
})

export type DescribeOrganizationOverviewResponse = z.infer<
  typeof DescribeOrganizationOverviewResponseSchema
>

export const InsightHealthSchema = z
  .object({
    OpenProactiveInsights: z
      .intersection(
        NumOpenProactiveInsightsSchema,
        z.any().meta({ description: ' The number of open proactive insights. ' }),
      )
      .exactOptional(),
    OpenReactiveInsights: z
      .intersection(
        NumOpenReactiveInsightsSchema,
        z.any().meta({ description: ' The number of open reactive insights. ' }),
      )
      .exactOptional(),
    MeanTimeToRecoverInMilliseconds: z
      .intersection(
        MeanTimeToRecoverInMillisecondsSchema,
        z.any().meta({ description: ' The Meant Time to Recover (MTTR) for the insight. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
  })

export type InsightHealth = z.infer<typeof InsightHealthSchema>

export const CloudFormationHealthSchema = z
  .object({
    StackName: z
      .intersection(
        StackNameSchema,
        z.any().meta({ description: ' The name of the CloudFormation stack. ' }),
      )
      .exactOptional(),
    Insight: z
      .intersection(
        InsightHealthSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
          }),
      )
      .exactOptional(),
    AnalyzedResourceCount: z
      .intersection(
        AnalyzedResourceCountSchema,
        z
          .any()
          .meta({
            description:
              ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services CloudFormation stack. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack. ',
  })

export type CloudFormationHealth = z.infer<typeof CloudFormationHealthSchema>

export const CloudFormationHealthsSchema = z.array(CloudFormationHealthSchema)

export type CloudFormationHealths = z.infer<typeof CloudFormationHealthsSchema>

export const ServiceNameSchema = z.enum([
  'API_GATEWAY',
  'APPLICATION_ELB',
  'AUTO_SCALING_GROUP',
  'CLOUD_FRONT',
  'DYNAMO_DB',
  'EC2',
  'ECS',
  'EKS',
  'ELASTIC_BEANSTALK',
  'ELASTI_CACHE',
  'ELB',
  'ES',
  'KINESIS',
  'LAMBDA',
  'NAT_GATEWAY',
  'NETWORK_ELB',
  'RDS',
  'REDSHIFT',
  'ROUTE_53',
  'S3',
  'SAGE_MAKER',
  'SNS',
  'SQS',
  'STEP_FUNCTIONS',
  'SWF',
])

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const ServiceInsightHealthSchema = z
  .object({
    OpenProactiveInsights: z
      .intersection(
        NumOpenProactiveInsightsSchema,
        z
          .any()
          .meta({
            description: 'The number of open proactive insights in the Amazon Web Services service',
          }),
      )
      .exactOptional(),
    OpenReactiveInsights: z
      .intersection(
        NumOpenReactiveInsightsSchema,
        z
          .any()
          .meta({
            description: 'The number of open reactive insights in the Amazon Web Services service',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the number of open proactive and reactive insights in an analyzed Amazon Web Services service.',
  })

export type ServiceInsightHealth = z.infer<typeof ServiceInsightHealthSchema>

export const ServiceHealthSchema = z
  .object({
    ServiceName: z
      .intersection(
        ServiceNameSchema,
        z.any().meta({ description: 'The name of the Amazon Web Services service.' }),
      )
      .exactOptional(),
    Insight: z
      .intersection(
        ServiceInsightHealthSchema,
        z
          .any()
          .meta({
            description:
              'Represents the health of an Amazon Web Services service. This is a <code>ServiceInsightHealth</code> that contains the number of open proactive and reactive insights for this service.',
          }),
      )
      .exactOptional(),
    AnalyzedResourceCount: z
      .intersection(
        AnalyzedResourceCountSchema,
        z
          .any()
          .meta({
            description:
              ' Number of resources that DevOps Guru is monitoring in an analyzed Amazon Web Services service. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the health of an Amazon Web Services service.' })

export type ServiceHealth = z.infer<typeof ServiceHealthSchema>

export const ServiceHealthsSchema = z.array(ServiceHealthSchema)

export type ServiceHealths = z.infer<typeof ServiceHealthsSchema>

export const AccountInsightHealthSchema = z
  .object({
    OpenProactiveInsights: z
      .intersection(
        NumOpenProactiveInsightsSchema,
        z
          .any()
          .meta({
            description:
              'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    OpenReactiveInsights: z
      .intersection(
        NumOpenReactiveInsightsSchema,
        z
          .any()
          .meta({
            description:
              'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
  })

export type AccountInsightHealth = z.infer<typeof AccountInsightHealthSchema>

export const AccountHealthSchema = z
  .object({
    AccountId: z
      .intersection(
        AwsAccountIdSchema,
        z.any().meta({ description: 'The ID of the Amazon Web Services account. ' }),
      )
      .exactOptional(),
    Insight: z
      .intersection(
        AccountInsightHealthSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the health of the Amazon Web Services resources in your account, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
  })

export type AccountHealth = z.infer<typeof AccountHealthSchema>

export const AccountHealthsSchema = z.array(AccountHealthSchema)

export type AccountHealths = z.infer<typeof AccountHealthsSchema>

export const UuidNextTokenSchema = z
  .string()
  .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .length(36)

export type UuidNextToken = z.infer<typeof UuidNextTokenSchema>

export const TagHealthSchema = z
  .object({
    AppBoundaryKey: z
      .intersection(
        AppBoundaryKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          }),
      )
      .exactOptional(),
    TagValue: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              "<p>The value in an Amazon Web Services tag.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
          }),
      )
      .exactOptional(),
    Insight: z
      .intersection(
        InsightHealthSchema,
        z
          .any()
          .meta({
            description:
              'Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services tag, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
          }),
      )
      .exactOptional(),
    AnalyzedResourceCount: z
      .intersection(
        AnalyzedResourceCountSchema,
        z
          .any()
          .meta({
            description:
              ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services tag. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services tag <i>key</i>. ',
  })

export type TagHealth = z.infer<typeof TagHealthSchema>

export const TagHealthsSchema = z.array(TagHealthSchema)

export type TagHealths = z.infer<typeof TagHealthsSchema>

export const DescribeOrganizationResourceCollectionHealthResponseSchema = z.object({
  CloudFormation: z
    .intersection(
      CloudFormationHealthsSchema,
      z
        .any()
        .meta({
          description:
            'The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information.',
        }),
    )
    .exactOptional(),
  Service: z
    .intersection(
      ServiceHealthsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
        }),
    )
    .exactOptional(),
  Account: z
    .intersection(
      AccountHealthsSchema,
      z.any().meta({ description: "The name of the organization's account." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagHealthsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationResourceCollectionHealthResponse = z.infer<
  typeof DescribeOrganizationResourceCollectionHealthResponseSchema
>

export const DescribeResourceCollectionHealthResponseSchema = z.object({
  CloudFormation: z
    .intersection(
      CloudFormationHealthsSchema,
      z
        .any()
        .meta({
          description:
            ' The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information. ',
        }),
    )
    .exactOptional(),
  Service: z
    .intersection(
      ServiceHealthsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagHealthsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type DescribeResourceCollectionHealthResponse = z.infer<
  typeof DescribeResourceCollectionHealthResponseSchema
>

export const OptInStatusSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
  })

export type OptInStatus = z.infer<typeof OptInStatusSchema>

export const OpsCenterIntegrationSchema = z
  .object({
    OptInStatus: z
      .intersection(
        OptInStatusSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
  })

export type OpsCenterIntegration = z.infer<typeof OpsCenterIntegrationSchema>

export const LogsAnomalyDetectionIntegrationSchema = z
  .object({
    OptInStatus: z
      .intersection(
        OptInStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. ',
  })

export type LogsAnomalyDetectionIntegration = z.infer<typeof LogsAnomalyDetectionIntegrationSchema>

export const ServiceIntegrationConfigSchema = z
  .object({
    OpsCenter: z
      .intersection(
        OpsCenterIntegrationSchema,
        z
          .any()
          .meta({
            description:
              ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
          }),
      )
      .exactOptional(),
    LogsAnomalyDetection: z
      .intersection(
        LogsAnomalyDetectionIntegrationSchema,
        z
          .any()
          .meta({
            description:
              ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the integration of DevOps Guru with another Amazon Web Services service, such as Amazon Web Services Systems Manager. ',
  })

export type ServiceIntegrationConfig = z.infer<typeof ServiceIntegrationConfigSchema>

export const DescribeServiceIntegrationResponseSchema = z.object({
  ServiceIntegration: ServiceIntegrationConfigSchema.exactOptional(),
})

export type DescribeServiceIntegrationResponse = z.infer<
  typeof DescribeServiceIntegrationResponseSchema
>

export const CostEstimationStackNamesSchema = z.array(StackNameSchema).length(1)

export type CostEstimationStackNames = z.infer<typeof CostEstimationStackNamesSchema>

export const CloudFormationCostEstimationResourceCollectionFilterSchema = z
  .object({
    StackNames: z
      .intersection(
        CostEstimationStackNamesSchema,
        z
          .any()
          .meta({
            description: 'An array of CloudFormation stack names. Its size is fixed at 1 item.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an Amazon Web Services CloudFormation stack used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of stacks you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
  })

export type CloudFormationCostEstimationResourceCollectionFilter = z.infer<
  typeof CloudFormationCostEstimationResourceCollectionFilterSchema
>

export const CostEstimationTagValuesSchema = z.array(TagValueSchema).length(1)

export type CostEstimationTagValues = z.infer<typeof CostEstimationTagValuesSchema>

export const TagCostEstimationResourceCollectionFilterSchema = z
  .object({
    AppBoundaryKey: z.intersection(
      AppBoundaryKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
    ),
    TagValues: z.intersection(
      CostEstimationTagValuesSchema,
      z
        .any()
        .meta({
          description:
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
        }),
    ),
  })
  .meta({
    description:
      'Information about a collection of Amazon Web Services resources that are identified by an Amazon Web Services tag. This collection of resources is used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of tags you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the tag. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
  })

export type TagCostEstimationResourceCollectionFilter = z.infer<
  typeof TagCostEstimationResourceCollectionFilterSchema
>

export const TagCostEstimationResourceCollectionFiltersSchema = z.array(
  TagCostEstimationResourceCollectionFilterSchema,
)

export type TagCostEstimationResourceCollectionFilters = z.infer<
  typeof TagCostEstimationResourceCollectionFiltersSchema
>

export const CostEstimationResourceCollectionFilterSchema = z
  .object({
    CloudFormation: z
      .intersection(
        CloudFormationCostEstimationResourceCollectionFilterSchema,
        z
          .any()
          .meta({
            description:
              'An object that specifies the CloudFormation stack that defines the Amazon Web Services resources used to create a monthly estimate for DevOps Guru.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagCostEstimationResourceCollectionFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services tags used to filter the resource collection that is used for a cost estimate.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
  })

export type CostEstimationResourceCollectionFilter = z.infer<
  typeof CostEstimationResourceCollectionFilterSchema
>

export const CostEstimationStatusSchema = z.enum(['ONGOING', 'COMPLETED'])

export type CostEstimationStatus = z.infer<typeof CostEstimationStatusSchema>

export const CostEstimationServiceResourceStateSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type CostEstimationServiceResourceState = z.infer<
  typeof CostEstimationServiceResourceStateSchema
>

export const CostEstimationServiceResourceCountSchema = z.int()

export type CostEstimationServiceResourceCount = z.infer<
  typeof CostEstimationServiceResourceCountSchema
>

export const CostSchema = z.number()

export type Cost = z.infer<typeof CostSchema>

export const ServiceResourceCostSchema = z
  .object({
    Type: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the Amazon Web Services resource.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CostEstimationServiceResourceStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the resource. The resource is <code>ACTIVE</code> if it produces metrics, events, or logs within an hour, otherwise it is <code>INACTIVE</code>. You pay for the number of active Amazon Web Services resource hours analyzed for each resource. Inactive resources are not charged. ',
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        CostEstimationServiceResourceCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of active resources analyzed for this service to create a monthly cost estimate.',
          }),
      )
      .exactOptional(),
    UnitCost: z
      .intersection(
        CostSchema,
        z
          .any()
          .meta({
            description:
              'The price per hour to analyze the resources in the service. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
          }),
      )
      .exactOptional(),
    Cost: z
      .intersection(
        CostSchema,
        z
          .any()
          .meta({
            description:
              'The total estimated monthly cost to analyze the active resources for this resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information about the estimated monthly cost to analyze an Amazon Web Services resource. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
  })

export type ServiceResourceCost = z.infer<typeof ServiceResourceCostSchema>

export const ServiceResourceCostsSchema = z.array(ServiceResourceCostSchema)

export type ServiceResourceCosts = z.infer<typeof ServiceResourceCostsSchema>

export const CostEstimationTimeRangeSchema = z
  .object({
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time of the cost estimation.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The end time of the cost estimation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The time range of a cost estimation.' })

export type CostEstimationTimeRange = z.infer<typeof CostEstimationTimeRangeSchema>

export const GetCostEstimationResponseSchema = z.object({
  ResourceCollection: z
    .intersection(
      CostEstimationResourceCollectionFilterSchema,
      z
        .any()
        .meta({
          description:
            'The collection of the Amazon Web Services resources used to create your monthly DevOps Guru cost estimate.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      CostEstimationStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of creating this cost estimate. If it's still in progress, the status <code>ONGOING</code> is returned. If it is finished, the status <code>COMPLETED</code> is returned.",
        }),
    )
    .exactOptional(),
  Costs: z
    .intersection(
      ServiceResourceCostsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ResourceCost</code> objects that each contains details about the monthly cost estimate to analyze one of your Amazon Web Services resources.',
        }),
    )
    .exactOptional(),
  TimeRange: z
    .intersection(
      CostEstimationTimeRangeSchema,
      z.any().meta({ description: 'The start and end time of the cost estimation.' }),
    )
    .exactOptional(),
  TotalCost: z
    .intersection(
      CostSchema,
      z
        .any()
        .meta({
          description:
            'The estimated monthly cost to analyze the Amazon Web Services resources. This value is the sum of the estimated costs to analyze each resource in the <code>Costs</code> object in this response.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type GetCostEstimationResponse = z.infer<typeof GetCostEstimationResponseSchema>

export const CloudFormationCollectionFilterSchema = z
  .object({
    StackNames: z
      .intersection(
        StackNamesSchema,
        z.any().meta({ description: ' An array of CloudFormation stack names. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
  })

export type CloudFormationCollectionFilter = z.infer<typeof CloudFormationCollectionFilterSchema>

export const TagCollectionFilterSchema = z
  .object({
    AppBoundaryKey: z.intersection(
      AppBoundaryKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
    ),
    TagValues: z.intersection(
      TagValuesSchema,
      z
        .any()
        .meta({
          description:
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
        }),
    ),
  })
  .meta({
    description:
      'A collection of Amazon Web Services tags used to filter insights. This is used to return insights generated from only resources that contain the tags in the tag collection.',
  })

export type TagCollectionFilter = z.infer<typeof TagCollectionFilterSchema>

export const TagCollectionFiltersSchema = z.array(TagCollectionFilterSchema)

export type TagCollectionFilters = z.infer<typeof TagCollectionFiltersSchema>

export const ResourceCollectionFilterSchema = z
  .object({
    CloudFormation: z
      .intersection(
        CloudFormationCollectionFilterSchema,
        z
          .any()
          .meta({
            description:
              ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagCollectionFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a filter used to specify which Amazon Web Services resources are analyzed for anomalous behavior by DevOps Guru. ',
  })

export type ResourceCollectionFilter = z.infer<typeof ResourceCollectionFilterSchema>

export const GetResourceCollectionResponseSchema = z.object({
  ResourceCollection: z
    .intersection(
      ResourceCollectionFilterSchema,
      z
        .any()
        .meta({
          description:
            ' The requested list of Amazon Web Services resource collections. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type GetResourceCollectionResponse = z.infer<typeof GetResourceCollectionResponseSchema>

export const ProactiveAnomalySummarySchema = z
  .object({
    Id: z
      .intersection(AnomalyIdSchema, z.any().meta({ description: 'The ID of the anomaly.' }))
      .exactOptional(),
    Severity: z
      .intersection(
        AnomalySeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AnomalyStatusSchema,
        z.any().meta({ description: 'The status of the anomaly.' }),
      )
      .exactOptional(),
    UpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: " The time of the anomaly's most recent update. " }),
      )
      .exactOptional(),
    AnomalyTimeRange: AnomalyTimeRangeSchema.exactOptional(),
    AnomalyReportedTimeRange: z
      .intersection(
        AnomalyReportedTimeRangeSchema,
        z
          .any()
          .meta({
            description:
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
          }),
      )
      .exactOptional(),
    PredictionTimeRange: PredictionTimeRangeSchema.exactOptional(),
    SourceDetails: z
      .intersection(
        AnomalySourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
          }),
      )
      .exactOptional(),
    AssociatedInsightId: z
      .intersection(
        InsightIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
          }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    Limit: z
      .intersection(
        AnomalyLimitSchema,
        z
          .any()
          .meta({
            description:
              ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
          }),
      )
      .exactOptional(),
    SourceMetadata: z
      .intersection(
        AnomalySourceMetadataSchema,
        z
          .any()
          .meta({ description: 'The metadata of the source which detects proactive anomalies.' }),
      )
      .exactOptional(),
    AnomalyResources: z
      .intersection(
        AnomalyResourcesSchema,
        z
          .any()
          .meta({
            description:
              'Information about a resource in which DevOps Guru detected anomalous behavior.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AnomalyDescriptionSchema,
        z.any().meta({ description: ' A description of the proactive anomaly. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a proactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
  })

export type ProactiveAnomalySummary = z.infer<typeof ProactiveAnomalySummarySchema>

export const ProactiveAnomaliesSchema = z.array(ProactiveAnomalySummarySchema)

export type ProactiveAnomalies = z.infer<typeof ProactiveAnomaliesSchema>

export const ReactiveAnomalySummarySchema = z
  .object({
    Id: z
      .intersection(
        AnomalyIdSchema,
        z.any().meta({ description: ' The ID of the reactive anomaly. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        AnomalySeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AnomalyStatusSchema,
        z.any().meta({ description: ' The status of the reactive anomaly. ' }),
      )
      .exactOptional(),
    AnomalyTimeRange: AnomalyTimeRangeSchema.exactOptional(),
    AnomalyReportedTimeRange: z
      .intersection(
        AnomalyReportedTimeRangeSchema,
        z
          .any()
          .meta({
            description:
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
          }),
      )
      .exactOptional(),
    SourceDetails: z
      .intersection(
        AnomalySourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
          }),
      )
      .exactOptional(),
    AssociatedInsightId: z
      .intersection(
        InsightIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
          }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    Type: z
      .intersection(
        AnomalyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AnomalyNameSchema,
        z.any().meta({ description: 'The name of the reactive anomaly.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AnomalyDescriptionSchema,
        z.any().meta({ description: 'A description of the reactive anomaly.' }),
      )
      .exactOptional(),
    CausalAnomalyId: z
      .intersection(
        AnomalyIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
          }),
      )
      .exactOptional(),
    AnomalyResources: z
      .intersection(
        AnomalyResourcesSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a reactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
  })

export type ReactiveAnomalySummary = z.infer<typeof ReactiveAnomalySummarySchema>

export const ReactiveAnomaliesSchema = z.array(ReactiveAnomalySummarySchema)

export type ReactiveAnomalies = z.infer<typeof ReactiveAnomaliesSchema>

export const ListAnomaliesForInsightResponseSchema = z.object({
  ProactiveAnomalies: z
    .intersection(
      ProactiveAnomaliesSchema,
      z
        .any()
        .meta({
          description:
            ' An array of <code>ProactiveAnomalySummary</code> objects that represent the requested anomalies ',
        }),
    )
    .exactOptional(),
  ReactiveAnomalies: z
    .intersection(
      ReactiveAnomaliesSchema,
      z
        .any()
        .meta({
          description:
            ' An array of <code>ReactiveAnomalySummary</code> objects that represent the requested anomalies ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListAnomaliesForInsightResponse = z.infer<typeof ListAnomaliesForInsightResponseSchema>

export const ServiceNamesSchema = z.array(ServiceNameSchema)

export type ServiceNames = z.infer<typeof ServiceNamesSchema>

export const ServiceCollectionSchema = z
  .object({
    ServiceNames: z
      .intersection(
        ServiceNamesSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that each specifies the name of an Amazon Web Services service.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of the names of Amazon Web Services services.' })

export type ServiceCollection = z.infer<typeof ServiceCollectionSchema>

export const LogGroupNameSchema = z.string().min(1).max(512)

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const NumberOfLogLinesScannedSchema = z.int()

export type NumberOfLogLinesScanned = z.infer<typeof NumberOfLogLinesScannedSchema>

export const LogStreamNameSchema = z.string().min(1).max(512)

export type LogStreamName = z.infer<typeof LogStreamNameSchema>

export const LogAnomalyTypeSchema = z.enum([
  'KEYWORD',
  'KEYWORD_TOKEN',
  'FORMAT',
  'HTTP_CODE',
  'BLOCK_FORMAT',
  'NUMERICAL_POINT',
  'NUMERICAL_NAN',
  'NEW_FIELD_NAME',
])

export type LogAnomalyType = z.infer<typeof LogAnomalyTypeSchema>

export const LogAnomalyTokenSchema = z.string().min(1).max(2048)

export type LogAnomalyToken = z.infer<typeof LogAnomalyTokenSchema>

export const LogEventIdSchema = z.string().min(1).max(512)

export type LogEventId = z.infer<typeof LogEventIdSchema>

export const ExplanationSchema = z.string().min(1).max(2048)

export type Explanation = z.infer<typeof ExplanationSchema>

export const NumberOfLogLinesOccurrencesSchema = z.int()

export type NumberOfLogLinesOccurrences = z.infer<typeof NumberOfLogLinesOccurrencesSchema>

export const LogAnomalyClassSchema = z
  .object({
    LogStreamName: z
      .intersection(
        LogStreamNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the Amazon CloudWatch log stream that the anomalous log event belongs to. A log stream is a sequence of log events that share the same source. ',
          }),
      )
      .exactOptional(),
    LogAnomalyType: z
      .intersection(
        LogAnomalyTypeSchema,
        z.any().meta({ description: ' The type of log anomaly that has been detected. ' }),
      )
      .exactOptional(),
    LogAnomalyToken: z
      .intersection(
        LogAnomalyTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The token where the anomaly was detected. This may refer to an exception or another location, or it may be blank for log anomalies such as format anomalies. ',
          }),
      )
      .exactOptional(),
    LogEventId: z
      .intersection(LogEventIdSchema, z.any().meta({ description: ' The ID of the log event. ' }))
      .exactOptional(),
    Explanation: z
      .intersection(
        ExplanationSchema,
        z
          .any()
          .meta({
            description: ' The explanation for why the log event is considered an anomaly. ',
          }),
      )
      .exactOptional(),
    NumberOfLogLinesOccurrences: z
      .intersection(
        NumberOfLogLinesOccurrencesSchema,
        z
          .any()
          .meta({
            description: ' The number of log lines where this anomalous log event occurs. ',
          }),
      )
      .exactOptional(),
    LogEventTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: ' The time of the first occurrence of the anomalous log event. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about an anomalous log event found within a log group. ' })

export type LogAnomalyClass = z.infer<typeof LogAnomalyClassSchema>

export const LogAnomalyClassesSchema = z.array(LogAnomalyClassSchema).min(0).max(10)

export type LogAnomalyClasses = z.infer<typeof LogAnomalyClassesSchema>

export const LogAnomalyShowcaseSchema = z
  .object({
    LogAnomalyClasses: z
      .intersection(
        LogAnomalyClassesSchema,
        z.any().meta({ description: ' A list of anomalous log events that may be related. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A cluster of similar anomalous log events found within a log group. ' })

export type LogAnomalyShowcase = z.infer<typeof LogAnomalyShowcaseSchema>

export const LogAnomalyShowcasesSchema = z.array(LogAnomalyShowcaseSchema).min(0).max(20)

export type LogAnomalyShowcases = z.infer<typeof LogAnomalyShowcasesSchema>

export const AnomalousLogGroupSchema = z
  .object({
    LogGroupName: z
      .intersection(
        LogGroupNameSchema,
        z.any().meta({ description: ' The name of the CloudWatch log group. ' }),
      )
      .exactOptional(),
    ImpactStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The time the anomalous log events began. The impact start time indicates the time of the first log anomaly event that occurs. ',
          }),
      )
      .exactOptional(),
    ImpactEndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time the anomalous log events stopped. ' }),
      )
      .exactOptional(),
    NumberOfLogLinesScanned: z
      .intersection(
        NumberOfLogLinesScannedSchema,
        z
          .any()
          .meta({
            description: ' The number of log lines that were scanned for anomalous log events. ',
          }),
      )
      .exactOptional(),
    LogAnomalyShowcases: z
      .intersection(
        LogAnomalyShowcasesSchema,
        z
          .any()
          .meta({
            description:
              ' The log anomalies in the log group. Each log anomaly displayed represents a cluster of similar anomalous log events. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An Amazon CloudWatch log group that contains log anomalies and is used to generate an insight. ',
  })

export type AnomalousLogGroup = z.infer<typeof AnomalousLogGroupSchema>

export const AnomalousLogGroupsSchema = z.array(AnomalousLogGroupSchema)

export type AnomalousLogGroups = z.infer<typeof AnomalousLogGroupsSchema>

export const ListAnomalousLogGroupsResponseSchema = z.object({
  InsightId: z.intersection(
    InsightIdSchema,
    z.any().meta({ description: ' The ID of the insight containing the log groups. ' }),
  ),
  AnomalousLogGroups: z.intersection(
    AnomalousLogGroupsSchema,
    z
      .any()
      .meta({
        description: ' The list of Amazon CloudWatch log groups that are related to an insight. ',
      }),
  ),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListAnomalousLogGroupsResponse = z.infer<typeof ListAnomalousLogGroupsResponseSchema>

export const EventIdSchema = z.string()

export type EventId = z.infer<typeof EventIdSchema>

export const EventSourceSchema = z
  .string()
  .regex(/^[a-z]+[a-z0-9]*\.amazonaws\.com|aws\.events$/)
  .min(10)
  .max(50)

export type EventSource = z.infer<typeof EventSourceSchema>

export const EventNameSchema = z.string().min(0).max(50)

export type EventName = z.infer<typeof EventNameSchema>

export const EventDataSourceSchema = z.enum(['AWS_CLOUD_TRAIL', 'AWS_CODE_DEPLOY'])

export type EventDataSource = z.infer<typeof EventDataSourceSchema>

export const EventClassSchema = z.enum([
  'INFRASTRUCTURE',
  'DEPLOYMENT',
  'SECURITY_CHANGE',
  'CONFIG_CHANGE',
  'SCHEMA_CHANGE',
])

export type EventClass = z.infer<typeof EventClassSchema>

export const EventResourceTypeSchema = z.string().regex(/^.*$/).min(0).max(2048)

export type EventResourceType = z.infer<typeof EventResourceTypeSchema>

export const EventResourceNameSchema = z.string().regex(/^.*$/).min(0).max(2048)

export type EventResourceName = z.infer<typeof EventResourceNameSchema>

export const EventResourceArnSchema = z
  .string()
  .regex(/^arn:aws[-a-z]*:[a-z0-9-]*:[a-z0-9-]*:\d{12}:.*$/)
  .min(36)
  .max(2048)

export type EventResourceArn = z.infer<typeof EventResourceArnSchema>

export const EventResourceSchema = z
  .object({
    Type: z
      .intersection(
        EventResourceTypeSchema,
        z.any().meta({ description: ' The type of resource that emitted an event. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EventResourceNameSchema,
        z.any().meta({ description: ' The name of the resource that emitted an event. ' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        EventResourceArnSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Name (ARN) of the resource that emitted an event. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The Amazon Web Services resource that emitted an event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  })

export type EventResource = z.infer<typeof EventResourceSchema>

export const EventResourcesSchema = z.array(EventResourceSchema)

export type EventResources = z.infer<typeof EventResourcesSchema>

export const EventSchema = z
  .object({
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    Id: z
      .intersection(EventIdSchema, z.any().meta({ description: ' The ID of the event. ' }))
      .exactOptional(),
    Time: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' A <code>Timestamp</code> that specifies the time the event occurred. ',
          }),
      )
      .exactOptional(),
    EventSource: z
      .intersection(
        EventSourceSchema,
        z.any().meta({ description: ' The Amazon Web Services source that emitted the event. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(EventNameSchema, z.any().meta({ description: ' The name of the event. ' }))
      .exactOptional(),
    DataSource: z
      .intersection(
        EventDataSourceSchema,
        z
          .any()
          .meta({
            description:
              ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, where DevOps Guru analysis found the event. ',
          }),
      )
      .exactOptional(),
    EventClass: z
      .intersection(
        EventClassSchema,
        z
          .any()
          .meta({
            description:
              ' The class of the event. The class specifies what the event is related to, such as an infrastructure change, a deployment, or a schema change. ',
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        EventResourcesSchema,
        z
          .any()
          .meta({
            description:
              ' An <code>EventResource</code> object that contains information about the resource that emitted the event. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An Amazon Web Services resource event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  })

export type Event = z.infer<typeof EventSchema>

export const EventsSchema = z.array(EventSchema)

export type Events = z.infer<typeof EventsSchema>

export const ListEventsResponseSchema = z.object({
  Events: z.intersection(
    EventsSchema,
    z.any().meta({ description: ' A list of the requested events. ' }),
  ),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListEventsResponse = z.infer<typeof ListEventsResponseSchema>

export const EventTimeRangeSchema = z
  .object({
    FromTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: ' The time when the event started. ' }),
    ),
    ToTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: ' The time when the event ended. ' }),
    ),
  })
  .meta({
    description:
      ' The time range during which an Amazon Web Services event occurred. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
  })

export type EventTimeRange = z.infer<typeof EventTimeRangeSchema>

export const ResourceArnSchema = z.string().min(20).max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const AssociatedResourceArnsSchema = z.array(ResourceArnSchema)

export type AssociatedResourceArns = z.infer<typeof AssociatedResourceArnsSchema>

export const ProactiveInsightSummarySchema = z
  .object({
    Id: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: 'The ID of the proactive insight. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        InsightNameSchema,
        z.any().meta({ description: 'The name of the proactive insight. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        InsightSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InsightStatusSchema,
        z.any().meta({ description: 'The status of the proactive insight. ' }),
      )
      .exactOptional(),
    InsightTimeRange: InsightTimeRangeSchema.exactOptional(),
    PredictionTimeRange: PredictionTimeRangeSchema.exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    ServiceCollection: z
      .intersection(
        ServiceCollectionSchema,
        z.any().meta({ description: 'A collection of the names of Amazon Web Services services.' }),
      )
      .exactOptional(),
    AssociatedResourceArns: z
      .intersection(
        AssociatedResourceArnsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a proactive insight. This object is returned by <code>DescribeInsight.</code> ',
  })

export type ProactiveInsightSummary = z.infer<typeof ProactiveInsightSummarySchema>

export const ProactiveInsightsSchema = z.array(ProactiveInsightSummarySchema)

export type ProactiveInsights = z.infer<typeof ProactiveInsightsSchema>

export const ReactiveInsightSummarySchema = z
  .object({
    Id: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: ' The ID of a reactive summary. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        InsightNameSchema,
        z.any().meta({ description: ' The name of a reactive insight. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        InsightSeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InsightStatusSchema,
        z.any().meta({ description: ' The status of a reactive insight. ' }),
      )
      .exactOptional(),
    InsightTimeRange: InsightTimeRangeSchema.exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    ServiceCollection: z
      .intersection(
        ServiceCollectionSchema,
        z.any().meta({ description: 'A collection of the names of Amazon Web Services services.' }),
      )
      .exactOptional(),
    AssociatedResourceArns: z
      .intersection(
        AssociatedResourceArnsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a reactive insight. This object is returned by <code>DescribeInsight.</code> ',
  })

export type ReactiveInsightSummary = z.infer<typeof ReactiveInsightSummarySchema>

export const ReactiveInsightsSchema = z.array(ReactiveInsightSummarySchema)

export type ReactiveInsights = z.infer<typeof ReactiveInsightsSchema>

export const ListInsightsResponseSchema = z.object({
  ProactiveInsights: z
    .intersection(
      ProactiveInsightsSchema,
      z.any().meta({ description: ' The returned list of proactive insights. ' }),
    )
    .exactOptional(),
  ReactiveInsights: z
    .intersection(
      ReactiveInsightsSchema,
      z.any().meta({ description: ' The returned list of reactive insights. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListInsightsResponse = z.infer<typeof ListInsightsResponseSchema>

export const InsightTypeSchema = z.enum(['REACTIVE', 'PROACTIVE'])

export type InsightType = z.infer<typeof InsightTypeSchema>

export const ListInsightsOngoingStatusFilterSchema = z
  .object({
    Type: z.intersection(
      InsightTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
        }),
    ),
  })
  .meta({ description: ' Used to filter for insights that have the status <code>ONGOING</code>. ' })

export type ListInsightsOngoingStatusFilter = z.infer<typeof ListInsightsOngoingStatusFilterSchema>

export const EndTimeRangeSchema = z
  .object({
    FromTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The earliest end time in the time range. ' }),
      )
      .exactOptional(),
    ToTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The latest end time in the time range. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A range of time that specifies when anomalous behavior in an anomaly or insight ended. ',
  })

export type EndTimeRange = z.infer<typeof EndTimeRangeSchema>

export const ListInsightsClosedStatusFilterSchema = z
  .object({
    Type: z.intersection(
      InsightTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
        }),
    ),
    EndTimeRange: z.intersection(
      EndTimeRangeSchema,
      z
        .any()
        .meta({
          description:
            ' A time range used to specify when the behavior of the filtered insights ended. ',
        }),
    ),
  })
  .meta({ description: ' Used to filter for insights that have the status <code>CLOSED</code>. ' })

export type ListInsightsClosedStatusFilter = z.infer<typeof ListInsightsClosedStatusFilterSchema>

export const StartTimeRangeSchema = z
  .object({
    FromTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The start time of the time range. ' }),
      )
      .exactOptional(),
    ToTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The end time of the time range. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A time range used to specify when the behavior of an insight or anomaly started. ',
  })

export type StartTimeRange = z.infer<typeof StartTimeRangeSchema>

export const ListInsightsAnyStatusFilterSchema = z
  .object({
    Type: z.intersection(
      InsightTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
        }),
    ),
    StartTimeRange: z.intersection(
      StartTimeRangeSchema,
      z
        .any()
        .meta({
          description:
            ' A time range used to specify when the behavior of the filtered insights started. ',
        }),
    ),
  })
  .meta({ description: ' Used to filter for insights that have any status. ' })

export type ListInsightsAnyStatusFilter = z.infer<typeof ListInsightsAnyStatusFilterSchema>

export const MonitoredResourceNameSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]+/)
  .min(1)
  .max(512)

export type MonitoredResourceName = z.infer<typeof MonitoredResourceNameSchema>

export const ResourcePermissionSchema = z.enum(['FULL_PERMISSION', 'MISSING_PERMISSION'])

export type ResourcePermission = z.infer<typeof ResourcePermissionSchema>

export const MonitoredResourceIdentifierSchema = z
  .object({
    MonitoredResourceName: z
      .intersection(
        MonitoredResourceNameSchema,
        z.any().meta({ description: ' The name of the resource being monitored. ' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: ' The type of resource being monitored. ' }),
      )
      .exactOptional(),
    ResourcePermission: z
      .intersection(
        ResourcePermissionSchema,
        z.any().meta({ description: ' The permission status of a resource. ' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: ' The time at which DevOps Guru last updated this resource. ' }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
  })
  .meta({
    description:
      ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
  })

export type MonitoredResourceIdentifier = z.infer<typeof MonitoredResourceIdentifierSchema>

export const MonitoredResourceIdentifiersSchema = z.array(MonitoredResourceIdentifierSchema)

export type MonitoredResourceIdentifiers = z.infer<typeof MonitoredResourceIdentifiersSchema>

export const ListMonitoredResourcesResponseSchema = z.object({
  MonitoredResourceIdentifiers: z.intersection(
    MonitoredResourceIdentifiersSchema,
    z
      .any()
      .meta({
        description:
          ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
      }),
  ),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListMonitoredResourcesResponse = z.infer<typeof ListMonitoredResourcesResponseSchema>

export const ResourceTypeFilterSchema = z.enum([
  'LOG_GROUPS',
  'CLOUDFRONT_DISTRIBUTION',
  'DYNAMODB_TABLE',
  'EC2_NAT_GATEWAY',
  'ECS_CLUSTER',
  'ECS_SERVICE',
  'EKS_CLUSTER',
  'ELASTIC_BEANSTALK_ENVIRONMENT',
  'ELASTIC_LOAD_BALANCER_LOAD_BALANCER',
  'ELASTIC_LOAD_BALANCING_V2_LOAD_BALANCER',
  'ELASTIC_LOAD_BALANCING_V2_TARGET_GROUP',
  'ELASTICACHE_CACHE_CLUSTER',
  'ELASTICSEARCH_DOMAIN',
  'KINESIS_STREAM',
  'LAMBDA_FUNCTION',
  'OPEN_SEARCH_SERVICE_DOMAIN',
  'RDS_DB_INSTANCE',
  'RDS_DB_CLUSTER',
  'REDSHIFT_CLUSTER',
  'ROUTE53_HOSTED_ZONE',
  'ROUTE53_HEALTH_CHECK',
  'S3_BUCKET',
  'SAGEMAKER_ENDPOINT',
  'SNS_TOPIC',
  'SQS_QUEUE',
  'STEP_FUNCTIONS_ACTIVITY',
  'STEP_FUNCTIONS_STATE_MACHINE',
])

export type ResourceTypeFilter = z.infer<typeof ResourceTypeFilterSchema>

export const ResourceTypeFiltersSchema = z.array(ResourceTypeFilterSchema)

export type ResourceTypeFilters = z.infer<typeof ResourceTypeFiltersSchema>

export const NotificationChannelConfigSchema = z
  .object({
    Sns: z.intersection(
      SnsChannelConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
        }),
    ),
    Filters: z
      .intersection(
        NotificationFilterConfigSchema,
        z
          .any()
          .meta({
            description:
              ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
  })

export type NotificationChannelConfig = z.infer<typeof NotificationChannelConfigSchema>

export const NotificationChannelSchema = z
  .object({
    Id: z
      .intersection(
        NotificationChannelIdSchema,
        z.any().meta({ description: ' The ID of a notification channel. ' }),
      )
      .exactOptional(),
    Config: z
      .intersection(
        NotificationChannelConfigSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>NotificationChannelConfig</code> object that contains information about configured notification channels. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Information about a notification channel. A notification channel is used to notify you when DevOps Guru creates an insight. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
  })

export type NotificationChannel = z.infer<typeof NotificationChannelSchema>

export const ChannelsSchema = z.array(NotificationChannelSchema)

export type Channels = z.infer<typeof ChannelsSchema>

export const ListNotificationChannelsResponseSchema = z.object({
  Channels: z
    .intersection(
      ChannelsSchema,
      z
        .any()
        .meta({ description: ' An array that contains the requested notification channels. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListNotificationChannelsResponse = z.infer<
  typeof ListNotificationChannelsResponseSchema
>

export const ProactiveOrganizationInsightSummarySchema = z
  .object({
    Id: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: 'The ID of the insight summary.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AwsAccountIdSchema,
        z.any().meta({ description: 'The ID of the Amazon Web Services account.' }),
      )
      .exactOptional(),
    OrganizationalUnitId: z
      .intersection(
        OrganizationalUnitIdSchema,
        z.any().meta({ description: 'The ID of the organizational unit.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        InsightNameSchema,
        z.any().meta({ description: 'The name of the insight summary.' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        InsightSeveritySchema,
        z
          .any()
          .meta({
            description:
              ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InsightStatusSchema,
        z.any().meta({ description: ' An array of status values used to search for insights. ' }),
      )
      .exactOptional(),
    InsightTimeRange: InsightTimeRangeSchema.exactOptional(),
    PredictionTimeRange: PredictionTimeRangeSchema.exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    ServiceCollection: ServiceCollectionSchema.exactOptional(),
  })
  .meta({
    description:
      'Details about a proactive insight. This object is returned by <code>DescribeInsight</code>.',
  })

export type ProactiveOrganizationInsightSummary = z.infer<
  typeof ProactiveOrganizationInsightSummarySchema
>

export const ProactiveOrganizationInsightsSchema = z.array(
  ProactiveOrganizationInsightSummarySchema,
)

export type ProactiveOrganizationInsights = z.infer<typeof ProactiveOrganizationInsightsSchema>

export const ReactiveOrganizationInsightSummarySchema = z
  .object({
    Id: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: 'The ID of the insight summary.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AwsAccountIdSchema,
        z.any().meta({ description: 'The ID of the Amazon Web Services account. ' }),
      )
      .exactOptional(),
    OrganizationalUnitId: z
      .intersection(
        OrganizationalUnitIdSchema,
        z.any().meta({ description: 'The ID of the organizational unit.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        InsightNameSchema,
        z.any().meta({ description: 'The name of the insight summary.' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        InsightSeveritySchema,
        z
          .any()
          .meta({
            description:
              ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InsightStatusSchema,
        z.any().meta({ description: ' An array of status values used to search for insights. ' }),
      )
      .exactOptional(),
    InsightTimeRange: InsightTimeRangeSchema.exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    ServiceCollection: ServiceCollectionSchema.exactOptional(),
  })
  .meta({
    description:
      'Information about a reactive insight. This object is returned by <code>DescribeInsight</code>.',
  })

export type ReactiveOrganizationInsightSummary = z.infer<
  typeof ReactiveOrganizationInsightSummarySchema
>

export const ReactiveOrganizationInsightsSchema = z.array(ReactiveOrganizationInsightSummarySchema)

export type ReactiveOrganizationInsights = z.infer<typeof ReactiveOrganizationInsightsSchema>

export const ListOrganizationInsightsResponseSchema = z.object({
  ProactiveInsights: z
    .intersection(
      ProactiveOrganizationInsightsSchema,
      z
        .any()
        .meta({
          description:
            'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  ReactiveInsights: z
    .intersection(
      ReactiveOrganizationInsightsSchema,
      z
        .any()
        .meta({
          description:
            'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListOrganizationInsightsResponse = z.infer<
  typeof ListOrganizationInsightsResponseSchema
>

export const RecommendationDescriptionSchema = z.string()

export type RecommendationDescription = z.infer<typeof RecommendationDescriptionSchema>

export const RecommendationLinkSchema = z.string()

export type RecommendationLink = z.infer<typeof RecommendationLinkSchema>

export const RecommendationNameSchema = z.string()

export type RecommendationName = z.infer<typeof RecommendationNameSchema>

export const RecommendationReasonSchema = z.string()

export type RecommendationReason = z.infer<typeof RecommendationReasonSchema>

export const RecommendationRelatedEventNameSchema = z.string()

export type RecommendationRelatedEventName = z.infer<typeof RecommendationRelatedEventNameSchema>

export const RecommendationRelatedEventResourceNameSchema = z.string()

export type RecommendationRelatedEventResourceName = z.infer<
  typeof RecommendationRelatedEventResourceNameSchema
>

export const RecommendationRelatedEventResourceTypeSchema = z.string()

export type RecommendationRelatedEventResourceType = z.infer<
  typeof RecommendationRelatedEventResourceTypeSchema
>

export const RecommendationRelatedEventResourceSchema = z
  .object({
    Name: z
      .intersection(
        RecommendationRelatedEventResourceNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the resource that emitted the event. This corresponds to the <code>Name</code> field in an <code>EventResource</code> object. ',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RecommendationRelatedEventResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of the resource that emitted the event. This corresponds to the <code>Type</code> field in an <code>EventResource</code> object. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about an Amazon Web Services resource that emitted and event that is related to a recommendation in an insight. ',
  })

export type RecommendationRelatedEventResource = z.infer<
  typeof RecommendationRelatedEventResourceSchema
>

export const RecommendationRelatedEventResourcesSchema = z.array(
  RecommendationRelatedEventResourceSchema,
)

export type RecommendationRelatedEventResources = z.infer<
  typeof RecommendationRelatedEventResourcesSchema
>

export const RecommendationRelatedEventSchema = z
  .object({
    Name: z
      .intersection(
        RecommendationRelatedEventNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the event. This corresponds to the <code>Name</code> field in an <code>Event</code> object. ',
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        RecommendationRelatedEventResourcesSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>ResourceCollection</code> object that contains arrays of the names of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about an event that is related to a recommendation. ' })

export type RecommendationRelatedEvent = z.infer<typeof RecommendationRelatedEventSchema>

export const RecommendationRelatedEventsSchema = z.array(RecommendationRelatedEventSchema)

export type RecommendationRelatedEvents = z.infer<typeof RecommendationRelatedEventsSchema>

export const RecommendationRelatedAnomalyResourceNameSchema = z.string()

export type RecommendationRelatedAnomalyResourceName = z.infer<
  typeof RecommendationRelatedAnomalyResourceNameSchema
>

export const RecommendationRelatedAnomalyResourceTypeSchema = z.string()

export type RecommendationRelatedAnomalyResourceType = z.infer<
  typeof RecommendationRelatedAnomalyResourceTypeSchema
>

export const RecommendationRelatedAnomalyResourceSchema = z
  .object({
    Name: z
      .intersection(
        RecommendationRelatedAnomalyResourceNameSchema,
        z.any().meta({ description: ' The name of the resource. ' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RecommendationRelatedAnomalyResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of the resource. Resource types take the same form that is used by Amazon Web Services CloudFormation resource type identifiers, <code>service-provider::service-name::data-type-name</code>. For example, <code>AWS::RDS::DBCluster</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Information about a resource in which DevOps Guru detected anomalous behavior. ',
  })

export type RecommendationRelatedAnomalyResource = z.infer<
  typeof RecommendationRelatedAnomalyResourceSchema
>

export const RecommendationRelatedAnomalyResourcesSchema = z.array(
  RecommendationRelatedAnomalyResourceSchema,
)

export type RecommendationRelatedAnomalyResources = z.infer<
  typeof RecommendationRelatedAnomalyResourcesSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema = z.string()

export type RecommendationRelatedCloudWatchMetricsSourceMetricName = z.infer<
  typeof RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema = z.string()

export type RecommendationRelatedCloudWatchMetricsSourceNamespace = z.infer<
  typeof RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceDetailSchema = z
  .object({
    MetricName: z
      .intersection(
        RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema,
        z.any().meta({ description: 'The name of the CloudWatch metric.' }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about an Amazon CloudWatch metric that is analyzed by DevOps Guru. It is one of many analyzed metrics that are used to generate insights. ',
  })

export type RecommendationRelatedCloudWatchMetricsSourceDetail = z.infer<
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceDetailsSchema = z.array(
  RecommendationRelatedCloudWatchMetricsSourceDetailSchema,
)

export type RecommendationRelatedCloudWatchMetricsSourceDetails = z.infer<
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailsSchema
>

export const RecommendationRelatedAnomalySourceDetailSchema = z
  .object({
    CloudWatchMetrics: z
      .intersection(
        RecommendationRelatedCloudWatchMetricsSourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' An array of <code>CloudWatchMetricsDetail</code> objects that contains information about the analyzed metrics that displayed anomalous behavior. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains an array of <code>RecommendationRelatedCloudWatchMetricsSourceDetail</code> objects that contain the name and namespace of an Amazon CloudWatch metric. ',
  })

export type RecommendationRelatedAnomalySourceDetail = z.infer<
  typeof RecommendationRelatedAnomalySourceDetailSchema
>

export const RelatedAnomalySourceDetailsSchema = z.array(
  RecommendationRelatedAnomalySourceDetailSchema,
)

export type RelatedAnomalySourceDetails = z.infer<typeof RelatedAnomalySourceDetailsSchema>

export const RecommendationRelatedAnomalySchema = z
  .object({
    Resources: z
      .intersection(
        RecommendationRelatedAnomalyResourcesSchema,
        z
          .any()
          .meta({
            description:
              ' An array of objects that represent resources in which DevOps Guru detected anomalous behavior. Each object contains the name and type of the resource. ',
          }),
      )
      .exactOptional(),
    SourceDetails: z
      .intersection(
        RelatedAnomalySourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Information about where the anomalous behavior related the recommendation was found. For example, details in Amazon CloudWatch metrics. ',
          }),
      )
      .exactOptional(),
    AnomalyId: z
      .intersection(
        AnomalyIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of an anomaly that generated the insight with this recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about an anomaly that is related to a recommendation. ' })

export type RecommendationRelatedAnomaly = z.infer<typeof RecommendationRelatedAnomalySchema>

export const RecommendationRelatedAnomaliesSchema = z.array(RecommendationRelatedAnomalySchema)

export type RecommendationRelatedAnomalies = z.infer<typeof RecommendationRelatedAnomaliesSchema>

export const RecommendationCategorySchema = z.string()

export type RecommendationCategory = z.infer<typeof RecommendationCategorySchema>

export const RecommendationSchema = z
  .object({
    Description: z
      .intersection(
        RecommendationDescriptionSchema,
        z.any().meta({ description: ' A description of the problem. ' }),
      )
      .exactOptional(),
    Link: z
      .intersection(
        RecommendationLinkSchema,
        z
          .any()
          .meta({ description: ' A hyperlink to information to help you address the problem. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        RecommendationNameSchema,
        z.any().meta({ description: ' The name of the recommendation. ' }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        RecommendationReasonSchema,
        z
          .any()
          .meta({
            description: ' The reason DevOps Guru flagged the anomalous behavior as a problem. ',
          }),
      )
      .exactOptional(),
    RelatedEvents: z
      .intersection(
        RecommendationRelatedEventsSchema,
        z
          .any()
          .meta({
            description:
              " Events that are related to the problem. Use these events to learn more about what's happening and to help address the issue. ",
          }),
      )
      .exactOptional(),
    RelatedAnomalies: z
      .intersection(
        RecommendationRelatedAnomaliesSchema,
        z
          .any()
          .meta({
            description:
              " Anomalies that are related to the problem. Use these Anomalies to learn more about what's happening and to help address the issue. ",
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        RecommendationCategorySchema,
        z.any().meta({ description: 'The category type of the recommendation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Recommendation information to help you remediate detected anomalous behavior that generated an insight. ',
  })

export type Recommendation = z.infer<typeof RecommendationSchema>

export const RecommendationsSchema = z.array(RecommendationSchema).min(0).max(10)

export type Recommendations = z.infer<typeof RecommendationsSchema>

export const ListRecommendationsResponseSchema = z.object({
  Recommendations: z
    .intersection(
      RecommendationsSchema,
      z.any().meta({ description: ' An array of the requested recommendations. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListRecommendationsResponse = z.infer<typeof ListRecommendationsResponseSchema>

export const PutFeedbackResponseSchema = z.object({})

export type PutFeedbackResponse = z.infer<typeof PutFeedbackResponseSchema>

export const RemoveNotificationChannelResponseSchema = z.object({})

export type RemoveNotificationChannelResponse = z.infer<
  typeof RemoveNotificationChannelResponseSchema
>

export const SearchInsightsResponseSchema = z.object({
  ProactiveInsights: z
    .intersection(
      ProactiveInsightsSchema,
      z.any().meta({ description: ' The returned proactive insights. ' }),
    )
    .exactOptional(),
  ReactiveInsights: z
    .intersection(
      ReactiveInsightsSchema,
      z.any().meta({ description: ' The returned reactive insights. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type SearchInsightsResponse = z.infer<typeof SearchInsightsResponseSchema>

export const InsightStatusesSchema = z.array(InsightStatusSchema).min(0).max(2)

export type InsightStatuses = z.infer<typeof InsightStatusesSchema>

export const SearchOrganizationInsightsResponseSchema = z.object({
  ProactiveInsights: z
    .intersection(
      ProactiveInsightsSchema,
      z
        .any()
        .meta({
          description:
            'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  ReactiveInsights: z
    .intersection(
      ReactiveInsightsSchema,
      z
        .any()
        .meta({
          description:
            'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type SearchOrganizationInsightsResponse = z.infer<
  typeof SearchOrganizationInsightsResponseSchema
>

export const StartCostEstimationResponseSchema = z.object({})

export type StartCostEstimationResponse = z.infer<typeof StartCostEstimationResponseSchema>

export const UpdateEventSourcesConfigResponseSchema = z.object({})

export type UpdateEventSourcesConfigResponse = z.infer<
  typeof UpdateEventSourcesConfigResponseSchema
>

export const UpdateResourceCollectionResponseSchema = z.object({})

export type UpdateResourceCollectionResponse = z.infer<
  typeof UpdateResourceCollectionResponseSchema
>

export const UpdateStackNamesSchema = z.array(StackNameSchema).min(0).max(100)

export type UpdateStackNames = z.infer<typeof UpdateStackNamesSchema>

export const UpdateCloudFormationCollectionFilterSchema = z
  .object({
    StackNames: z
      .intersection(
        UpdateStackNamesSchema,
        z
          .any()
          .meta({
            description:
              ' An array of the names of the Amazon Web Services CloudFormation stacks to update. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains the names of Amazon Web Services CloudFormation stacks used to update a collection of stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks.',
  })

export type UpdateCloudFormationCollectionFilter = z.infer<
  typeof UpdateCloudFormationCollectionFilterSchema
>

export const UpdateTagValuesSchema = z.array(TagValueSchema).min(0).max(100)

export type UpdateTagValues = z.infer<typeof UpdateTagValuesSchema>

export const UpdateTagCollectionFilterSchema = z
  .object({
    AppBoundaryKey: z.intersection(
      AppBoundaryKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
        }),
    ),
    TagValues: z.intersection(
      UpdateTagValuesSchema,
      z
        .any()
        .meta({
          description:
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
        }),
    ),
  })
  .meta({
    description:
      'A new collection of Amazon Web Services resources that are defined by an Amazon Web Services tag or tag <i>key</i>/<i>value</i> pair.',
  })

export type UpdateTagCollectionFilter = z.infer<typeof UpdateTagCollectionFilterSchema>

export const UpdateTagCollectionFiltersSchema = z.array(UpdateTagCollectionFilterSchema)

export type UpdateTagCollectionFilters = z.infer<typeof UpdateTagCollectionFiltersSchema>

export const UpdateServiceIntegrationResponseSchema = z.object({})

export type UpdateServiceIntegrationResponse = z.infer<
  typeof UpdateServiceIntegrationResponseSchema
>

export const OpsCenterIntegrationConfigSchema = z
  .object({
    OptInStatus: z
      .intersection(
        OptInStatusSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. You can use this to update the configuration.',
  })

export type OpsCenterIntegrationConfig = z.infer<typeof OpsCenterIntegrationConfigSchema>

export const LogsAnomalyDetectionIntegrationConfigSchema = z
  .object({
    OptInStatus: z
      .intersection(
        OptInStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. You can use this to update the configuration. ',
  })

export type LogsAnomalyDetectionIntegrationConfig = z.infer<
  typeof LogsAnomalyDetectionIntegrationConfigSchema
>

export const AccountIdListSchema = z.array(AwsAccountIdSchema).min(0).max(5)

export type AccountIdList = z.infer<typeof AccountIdListSchema>

export const AddNotificationChannelRequestSchema = z.object({
  Config: z.intersection(
    NotificationChannelConfigSchema,
    z
      .any()
      .meta({
        description:
          ' A <code>NotificationChannelConfig</code> object that specifies what type of notification channel to add. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). ',
      }),
  ),
})

export type AddNotificationChannelRequest = z.infer<typeof AddNotificationChannelRequestSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*$/)
  .min(1)
  .max(100)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const DeleteInsightRequestSchema = z.object({})

export type DeleteInsightRequest = z.infer<typeof DeleteInsightRequestSchema>

export const DescribeAccountHealthRequestSchema = z.object({})

export type DescribeAccountHealthRequest = z.infer<typeof DescribeAccountHealthRequestSchema>

export const DescribeAccountOverviewRequestSchema = z.object({
  FromTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
      }),
  ),
  ToTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountOverviewRequest = z.infer<typeof DescribeAccountOverviewRequestSchema>

export const DescribeAnomalyRequestSchema = z.object({})

export type DescribeAnomalyRequest = z.infer<typeof DescribeAnomalyRequestSchema>

export const DescribeEventSourcesConfigRequestSchema = z.object({})

export type DescribeEventSourcesConfigRequest = z.infer<
  typeof DescribeEventSourcesConfigRequestSchema
>

export const DescribeFeedbackRequestSchema = z.object({
  InsightId: z
    .intersection(
      InsightIdSchema,
      z.any().meta({ description: ' The ID of the insight for which the feedback was provided. ' }),
    )
    .exactOptional(),
})

export type DescribeFeedbackRequest = z.infer<typeof DescribeFeedbackRequestSchema>

export const DescribeInsightRequestSchema = z.object({})

export type DescribeInsightRequest = z.infer<typeof DescribeInsightRequestSchema>

export const OrganizationalUnitIdListSchema = z.array(OrganizationalUnitIdSchema).min(0).max(5)

export type OrganizationalUnitIdList = z.infer<typeof OrganizationalUnitIdListSchema>

export const DescribeOrganizationHealthRequestSchema = z.object({
  AccountIds: z
    .intersection(
      AccountIdListSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services account.' }),
    )
    .exactOptional(),
  OrganizationalUnitIds: z
    .intersection(
      OrganizationalUnitIdListSchema,
      z.any().meta({ description: 'The ID of the organizational unit.' }),
    )
    .exactOptional(),
})

export type DescribeOrganizationHealthRequest = z.infer<
  typeof DescribeOrganizationHealthRequestSchema
>

export const DescribeOrganizationOverviewRequestSchema = z.object({
  FromTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
      }),
  ),
  ToTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
        }),
    )
    .exactOptional(),
  AccountIds: z
    .intersection(
      AccountIdListSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services account.' }),
    )
    .exactOptional(),
  OrganizationalUnitIds: z
    .intersection(
      OrganizationalUnitIdListSchema,
      z.any().meta({ description: 'The ID of the organizational unit.' }),
    )
    .exactOptional(),
})

export type DescribeOrganizationOverviewRequest = z.infer<
  typeof DescribeOrganizationOverviewRequestSchema
>

export const OrganizationResourceCollectionTypeSchema = z.enum([
  'AWS_CLOUD_FORMATION',
  'AWS_SERVICE',
  'AWS_ACCOUNT',
  'AWS_TAGS',
])

export type OrganizationResourceCollectionType = z.infer<
  typeof OrganizationResourceCollectionTypeSchema
>

export const OrganizationResourceCollectionMaxResultsSchema = z.int().min(1).max(500)

export type OrganizationResourceCollectionMaxResults = z.infer<
  typeof OrganizationResourceCollectionMaxResultsSchema
>

export const DescribeOrganizationResourceCollectionHealthRequestSchema = z.object({
  OrganizationResourceCollectionType: z.intersection(
    OrganizationResourceCollectionTypeSchema,
    z
      .any()
      .meta({
        description:
          ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
      }),
  ),
  AccountIds: z
    .intersection(
      AccountIdListSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services account.' }),
    )
    .exactOptional(),
  OrganizationalUnitIds: z
    .intersection(
      OrganizationalUnitIdListSchema,
      z.any().meta({ description: 'The ID of the organizational unit.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      OrganizationResourceCollectionMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationResourceCollectionHealthRequest = z.infer<
  typeof DescribeOrganizationResourceCollectionHealthRequestSchema
>

export const ResourceCollectionTypeSchema = z.enum([
  'AWS_CLOUD_FORMATION',
  'AWS_SERVICE',
  'AWS_TAGS',
])

export type ResourceCollectionType = z.infer<typeof ResourceCollectionTypeSchema>

export const DescribeResourceCollectionHealthRequestSchema = z.object({})

export type DescribeResourceCollectionHealthRequest = z.infer<
  typeof DescribeResourceCollectionHealthRequestSchema
>

export const DescribeServiceIntegrationRequestSchema = z.object({})

export type DescribeServiceIntegrationRequest = z.infer<
  typeof DescribeServiceIntegrationRequestSchema
>

export const GetCostEstimationRequestSchema = z.object({})

export type GetCostEstimationRequest = z.infer<typeof GetCostEstimationRequestSchema>

export const GetResourceCollectionRequestSchema = z.object({})

export type GetResourceCollectionRequest = z.infer<typeof GetResourceCollectionRequestSchema>

export const ListAnomaliesForInsightFiltersSchema = z
  .object({ ServiceCollection: ServiceCollectionSchema.exactOptional() })
  .meta({ description: ' Specifies one or more service names that are used to list anomalies. ' })

export type ListAnomaliesForInsightFilters = z.infer<typeof ListAnomaliesForInsightFiltersSchema>

export const ListAnomaliesForInsightMaxResultsSchema = z.int().min(1).max(500)

export type ListAnomaliesForInsightMaxResults = z.infer<
  typeof ListAnomaliesForInsightMaxResultsSchema
>

export const ListAnomaliesForInsightRequestSchema = z.object({
  StartTimeRange: z
    .intersection(
      StartTimeRangeSchema,
      z
        .any()
        .meta({
          description:
            ' A time range used to specify when the requested anomalies started. All returned anomalies started during this time range. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListAnomaliesForInsightMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  AccountId: z
    .intersection(
      AwsAccountIdSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services account. ' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      ListAnomaliesForInsightFiltersSchema,
      z
        .any()
        .meta({
          description: ' Specifies one or more service names that are used to list anomalies. ',
        }),
    )
    .exactOptional(),
})

export type ListAnomaliesForInsightRequest = z.infer<typeof ListAnomaliesForInsightRequestSchema>

export const ListAnomalousLogGroupsMaxResultsSchema = z.int().min(1).max(200)

export type ListAnomalousLogGroupsMaxResults = z.infer<
  typeof ListAnomalousLogGroupsMaxResultsSchema
>

export const ListAnomalousLogGroupsRequestSchema = z.object({
  InsightId: z.intersection(
    InsightIdSchema,
    z.any().meta({ description: ' The ID of the insight containing the log groups. ' }),
  ),
  MaxResults: z
    .intersection(
      ListAnomalousLogGroupsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
})

export type ListAnomalousLogGroupsRequest = z.infer<typeof ListAnomalousLogGroupsRequestSchema>

export const ListEventsFiltersSchema = z
  .object({
    InsightId: z
      .intersection(
        InsightIdSchema,
        z
          .any()
          .meta({
            description:
              ' An ID of an insight that is related to the events you want to filter for. ',
          }),
      )
      .exactOptional(),
    EventTimeRange: z
      .intersection(
        EventTimeRangeSchema,
        z
          .any()
          .meta({
            description:
              ' A time range during which you want the filtered events to have occurred. ',
          }),
      )
      .exactOptional(),
    EventClass: z
      .intersection(
        EventClassSchema,
        z
          .any()
          .meta({
            description:
              ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
          }),
      )
      .exactOptional(),
    EventSource: z
      .intersection(
        EventSourceSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Web Services source that emitted the events you want to filter for. ',
          }),
      )
      .exactOptional(),
    DataSource: z
      .intersection(
        EventDataSourceSchema,
        z
          .any()
          .meta({
            description:
              ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
          }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
  })
  .meta({
    description:
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
  })

export type ListEventsFilters = z.infer<typeof ListEventsFiltersSchema>

export const ListEventsMaxResultsSchema = z.int().min(1).max(200)

export type ListEventsMaxResults = z.infer<typeof ListEventsMaxResultsSchema>

export const ListEventsRequestSchema = z.object({
  Filters: z.intersection(
    ListEventsFiltersSchema,
    z
      .any()
      .meta({
        description:
          ' A <code>ListEventsFilters</code> object used to specify which events to return. ',
      }),
  ),
  MaxResults: z
    .intersection(
      ListEventsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  AccountId: z
    .intersection(
      AwsAccountIdSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services account. ' }),
    )
    .exactOptional(),
})

export type ListEventsRequest = z.infer<typeof ListEventsRequestSchema>

export const ListInsightsAccountIdListSchema = z.array(AwsAccountIdSchema).min(0).max(1)

export type ListInsightsAccountIdList = z.infer<typeof ListInsightsAccountIdListSchema>

export const ListInsightsMaxResultsSchema = z.int().min(1).max(100)

export type ListInsightsMaxResults = z.infer<typeof ListInsightsMaxResultsSchema>

export const ListInsightsOrganizationalUnitIdListSchema = z
  .array(OrganizationalUnitIdSchema)
  .min(0)
  .max(1)

export type ListInsightsOrganizationalUnitIdList = z.infer<
  typeof ListInsightsOrganizationalUnitIdListSchema
>

export const ListInsightsStatusFilterSchema = z
  .object({
    Ongoing: z
      .intersection(
        ListInsightsOngoingStatusFilterSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
          }),
      )
      .exactOptional(),
    Closed: z
      .intersection(
        ListInsightsClosedStatusFilterSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
          }),
      )
      .exactOptional(),
    Any: z
      .intersection(
        ListInsightsAnyStatusFilterSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
  })

export type ListInsightsStatusFilter = z.infer<typeof ListInsightsStatusFilterSchema>

export const ListInsightsRequestSchema = z.object({
  StatusFilter: z.intersection(
    ListInsightsStatusFilterSchema,
    z
      .any()
      .meta({
        description:
          ' A filter used to filter the returned insights by their status. You can specify one status filter. ',
      }),
  ),
  MaxResults: z
    .intersection(
      ListInsightsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
})

export type ListInsightsRequest = z.infer<typeof ListInsightsRequestSchema>

export const ListMonitoredResourcesFiltersSchema = z
  .object({
    ResourcePermission: z.intersection(
      ResourcePermissionSchema,
      z.any().meta({ description: ' The permission status of a resource. ' }),
    ),
    ResourceTypeFilters: z.intersection(
      ResourceTypeFiltersSchema,
      z
        .any()
        .meta({
          description: ' The type of resource that you wish to retrieve, such as log groups. ',
        }),
    ),
  })
  .meta({
    description:
      ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
  })

export type ListMonitoredResourcesFilters = z.infer<typeof ListMonitoredResourcesFiltersSchema>

export const ListMonitoredResourcesMaxResultsSchema = z.int().min(1).max(50)

export type ListMonitoredResourcesMaxResults = z.infer<
  typeof ListMonitoredResourcesMaxResultsSchema
>

export const ListMonitoredResourcesRequestSchema = z.object({
  Filters: z
    .intersection(
      ListMonitoredResourcesFiltersSchema,
      z
        .any()
        .meta({
          description:
            ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListMonitoredResourcesMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
})

export type ListMonitoredResourcesRequest = z.infer<typeof ListMonitoredResourcesRequestSchema>

export const ListNotificationChannelsRequestSchema = z.object({
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
})

export type ListNotificationChannelsRequest = z.infer<typeof ListNotificationChannelsRequestSchema>

export const ListOrganizationInsightsRequestSchema = z.object({
  StatusFilter: ListInsightsStatusFilterSchema,
  MaxResults: z
    .intersection(
      ListInsightsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  AccountIds: z
    .intersection(
      ListInsightsAccountIdListSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services account. ' }),
    )
    .exactOptional(),
  OrganizationalUnitIds: z
    .intersection(
      ListInsightsOrganizationalUnitIdListSchema,
      z.any().meta({ description: 'The ID of the organizational unit.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
})

export type ListOrganizationInsightsRequest = z.infer<typeof ListOrganizationInsightsRequestSchema>

export const LocaleSchema = z.enum([
  'DE_DE',
  'EN_US',
  'EN_GB',
  'ES_ES',
  'FR_FR',
  'IT_IT',
  'JA_JP',
  'KO_KR',
  'PT_BR',
  'ZH_CN',
  'ZH_TW',
])

export type Locale = z.infer<typeof LocaleSchema>

export const ListRecommendationsRequestSchema = z.object({
  InsightId: z.intersection(
    InsightIdSchema,
    z.any().meta({ description: ' The ID of the requested insight. ' }),
  ),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  Locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({ description: 'A locale that specifies the language to use for recommendations.' }),
    )
    .exactOptional(),
  AccountId: z
    .intersection(
      AwsAccountIdSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services account. ' }),
    )
    .exactOptional(),
})

export type ListRecommendationsRequest = z.infer<typeof ListRecommendationsRequestSchema>

export const PerformanceInsightsMetricFilterKeySchema = z.string()

export type PerformanceInsightsMetricFilterKey = z.infer<
  typeof PerformanceInsightsMetricFilterKeySchema
>

export const PutFeedbackRequestSchema = z.object({
  InsightFeedback: z
    .intersection(
      InsightFeedbackSchema,
      z
        .any()
        .meta({
          description:
            ' The feedback from customers is about the recommendations in this insight. ',
        }),
    )
    .exactOptional(),
})

export type PutFeedbackRequest = z.infer<typeof PutFeedbackRequestSchema>

export const RemoveNotificationChannelRequestSchema = z.object({})

export type RemoveNotificationChannelRequest = z.infer<
  typeof RemoveNotificationChannelRequestSchema
>

export const SearchInsightsAccountIdListSchema = z.array(AwsAccountIdSchema).length(1)

export type SearchInsightsAccountIdList = z.infer<typeof SearchInsightsAccountIdListSchema>

export const SearchInsightsFiltersSchema = z
  .object({
    Severities: z
      .intersection(
        InsightSeveritiesSchema,
        z.any().meta({ description: ' An array of severity values used to search for insights. ' }),
      )
      .exactOptional(),
    Statuses: z
      .intersection(
        InsightStatusesSchema,
        z.any().meta({ description: ' An array of status values used to search for insights. ' }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    ServiceCollection: z
      .intersection(
        ServiceCollectionSchema,
        z.any().meta({ description: 'A collection of the names of Amazon Web Services services.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
  })

export type SearchInsightsFilters = z.infer<typeof SearchInsightsFiltersSchema>

export const SearchInsightsMaxResultsSchema = z.int().min(1).max(100)

export type SearchInsightsMaxResults = z.infer<typeof SearchInsightsMaxResultsSchema>

export const SearchInsightsRequestSchema = z.object({
  StartTimeRange: z.intersection(
    StartTimeRangeSchema,
    z
      .any()
      .meta({
        description:
          ' The start of the time range passed in. Returned insights occurred after this time. ',
      }),
  ),
  Filters: z
    .intersection(
      SearchInsightsFiltersSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>SearchInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      SearchInsightsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  Type: z.intersection(
    InsightTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      }),
  ),
})

export type SearchInsightsRequest = z.infer<typeof SearchInsightsRequestSchema>

export const SearchOrganizationInsightsFiltersSchema = z
  .object({
    Severities: z
      .intersection(
        InsightSeveritiesSchema,
        z.any().meta({ description: ' An array of severity values used to search for insights. ' }),
      )
      .exactOptional(),
    Statuses: z
      .intersection(
        InsightStatusesSchema,
        z.any().meta({ description: ' An array of status values used to search for insights. ' }),
      )
      .exactOptional(),
    ResourceCollection: ResourceCollectionSchema.exactOptional(),
    ServiceCollection: ServiceCollectionSchema.exactOptional(),
  })
  .meta({
    description:
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
  })

export type SearchOrganizationInsightsFilters = z.infer<
  typeof SearchOrganizationInsightsFiltersSchema
>

export const SearchOrganizationInsightsMaxResultsSchema = z.int().min(1).max(100)

export type SearchOrganizationInsightsMaxResults = z.infer<
  typeof SearchOrganizationInsightsMaxResultsSchema
>

export const SearchOrganizationInsightsRequestSchema = z.object({
  AccountIds: z.intersection(
    SearchInsightsAccountIdListSchema,
    z.any().meta({ description: 'The ID of the Amazon Web Services account. ' }),
  ),
  StartTimeRange: StartTimeRangeSchema,
  Filters: z
    .intersection(
      SearchOrganizationInsightsFiltersSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>SearchOrganizationInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      SearchOrganizationInsightsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      UuidNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  Type: z.intersection(
    InsightTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      }),
  ),
})

export type SearchOrganizationInsightsRequest = z.infer<
  typeof SearchOrganizationInsightsRequestSchema
>

export const StartCostEstimationRequestSchema = z.object({
  ResourceCollection: z.intersection(
    CostEstimationResourceCollectionFilterSchema,
    z
      .any()
      .meta({
        description:
          'The collection of Amazon Web Services resources used to create a monthly DevOps Guru cost estimate.',
      }),
  ),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'The idempotency token used to identify each cost estimate request.',
        }),
    )
    .exactOptional(),
})

export type StartCostEstimationRequest = z.infer<typeof StartCostEstimationRequestSchema>

export const UpdateEventSourcesConfigRequestSchema = z.object({
  EventSources: z
    .intersection(
      EventSourcesConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information about the integration of DevOps Guru as the Consumer via EventBridge with another AWS Service.',
        }),
    )
    .exactOptional(),
})

export type UpdateEventSourcesConfigRequest = z.infer<typeof UpdateEventSourcesConfigRequestSchema>

export const UpdateResourceCollectionActionSchema = z.enum(['ADD', 'REMOVE'])

export type UpdateResourceCollectionAction = z.infer<typeof UpdateResourceCollectionActionSchema>

export const UpdateResourceCollectionFilterSchema = z
  .object({
    CloudFormation: z
      .intersection(
        UpdateCloudFormationCollectionFilterSchema,
        z
          .any()
          .meta({
            description:
              ' A collection of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        UpdateTagCollectionFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The updated Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains information used to update a collection of Amazon Web Services resources. ',
  })

export type UpdateResourceCollectionFilter = z.infer<typeof UpdateResourceCollectionFilterSchema>

export const UpdateResourceCollectionRequestSchema = z.object({
  Action: z.intersection(
    UpdateResourceCollectionActionSchema,
    z
      .any()
      .meta({
        description:
          ' Specifies if the resource collection in the request is added or deleted to the resource collection. ',
      }),
  ),
  ResourceCollection: UpdateResourceCollectionFilterSchema,
})

export type UpdateResourceCollectionRequest = z.infer<typeof UpdateResourceCollectionRequestSchema>

export const UpdateServiceIntegrationConfigSchema = z
  .object({
    OpsCenter: OpsCenterIntegrationConfigSchema.exactOptional(),
    LogsAnomalyDetection: z
      .intersection(
        LogsAnomalyDetectionIntegrationConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
  })

export type UpdateServiceIntegrationConfig = z.infer<typeof UpdateServiceIntegrationConfigSchema>

export const UpdateServiceIntegrationRequestSchema = z.object({
  ServiceIntegration: z.intersection(
    UpdateServiceIntegrationConfigSchema,
    z
      .any()
      .meta({
        description:
          ' An <code>IntegratedServiceConfig</code> object used to specify the integrated service you want to update, and whether you want to update it to enabled or disabled. ',
      }),
  ),
})

export type UpdateServiceIntegrationRequest = z.infer<typeof UpdateServiceIntegrationRequestSchema>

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

export const putChannelsHandler = defineHandler({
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
    Config: z
      .object({
        Sns: z
          .intersection(
            SnsChannelConfigSchema,
            z
              .any()
              .meta({
                description:
                  '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            NotificationFilterConfigSchema,
            z
              .any()
              .meta({
                description:
                  ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
      }),
  }),
  response: AddNotificationChannelResponseSchema,
})

export const postChannelsHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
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
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
  }),
  response: ListNotificationChannelsResponseSchema,
})

export const deleteChannelsIdHandler = defineHandler({
  param: z.object({
    Id: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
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
  response: RemoveNotificationChannelResponseSchema,
})

export const getInsightsIdHandler = defineHandler({
  param: z.object({
    Id: z
      .string()
      .regex(/^[\w-]*$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    AccountId: z
      .string()
      .regex(/^\d{12}$/)
      .length(12)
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
  response: DescribeInsightResponseSchema,
})

export const deleteInsightsIdHandler = defineHandler({
  param: z.object({
    Id: z
      .string()
      .regex(/^[\w-]*$/)
      .min(1)
      .max(100),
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
  response: DeleteInsightResponseSchema,
})

export const postInsightsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    StatusFilter: z
      .object({
        Ongoing: z
          .intersection(
            ListInsightsOngoingStatusFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
              }),
          )
          .exactOptional(),
        Closed: z
          .intersection(
            ListInsightsClosedStatusFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
              }),
          )
          .exactOptional(),
        Any: z
          .intersection(
            ListInsightsAnyStatusFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
      }),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
  }),
  response: ListInsightsResponseSchema,
})

export const postInsightsSearchHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    StartTimeRange: z
      .object({
        FromTime: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: ' The start time of the time range. ' }),
          )
          .exactOptional(),
        ToTime: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: ' The end time of the time range. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
      }),
    Filters: z
      .object({
        Severities: z
          .intersection(
            InsightSeveritiesSchema,
            z
              .any()
              .meta({ description: ' An array of severity values used to search for insights. ' }),
          )
          .exactOptional(),
        Statuses: z
          .intersection(
            InsightStatusesSchema,
            z
              .any()
              .meta({ description: ' An array of status values used to search for insights. ' }),
          )
          .exactOptional(),
        ResourceCollection: ResourceCollectionSchema.exactOptional(),
        ServiceCollection: z
          .intersection(
            ServiceCollectionSchema,
            z
              .any()
              .meta({ description: 'A collection of the names of Amazon Web Services services.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
    Type: z
      .enum(['REACTIVE', 'PROACTIVE'])
      .meta({
        description:
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      }),
  }),
  response: SearchInsightsResponseSchema,
})

export const getAccountsHealthHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAccountHealthResponseSchema,
})

export const postAccountsOverviewHandler = defineHandler({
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
    FromTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
      }),
    ToTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
      })
      .exactOptional(),
  }),
  response: DescribeAccountOverviewResponseSchema,
})

export const getAccountsHealthResourceCollectionResourceCollectionTypeHandler = defineHandler({
  param: z.object({
    ResourceCollectionType: z.enum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS']),
  }),
  query: z.object({
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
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
  response: DescribeResourceCollectionHealthResponseSchema,
})

export const getAnomaliesIdHandler = defineHandler({
  param: z.object({
    Id: z
      .string()
      .regex(/^[\w~.-]*$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    AccountId: z
      .string()
      .regex(/^\d{12}$/)
      .length(12)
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
  response: DescribeAnomalyResponseSchema,
})

export const postAnomaliesInsightInsightIdHandler = defineHandler({
  param: z.object({
    InsightId: z
      .string()
      .regex(/^[\w-]*$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    StartTimeRange: z
      .object({
        FromTime: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: ' The start time of the time range. ' }),
          )
          .exactOptional(),
        ToTime: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: ' The end time of the time range. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
    AccountId: z
      .string()
      .regex(/^\d{12}$/)
      .length(12)
      .meta({ description: 'The ID of the Amazon Web Services account. ' })
      .exactOptional(),
    Filters: z
      .object({ ServiceCollection: ServiceCollectionSchema.exactOptional() })
      .meta({
        description: ' Specifies one or more service names that are used to list anomalies. ',
      })
      .exactOptional(),
  }),
  response: ListAnomaliesForInsightResponseSchema,
})

export const putEventSourcesHandler = defineHandler({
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
    EventSources: z
      .object({
        AmazonCodeGuruProfiler: z
          .intersection(
            AmazonCodeGuruProfilerIntegrationSchema,
            z
              .any()
              .meta({
                description:
                  'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
      })
      .exactOptional(),
  }),
  response: UpdateEventSourcesConfigResponseSchema,
})

export const postEventSourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeEventSourcesConfigResponseSchema,
})

export const putFeedbackHandler = defineHandler({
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
    InsightFeedback: z
      .object({
        Id: z
          .intersection(
            InsightIdSchema,
            z.any().meta({ description: ' The insight feedback ID. ' }),
          )
          .exactOptional(),
        Feedback: z
          .intersection(
            InsightFeedbackOptionSchema,
            z.any().meta({ description: ' The feedback provided by the customer. ' }),
          )
          .exactOptional(),
      })
      .meta({ description: ' Information about insight feedback received from a customer. ' })
      .exactOptional(),
  }),
  response: PutFeedbackResponseSchema,
})

export const postFeedbackHandler = defineHandler({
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
    InsightId: z
      .string()
      .regex(/^[\w-]*$/)
      .min(1)
      .max(100)
      .meta({ description: ' The ID of the insight for which the feedback was provided. ' })
      .exactOptional(),
  }),
  response: DescribeFeedbackResponseSchema,
})

export const postOrganizationHealthHandler = defineHandler({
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
    AccountIds: z
      .array(AwsAccountIdSchema)
      .min(0)
      .max(5)
      .meta({ description: 'The ID of the Amazon Web Services account.' })
      .exactOptional(),
    OrganizationalUnitIds: z
      .array(OrganizationalUnitIdSchema)
      .min(0)
      .max(5)
      .meta({ description: 'The ID of the organizational unit.' })
      .exactOptional(),
  }),
  response: DescribeOrganizationHealthResponseSchema,
})

export const postOrganizationOverviewHandler = defineHandler({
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
    FromTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
      }),
    ToTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
      })
      .exactOptional(),
    AccountIds: z
      .array(AwsAccountIdSchema)
      .min(0)
      .max(5)
      .meta({ description: 'The ID of the Amazon Web Services account.' })
      .exactOptional(),
    OrganizationalUnitIds: z
      .array(OrganizationalUnitIdSchema)
      .min(0)
      .max(5)
      .meta({ description: 'The ID of the organizational unit.' })
      .exactOptional(),
  }),
  response: DescribeOrganizationOverviewResponseSchema,
})

export const postOrganizationHealthResourceCollectionHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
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
    OrganizationResourceCollectionType: z
      .enum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_ACCOUNT', 'AWS_TAGS'])
      .meta({
        description:
          ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
      }),
    AccountIds: z
      .array(AwsAccountIdSchema)
      .min(0)
      .max(5)
      .meta({ description: 'The ID of the Amazon Web Services account.' })
      .exactOptional(),
    OrganizationalUnitIds: z
      .array(OrganizationalUnitIdSchema)
      .min(0)
      .max(5)
      .meta({ description: 'The ID of the organizational unit.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
  }),
  response: DescribeOrganizationResourceCollectionHealthResponseSchema,
})

export const postOrganizationInsightsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    StatusFilter: z
      .object({
        Ongoing: z
          .intersection(
            ListInsightsOngoingStatusFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
              }),
          )
          .exactOptional(),
        Closed: z
          .intersection(
            ListInsightsClosedStatusFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
              }),
          )
          .exactOptional(),
        Any: z
          .intersection(
            ListInsightsAnyStatusFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
      }),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    AccountIds: z
      .array(AwsAccountIdSchema)
      .min(0)
      .max(1)
      .meta({ description: 'The ID of the Amazon Web Services account. ' })
      .exactOptional(),
    OrganizationalUnitIds: z
      .array(OrganizationalUnitIdSchema)
      .min(0)
      .max(1)
      .meta({ description: 'The ID of the organizational unit.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
  }),
  response: ListOrganizationInsightsResponseSchema,
})

export const postOrganizationInsightsSearchHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    AccountIds: z
      .array(AwsAccountIdSchema)
      .length(1)
      .meta({ description: 'The ID of the Amazon Web Services account. ' }),
    StartTimeRange: z
      .object({
        FromTime: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: ' The start time of the time range. ' }),
          )
          .exactOptional(),
        ToTime: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: ' The end time of the time range. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
      }),
    Filters: z
      .object({
        Severities: z
          .intersection(
            InsightSeveritiesSchema,
            z
              .any()
              .meta({ description: ' An array of severity values used to search for insights. ' }),
          )
          .exactOptional(),
        Statuses: z
          .intersection(
            InsightStatusesSchema,
            z
              .any()
              .meta({ description: ' An array of status values used to search for insights. ' }),
          )
          .exactOptional(),
        ResourceCollection: ResourceCollectionSchema.exactOptional(),
        ServiceCollection: ServiceCollectionSchema.exactOptional(),
      })
      .meta({
        description:
          ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
    Type: z
      .enum(['REACTIVE', 'PROACTIVE'])
      .meta({
        description:
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      }),
  }),
  response: SearchOrganizationInsightsResponseSchema,
})

export const getServiceIntegrationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeServiceIntegrationResponseSchema,
})

export const putServiceIntegrationsHandler = defineHandler({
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
    ServiceIntegration: z
      .object({
        OpsCenter: OpsCenterIntegrationConfigSchema.exactOptional(),
        LogsAnomalyDetection: z
          .intersection(
            LogsAnomalyDetectionIntegrationConfigSchema,
            z
              .any()
              .meta({
                description:
                  ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
      }),
  }),
  response: UpdateServiceIntegrationResponseSchema,
})

export const getCostEstimationHandler = defineHandler({
  query: z.object({
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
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
  response: GetCostEstimationResponseSchema,
})

export const putCostEstimationHandler = defineHandler({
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
    ResourceCollection: z
      .object({
        CloudFormation: z
          .intersection(
            CloudFormationCostEstimationResourceCollectionFilterSchema,
            z
              .any()
              .meta({
                description:
                  'An object that specifies the CloudFormation stack that defines the Amazon Web Services resources used to create a monthly estimate for DevOps Guru.',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            TagCostEstimationResourceCollectionFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Web Services tags used to filter the resource collection that is used for a cost estimate.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
      }),
    ClientToken: z
      .string()
      .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*$/)
      .min(1)
      .max(100)
      .meta({ description: 'The idempotency token used to identify each cost estimate request.' })
      .exactOptional(),
  }),
  response: StartCostEstimationResponseSchema,
})

export const getResourceCollectionsResourceCollectionTypeHandler = defineHandler({
  param: z.object({
    ResourceCollectionType: z.enum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS']),
  }),
  query: z.object({
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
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
  response: GetResourceCollectionResponseSchema,
})

export const putResourceCollectionsHandler = defineHandler({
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
    Action: z
      .enum(['ADD', 'REMOVE'])
      .meta({
        description:
          ' Specifies if the resource collection in the request is added or deleted to the resource collection. ',
      }),
    ResourceCollection: z
      .object({
        CloudFormation: z
          .intersection(
            UpdateCloudFormationCollectionFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A collection of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            UpdateTagCollectionFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The updated Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Contains information used to update a collection of Amazon Web Services resources. ',
      }),
  }),
  response: UpdateResourceCollectionResponseSchema,
})

export const postListLogAnomaliesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    InsightId: z
      .string()
      .regex(/^[\w-]*$/)
      .min(1)
      .max(100)
      .meta({ description: ' The ID of the insight containing the log groups. ' }),
    MaxResults: z
      .int()
      .min(1)
      .max(200)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
  }),
  response: ListAnomalousLogGroupsResponseSchema,
})

export const postEventsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    Filters: z
      .object({
        InsightId: z
          .intersection(
            InsightIdSchema,
            z
              .any()
              .meta({
                description:
                  ' An ID of an insight that is related to the events you want to filter for. ',
              }),
          )
          .exactOptional(),
        EventTimeRange: z
          .intersection(
            EventTimeRangeSchema,
            z
              .any()
              .meta({
                description:
                  ' A time range during which you want the filtered events to have occurred. ',
              }),
          )
          .exactOptional(),
        EventClass: z
          .intersection(
            EventClassSchema,
            z
              .any()
              .meta({
                description:
                  ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
              }),
          )
          .exactOptional(),
        EventSource: z
          .intersection(
            EventSourceSchema,
            z
              .any()
              .meta({
                description:
                  ' The Amazon Web Services source that emitted the events you want to filter for. ',
              }),
          )
          .exactOptional(),
        DataSource: z
          .intersection(
            EventDataSourceSchema,
            z
              .any()
              .meta({
                description:
                  ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
              }),
          )
          .exactOptional(),
        ResourceCollection: ResourceCollectionSchema.exactOptional(),
      })
      .meta({
        description:
          ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
      }),
    MaxResults: z
      .int()
      .min(1)
      .max(200)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
    AccountId: z
      .string()
      .regex(/^\d{12}$/)
      .length(12)
      .meta({ description: 'The ID of the Amazon Web Services account. ' })
      .exactOptional(),
  }),
  response: ListEventsResponseSchema,
})

export const postMonitoredResourcesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    Filters: z
      .object({
        ResourcePermission: z
          .intersection(
            ResourcePermissionSchema,
            z.any().meta({ description: ' The permission status of a resource. ' }),
          )
          .exactOptional(),
        ResourceTypeFilters: z
          .intersection(
            ResourceTypeFiltersSchema,
            z
              .any()
              .meta({
                description:
                  ' The type of resource that you wish to retrieve, such as log groups. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
  }),
  response: ListMonitoredResourcesResponseSchema,
})

export const postRecommendationsHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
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
    InsightId: z
      .string()
      .regex(/^[\w-]*$/)
      .min(1)
      .max(100)
      .meta({ description: ' The ID of the requested insight. ' }),
    NextToken: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      })
      .exactOptional(),
    Locale: z
      .enum([
        'DE_DE',
        'EN_US',
        'EN_GB',
        'ES_ES',
        'FR_FR',
        'IT_IT',
        'JA_JP',
        'KO_KR',
        'PT_BR',
        'ZH_CN',
        'ZH_TW',
      ])
      .meta({ description: 'A locale that specifies the language to use for recommendations.' })
      .exactOptional(),
    AccountId: z
      .string()
      .regex(/^\d{12}$/)
      .length(12)
      .meta({ description: 'The ID of the Amazon Web Services account. ' })
      .exactOptional(),
  }),
  response: ListRecommendationsResponseSchema,
})
