import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NotificationChannelIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'NotificationChannelId' }),
)

export type NotificationChannelId = v.InferOutput<typeof NotificationChannelIdSchema>

export const AddNotificationChannelResponseSchema = v.pipe(
  v.object({
    Id: v.intersect([
      NotificationChannelIdSchema,
      v.pipe(v.any(), v.description(' The ID of the added notification channel. ')),
    ]),
  }),
  v.metadata({ ref: 'AddNotificationChannelResponse' }),
)

export type AddNotificationChannelResponse = v.InferOutput<
  typeof AddNotificationChannelResponseSchema
>

export const TopicArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\d{12}:[^:]+$/),
    v.minCodePoints(36),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'TopicArn' }),
)

export type TopicArn = v.InferOutput<typeof TopicArnSchema>

export const SnsChannelConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TopicArn: v.intersect([
          TopicArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> Contains the Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'SnsChannelConfig' }),
)

export type SnsChannelConfig = v.InferOutput<typeof SnsChannelConfigSchema>

export const InsightSeveritySchema = v.pipe(
  v.picklist(['LOW', 'MEDIUM', 'HIGH']),
  v.metadata({ ref: 'InsightSeverity' }),
)

export type InsightSeverity = v.InferOutput<typeof InsightSeveritySchema>

export const InsightSeveritiesSchema = v.pipe(
  v.pipe(v.array(InsightSeveritySchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'InsightSeverities' }),
)

export type InsightSeverities = v.InferOutput<typeof InsightSeveritiesSchema>

export const NotificationMessageTypeSchema = v.pipe(
  v.picklist([
    'NEW_INSIGHT',
    'CLOSED_INSIGHT',
    'NEW_ASSOCIATION',
    'SEVERITY_UPGRADED',
    'NEW_RECOMMENDATION',
  ]),
  v.metadata({ ref: 'NotificationMessageType' }),
)

export type NotificationMessageType = v.InferOutput<typeof NotificationMessageTypeSchema>

export const NotificationMessageTypesSchema = v.pipe(
  v.pipe(v.array(NotificationMessageTypeSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'NotificationMessageTypes' }),
)

export type NotificationMessageTypes = v.InferOutput<typeof NotificationMessageTypesSchema>

export const NotificationFilterConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Severities: v.intersect([
          InsightSeveritiesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The severity levels that you want to receive notifications for. For example, you can choose to receive notifications only for insights with <code>HIGH</code> and <code>MEDIUM</code> severity levels. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a>. ',
            ),
          ),
        ]),
        MessageTypes: v.intersect([
          NotificationMessageTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The events that you want to receive notifications for. For example, you can choose to receive notifications only when the severity level is upgraded or a new insight is created. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. You can choose to specify which events or message types to receive notifications for. You can also choose to specify which severity levels to receive notifications for. ',
    ),
  ),
  v.metadata({ ref: 'NotificationFilterConfig' }),
)

export type NotificationFilterConfig = v.InferOutput<typeof NotificationFilterConfigSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const DeleteInsightResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteInsightResponse' }),
)

export type DeleteInsightResponse = v.InferOutput<typeof DeleteInsightResponseSchema>

export const NumOpenReactiveInsightsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumOpenReactiveInsights' }),
)

export type NumOpenReactiveInsights = v.InferOutput<typeof NumOpenReactiveInsightsSchema>

export const NumOpenProactiveInsightsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumOpenProactiveInsights' }),
)

export type NumOpenProactiveInsights = v.InferOutput<typeof NumOpenProactiveInsightsSchema>

export const NumMetricsAnalyzedSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumMetricsAnalyzed' }),
)

export type NumMetricsAnalyzed = v.InferOutput<typeof NumMetricsAnalyzedSchema>

export const ResourceHoursSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ResourceHours' }),
)

export type ResourceHours = v.InferOutput<typeof ResourceHoursSchema>

export const AnalyzedResourceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'AnalyzedResourceCount' }),
)

export type AnalyzedResourceCount = v.InferOutput<typeof AnalyzedResourceCountSchema>

export const DescribeAccountHealthResponseSchema = v.pipe(
  v.object({
    OpenReactiveInsights: v.intersect([
      NumOpenReactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An integer that specifies the number of open reactive insights in your Amazon Web Services account. ',
        ),
      ),
    ]),
    OpenProactiveInsights: v.intersect([
      NumOpenProactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An integer that specifies the number of open proactive insights in your Amazon Web Services account. ',
        ),
      ),
    ]),
    MetricsAnalyzed: v.intersect([
      NumMetricsAnalyzedSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An integer that specifies the number of metrics that have been analyzed in your Amazon Web Services account. ',
        ),
      ),
    ]),
    ResourceHours: v.intersect([
      ResourceHoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
        ),
      ),
    ]),
    AnalyzedResourceCount: v.optional(
      v.intersect([
        AnalyzedResourceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Number of resources that DevOps Guru is monitoring in your Amazon Web Services account. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAccountHealthResponse' }),
)

export type DescribeAccountHealthResponse = v.InferOutput<
  typeof DescribeAccountHealthResponseSchema
>

export const NumReactiveInsightsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumReactiveInsights' }),
)

export type NumReactiveInsights = v.InferOutput<typeof NumReactiveInsightsSchema>

export const NumProactiveInsightsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumProactiveInsights' }),
)

export type NumProactiveInsights = v.InferOutput<typeof NumProactiveInsightsSchema>

export const MeanTimeToRecoverInMillisecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MeanTimeToRecoverInMilliseconds' }),
)

export type MeanTimeToRecoverInMilliseconds = v.InferOutput<
  typeof MeanTimeToRecoverInMillisecondsSchema
>

export const DescribeAccountOverviewResponseSchema = v.pipe(
  v.object({
    ReactiveInsights: v.intersect([
      NumReactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An integer that specifies the number of open reactive insights in your Amazon Web Services account that were created during the time range passed in. ',
        ),
      ),
    ]),
    ProactiveInsights: v.intersect([
      NumProactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An integer that specifies the number of open proactive insights in your Amazon Web Services account that were created during the time range passed in. ',
        ),
      ),
    ]),
    MeanTimeToRecoverInMilliseconds: v.intersect([
      MeanTimeToRecoverInMillisecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Mean Time to Recover (MTTR) for all closed insights that were created during the time range passed in. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAccountOverviewResponse' }),
)

export type DescribeAccountOverviewResponse = v.InferOutput<
  typeof DescribeAccountOverviewResponseSchema
>

export const AnomalyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w~.-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AnomalyId' }),
)

export type AnomalyId = v.InferOutput<typeof AnomalyIdSchema>

export const AnomalySeveritySchema = v.pipe(
  v.picklist(['LOW', 'MEDIUM', 'HIGH']),
  v.metadata({ ref: 'AnomalySeverity' }),
)

export type AnomalySeverity = v.InferOutput<typeof AnomalySeveritySchema>

export const AnomalyStatusSchema = v.pipe(
  v.picklist(['ONGOING', 'CLOSED']),
  v.metadata({ ref: 'AnomalyStatus' }),
)

export type AnomalyStatus = v.InferOutput<typeof AnomalyStatusSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AnomalyTimeRangeSchema = v.pipe(
  v.pipe(
    v.object({
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The time when the anomalous behavior started. ')),
      ]),
      EndTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the anomalous behavior ended. ')),
        ]),
      ),
    }),
    v.description(
      ' A time range that specifies when the observed unusual behavior in an anomaly started and ended. This is different from <code>AnomalyReportedTimeRange</code>, which specifies the time range when DevOps Guru opens and then closes an anomaly. ',
    ),
  ),
  v.metadata({ ref: 'AnomalyTimeRange' }),
)

export type AnomalyTimeRange = v.InferOutput<typeof AnomalyTimeRangeSchema>

export const AnomalyReportedTimeRangeSchema = v.pipe(
  v.pipe(
    v.object({
      OpenTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The time when an anomaly is opened. ')),
      ]),
      CloseTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when an anomaly is closed. ')),
        ]),
      ),
    }),
    v.description(
      ' A time range that specifies when DevOps Guru opens and then closes an anomaly. This is different from <code>AnomalyTimeRange</code>, which specifies the time range when DevOps Guru actually observes the anomalous behavior. ',
    ),
  ),
  v.metadata({ ref: 'AnomalyReportedTimeRange' }),
)

export type AnomalyReportedTimeRange = v.InferOutput<typeof AnomalyReportedTimeRangeSchema>

export const PredictionTimeRangeSchema = v.pipe(
  v.pipe(
    v.object({
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The time range during which a metric limit is expected to be exceeded. This applies to proactive insights only. ',
          ),
        ),
      ]),
      EndTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time when the behavior in a proactive insight is expected to end. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' The time range during which anomalous behavior in a proactive anomaly or an insight is expected to occur. ',
    ),
  ),
  v.metadata({ ref: 'PredictionTimeRange' }),
)

export type PredictionTimeRange = v.InferOutput<typeof PredictionTimeRangeSchema>

export const CloudWatchMetricsMetricNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CloudWatchMetricsMetricName' }),
)

export type CloudWatchMetricsMetricName = v.InferOutput<typeof CloudWatchMetricsMetricNameSchema>

export const CloudWatchMetricsNamespaceSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CloudWatchMetricsNamespace' }),
)

export type CloudWatchMetricsNamespace = v.InferOutput<typeof CloudWatchMetricsNamespaceSchema>

export const CloudWatchMetricsDimensionNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CloudWatchMetricsDimensionName' }),
)

export type CloudWatchMetricsDimensionName = v.InferOutput<
  typeof CloudWatchMetricsDimensionNameSchema
>

export const CloudWatchMetricsDimensionValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CloudWatchMetricsDimensionValue' }),
)

export type CloudWatchMetricsDimensionValue = v.InferOutput<
  typeof CloudWatchMetricsDimensionValueSchema
>

export const CloudWatchMetricsDimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          CloudWatchMetricsDimensionNameSchema,
          v.pipe(v.any(), v.description(' The name of the CloudWatch dimension. ')),
        ]),
        Value: v.intersect([
          CloudWatchMetricsDimensionValueSchema,
          v.pipe(v.any(), v.description(' The value of the CloudWatch dimension. ')),
        ]),
      }),
    ),
    v.description(
      ' The dimension of an Amazon CloudWatch metric that is used when DevOps Guru analyzes the resources in your account for operational problems and anomalous behavior. A dimension is a name/value pair that is part of the identity of a metric. A metric can have up to 10 dimensions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension">Dimensions</a> in the <i>Amazon CloudWatch User Guide</i>. ',
    ),
  ),
  v.metadata({ ref: 'CloudWatchMetricsDimension' }),
)

export type CloudWatchMetricsDimension = v.InferOutput<typeof CloudWatchMetricsDimensionSchema>

export const CloudWatchMetricsDimensionsSchema = v.pipe(
  v.array(CloudWatchMetricsDimensionSchema),
  v.metadata({ ref: 'CloudWatchMetricsDimensions' }),
)

export type CloudWatchMetricsDimensions = v.InferOutput<typeof CloudWatchMetricsDimensionsSchema>

export const CloudWatchMetricsStatSchema = v.pipe(
  v.picklist(['Sum', 'Average', 'SampleCount', 'Minimum', 'Maximum', 'p99', 'p90', 'p50']),
  v.metadata({ ref: 'CloudWatchMetricsStat' }),
)

export type CloudWatchMetricsStat = v.InferOutput<typeof CloudWatchMetricsStatSchema>

export const CloudWatchMetricsUnitSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CloudWatchMetricsUnit' }),
)

export type CloudWatchMetricsUnit = v.InferOutput<typeof CloudWatchMetricsUnitSchema>

export const CloudWatchMetricsPeriodSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CloudWatchMetricsPeriod' }),
)

export type CloudWatchMetricsPeriod = v.InferOutput<typeof CloudWatchMetricsPeriodSchema>

export const MetricValueSchema = v.pipe(v.number(), v.metadata({ ref: 'MetricValue' }))

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const TimestampMetricValuePairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A <code>Timestamp</code> that specifies the time the event occurred. '),
          ),
        ]),
        MetricValue: v.intersect([
          MetricValueSchema,
          v.pipe(
            v.any(),
            v.description('Value of the anomalous metric data point at respective Timestamp.'),
          ),
        ]),
      }),
    ),
    v.description('A pair that contains metric values at the respective timestamp.'),
  ),
  v.metadata({ ref: 'TimestampMetricValuePair' }),
)

export type TimestampMetricValuePair = v.InferOutput<typeof TimestampMetricValuePairSchema>

export const TimestampMetricValuePairListSchema = v.pipe(
  v.array(TimestampMetricValuePairSchema),
  v.metadata({ ref: 'TimestampMetricValuePairList' }),
)

export type TimestampMetricValuePairList = v.InferOutput<typeof TimestampMetricValuePairListSchema>

export const CloudWatchMetricDataStatusCodeSchema = v.pipe(
  v.picklist(['Complete', 'InternalError', 'PartialData']),
  v.metadata({ ref: 'CloudWatchMetricDataStatusCode' }),
)

export type CloudWatchMetricDataStatusCode = v.InferOutput<
  typeof CloudWatchMetricDataStatusCodeSchema
>

export const CloudWatchMetricsDataSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimestampMetricValuePairList: v.intersect([
          TimestampMetricValuePairListSchema,
          v.pipe(
            v.any(),
            v.description('This is a list of Amazon CloudWatch metric values at given timestamp.'),
          ),
        ]),
        StatusCode: v.intersect([
          CloudWatchMetricDataStatusCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is an enum of the status showing whether the metric value pair list has partial or complete data, or if there was an error.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the analyzed metrics that displayed anomalous behavior. ',
    ),
  ),
  v.metadata({ ref: 'CloudWatchMetricsDataSummary' }),
)

export type CloudWatchMetricsDataSummary = v.InferOutput<typeof CloudWatchMetricsDataSummarySchema>

export const CloudWatchMetricsDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricName: v.intersect([
          CloudWatchMetricsMetricNameSchema,
          v.pipe(v.any(), v.description(' The name of the CloudWatch metric. ')),
        ]),
        Namespace: v.intersect([
          CloudWatchMetricsNamespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics. ',
            ),
          ),
        ]),
        Dimensions: v.intersect([
          CloudWatchMetricsDimensionsSchema,
          v.pipe(v.any(), v.description(' An array of CloudWatch dimensions associated with ')),
        ]),
        Stat: v.intersect([
          CloudWatchMetricsStatSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The type of statistic associated with the CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>. ',
            ),
          ),
        ]),
        Unit: v.intersect([
          CloudWatchMetricsUnitSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unit of measure used for the CloudWatch metric. For example, <code>Bytes</code>, <code>Seconds</code>, <code>Count</code>, and <code>Percent</code>. ',
            ),
          ),
        ]),
        Period: v.intersect([
          CloudWatchMetricsPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The length of time associated with the CloudWatch metric in number of seconds. ',
            ),
          ),
        ]),
        MetricDataSummary: v.intersect([
          CloudWatchMetricsDataSummarySchema,
          v.pipe(v.any(), v.description('This object returns anomaly metric data.')),
        ]),
      }),
    ),
    v.description(' Information about an Amazon CloudWatch metric. '),
  ),
  v.metadata({ ref: 'CloudWatchMetricsDetail' }),
)

export type CloudWatchMetricsDetail = v.InferOutput<typeof CloudWatchMetricsDetailSchema>

export const CloudWatchMetricsDetailsSchema = v.pipe(
  v.array(CloudWatchMetricsDetailSchema),
  v.metadata({ ref: 'CloudWatchMetricsDetails' }),
)

export type CloudWatchMetricsDetails = v.InferOutput<typeof CloudWatchMetricsDetailsSchema>

export const PerformanceInsightsMetricDisplayNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsMetricDisplayName' }),
)

export type PerformanceInsightsMetricDisplayName = v.InferOutput<
  typeof PerformanceInsightsMetricDisplayNameSchema
>

export const PerformanceInsightsMetricUnitSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsMetricUnit' }),
)

export type PerformanceInsightsMetricUnit = v.InferOutput<
  typeof PerformanceInsightsMetricUnitSchema
>

export const PerformanceInsightsMetricNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsMetricName' }),
)

export type PerformanceInsightsMetricName = v.InferOutput<
  typeof PerformanceInsightsMetricNameSchema
>

export const PerformanceInsightsMetricGroupSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsMetricGroup' }),
)

export type PerformanceInsightsMetricGroup = v.InferOutput<
  typeof PerformanceInsightsMetricGroupSchema
>

export const PerformanceInsightsMetricDimensionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsMetricDimension' }),
)

export type PerformanceInsightsMetricDimension = v.InferOutput<
  typeof PerformanceInsightsMetricDimensionSchema
>

export const PerformanceInsightsMetricDimensionsSchema = v.pipe(
  v.array(PerformanceInsightsMetricDimensionSchema),
  v.metadata({ ref: 'PerformanceInsightsMetricDimensions' }),
)

export type PerformanceInsightsMetricDimensions = v.InferOutput<
  typeof PerformanceInsightsMetricDimensionsSchema
>

export const PerformanceInsightsMetricLimitIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'PerformanceInsightsMetricLimitInteger' }),
)

export type PerformanceInsightsMetricLimitInteger = v.InferOutput<
  typeof PerformanceInsightsMetricLimitIntegerSchema
>

export const PerformanceInsightsMetricDimensionGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Group: v.intersect([
          PerformanceInsightsMetricGroupSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the dimension group. Its valid values are:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql</code> - The SQL that is currently executing (all engines)</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines)</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines)</p> </li> </ul>',
            ),
          ),
        ]),
        Dimensions: v.intersect([
          PerformanceInsightsMetricDimensionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines)</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql.id</code> - The SQL ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql.db_id</code> - The SQL ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql.statement</code> - The SQL text that is being executed (all engines)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The SQL digest ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - SQL digest ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The SQL digest text (all engines)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines)</p> </li> </ul>',
            ),
          ),
        ]),
        Limit: v.intersect([
          PerformanceInsightsMetricLimitIntegerSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of items to fetch for this dimension group.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions: <code>db.sql.id</code>, <code>db.sql.db_id</code>, <code>db.sql.statement</code>, and <code>db.sql.tokenized_id</code>.</p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'PerformanceInsightsMetricDimensionGroup' }),
)

export type PerformanceInsightsMetricDimensionGroup = v.InferOutput<
  typeof PerformanceInsightsMetricDimensionGroupSchema
>

export const PerformanceInsightsMetricFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsMetricFilterValue' }),
)

export type PerformanceInsightsMetricFilterValue = v.InferOutput<
  typeof PerformanceInsightsMetricFilterValueSchema
>

export const PerformanceInsightsMetricFilterMapSchema = v.pipe(
  v.record(v.string(), PerformanceInsightsMetricFilterValueSchema),
  v.metadata({ ref: 'PerformanceInsightsMetricFilterMap' }),
)

export type PerformanceInsightsMetricFilterMap = v.InferOutput<
  typeof PerformanceInsightsMetricFilterMapSchema
>

export const PerformanceInsightsMetricQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Metric: v.intersect([
          PerformanceInsightsMetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the meteric used used when querying an Performance Insights <code>GetResourceMetrics</code> API for anomaly metrics.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - a scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - the raw number of active sessions for the database engine.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
            ),
          ),
        ]),
        GroupBy: v.intersect([
          PerformanceInsightsMetricDimensionGroupSchema,
          v.pipe(
            v.any(),
            v.description(
              'The specification for how to aggregate the data points from a Performance Insights <code>GetResourceMetrics</code> API query. The Performance Insights query returns all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
            ),
          ),
        ]),
        Filter: v.intersect([
          PerformanceInsightsMetricFilterMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more filters to apply to a Performance Insights <code>GetResourceMetrics</code> API query. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A single query to be processed. Use these parameters to query the Performance Insights <code>GetResourceMetrics</code> API to retrieve the metrics for an anomaly. For more information, see <code> <a href="https://docs.aws.amazon.com/performance-insights/latest/APIReference/API_GetResourceMetrics.html">GetResourceMetrics</a> </code> in the <i>Amazon RDS Performance Insights API Reference</i>.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'PerformanceInsightsMetricQuery' }),
)

export type PerformanceInsightsMetricQuery = v.InferOutput<
  typeof PerformanceInsightsMetricQuerySchema
>

export const PerformanceInsightsReferenceNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsReferenceName' }),
)

export type PerformanceInsightsReferenceName = v.InferOutput<
  typeof PerformanceInsightsReferenceNameSchema
>

export const PerformanceInsightsValueDoubleSchema = v.pipe(
  v.number(),
  v.metadata({ ref: 'PerformanceInsightsValueDouble' }),
)

export type PerformanceInsightsValueDouble = v.InferOutput<
  typeof PerformanceInsightsValueDoubleSchema
>

export const PerformanceInsightsReferenceScalarSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          PerformanceInsightsValueDoubleSchema,
          v.pipe(v.any(), v.description('The reference value.')),
        ]),
      }),
    ),
    v.description(
      'A reference value to compare Performance Insights metrics against to determine if the metrics demonstrate anomalous behavior.',
    ),
  ),
  v.metadata({ ref: 'PerformanceInsightsReferenceScalar' }),
)

export type PerformanceInsightsReferenceScalar = v.InferOutput<
  typeof PerformanceInsightsReferenceScalarSchema
>

export const PerformanceInsightsReferenceMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricQuery: v.intersect([
          PerformanceInsightsMetricQuerySchema,
          v.pipe(v.any(), v.description('A query to be processed on the metric.')),
        ]),
      }),
    ),
    v.description('Information about a reference metric used to evaluate Performance Insights.'),
  ),
  v.metadata({ ref: 'PerformanceInsightsReferenceMetric' }),
)

export type PerformanceInsightsReferenceMetric = v.InferOutput<
  typeof PerformanceInsightsReferenceMetricSchema
>

export const PerformanceInsightsReferenceComparisonValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReferenceScalar: v.intersect([
          PerformanceInsightsReferenceScalarSchema,
          v.pipe(
            v.any(),
            v.description(
              'A scalar value DevOps Guru for a metric that DevOps Guru compares to actual metric values. This reference value is used to determine if an actual metric value should be considered anomalous.',
            ),
          ),
        ]),
        ReferenceMetric: v.intersect([
          PerformanceInsightsReferenceMetricSchema,
          v.pipe(
            v.any(),
            v.description(
              'A metric that DevOps Guru compares to actual metric values. This reference metric is used to determine if an actual metric should be considered anomalous.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Reference scalar values and other metrics that DevOps Guru displays on a graph in its console along with the actual metrics it analyzed. Compare these reference values to your actual metrics to help you understand anomalous behavior that DevOps Guru detected.',
    ),
  ),
  v.metadata({ ref: 'PerformanceInsightsReferenceComparisonValues' }),
)

export type PerformanceInsightsReferenceComparisonValues = v.InferOutput<
  typeof PerformanceInsightsReferenceComparisonValuesSchema
>

export const PerformanceInsightsReferenceDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          PerformanceInsightsReferenceNameSchema,
          v.pipe(v.any(), v.description('The name of the reference data.')),
        ]),
        ComparisonValues: v.intersect([
          PerformanceInsightsReferenceComparisonValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The specific reference values used to evaluate the Performance Insights. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceComparisonValues.html">PerformanceInsightsReferenceComparisonValues</a> </code>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Reference data used to evaluate Performance Insights to determine if its performance is anomalous or not.',
    ),
  ),
  v.metadata({ ref: 'PerformanceInsightsReferenceData' }),
)

export type PerformanceInsightsReferenceData = v.InferOutput<
  typeof PerformanceInsightsReferenceDataSchema
>

export const PerformanceInsightsReferenceDataListSchema = v.pipe(
  v.array(PerformanceInsightsReferenceDataSchema),
  v.metadata({ ref: 'PerformanceInsightsReferenceDataList' }),
)

export type PerformanceInsightsReferenceDataList = v.InferOutput<
  typeof PerformanceInsightsReferenceDataListSchema
>

export const PerformanceInsightsStatTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsStatType' }),
)

export type PerformanceInsightsStatType = v.InferOutput<typeof PerformanceInsightsStatTypeSchema>

export const PerformanceInsightsStatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          PerformanceInsightsStatTypeSchema,
          v.pipe(v.any(), v.description('The statistic type.')),
        ]),
        Value: v.intersect([
          PerformanceInsightsValueDoubleSchema,
          v.pipe(v.any(), v.description('The value of the statistic.')),
        ]),
      }),
    ),
    v.description('A statistic in a Performance Insights collection.'),
  ),
  v.metadata({ ref: 'PerformanceInsightsStat' }),
)

export type PerformanceInsightsStat = v.InferOutput<typeof PerformanceInsightsStatSchema>

export const PerformanceInsightsStatsSchema = v.pipe(
  v.array(PerformanceInsightsStatSchema),
  v.metadata({ ref: 'PerformanceInsightsStats' }),
)

export type PerformanceInsightsStats = v.InferOutput<typeof PerformanceInsightsStatsSchema>

export const PerformanceInsightsMetricsDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricDisplayName: v.intersect([
          PerformanceInsightsMetricDisplayNameSchema,
          v.pipe(
            v.any(),
            v.description('The name used for a specific Performance Insights metric.'),
          ),
        ]),
        Unit: v.intersect([
          PerformanceInsightsMetricUnitSchema,
          v.pipe(
            v.any(),
            v.description('The unit of measure for a metric. For example, a session or a process.'),
          ),
        ]),
        MetricQuery: v.intersect([
          PerformanceInsightsMetricQuerySchema,
          v.pipe(
            v.any(),
            v.description(
              'A single query to be processed for the metric. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsMetricQuery.html">PerformanceInsightsMetricQuery</a> </code>.',
            ),
          ),
        ]),
        ReferenceData: v.intersect([
          PerformanceInsightsReferenceDataListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceData.html">PerformanceInsightsReferenceData</a> </code>. ',
            ),
          ),
        ]),
        StatsAtAnomaly: v.intersect([
          PerformanceInsightsStatsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metric statistics during the anomalous period detected by DevOps Guru;',
            ),
          ),
        ]),
        StatsAtBaseline: v.intersect([
          PerformanceInsightsStatsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Typical metric statistics that are not considered anomalous. When DevOps Guru analyzes metrics, it compares them to <code>StatsAtBaseline</code> to help determine if they are anomalous.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Details about Performance Insights metrics.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'PerformanceInsightsMetricsDetail' }),
)

export type PerformanceInsightsMetricsDetail = v.InferOutput<
  typeof PerformanceInsightsMetricsDetailSchema
>

export const PerformanceInsightsMetricsDetailsSchema = v.pipe(
  v.array(PerformanceInsightsMetricsDetailSchema),
  v.metadata({ ref: 'PerformanceInsightsMetricsDetails' }),
)

export type PerformanceInsightsMetricsDetails = v.InferOutput<
  typeof PerformanceInsightsMetricsDetailsSchema
>

export const AnomalySourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudWatchMetrics: v.intersect([
          CloudWatchMetricsDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of <code>CloudWatchMetricsDetail</code> objects that contain information about analyzed CloudWatch metrics that show anomalous behavior. ',
            ),
          ),
        ]),
        PerformanceInsightsMetrics: v.intersect([
          PerformanceInsightsMetricsDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of <code>PerformanceInsightsMetricsDetail</code> objects that contain information about analyzed Performance Insights metrics that show anomalous behavior.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Details about the source of the anomalous operational data that triggered the anomaly.',
    ),
  ),
  v.metadata({ ref: 'AnomalySourceDetails' }),
)

export type AnomalySourceDetails = v.InferOutput<typeof AnomalySourceDetailsSchema>

export const InsightIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'InsightId' }),
)

export type InsightId = v.InferOutput<typeof InsightIdSchema>

export const StackNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z*]+[a-zA-Z0-9-]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'StackName' }),
)

export type StackName = v.InferOutput<typeof StackNameSchema>

export const StackNamesSchema = v.pipe(v.array(StackNameSchema), v.metadata({ ref: 'StackNames' }))

export type StackNames = v.InferOutput<typeof StackNamesSchema>

export const CloudFormationCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackNames: v.intersect([
          StackNamesSchema,
          v.pipe(v.any(), v.description(' An array of CloudFormation stack names. ')),
        ]),
      }),
    ),
    v.description(
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
    ),
  ),
  v.metadata({ ref: 'CloudFormationCollection' }),
)

export type CloudFormationCollection = v.InferOutput<typeof CloudFormationCollectionSchema>

export const AppBoundaryKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'AppBoundaryKey' }),
)

export type AppBoundaryKey = v.InferOutput<typeof AppBoundaryKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*|\*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagValuesSchema = v.pipe(v.array(TagValueSchema), v.metadata({ ref: 'TagValues' }))

export type TagValues = v.InferOutput<typeof TagValuesSchema>

export const TagCollectionSchema = v.pipe(
  v.pipe(
    v.object({
      AppBoundaryKey: v.intersect([
        AppBoundaryKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A collection of Amazon Web Services tags.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'TagCollection' }),
)

export type TagCollection = v.InferOutput<typeof TagCollectionSchema>

export const TagCollectionsSchema = v.pipe(
  v.array(TagCollectionSchema),
  v.metadata({ ref: 'TagCollections' }),
)

export type TagCollections = v.InferOutput<typeof TagCollectionsSchema>

export const ResourceCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFormation: v.intersect([
          CloudFormationCollectionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of the names of Amazon Web Services CloudFormation stacks. The stacks define Amazon Web Services resources that DevOps Guru analyzes. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagCollectionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' A collection of Amazon Web Services resources supported by DevOps Guru. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    ),
  ),
  v.metadata({ ref: 'ResourceCollection' }),
)

export type ResourceCollection = v.InferOutput<typeof ResourceCollectionSchema>

export const AnomalyLimitSchema = v.pipe(v.number(), v.metadata({ ref: 'AnomalyLimit' }))

export type AnomalyLimit = v.InferOutput<typeof AnomalyLimitSchema>

export const AnomalySourceSchema = v.pipe(v.string(), v.metadata({ ref: 'AnomalySource' }))

export type AnomalySource = v.InferOutput<typeof AnomalySourceSchema>

export const ResourceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceName' }))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ResourceTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z]+[a-zA-Z0-9-_:]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const AnomalySourceMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Source: v.intersect([
          AnomalySourceSchema,
          v.pipe(v.any(), v.description('The source of the anomaly.')),
        ]),
        SourceResourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description("The name of the anomaly's resource.")),
        ]),
        SourceResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description("The anomaly's resource type.")),
        ]),
      }),
    ),
    v.description(
      'Metadata about the detection source that generates proactive anomalies. The anomaly is detected using analysis of the metric data&#x2028; over a period of time',
    ),
  ),
  v.metadata({ ref: 'AnomalySourceMetadata' }),
)

export type AnomalySourceMetadata = v.InferOutput<typeof AnomalySourceMetadataSchema>

export const AnomalyResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the Amazon Web Services resource.')),
        ]),
        Type: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of the Amazon Web Services resource.')),
        ]),
      }),
    ),
    v.description(
      'The Amazon Web Services resources in which DevOps Guru detected unusual behavior that resulted in the generation of an anomaly. When DevOps Guru detects multiple related anomalies, it creates and insight with details about the anomalous behavior and suggestions about how to correct the problem.',
    ),
  ),
  v.metadata({ ref: 'AnomalyResource' }),
)

export type AnomalyResource = v.InferOutput<typeof AnomalyResourceSchema>

export const AnomalyResourcesSchema = v.pipe(
  v.array(AnomalyResourceSchema),
  v.metadata({ ref: 'AnomalyResources' }),
)

export type AnomalyResources = v.InferOutput<typeof AnomalyResourcesSchema>

export const AnomalyDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AnomalyDescription' }),
)

export type AnomalyDescription = v.InferOutput<typeof AnomalyDescriptionSchema>

export const ProactiveAnomalySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AnomalyIdSchema,
          v.pipe(v.any(), v.description(' The ID of a proactive anomaly. ')),
        ]),
        Severity: v.intersect([
          AnomalySeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          AnomalyStatusSchema,
          v.pipe(v.any(), v.description(' The status of a proactive anomaly. ')),
        ]),
        UpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(" The time of the anomaly's most recent update. ")),
        ]),
        AnomalyTimeRange: AnomalyTimeRangeSchema,
        AnomalyReportedTimeRange: v.intersect([
          AnomalyReportedTimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
            ),
          ),
        ]),
        PredictionTimeRange: PredictionTimeRangeSchema,
        SourceDetails: v.intersect([
          AnomalySourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
            ),
          ),
        ]),
        AssociatedInsightId: v.intersect([
          InsightIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
            ),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
        Limit: v.intersect([
          AnomalyLimitSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
            ),
          ),
        ]),
        SourceMetadata: v.intersect([
          AnomalySourceMetadataSchema,
          v.pipe(v.any(), v.description('The metadata for the anomaly.')),
        ]),
        AnomalyResources: v.intersect([
          AnomalyResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a resource in which DevOps Guru detected anomalous behavior.',
            ),
          ),
        ]),
        Description: v.intersect([
          AnomalyDescriptionSchema,
          v.pipe(v.any(), v.description(' A description of the proactive anomaly. ')),
        ]),
      }),
    ),
    v.description(
      'Information about an anomaly. This object is returned by <code>ListAnomalies</code>.',
    ),
  ),
  v.metadata({ ref: 'ProactiveAnomaly' }),
)

export type ProactiveAnomaly = v.InferOutput<typeof ProactiveAnomalySchema>

export const AnomalyTypeSchema = v.pipe(
  v.picklist(['CAUSAL', 'CONTEXTUAL']),
  v.metadata({ ref: 'AnomalyType' }),
)

export type AnomalyType = v.InferOutput<typeof AnomalyTypeSchema>

export const AnomalyNameSchema = v.pipe(v.string(), v.metadata({ ref: 'AnomalyName' }))

export type AnomalyName = v.InferOutput<typeof AnomalyNameSchema>

export const ReactiveAnomalySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AnomalyIdSchema,
          v.pipe(v.any(), v.description('The ID of the reactive anomaly. ')),
        ]),
        Severity: v.intersect([
          AnomalySeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          AnomalyStatusSchema,
          v.pipe(v.any(), v.description(' The status of the anomaly. ')),
        ]),
        AnomalyTimeRange: AnomalyTimeRangeSchema,
        AnomalyReportedTimeRange: v.intersect([
          AnomalyReportedTimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
            ),
          ),
        ]),
        SourceDetails: v.intersect([
          AnomalySourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
            ),
          ),
        ]),
        AssociatedInsightId: v.intersect([
          InsightIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
            ),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
        Type: v.intersect([
          AnomalyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
            ),
          ),
        ]),
        Name: v.intersect([
          AnomalyNameSchema,
          v.pipe(v.any(), v.description('The name of the reactive anomaly.')),
        ]),
        Description: v.intersect([
          AnomalyDescriptionSchema,
          v.pipe(v.any(), v.description('A description of the reactive anomaly.')),
        ]),
        CausalAnomalyId: v.intersect([
          AnomalyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
            ),
          ),
        ]),
        AnomalyResources: v.intersect([
          AnomalyResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about a reactive anomaly. This object is returned by <code>ListAnomalies</code>.',
    ),
  ),
  v.metadata({ ref: 'ReactiveAnomaly' }),
)

export type ReactiveAnomaly = v.InferOutput<typeof ReactiveAnomalySchema>

export const DescribeAnomalyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProactiveAnomaly: v.intersect([
        ProactiveAnomalySchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>ProactiveAnomaly</code> object that represents the requested anomaly. ',
          ),
        ),
      ]),
      ReactiveAnomaly: v.intersect([
        ReactiveAnomalySchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>ReactiveAnomaly</code> object that represents the requested anomaly. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAnomalyResponse' }),
)

export type DescribeAnomalyResponse = v.InferOutput<typeof DescribeAnomalyResponseSchema>

export const EventSourceOptInStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'EventSourceOptInStatus' }),
)

export type EventSourceOptInStatus = v.InferOutput<typeof EventSourceOptInStatusSchema>

export const AmazonCodeGuruProfilerIntegrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          EventSourceOptInStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the CodeGuru Profiler integration. Specifies if DevOps Guru is enabled to consume recommendations that are generated from Amazon CodeGuru Profiler.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Information about your account's integration with Amazon CodeGuru Profiler. This returns whether DevOps Guru is configured to consume recommendations generated from Amazon CodeGuru Profiler.",
    ),
  ),
  v.metadata({ ref: 'AmazonCodeGuruProfilerIntegration' }),
)

export type AmazonCodeGuruProfilerIntegration = v.InferOutput<
  typeof AmazonCodeGuruProfilerIntegrationSchema
>

export const EventSourcesConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AmazonCodeGuruProfiler: v.intersect([
          AmazonCodeGuruProfilerIntegrationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
    ),
  ),
  v.metadata({ ref: 'EventSourcesConfig' }),
)

export type EventSourcesConfig = v.InferOutput<typeof EventSourcesConfigSchema>

export const DescribeEventSourcesConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventSources: v.intersect([
        EventSourcesConfigSchema,
        v.pipe(v.any(), v.description('Lists the event sources in the configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEventSourcesConfigResponse' }),
)

export type DescribeEventSourcesConfigResponse = v.InferOutput<
  typeof DescribeEventSourcesConfigResponseSchema
>

export const InsightFeedbackOptionSchema = v.pipe(
  v.picklist([
    'VALID_COLLECTION',
    'RECOMMENDATION_USEFUL',
    'ALERT_TOO_SENSITIVE',
    'DATA_NOISY_ANOMALY',
    'DATA_INCORRECT',
  ]),
  v.metadata({ ref: 'InsightFeedbackOption' }),
)

export type InsightFeedbackOption = v.InferOutput<typeof InsightFeedbackOptionSchema>

export const InsightFeedbackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InsightIdSchema,
          v.pipe(v.any(), v.description(' The insight feedback ID. ')),
        ]),
        Feedback: v.intersect([
          InsightFeedbackOptionSchema,
          v.pipe(v.any(), v.description(' The feedback provided by the customer. ')),
        ]),
      }),
    ),
    v.description(' Information about insight feedback received from a customer. '),
  ),
  v.metadata({ ref: 'InsightFeedback' }),
)

export type InsightFeedback = v.InferOutput<typeof InsightFeedbackSchema>

export const DescribeFeedbackResponseSchema = v.pipe(
  v.partial(v.object({ InsightFeedback: InsightFeedbackSchema })),
  v.metadata({ ref: 'DescribeFeedbackResponse' }),
)

export type DescribeFeedbackResponse = v.InferOutput<typeof DescribeFeedbackResponseSchema>

export const InsightNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(530)),
  v.metadata({ ref: 'InsightName' }),
)

export type InsightName = v.InferOutput<typeof InsightNameSchema>

export const InsightStatusSchema = v.pipe(
  v.picklist(['ONGOING', 'CLOSED']),
  v.metadata({ ref: 'InsightStatus' }),
)

export type InsightStatus = v.InferOutput<typeof InsightStatusSchema>

export const InsightTimeRangeSchema = v.pipe(
  v.pipe(
    v.object({
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(' The time when the behavior described in an insight started. '),
        ),
      ]),
      EndTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' The time when the behavior described in an insight ended. '),
          ),
        ]),
      ),
    }),
    v.description(
      ' A time ranged that specifies when the observed behavior in an insight started and ended. ',
    ),
  ),
  v.metadata({ ref: 'InsightTimeRange' }),
)

export type InsightTimeRange = v.InferOutput<typeof InsightTimeRangeSchema>

export const SsmOpsItemIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'SsmOpsItemId' }),
)

export type SsmOpsItemId = v.InferOutput<typeof SsmOpsItemIdSchema>

export const InsightDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InsightDescription' }),
)

export type InsightDescription = v.InferOutput<typeof InsightDescriptionSchema>

export const ProactiveInsightSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InsightIdSchema,
          v.pipe(v.any(), v.description('The ID of the proactive insight. ')),
        ]),
        Name: v.intersect([
          InsightNameSchema,
          v.pipe(v.any(), v.description('The name of the proactive insight. ')),
        ]),
        Severity: v.intersect([
          InsightSeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          InsightStatusSchema,
          v.pipe(v.any(), v.description('The status of the proactive insight. ')),
        ]),
        InsightTimeRange: InsightTimeRangeSchema,
        PredictionTimeRange: PredictionTimeRangeSchema,
        ResourceCollection: ResourceCollectionSchema,
        SsmOpsItemId: v.intersect([
          SsmOpsItemIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
            ),
          ),
        ]),
        Description: v.intersect([
          InsightDescriptionSchema,
          v.pipe(v.any(), v.description('Describes the proactive insight.')),
        ]),
      }),
    ),
    v.description(
      'Details about a proactive insight. This object is returned by <code>ListInsights</code>.',
    ),
  ),
  v.metadata({ ref: 'ProactiveInsight' }),
)

export type ProactiveInsight = v.InferOutput<typeof ProactiveInsightSchema>

export const ReactiveInsightSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InsightIdSchema,
          v.pipe(v.any(), v.description(' The ID of a reactive insight. ')),
        ]),
        Name: v.intersect([
          InsightNameSchema,
          v.pipe(v.any(), v.description(' The name of a reactive insight. ')),
        ]),
        Severity: v.intersect([
          InsightSeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          InsightStatusSchema,
          v.pipe(v.any(), v.description(' The status of a reactive insight. ')),
        ]),
        InsightTimeRange: InsightTimeRangeSchema,
        ResourceCollection: ResourceCollectionSchema,
        SsmOpsItemId: v.intersect([
          SsmOpsItemIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
            ),
          ),
        ]),
        Description: v.intersect([
          InsightDescriptionSchema,
          v.pipe(v.any(), v.description('Describes the reactive insight.')),
        ]),
      }),
    ),
    v.description(
      ' Information about a reactive insight. This object is returned by <code>ListInsights</code>. ',
    ),
  ),
  v.metadata({ ref: 'ReactiveInsight' }),
)

export type ReactiveInsight = v.InferOutput<typeof ReactiveInsightSchema>

export const DescribeInsightResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProactiveInsight: v.intersect([
        ProactiveInsightSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>ProactiveInsight</code> object that represents the requested insight. ',
          ),
        ),
      ]),
      ReactiveInsight: v.intersect([
        ReactiveInsightSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>ReactiveInsight</code> object that represents the requested insight. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeInsightResponse' }),
)

export type DescribeInsightResponse = v.InferOutput<typeof DescribeInsightResponseSchema>

export const DescribeOrganizationHealthResponseSchema = v.pipe(
  v.object({
    OpenReactiveInsights: v.intersect([
      NumOpenReactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
        ),
      ),
    ]),
    OpenProactiveInsights: v.intersect([
      NumOpenProactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
        ),
      ),
    ]),
    MetricsAnalyzed: v.intersect([
      NumMetricsAnalyzedSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the number of metrics that have been analyzed in your organization.',
        ),
      ),
    ]),
    ResourceHours: v.intersect([
      ResourceHoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeOrganizationHealthResponse' }),
)

export type DescribeOrganizationHealthResponse = v.InferOutput<
  typeof DescribeOrganizationHealthResponseSchema
>

export const AwsAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
  v.metadata({ ref: 'AwsAccountId' }),
)

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const OrganizationalUnitIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/), v.maxCodePoints(68)),
  v.metadata({ ref: 'OrganizationalUnitId' }),
)

export type OrganizationalUnitId = v.InferOutput<typeof OrganizationalUnitIdSchema>

export const DescribeOrganizationOverviewResponseSchema = v.pipe(
  v.object({
    ReactiveInsights: v.intersect([
      NumReactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
        ),
      ),
    ]),
    ProactiveInsights: v.intersect([
      NumProactiveInsightsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeOrganizationOverviewResponse' }),
)

export type DescribeOrganizationOverviewResponse = v.InferOutput<
  typeof DescribeOrganizationOverviewResponseSchema
>

export const InsightHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OpenProactiveInsights: v.intersect([
          NumOpenProactiveInsightsSchema,
          v.pipe(v.any(), v.description(' The number of open proactive insights. ')),
        ]),
        OpenReactiveInsights: v.intersect([
          NumOpenReactiveInsightsSchema,
          v.pipe(v.any(), v.description(' The number of open reactive insights. ')),
        ]),
        MeanTimeToRecoverInMilliseconds: v.intersect([
          MeanTimeToRecoverInMillisecondsSchema,
          v.pipe(v.any(), v.description(' The Meant Time to Recover (MTTR) for the insight. ')),
        ]),
      }),
    ),
    v.description(
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
    ),
  ),
  v.metadata({ ref: 'InsightHealth' }),
)

export type InsightHealth = v.InferOutput<typeof InsightHealthSchema>

export const CloudFormationHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackName: v.intersect([
          StackNameSchema,
          v.pipe(v.any(), v.description(' The name of the CloudFormation stack. ')),
        ]),
        Insight: v.intersect([
          InsightHealthSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
            ),
          ),
        ]),
        AnalyzedResourceCount: v.intersect([
          AnalyzedResourceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services CloudFormation stack. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack. ',
    ),
  ),
  v.metadata({ ref: 'CloudFormationHealth' }),
)

export type CloudFormationHealth = v.InferOutput<typeof CloudFormationHealthSchema>

export const CloudFormationHealthsSchema = v.pipe(
  v.array(CloudFormationHealthSchema),
  v.metadata({ ref: 'CloudFormationHealths' }),
)

export type CloudFormationHealths = v.InferOutput<typeof CloudFormationHealthsSchema>

export const ServiceNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ServiceName' }),
)

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const ServiceInsightHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OpenProactiveInsights: v.intersect([
          NumOpenProactiveInsightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of open proactive insights in the Amazon Web Services service',
            ),
          ),
        ]),
        OpenReactiveInsights: v.intersect([
          NumOpenReactiveInsightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of open reactive insights in the Amazon Web Services service',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the number of open proactive and reactive insights in an analyzed Amazon Web Services service.',
    ),
  ),
  v.metadata({ ref: 'ServiceInsightHealth' }),
)

export type ServiceInsightHealth = v.InferOutput<typeof ServiceInsightHealthSchema>

export const ServiceHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceName: v.intersect([
          ServiceNameSchema,
          v.pipe(v.any(), v.description('The name of the Amazon Web Services service.')),
        ]),
        Insight: v.intersect([
          ServiceInsightHealthSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the health of an Amazon Web Services service. This is a <code>ServiceInsightHealth</code> that contains the number of open proactive and reactive insights for this service.',
            ),
          ),
        ]),
        AnalyzedResourceCount: v.intersect([
          AnalyzedResourceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Number of resources that DevOps Guru is monitoring in an analyzed Amazon Web Services service. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the health of an Amazon Web Services service.'),
  ),
  v.metadata({ ref: 'ServiceHealth' }),
)

export type ServiceHealth = v.InferOutput<typeof ServiceHealthSchema>

export const ServiceHealthsSchema = v.pipe(
  v.array(ServiceHealthSchema),
  v.metadata({ ref: 'ServiceHealths' }),
)

export type ServiceHealths = v.InferOutput<typeof ServiceHealthsSchema>

export const AccountInsightHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OpenProactiveInsights: v.intersect([
          NumOpenProactiveInsightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
            ),
          ),
        ]),
        OpenReactiveInsights: v.intersect([
          NumOpenReactiveInsightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
    ),
  ),
  v.metadata({ ref: 'AccountInsightHealth' }),
)

export type AccountInsightHealth = v.InferOutput<typeof AccountInsightHealthSchema>

export const AccountHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AwsAccountIdSchema,
          v.pipe(v.any(), v.description('The ID of the Amazon Web Services account. ')),
        ]),
        Insight: v.intersect([
          AccountInsightHealthSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the health of the Amazon Web Services resources in your account, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
    ),
  ),
  v.metadata({ ref: 'AccountHealth' }),
)

export type AccountHealth = v.InferOutput<typeof AccountHealthSchema>

export const AccountHealthsSchema = v.pipe(
  v.array(AccountHealthSchema),
  v.metadata({ ref: 'AccountHealths' }),
)

export type AccountHealths = v.InferOutput<typeof AccountHealthsSchema>

export const UuidNextTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'UuidNextToken' }),
)

export type UuidNextToken = v.InferOutput<typeof UuidNextTokenSchema>

export const TagHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppBoundaryKey: v.intersect([
          AppBoundaryKeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
            ),
          ),
        ]),
        TagValue: v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The value in an Amazon Web Services tag.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
            ),
          ),
        ]),
        Insight: v.intersect([
          InsightHealthSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services tag, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
            ),
          ),
        ]),
        AnalyzedResourceCount: v.intersect([
          AnalyzedResourceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services tag. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services tag <i>key</i>. ',
    ),
  ),
  v.metadata({ ref: 'TagHealth' }),
)

export type TagHealth = v.InferOutput<typeof TagHealthSchema>

export const TagHealthsSchema = v.pipe(v.array(TagHealthSchema), v.metadata({ ref: 'TagHealths' }))

export type TagHealths = v.InferOutput<typeof TagHealthsSchema>

export const DescribeOrganizationResourceCollectionHealthResponseSchema = v.pipe(
  v.partial(
    v.object({
      CloudFormation: v.intersect([
        CloudFormationHealthsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information.',
          ),
        ),
      ]),
      Service: v.intersect([
        ServiceHealthsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
          ),
        ),
      ]),
      Account: v.intersect([
        AccountHealthsSchema,
        v.pipe(v.any(), v.description("The name of the organization's account.")),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagHealthsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationResourceCollectionHealthResponse' }),
)

export type DescribeOrganizationResourceCollectionHealthResponse = v.InferOutput<
  typeof DescribeOrganizationResourceCollectionHealthResponseSchema
>

export const DescribeResourceCollectionHealthResponseSchema = v.pipe(
  v.partial(
    v.object({
      CloudFormation: v.intersect([
        CloudFormationHealthsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information. ',
          ),
        ),
      ]),
      Service: v.intersect([
        ServiceHealthsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagHealthsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeResourceCollectionHealthResponse' }),
)

export type DescribeResourceCollectionHealthResponse = v.InferOutput<
  typeof DescribeResourceCollectionHealthResponseSchema
>

export const OptInStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['ENABLED', 'DISABLED']),
    v.description(
      ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
    ),
  ),
  v.metadata({ ref: 'OptInStatus' }),
)

export type OptInStatus = v.InferOutput<typeof OptInStatusSchema>

export const OpsCenterIntegrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OptInStatus: v.intersect([
          OptInStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
    ),
  ),
  v.metadata({ ref: 'OpsCenterIntegration' }),
)

export type OpsCenterIntegration = v.InferOutput<typeof OpsCenterIntegrationSchema>

export const LogsAnomalyDetectionIntegrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OptInStatus: v.intersect([
          OptInStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. ',
    ),
  ),
  v.metadata({ ref: 'LogsAnomalyDetectionIntegration' }),
)

export type LogsAnomalyDetectionIntegration = v.InferOutput<
  typeof LogsAnomalyDetectionIntegrationSchema
>

export const ServiceIntegrationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OpsCenter: v.intersect([
          OpsCenterIntegrationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
            ),
          ),
        ]),
        LogsAnomalyDetection: v.intersect([
          LogsAnomalyDetectionIntegrationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the integration of DevOps Guru with another Amazon Web Services service, such as Amazon Web Services Systems Manager. ',
    ),
  ),
  v.metadata({ ref: 'ServiceIntegrationConfig' }),
)

export type ServiceIntegrationConfig = v.InferOutput<typeof ServiceIntegrationConfigSchema>

export const DescribeServiceIntegrationResponseSchema = v.pipe(
  v.partial(v.object({ ServiceIntegration: ServiceIntegrationConfigSchema })),
  v.metadata({ ref: 'DescribeServiceIntegrationResponse' }),
)

export type DescribeServiceIntegrationResponse = v.InferOutput<
  typeof DescribeServiceIntegrationResponseSchema
>

export const CostEstimationStackNamesSchema = v.pipe(
  v.pipe(v.array(StackNameSchema), v.length(1)),
  v.metadata({ ref: 'CostEstimationStackNames' }),
)

export type CostEstimationStackNames = v.InferOutput<typeof CostEstimationStackNamesSchema>

export const CloudFormationCostEstimationResourceCollectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackNames: v.intersect([
          CostEstimationStackNamesSchema,
          v.pipe(
            v.any(),
            v.description('An array of CloudFormation stack names. Its size is fixed at 1 item.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about an Amazon Web Services CloudFormation stack used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of stacks you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'CloudFormationCostEstimationResourceCollectionFilter' }),
)

export type CloudFormationCostEstimationResourceCollectionFilter = v.InferOutput<
  typeof CloudFormationCostEstimationResourceCollectionFilterSchema
>

export const CostEstimationTagValuesSchema = v.pipe(
  v.pipe(v.array(TagValueSchema), v.length(1)),
  v.metadata({ ref: 'CostEstimationTagValues' }),
)

export type CostEstimationTagValues = v.InferOutput<typeof CostEstimationTagValuesSchema>

export const TagCostEstimationResourceCollectionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      AppBoundaryKey: v.intersect([
        AppBoundaryKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          ),
        ),
      ]),
      TagValues: v.intersect([
        CostEstimationTagValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
          ),
        ),
      ]),
    }),
    v.description(
      'Information about a collection of Amazon Web Services resources that are identified by an Amazon Web Services tag. This collection of resources is used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of tags you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the tag. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'TagCostEstimationResourceCollectionFilter' }),
)

export type TagCostEstimationResourceCollectionFilter = v.InferOutput<
  typeof TagCostEstimationResourceCollectionFilterSchema
>

export const TagCostEstimationResourceCollectionFiltersSchema = v.pipe(
  v.array(TagCostEstimationResourceCollectionFilterSchema),
  v.metadata({ ref: 'TagCostEstimationResourceCollectionFilters' }),
)

export type TagCostEstimationResourceCollectionFilters = v.InferOutput<
  typeof TagCostEstimationResourceCollectionFiltersSchema
>

export const CostEstimationResourceCollectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFormation: v.intersect([
          CloudFormationCostEstimationResourceCollectionFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that specifies the CloudFormation stack that defines the Amazon Web Services resources used to create a monthly estimate for DevOps Guru.',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagCostEstimationResourceCollectionFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Web Services tags used to filter the resource collection that is used for a cost estimate.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
    ),
  ),
  v.metadata({ ref: 'CostEstimationResourceCollectionFilter' }),
)

export type CostEstimationResourceCollectionFilter = v.InferOutput<
  typeof CostEstimationResourceCollectionFilterSchema
>

export const CostEstimationStatusSchema = v.pipe(
  v.picklist(['ONGOING', 'COMPLETED']),
  v.metadata({ ref: 'CostEstimationStatus' }),
)

export type CostEstimationStatus = v.InferOutput<typeof CostEstimationStatusSchema>

export const CostEstimationServiceResourceStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE']),
  v.metadata({ ref: 'CostEstimationServiceResourceState' }),
)

export type CostEstimationServiceResourceState = v.InferOutput<
  typeof CostEstimationServiceResourceStateSchema
>

export const CostEstimationServiceResourceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CostEstimationServiceResourceCount' }),
)

export type CostEstimationServiceResourceCount = v.InferOutput<
  typeof CostEstimationServiceResourceCountSchema
>

export const CostSchema = v.pipe(v.number(), v.metadata({ ref: 'Cost' }))

export type Cost = v.InferOutput<typeof CostSchema>

export const ServiceResourceCostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of the Amazon Web Services resource.')),
        ]),
        State: v.intersect([
          CostEstimationServiceResourceStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The state of the resource. The resource is <code>ACTIVE</code> if it produces metrics, events, or logs within an hour, otherwise it is <code>INACTIVE</code>. You pay for the number of active Amazon Web Services resource hours analyzed for each resource. Inactive resources are not charged. ',
            ),
          ),
        ]),
        Count: v.intersect([
          CostEstimationServiceResourceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of active resources analyzed for this service to create a monthly cost estimate.',
            ),
          ),
        ]),
        UnitCost: v.intersect([
          CostSchema,
          v.pipe(
            v.any(),
            v.description(
              'The price per hour to analyze the resources in the service. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
            ),
          ),
        ]),
        Cost: v.intersect([
          CostSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total estimated monthly cost to analyze the active resources for this resource.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information about the estimated monthly cost to analyze an Amazon Web Services resource. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
    ),
  ),
  v.metadata({ ref: 'ServiceResourceCost' }),
)

export type ServiceResourceCost = v.InferOutput<typeof ServiceResourceCostSchema>

export const ServiceResourceCostsSchema = v.pipe(
  v.array(ServiceResourceCostSchema),
  v.metadata({ ref: 'ServiceResourceCosts' }),
)

export type ServiceResourceCosts = v.InferOutput<typeof ServiceResourceCostsSchema>

export const CostEstimationTimeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The start time of the cost estimation.')),
        ]),
        EndTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The end time of the cost estimation.')),
        ]),
      }),
    ),
    v.description('The time range of a cost estimation.'),
  ),
  v.metadata({ ref: 'CostEstimationTimeRange' }),
)

export type CostEstimationTimeRange = v.InferOutput<typeof CostEstimationTimeRangeSchema>

export const GetCostEstimationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceCollection: v.intersect([
        CostEstimationResourceCollectionFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of the Amazon Web Services resources used to create your monthly DevOps Guru cost estimate.',
          ),
        ),
      ]),
      Status: v.intersect([
        CostEstimationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of creating this cost estimate. If it's still in progress, the status <code>ONGOING</code> is returned. If it is finished, the status <code>COMPLETED</code> is returned.",
          ),
        ),
      ]),
      Costs: v.intersect([
        ServiceResourceCostsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ResourceCost</code> objects that each contains details about the monthly cost estimate to analyze one of your Amazon Web Services resources.',
          ),
        ),
      ]),
      TimeRange: v.intersect([
        CostEstimationTimeRangeSchema,
        v.pipe(v.any(), v.description('The start and end time of the cost estimation.')),
      ]),
      TotalCost: v.intersect([
        CostSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated monthly cost to analyze the Amazon Web Services resources. This value is the sum of the estimated costs to analyze each resource in the <code>Costs</code> object in this response.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCostEstimationResponse' }),
)

export type GetCostEstimationResponse = v.InferOutput<typeof GetCostEstimationResponseSchema>

export const CloudFormationCollectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackNames: v.intersect([
          StackNamesSchema,
          v.pipe(v.any(), v.description(' An array of CloudFormation stack names. ')),
        ]),
      }),
    ),
    v.description(
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
    ),
  ),
  v.metadata({ ref: 'CloudFormationCollectionFilter' }),
)

export type CloudFormationCollectionFilter = v.InferOutput<
  typeof CloudFormationCollectionFilterSchema
>

export const TagCollectionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      AppBoundaryKey: v.intersect([
        AppBoundaryKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
          ),
        ),
      ]),
    }),
    v.description(
      'A collection of Amazon Web Services tags used to filter insights. This is used to return insights generated from only resources that contain the tags in the tag collection.',
    ),
  ),
  v.metadata({ ref: 'TagCollectionFilter' }),
)

export type TagCollectionFilter = v.InferOutput<typeof TagCollectionFilterSchema>

export const TagCollectionFiltersSchema = v.pipe(
  v.array(TagCollectionFilterSchema),
  v.metadata({ ref: 'TagCollectionFilters' }),
)

export type TagCollectionFilters = v.InferOutput<typeof TagCollectionFiltersSchema>

export const ResourceCollectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFormation: v.intersect([
          CloudFormationCollectionFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagCollectionFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about a filter used to specify which Amazon Web Services resources are analyzed for anomalous behavior by DevOps Guru. ',
    ),
  ),
  v.metadata({ ref: 'ResourceCollectionFilter' }),
)

export type ResourceCollectionFilter = v.InferOutput<typeof ResourceCollectionFilterSchema>

export const GetResourceCollectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceCollection: v.intersect([
        ResourceCollectionFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The requested list of Amazon Web Services resource collections. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceCollectionResponse' }),
)

export type GetResourceCollectionResponse = v.InferOutput<
  typeof GetResourceCollectionResponseSchema
>

export const ProactiveAnomalySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AnomalyIdSchema,
          v.pipe(v.any(), v.description('The ID of the anomaly.')),
        ]),
        Severity: v.intersect([
          AnomalySeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          AnomalyStatusSchema,
          v.pipe(v.any(), v.description('The status of the anomaly.')),
        ]),
        UpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(" The time of the anomaly's most recent update. ")),
        ]),
        AnomalyTimeRange: AnomalyTimeRangeSchema,
        AnomalyReportedTimeRange: v.intersect([
          AnomalyReportedTimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
            ),
          ),
        ]),
        PredictionTimeRange: PredictionTimeRangeSchema,
        SourceDetails: v.intersect([
          AnomalySourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
            ),
          ),
        ]),
        AssociatedInsightId: v.intersect([
          InsightIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
            ),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
        Limit: v.intersect([
          AnomalyLimitSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
            ),
          ),
        ]),
        SourceMetadata: v.intersect([
          AnomalySourceMetadataSchema,
          v.pipe(
            v.any(),
            v.description('The metadata of the source which detects proactive anomalies.'),
          ),
        ]),
        AnomalyResources: v.intersect([
          AnomalyResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a resource in which DevOps Guru detected anomalous behavior.',
            ),
          ),
        ]),
        Description: v.intersect([
          AnomalyDescriptionSchema,
          v.pipe(v.any(), v.description(' A description of the proactive anomaly. ')),
        ]),
      }),
    ),
    v.description(
      'Details about a proactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
    ),
  ),
  v.metadata({ ref: 'ProactiveAnomalySummary' }),
)

export type ProactiveAnomalySummary = v.InferOutput<typeof ProactiveAnomalySummarySchema>

export const ProactiveAnomaliesSchema = v.pipe(
  v.array(ProactiveAnomalySummarySchema),
  v.metadata({ ref: 'ProactiveAnomalies' }),
)

export type ProactiveAnomalies = v.InferOutput<typeof ProactiveAnomaliesSchema>

export const ReactiveAnomalySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AnomalyIdSchema,
          v.pipe(v.any(), v.description(' The ID of the reactive anomaly. ')),
        ]),
        Severity: v.intersect([
          AnomalySeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          AnomalyStatusSchema,
          v.pipe(v.any(), v.description(' The status of the reactive anomaly. ')),
        ]),
        AnomalyTimeRange: AnomalyTimeRangeSchema,
        AnomalyReportedTimeRange: v.intersect([
          AnomalyReportedTimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
            ),
          ),
        ]),
        SourceDetails: v.intersect([
          AnomalySourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
            ),
          ),
        ]),
        AssociatedInsightId: v.intersect([
          InsightIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
            ),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
        Type: v.intersect([
          AnomalyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
            ),
          ),
        ]),
        Name: v.intersect([
          AnomalyNameSchema,
          v.pipe(v.any(), v.description('The name of the reactive anomaly.')),
        ]),
        Description: v.intersect([
          AnomalyDescriptionSchema,
          v.pipe(v.any(), v.description('A description of the reactive anomaly.')),
        ]),
        CausalAnomalyId: v.intersect([
          AnomalyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
            ),
          ),
        ]),
        AnomalyResources: v.intersect([
          AnomalyResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about a reactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
    ),
  ),
  v.metadata({ ref: 'ReactiveAnomalySummary' }),
)

export type ReactiveAnomalySummary = v.InferOutput<typeof ReactiveAnomalySummarySchema>

export const ReactiveAnomaliesSchema = v.pipe(
  v.array(ReactiveAnomalySummarySchema),
  v.metadata({ ref: 'ReactiveAnomalies' }),
)

export type ReactiveAnomalies = v.InferOutput<typeof ReactiveAnomaliesSchema>

export const ListAnomaliesForInsightResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProactiveAnomalies: v.intersect([
        ProactiveAnomaliesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of <code>ProactiveAnomalySummary</code> objects that represent the requested anomalies ',
          ),
        ),
      ]),
      ReactiveAnomalies: v.intersect([
        ReactiveAnomaliesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of <code>ReactiveAnomalySummary</code> objects that represent the requested anomalies ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAnomaliesForInsightResponse' }),
)

export type ListAnomaliesForInsightResponse = v.InferOutput<
  typeof ListAnomaliesForInsightResponseSchema
>

export const ServiceNamesSchema = v.pipe(
  v.array(ServiceNameSchema),
  v.metadata({ ref: 'ServiceNames' }),
)

export type ServiceNames = v.InferOutput<typeof ServiceNamesSchema>

export const ServiceCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceNames: v.intersect([
          ServiceNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of strings that each specifies the name of an Amazon Web Services service.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A collection of the names of Amazon Web Services services.'),
  ),
  v.metadata({ ref: 'ServiceCollection' }),
)

export type ServiceCollection = v.InferOutput<typeof ServiceCollectionSchema>

export const LogGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogGroupName' }),
)

export type LogGroupName = v.InferOutput<typeof LogGroupNameSchema>

export const NumberOfLogLinesScannedSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfLogLinesScanned' }),
)

export type NumberOfLogLinesScanned = v.InferOutput<typeof NumberOfLogLinesScannedSchema>

export const LogStreamNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogStreamName' }),
)

export type LogStreamName = v.InferOutput<typeof LogStreamNameSchema>

export const LogAnomalyTypeSchema = v.pipe(
  v.picklist([
    'KEYWORD',
    'KEYWORD_TOKEN',
    'FORMAT',
    'HTTP_CODE',
    'BLOCK_FORMAT',
    'NUMERICAL_POINT',
    'NUMERICAL_NAN',
    'NEW_FIELD_NAME',
  ]),
  v.metadata({ ref: 'LogAnomalyType' }),
)

export type LogAnomalyType = v.InferOutput<typeof LogAnomalyTypeSchema>

export const LogAnomalyTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'LogAnomalyToken' }),
)

export type LogAnomalyToken = v.InferOutput<typeof LogAnomalyTokenSchema>

export const LogEventIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogEventId' }),
)

export type LogEventId = v.InferOutput<typeof LogEventIdSchema>

export const ExplanationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Explanation' }),
)

export type Explanation = v.InferOutput<typeof ExplanationSchema>

export const NumberOfLogLinesOccurrencesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfLogLinesOccurrences' }),
)

export type NumberOfLogLinesOccurrences = v.InferOutput<typeof NumberOfLogLinesOccurrencesSchema>

export const LogAnomalyClassSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogStreamName: v.intersect([
          LogStreamNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the Amazon CloudWatch log stream that the anomalous log event belongs to. A log stream is a sequence of log events that share the same source. ',
            ),
          ),
        ]),
        LogAnomalyType: v.intersect([
          LogAnomalyTypeSchema,
          v.pipe(v.any(), v.description(' The type of log anomaly that has been detected. ')),
        ]),
        LogAnomalyToken: v.intersect([
          LogAnomalyTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The token where the anomaly was detected. This may refer to an exception or another location, or it may be blank for log anomalies such as format anomalies. ',
            ),
          ),
        ]),
        LogEventId: v.intersect([
          LogEventIdSchema,
          v.pipe(v.any(), v.description(' The ID of the log event. ')),
        ]),
        Explanation: v.intersect([
          ExplanationSchema,
          v.pipe(
            v.any(),
            v.description(' The explanation for why the log event is considered an anomaly. '),
          ),
        ]),
        NumberOfLogLinesOccurrences: v.intersect([
          NumberOfLogLinesOccurrencesSchema,
          v.pipe(
            v.any(),
            v.description(' The number of log lines where this anomalous log event occurs. '),
          ),
        ]),
        LogEventTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' The time of the first occurrence of the anomalous log event. '),
          ),
        ]),
      }),
    ),
    v.description(' Information about an anomalous log event found within a log group. '),
  ),
  v.metadata({ ref: 'LogAnomalyClass' }),
)

export type LogAnomalyClass = v.InferOutput<typeof LogAnomalyClassSchema>

export const LogAnomalyClassesSchema = v.pipe(
  v.pipe(v.array(LogAnomalyClassSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'LogAnomalyClasses' }),
)

export type LogAnomalyClasses = v.InferOutput<typeof LogAnomalyClassesSchema>

export const LogAnomalyShowcaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogAnomalyClasses: v.intersect([
          LogAnomalyClassesSchema,
          v.pipe(v.any(), v.description(' A list of anomalous log events that may be related. ')),
        ]),
      }),
    ),
    v.description(' A cluster of similar anomalous log events found within a log group. '),
  ),
  v.metadata({ ref: 'LogAnomalyShowcase' }),
)

export type LogAnomalyShowcase = v.InferOutput<typeof LogAnomalyShowcaseSchema>

export const LogAnomalyShowcasesSchema = v.pipe(
  v.pipe(v.array(LogAnomalyShowcaseSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'LogAnomalyShowcases' }),
)

export type LogAnomalyShowcases = v.InferOutput<typeof LogAnomalyShowcasesSchema>

export const AnomalousLogGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(v.any(), v.description(' The name of the CloudWatch log group. ')),
        ]),
        ImpactStartTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time the anomalous log events began. The impact start time indicates the time of the first log anomaly event that occurs. ',
            ),
          ),
        ]),
        ImpactEndTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time the anomalous log events stopped. ')),
        ]),
        NumberOfLogLinesScanned: v.intersect([
          NumberOfLogLinesScannedSchema,
          v.pipe(
            v.any(),
            v.description(' The number of log lines that were scanned for anomalous log events. '),
          ),
        ]),
        LogAnomalyShowcases: v.intersect([
          LogAnomalyShowcasesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The log anomalies in the log group. Each log anomaly displayed represents a cluster of similar anomalous log events. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' An Amazon CloudWatch log group that contains log anomalies and is used to generate an insight. ',
    ),
  ),
  v.metadata({ ref: 'AnomalousLogGroup' }),
)

export type AnomalousLogGroup = v.InferOutput<typeof AnomalousLogGroupSchema>

export const AnomalousLogGroupsSchema = v.pipe(
  v.array(AnomalousLogGroupSchema),
  v.metadata({ ref: 'AnomalousLogGroups' }),
)

export type AnomalousLogGroups = v.InferOutput<typeof AnomalousLogGroupsSchema>

export const ListAnomalousLogGroupsResponseSchema = v.pipe(
  v.object({
    InsightId: v.intersect([
      InsightIdSchema,
      v.pipe(v.any(), v.description(' The ID of the insight containing the log groups. ')),
    ]),
    AnomalousLogGroups: v.intersect([
      AnomalousLogGroupsSchema,
      v.pipe(
        v.any(),
        v.description(' The list of Amazon CloudWatch log groups that are related to an insight. '),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAnomalousLogGroupsResponse' }),
)

export type ListAnomalousLogGroupsResponse = v.InferOutput<
  typeof ListAnomalousLogGroupsResponseSchema
>

export const EventIdSchema = v.pipe(v.string(), v.metadata({ ref: 'EventId' }))

export type EventId = v.InferOutput<typeof EventIdSchema>

export const EventSourceSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-z]+[a-z0-9]*\.amazonaws\.com|aws\.events$/),
    v.minCodePoints(10),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'EventSource' }),
)

export type EventSource = v.InferOutput<typeof EventSourceSchema>

export const EventNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'EventName' }),
)

export type EventName = v.InferOutput<typeof EventNameSchema>

export const EventDataSourceSchema = v.pipe(
  v.picklist(['AWS_CLOUD_TRAIL', 'AWS_CODE_DEPLOY']),
  v.metadata({ ref: 'EventDataSource' }),
)

export type EventDataSource = v.InferOutput<typeof EventDataSourceSchema>

export const EventClassSchema = v.pipe(
  v.picklist(['INFRASTRUCTURE', 'DEPLOYMENT', 'SECURITY_CHANGE', 'CONFIG_CHANGE', 'SCHEMA_CHANGE']),
  v.metadata({ ref: 'EventClass' }),
)

export type EventClass = v.InferOutput<typeof EventClassSchema>

export const EventResourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'EventResourceType' }),
)

export type EventResourceType = v.InferOutput<typeof EventResourceTypeSchema>

export const EventResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'EventResourceName' }),
)

export type EventResourceName = v.InferOutput<typeof EventResourceNameSchema>

export const EventResourceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws[-a-z]*:[a-z0-9-]*:[a-z0-9-]*:\d{12}:.*$/),
    v.minCodePoints(36),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'EventResourceArn' }),
)

export type EventResourceArn = v.InferOutput<typeof EventResourceArnSchema>

export const EventResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          EventResourceTypeSchema,
          v.pipe(v.any(), v.description(' The type of resource that emitted an event. ')),
        ]),
        Name: v.intersect([
          EventResourceNameSchema,
          v.pipe(v.any(), v.description(' The name of the resource that emitted an event. ')),
        ]),
        Arn: v.intersect([
          EventResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Name (ARN) of the resource that emitted an event. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The Amazon Web Services resource that emitted an event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
    ),
  ),
  v.metadata({ ref: 'EventResource' }),
)

export type EventResource = v.InferOutput<typeof EventResourceSchema>

export const EventResourcesSchema = v.pipe(
  v.array(EventResourceSchema),
  v.metadata({ ref: 'EventResources' }),
)

export type EventResources = v.InferOutput<typeof EventResourcesSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceCollection: ResourceCollectionSchema,
        Id: v.intersect([EventIdSchema, v.pipe(v.any(), v.description(' The ID of the event. '))]),
        Time: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' A <code>Timestamp</code> that specifies the time the event occurred. '),
          ),
        ]),
        EventSource: v.intersect([
          EventSourceSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon Web Services source that emitted the event. '),
          ),
        ]),
        Name: v.intersect([
          EventNameSchema,
          v.pipe(v.any(), v.description(' The name of the event. ')),
        ]),
        DataSource: v.intersect([
          EventDataSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, where DevOps Guru analysis found the event. ',
            ),
          ),
        ]),
        EventClass: v.intersect([
          EventClassSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The class of the event. The class specifies what the event is related to, such as an infrastructure change, a deployment, or a schema change. ',
            ),
          ),
        ]),
        Resources: v.intersect([
          EventResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An <code>EventResource</code> object that contains information about the resource that emitted the event. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' An Amazon Web Services resource event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
    ),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventsSchema = v.pipe(v.array(EventSchema), v.metadata({ ref: 'Events' }))

export type Events = v.InferOutput<typeof EventsSchema>

export const ListEventsResponseSchema = v.pipe(
  v.object({
    Events: v.intersect([
      EventsSchema,
      v.pipe(v.any(), v.description(' A list of the requested events. ')),
    ]),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEventsResponse' }),
)

export type ListEventsResponse = v.InferOutput<typeof ListEventsResponseSchema>

export const EventTimeRangeSchema = v.pipe(
  v.pipe(
    v.object({
      FromTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The time when the event started. ')),
      ]),
      ToTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The time when the event ended. ')),
      ]),
    }),
    v.description(
      ' The time range during which an Amazon Web Services event occurred. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
    ),
  ),
  v.metadata({ ref: 'EventTimeRange' }),
)

export type EventTimeRange = v.InferOutput<typeof EventTimeRangeSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const AssociatedResourceArnsSchema = v.pipe(
  v.array(ResourceArnSchema),
  v.metadata({ ref: 'AssociatedResourceArns' }),
)

export type AssociatedResourceArns = v.InferOutput<typeof AssociatedResourceArnsSchema>

export const ProactiveInsightSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InsightIdSchema,
          v.pipe(v.any(), v.description('The ID of the proactive insight. ')),
        ]),
        Name: v.intersect([
          InsightNameSchema,
          v.pipe(v.any(), v.description('The name of the proactive insight. ')),
        ]),
        Severity: v.intersect([
          InsightSeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          InsightStatusSchema,
          v.pipe(v.any(), v.description('The status of the proactive insight. ')),
        ]),
        InsightTimeRange: InsightTimeRangeSchema,
        PredictionTimeRange: PredictionTimeRangeSchema,
        ResourceCollection: ResourceCollectionSchema,
        ServiceCollection: v.intersect([
          ServiceCollectionSchema,
          v.pipe(
            v.any(),
            v.description('A collection of the names of Amazon Web Services services.'),
          ),
        ]),
        AssociatedResourceArns: v.intersect([
          AssociatedResourceArnsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about a proactive insight. This object is returned by <code>DescribeInsight.</code> ',
    ),
  ),
  v.metadata({ ref: 'ProactiveInsightSummary' }),
)

export type ProactiveInsightSummary = v.InferOutput<typeof ProactiveInsightSummarySchema>

export const ProactiveInsightsSchema = v.pipe(
  v.array(ProactiveInsightSummarySchema),
  v.metadata({ ref: 'ProactiveInsights' }),
)

export type ProactiveInsights = v.InferOutput<typeof ProactiveInsightsSchema>

export const ReactiveInsightSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InsightIdSchema,
          v.pipe(v.any(), v.description(' The ID of a reactive summary. ')),
        ]),
        Name: v.intersect([
          InsightNameSchema,
          v.pipe(v.any(), v.description(' The name of a reactive insight. ')),
        ]),
        Severity: v.intersect([
          InsightSeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          InsightStatusSchema,
          v.pipe(v.any(), v.description(' The status of a reactive insight. ')),
        ]),
        InsightTimeRange: InsightTimeRangeSchema,
        ResourceCollection: ResourceCollectionSchema,
        ServiceCollection: v.intersect([
          ServiceCollectionSchema,
          v.pipe(
            v.any(),
            v.description('A collection of the names of Amazon Web Services services.'),
          ),
        ]),
        AssociatedResourceArns: v.intersect([
          AssociatedResourceArnsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about a reactive insight. This object is returned by <code>DescribeInsight.</code> ',
    ),
  ),
  v.metadata({ ref: 'ReactiveInsightSummary' }),
)

export type ReactiveInsightSummary = v.InferOutput<typeof ReactiveInsightSummarySchema>

export const ReactiveInsightsSchema = v.pipe(
  v.array(ReactiveInsightSummarySchema),
  v.metadata({ ref: 'ReactiveInsights' }),
)

export type ReactiveInsights = v.InferOutput<typeof ReactiveInsightsSchema>

export const ListInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProactiveInsights: v.intersect([
        ProactiveInsightsSchema,
        v.pipe(v.any(), v.description(' The returned list of proactive insights. ')),
      ]),
      ReactiveInsights: v.intersect([
        ReactiveInsightsSchema,
        v.pipe(v.any(), v.description(' The returned list of reactive insights. ')),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInsightsResponse' }),
)

export type ListInsightsResponse = v.InferOutput<typeof ListInsightsResponseSchema>

export const InsightTypeSchema = v.pipe(
  v.picklist(['REACTIVE', 'PROACTIVE']),
  v.metadata({ ref: 'InsightType' }),
)

export type InsightType = v.InferOutput<typeof InsightTypeSchema>

export const ListInsightsOngoingStatusFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        InsightTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
          ),
        ),
      ]),
    }),
    v.description(' Used to filter for insights that have the status <code>ONGOING</code>. '),
  ),
  v.metadata({ ref: 'ListInsightsOngoingStatusFilter' }),
)

export type ListInsightsOngoingStatusFilter = v.InferOutput<
  typeof ListInsightsOngoingStatusFilterSchema
>

export const EndTimeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FromTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The earliest end time in the time range. ')),
        ]),
        ToTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The latest end time in the time range. ')),
        ]),
      }),
    ),
    v.description(
      ' A range of time that specifies when anomalous behavior in an anomaly or insight ended. ',
    ),
  ),
  v.metadata({ ref: 'EndTimeRange' }),
)

export type EndTimeRange = v.InferOutput<typeof EndTimeRangeSchema>

export const ListInsightsClosedStatusFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        InsightTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
          ),
        ),
      ]),
      EndTimeRange: v.intersect([
        EndTimeRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A time range used to specify when the behavior of the filtered insights ended. ',
          ),
        ),
      ]),
    }),
    v.description(' Used to filter for insights that have the status <code>CLOSED</code>. '),
  ),
  v.metadata({ ref: 'ListInsightsClosedStatusFilter' }),
)

export type ListInsightsClosedStatusFilter = v.InferOutput<
  typeof ListInsightsClosedStatusFilterSchema
>

export const StartTimeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FromTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The start time of the time range. ')),
        ]),
        ToTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The end time of the time range. ')),
        ]),
      }),
    ),
    v.description(
      ' A time range used to specify when the behavior of an insight or anomaly started. ',
    ),
  ),
  v.metadata({ ref: 'StartTimeRange' }),
)

export type StartTimeRange = v.InferOutput<typeof StartTimeRangeSchema>

export const ListInsightsAnyStatusFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        InsightTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
          ),
        ),
      ]),
      StartTimeRange: v.intersect([
        StartTimeRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A time range used to specify when the behavior of the filtered insights started. ',
          ),
        ),
      ]),
    }),
    v.description(' Used to filter for insights that have any status. '),
  ),
  v.metadata({ ref: 'ListInsightsAnyStatusFilter' }),
)

export type ListInsightsAnyStatusFilter = v.InferOutput<typeof ListInsightsAnyStatusFilterSchema>

export const MonitoredResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'MonitoredResourceName' }),
)

export type MonitoredResourceName = v.InferOutput<typeof MonitoredResourceNameSchema>

export const ResourcePermissionSchema = v.pipe(
  v.picklist(['FULL_PERMISSION', 'MISSING_PERMISSION']),
  v.metadata({ ref: 'ResourcePermission' }),
)

export type ResourcePermission = v.InferOutput<typeof ResourcePermissionSchema>

export const MonitoredResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MonitoredResourceName: v.intersect([
          MonitoredResourceNameSchema,
          v.pipe(v.any(), v.description(' The name of the resource being monitored. ')),
        ]),
        Type: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description(' The type of resource being monitored. ')),
        ]),
        ResourcePermission: v.intersect([
          ResourcePermissionSchema,
          v.pipe(v.any(), v.description(' The permission status of a resource. ')),
        ]),
        LastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' The time at which DevOps Guru last updated this resource. '),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
      }),
    ),
    v.description(
      ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
    ),
  ),
  v.metadata({ ref: 'MonitoredResourceIdentifier' }),
)

export type MonitoredResourceIdentifier = v.InferOutput<typeof MonitoredResourceIdentifierSchema>

export const MonitoredResourceIdentifiersSchema = v.pipe(
  v.array(MonitoredResourceIdentifierSchema),
  v.metadata({ ref: 'MonitoredResourceIdentifiers' }),
)

export type MonitoredResourceIdentifiers = v.InferOutput<typeof MonitoredResourceIdentifiersSchema>

export const ListMonitoredResourcesResponseSchema = v.pipe(
  v.object({
    MonitoredResourceIdentifiers: v.intersect([
      MonitoredResourceIdentifiersSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListMonitoredResourcesResponse' }),
)

export type ListMonitoredResourcesResponse = v.InferOutput<
  typeof ListMonitoredResourcesResponseSchema
>

export const ResourceTypeFilterSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ResourceTypeFilter' }),
)

export type ResourceTypeFilter = v.InferOutput<typeof ResourceTypeFilterSchema>

export const ResourceTypeFiltersSchema = v.pipe(
  v.array(ResourceTypeFilterSchema),
  v.metadata({ ref: 'ResourceTypeFilters' }),
)

export type ResourceTypeFilters = v.InferOutput<typeof ResourceTypeFiltersSchema>

export const NotificationChannelConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Sns: v.intersect([
        SnsChannelConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          NotificationFilterConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
    ),
  ),
  v.metadata({ ref: 'NotificationChannelConfig' }),
)

export type NotificationChannelConfig = v.InferOutput<typeof NotificationChannelConfigSchema>

export const NotificationChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          NotificationChannelIdSchema,
          v.pipe(v.any(), v.description(' The ID of a notification channel. ')),
        ]),
        Config: v.intersect([
          NotificationChannelConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>NotificationChannelConfig</code> object that contains information about configured notification channels. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> Information about a notification channel. A notification channel is used to notify you when DevOps Guru creates an insight. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'NotificationChannel' }),
)

export type NotificationChannel = v.InferOutput<typeof NotificationChannelSchema>

export const ChannelsSchema = v.pipe(
  v.array(NotificationChannelSchema),
  v.metadata({ ref: 'Channels' }),
)

export type Channels = v.InferOutput<typeof ChannelsSchema>

export const ListNotificationChannelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Channels: v.intersect([
        ChannelsSchema,
        v.pipe(
          v.any(),
          v.description(' An array that contains the requested notification channels. '),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNotificationChannelsResponse' }),
)

export type ListNotificationChannelsResponse = v.InferOutput<
  typeof ListNotificationChannelsResponseSchema
>

export const ProactiveOrganizationInsightSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InsightIdSchema,
          v.pipe(v.any(), v.description('The ID of the insight summary.')),
        ]),
        AccountId: v.intersect([
          AwsAccountIdSchema,
          v.pipe(v.any(), v.description('The ID of the Amazon Web Services account.')),
        ]),
        OrganizationalUnitId: v.intersect([
          OrganizationalUnitIdSchema,
          v.pipe(v.any(), v.description('The ID of the organizational unit.')),
        ]),
        Name: v.intersect([
          InsightNameSchema,
          v.pipe(v.any(), v.description('The name of the insight summary.')),
        ]),
        Severity: v.intersect([
          InsightSeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          InsightStatusSchema,
          v.pipe(
            v.any(),
            v.description(' An array of status values used to search for insights. '),
          ),
        ]),
        InsightTimeRange: InsightTimeRangeSchema,
        PredictionTimeRange: PredictionTimeRangeSchema,
        ResourceCollection: ResourceCollectionSchema,
        ServiceCollection: ServiceCollectionSchema,
      }),
    ),
    v.description(
      'Details about a proactive insight. This object is returned by <code>DescribeInsight</code>.',
    ),
  ),
  v.metadata({ ref: 'ProactiveOrganizationInsightSummary' }),
)

export type ProactiveOrganizationInsightSummary = v.InferOutput<
  typeof ProactiveOrganizationInsightSummarySchema
>

export const ProactiveOrganizationInsightsSchema = v.pipe(
  v.array(ProactiveOrganizationInsightSummarySchema),
  v.metadata({ ref: 'ProactiveOrganizationInsights' }),
)

export type ProactiveOrganizationInsights = v.InferOutput<
  typeof ProactiveOrganizationInsightsSchema
>

export const ReactiveOrganizationInsightSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          InsightIdSchema,
          v.pipe(v.any(), v.description('The ID of the insight summary.')),
        ]),
        AccountId: v.intersect([
          AwsAccountIdSchema,
          v.pipe(v.any(), v.description('The ID of the Amazon Web Services account. ')),
        ]),
        OrganizationalUnitId: v.intersect([
          OrganizationalUnitIdSchema,
          v.pipe(v.any(), v.description('The ID of the organizational unit.')),
        ]),
        Name: v.intersect([
          InsightNameSchema,
          v.pipe(v.any(), v.description('The name of the insight summary.')),
        ]),
        Severity: v.intersect([
          InsightSeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
            ),
          ),
        ]),
        Status: v.intersect([
          InsightStatusSchema,
          v.pipe(
            v.any(),
            v.description(' An array of status values used to search for insights. '),
          ),
        ]),
        InsightTimeRange: InsightTimeRangeSchema,
        ResourceCollection: ResourceCollectionSchema,
        ServiceCollection: ServiceCollectionSchema,
      }),
    ),
    v.description(
      'Information about a reactive insight. This object is returned by <code>DescribeInsight</code>.',
    ),
  ),
  v.metadata({ ref: 'ReactiveOrganizationInsightSummary' }),
)

export type ReactiveOrganizationInsightSummary = v.InferOutput<
  typeof ReactiveOrganizationInsightSummarySchema
>

export const ReactiveOrganizationInsightsSchema = v.pipe(
  v.array(ReactiveOrganizationInsightSummarySchema),
  v.metadata({ ref: 'ReactiveOrganizationInsights' }),
)

export type ReactiveOrganizationInsights = v.InferOutput<typeof ReactiveOrganizationInsightsSchema>

export const ListOrganizationInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProactiveInsights: v.intersect([
        ProactiveOrganizationInsightsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
          ),
        ),
      ]),
      ReactiveInsights: v.intersect([
        ReactiveOrganizationInsightsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOrganizationInsightsResponse' }),
)

export type ListOrganizationInsightsResponse = v.InferOutput<
  typeof ListOrganizationInsightsResponseSchema
>

export const RecommendationDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationDescription' }),
)

export type RecommendationDescription = v.InferOutput<typeof RecommendationDescriptionSchema>

export const RecommendationLinkSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationLink' }),
)

export type RecommendationLink = v.InferOutput<typeof RecommendationLinkSchema>

export const RecommendationNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationName' }),
)

export type RecommendationName = v.InferOutput<typeof RecommendationNameSchema>

export const RecommendationReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationReason' }),
)

export type RecommendationReason = v.InferOutput<typeof RecommendationReasonSchema>

export const RecommendationRelatedEventNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationRelatedEventName' }),
)

export type RecommendationRelatedEventName = v.InferOutput<
  typeof RecommendationRelatedEventNameSchema
>

export const RecommendationRelatedEventResourceNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationRelatedEventResourceName' }),
)

export type RecommendationRelatedEventResourceName = v.InferOutput<
  typeof RecommendationRelatedEventResourceNameSchema
>

export const RecommendationRelatedEventResourceTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationRelatedEventResourceType' }),
)

export type RecommendationRelatedEventResourceType = v.InferOutput<
  typeof RecommendationRelatedEventResourceTypeSchema
>

export const RecommendationRelatedEventResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          RecommendationRelatedEventResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the resource that emitted the event. This corresponds to the <code>Name</code> field in an <code>EventResource</code> object. ',
            ),
          ),
        ]),
        Type: v.intersect([
          RecommendationRelatedEventResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The type of the resource that emitted the event. This corresponds to the <code>Type</code> field in an <code>EventResource</code> object. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about an Amazon Web Services resource that emitted and event that is related to a recommendation in an insight. ',
    ),
  ),
  v.metadata({ ref: 'RecommendationRelatedEventResource' }),
)

export type RecommendationRelatedEventResource = v.InferOutput<
  typeof RecommendationRelatedEventResourceSchema
>

export const RecommendationRelatedEventResourcesSchema = v.pipe(
  v.array(RecommendationRelatedEventResourceSchema),
  v.metadata({ ref: 'RecommendationRelatedEventResources' }),
)

export type RecommendationRelatedEventResources = v.InferOutput<
  typeof RecommendationRelatedEventResourcesSchema
>

export const RecommendationRelatedEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          RecommendationRelatedEventNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the event. This corresponds to the <code>Name</code> field in an <code>Event</code> object. ',
            ),
          ),
        ]),
        Resources: v.intersect([
          RecommendationRelatedEventResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>ResourceCollection</code> object that contains arrays of the names of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Information about an event that is related to a recommendation. '),
  ),
  v.metadata({ ref: 'RecommendationRelatedEvent' }),
)

export type RecommendationRelatedEvent = v.InferOutput<typeof RecommendationRelatedEventSchema>

export const RecommendationRelatedEventsSchema = v.pipe(
  v.array(RecommendationRelatedEventSchema),
  v.metadata({ ref: 'RecommendationRelatedEvents' }),
)

export type RecommendationRelatedEvents = v.InferOutput<typeof RecommendationRelatedEventsSchema>

export const RecommendationRelatedAnomalyResourceNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationRelatedAnomalyResourceName' }),
)

export type RecommendationRelatedAnomalyResourceName = v.InferOutput<
  typeof RecommendationRelatedAnomalyResourceNameSchema
>

export const RecommendationRelatedAnomalyResourceTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationRelatedAnomalyResourceType' }),
)

export type RecommendationRelatedAnomalyResourceType = v.InferOutput<
  typeof RecommendationRelatedAnomalyResourceTypeSchema
>

export const RecommendationRelatedAnomalyResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          RecommendationRelatedAnomalyResourceNameSchema,
          v.pipe(v.any(), v.description(' The name of the resource. ')),
        ]),
        Type: v.intersect([
          RecommendationRelatedAnomalyResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The type of the resource. Resource types take the same form that is used by Amazon Web Services CloudFormation resource type identifiers, <code>service-provider::service-name::data-type-name</code>. For example, <code>AWS::RDS::DBCluster</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about a resource in which DevOps Guru detected anomalous behavior. ',
    ),
  ),
  v.metadata({ ref: 'RecommendationRelatedAnomalyResource' }),
)

export type RecommendationRelatedAnomalyResource = v.InferOutput<
  typeof RecommendationRelatedAnomalyResourceSchema
>

export const RecommendationRelatedAnomalyResourcesSchema = v.pipe(
  v.array(RecommendationRelatedAnomalyResourceSchema),
  v.metadata({ ref: 'RecommendationRelatedAnomalyResources' }),
)

export type RecommendationRelatedAnomalyResources = v.InferOutput<
  typeof RecommendationRelatedAnomalyResourcesSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationRelatedCloudWatchMetricsSourceMetricName' }),
)

export type RecommendationRelatedCloudWatchMetricsSourceMetricName = v.InferOutput<
  typeof RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationRelatedCloudWatchMetricsSourceNamespace' }),
)

export type RecommendationRelatedCloudWatchMetricsSourceNamespace = v.InferOutput<
  typeof RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricName: v.intersect([
          RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema,
          v.pipe(v.any(), v.description('The name of the CloudWatch metric.')),
        ]),
        Namespace: v.intersect([
          RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about an Amazon CloudWatch metric that is analyzed by DevOps Guru. It is one of many analyzed metrics that are used to generate insights. ',
    ),
  ),
  v.metadata({ ref: 'RecommendationRelatedCloudWatchMetricsSourceDetail' }),
)

export type RecommendationRelatedCloudWatchMetricsSourceDetail = v.InferOutput<
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailSchema
>

export const RecommendationRelatedCloudWatchMetricsSourceDetailsSchema = v.pipe(
  v.array(RecommendationRelatedCloudWatchMetricsSourceDetailSchema),
  v.metadata({ ref: 'RecommendationRelatedCloudWatchMetricsSourceDetails' }),
)

export type RecommendationRelatedCloudWatchMetricsSourceDetails = v.InferOutput<
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailsSchema
>

export const RecommendationRelatedAnomalySourceDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudWatchMetrics: v.intersect([
          RecommendationRelatedCloudWatchMetricsSourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of <code>CloudWatchMetricsDetail</code> objects that contains information about the analyzed metrics that displayed anomalous behavior. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Contains an array of <code>RecommendationRelatedCloudWatchMetricsSourceDetail</code> objects that contain the name and namespace of an Amazon CloudWatch metric. ',
    ),
  ),
  v.metadata({ ref: 'RecommendationRelatedAnomalySourceDetail' }),
)

export type RecommendationRelatedAnomalySourceDetail = v.InferOutput<
  typeof RecommendationRelatedAnomalySourceDetailSchema
>

export const RelatedAnomalySourceDetailsSchema = v.pipe(
  v.array(RecommendationRelatedAnomalySourceDetailSchema),
  v.metadata({ ref: 'RelatedAnomalySourceDetails' }),
)

export type RelatedAnomalySourceDetails = v.InferOutput<typeof RelatedAnomalySourceDetailsSchema>

export const RecommendationRelatedAnomalySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Resources: v.intersect([
          RecommendationRelatedAnomalyResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of objects that represent resources in which DevOps Guru detected anomalous behavior. Each object contains the name and type of the resource. ',
            ),
          ),
        ]),
        SourceDetails: v.intersect([
          RelatedAnomalySourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about where the anomalous behavior related the recommendation was found. For example, details in Amazon CloudWatch metrics. ',
            ),
          ),
        ]),
        AnomalyId: v.intersect([
          AnomalyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of an anomaly that generated the insight with this recommendation.',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Information about an anomaly that is related to a recommendation. '),
  ),
  v.metadata({ ref: 'RecommendationRelatedAnomaly' }),
)

export type RecommendationRelatedAnomaly = v.InferOutput<typeof RecommendationRelatedAnomalySchema>

export const RecommendationRelatedAnomaliesSchema = v.pipe(
  v.array(RecommendationRelatedAnomalySchema),
  v.metadata({ ref: 'RecommendationRelatedAnomalies' }),
)

export type RecommendationRelatedAnomalies = v.InferOutput<
  typeof RecommendationRelatedAnomaliesSchema
>

export const RecommendationCategorySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationCategory' }),
)

export type RecommendationCategory = v.InferOutput<typeof RecommendationCategorySchema>

export const RecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          RecommendationDescriptionSchema,
          v.pipe(v.any(), v.description(' A description of the problem. ')),
        ]),
        Link: v.intersect([
          RecommendationLinkSchema,
          v.pipe(
            v.any(),
            v.description(' A hyperlink to information to help you address the problem. '),
          ),
        ]),
        Name: v.intersect([
          RecommendationNameSchema,
          v.pipe(v.any(), v.description(' The name of the recommendation. ')),
        ]),
        Reason: v.intersect([
          RecommendationReasonSchema,
          v.pipe(
            v.any(),
            v.description(' The reason DevOps Guru flagged the anomalous behavior as a problem. '),
          ),
        ]),
        RelatedEvents: v.intersect([
          RecommendationRelatedEventsSchema,
          v.pipe(
            v.any(),
            v.description(
              " Events that are related to the problem. Use these events to learn more about what's happening and to help address the issue. ",
            ),
          ),
        ]),
        RelatedAnomalies: v.intersect([
          RecommendationRelatedAnomaliesSchema,
          v.pipe(
            v.any(),
            v.description(
              " Anomalies that are related to the problem. Use these Anomalies to learn more about what's happening and to help address the issue. ",
            ),
          ),
        ]),
        Category: v.intersect([
          RecommendationCategorySchema,
          v.pipe(v.any(), v.description('The category type of the recommendation.')),
        ]),
      }),
    ),
    v.description(
      ' Recommendation information to help you remediate detected anomalous behavior that generated an insight. ',
    ),
  ),
  v.metadata({ ref: 'Recommendation' }),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const RecommendationsSchema = v.pipe(
  v.pipe(v.array(RecommendationSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'Recommendations' }),
)

export type Recommendations = v.InferOutput<typeof RecommendationsSchema>

export const ListRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Recommendations: v.intersect([
        RecommendationsSchema,
        v.pipe(v.any(), v.description(' An array of the requested recommendations. ')),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecommendationsResponse' }),
)

export type ListRecommendationsResponse = v.InferOutput<typeof ListRecommendationsResponseSchema>

export const PutFeedbackResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutFeedbackResponse' }),
)

export type PutFeedbackResponse = v.InferOutput<typeof PutFeedbackResponseSchema>

export const RemoveNotificationChannelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveNotificationChannelResponse' }),
)

export type RemoveNotificationChannelResponse = v.InferOutput<
  typeof RemoveNotificationChannelResponseSchema
>

export const SearchInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProactiveInsights: v.intersect([
        ProactiveInsightsSchema,
        v.pipe(v.any(), v.description(' The returned proactive insights. ')),
      ]),
      ReactiveInsights: v.intersect([
        ReactiveInsightsSchema,
        v.pipe(v.any(), v.description(' The returned reactive insights. ')),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchInsightsResponse' }),
)

export type SearchInsightsResponse = v.InferOutput<typeof SearchInsightsResponseSchema>

export const InsightStatusesSchema = v.pipe(
  v.pipe(v.array(InsightStatusSchema), v.minLength(0), v.maxLength(2)),
  v.metadata({ ref: 'InsightStatuses' }),
)

export type InsightStatuses = v.InferOutput<typeof InsightStatusesSchema>

export const SearchOrganizationInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProactiveInsights: v.intersect([
        ProactiveInsightsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
          ),
        ),
      ]),
      ReactiveInsights: v.intersect([
        ReactiveInsightsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchOrganizationInsightsResponse' }),
)

export type SearchOrganizationInsightsResponse = v.InferOutput<
  typeof SearchOrganizationInsightsResponseSchema
>

export const StartCostEstimationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartCostEstimationResponse' }),
)

export type StartCostEstimationResponse = v.InferOutput<typeof StartCostEstimationResponseSchema>

export const UpdateEventSourcesConfigResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateEventSourcesConfigResponse' }),
)

export type UpdateEventSourcesConfigResponse = v.InferOutput<
  typeof UpdateEventSourcesConfigResponseSchema
>

export const UpdateResourceCollectionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResourceCollectionResponse' }),
)

export type UpdateResourceCollectionResponse = v.InferOutput<
  typeof UpdateResourceCollectionResponseSchema
>

export const UpdateStackNamesSchema = v.pipe(
  v.pipe(v.array(StackNameSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'UpdateStackNames' }),
)

export type UpdateStackNames = v.InferOutput<typeof UpdateStackNamesSchema>

export const UpdateCloudFormationCollectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackNames: v.intersect([
          UpdateStackNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of the names of the Amazon Web Services CloudFormation stacks to update. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Contains the names of Amazon Web Services CloudFormation stacks used to update a collection of stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks.',
    ),
  ),
  v.metadata({ ref: 'UpdateCloudFormationCollectionFilter' }),
)

export type UpdateCloudFormationCollectionFilter = v.InferOutput<
  typeof UpdateCloudFormationCollectionFilterSchema
>

export const UpdateTagValuesSchema = v.pipe(
  v.pipe(v.array(TagValueSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'UpdateTagValues' }),
)

export type UpdateTagValues = v.InferOutput<typeof UpdateTagValuesSchema>

export const UpdateTagCollectionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      AppBoundaryKey: v.intersect([
        AppBoundaryKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
          ),
        ),
      ]),
      TagValues: v.intersect([
        UpdateTagValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
          ),
        ),
      ]),
    }),
    v.description(
      'A new collection of Amazon Web Services resources that are defined by an Amazon Web Services tag or tag <i>key</i>/<i>value</i> pair.',
    ),
  ),
  v.metadata({ ref: 'UpdateTagCollectionFilter' }),
)

export type UpdateTagCollectionFilter = v.InferOutput<typeof UpdateTagCollectionFilterSchema>

export const UpdateTagCollectionFiltersSchema = v.pipe(
  v.array(UpdateTagCollectionFilterSchema),
  v.metadata({ ref: 'UpdateTagCollectionFilters' }),
)

export type UpdateTagCollectionFilters = v.InferOutput<typeof UpdateTagCollectionFiltersSchema>

export const UpdateServiceIntegrationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateServiceIntegrationResponse' }),
)

export type UpdateServiceIntegrationResponse = v.InferOutput<
  typeof UpdateServiceIntegrationResponseSchema
>

export const OpsCenterIntegrationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OptInStatus: v.intersect([
          OptInStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. You can use this to update the configuration.',
    ),
  ),
  v.metadata({ ref: 'OpsCenterIntegrationConfig' }),
)

export type OpsCenterIntegrationConfig = v.InferOutput<typeof OpsCenterIntegrationConfigSchema>

export const LogsAnomalyDetectionIntegrationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OptInStatus: v.intersect([
          OptInStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. You can use this to update the configuration. ',
    ),
  ),
  v.metadata({ ref: 'LogsAnomalyDetectionIntegrationConfig' }),
)

export type LogsAnomalyDetectionIntegrationConfig = v.InferOutput<
  typeof LogsAnomalyDetectionIntegrationConfigSchema
>

export const AccountIdListSchema = v.pipe(
  v.pipe(v.array(AwsAccountIdSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'AccountIdList' }),
)

export type AccountIdList = v.InferOutput<typeof AccountIdListSchema>

export const AddNotificationChannelRequestSchema = v.pipe(
  v.object({
    Config: v.intersect([
      NotificationChannelConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A <code>NotificationChannelConfig</code> object that specifies what type of notification channel to add. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AddNotificationChannelRequest' }),
)

export type AddNotificationChannelRequest = v.InferOutput<
  typeof AddNotificationChannelRequestSchema
>

export const ClientTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const DeleteInsightRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteInsightRequest' }),
)

export type DeleteInsightRequest = v.InferOutput<typeof DeleteInsightRequestSchema>

export const DescribeAccountHealthRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAccountHealthRequest' }),
)

export type DescribeAccountHealthRequest = v.InferOutput<typeof DescribeAccountHealthRequestSchema>

export const DescribeAccountOverviewRequestSchema = v.pipe(
  v.object({
    FromTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
        ),
      ),
    ]),
    ToTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAccountOverviewRequest' }),
)

export type DescribeAccountOverviewRequest = v.InferOutput<
  typeof DescribeAccountOverviewRequestSchema
>

export const DescribeAnomalyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAnomalyRequest' }),
)

export type DescribeAnomalyRequest = v.InferOutput<typeof DescribeAnomalyRequestSchema>

export const DescribeEventSourcesConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeEventSourcesConfigRequest' }),
)

export type DescribeEventSourcesConfigRequest = v.InferOutput<
  typeof DescribeEventSourcesConfigRequestSchema
>

export const DescribeFeedbackRequestSchema = v.pipe(
  v.partial(
    v.object({
      InsightId: v.intersect([
        InsightIdSchema,
        v.pipe(
          v.any(),
          v.description(' The ID of the insight for which the feedback was provided. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFeedbackRequest' }),
)

export type DescribeFeedbackRequest = v.InferOutput<typeof DescribeFeedbackRequestSchema>

export const DescribeInsightRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeInsightRequest' }),
)

export type DescribeInsightRequest = v.InferOutput<typeof DescribeInsightRequestSchema>

export const OrganizationalUnitIdListSchema = v.pipe(
  v.pipe(v.array(OrganizationalUnitIdSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'OrganizationalUnitIdList' }),
)

export type OrganizationalUnitIdList = v.InferOutput<typeof OrganizationalUnitIdListSchema>

export const DescribeOrganizationHealthRequestSchema = v.pipe(
  v.partial(
    v.object({
      AccountIds: v.intersect([
        AccountIdListSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services account.')),
      ]),
      OrganizationalUnitIds: v.intersect([
        OrganizationalUnitIdListSchema,
        v.pipe(v.any(), v.description('The ID of the organizational unit.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationHealthRequest' }),
)

export type DescribeOrganizationHealthRequest = v.InferOutput<
  typeof DescribeOrganizationHealthRequestSchema
>

export const DescribeOrganizationOverviewRequestSchema = v.pipe(
  v.object({
    FromTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
        ),
      ),
    ]),
    ToTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
          ),
        ),
      ]),
    ),
    AccountIds: v.optional(
      v.intersect([
        AccountIdListSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services account.')),
      ]),
    ),
    OrganizationalUnitIds: v.optional(
      v.intersect([
        OrganizationalUnitIdListSchema,
        v.pipe(v.any(), v.description('The ID of the organizational unit.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeOrganizationOverviewRequest' }),
)

export type DescribeOrganizationOverviewRequest = v.InferOutput<
  typeof DescribeOrganizationOverviewRequestSchema
>

export const OrganizationResourceCollectionTypeSchema = v.pipe(
  v.picklist(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_ACCOUNT', 'AWS_TAGS']),
  v.metadata({ ref: 'OrganizationResourceCollectionType' }),
)

export type OrganizationResourceCollectionType = v.InferOutput<
  typeof OrganizationResourceCollectionTypeSchema
>

export const OrganizationResourceCollectionMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
  v.metadata({ ref: 'OrganizationResourceCollectionMaxResults' }),
)

export type OrganizationResourceCollectionMaxResults = v.InferOutput<
  typeof OrganizationResourceCollectionMaxResultsSchema
>

export const DescribeOrganizationResourceCollectionHealthRequestSchema = v.pipe(
  v.object({
    OrganizationResourceCollectionType: v.intersect([
      OrganizationResourceCollectionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        ),
      ),
    ]),
    AccountIds: v.optional(
      v.intersect([
        AccountIdListSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services account.')),
      ]),
    ),
    OrganizationalUnitIds: v.optional(
      v.intersect([
        OrganizationalUnitIdListSchema,
        v.pipe(v.any(), v.description('The ID of the organizational unit.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        OrganizationResourceCollectionMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeOrganizationResourceCollectionHealthRequest' }),
)

export type DescribeOrganizationResourceCollectionHealthRequest = v.InferOutput<
  typeof DescribeOrganizationResourceCollectionHealthRequestSchema
>

export const ResourceCollectionTypeSchema = v.pipe(
  v.picklist(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS']),
  v.metadata({ ref: 'ResourceCollectionType' }),
)

export type ResourceCollectionType = v.InferOutput<typeof ResourceCollectionTypeSchema>

export const DescribeResourceCollectionHealthRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeResourceCollectionHealthRequest' }),
)

export type DescribeResourceCollectionHealthRequest = v.InferOutput<
  typeof DescribeResourceCollectionHealthRequestSchema
>

export const DescribeServiceIntegrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeServiceIntegrationRequest' }),
)

export type DescribeServiceIntegrationRequest = v.InferOutput<
  typeof DescribeServiceIntegrationRequestSchema
>

export const GetCostEstimationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCostEstimationRequest' }),
)

export type GetCostEstimationRequest = v.InferOutput<typeof GetCostEstimationRequestSchema>

export const GetResourceCollectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourceCollectionRequest' }),
)

export type GetResourceCollectionRequest = v.InferOutput<typeof GetResourceCollectionRequestSchema>

export const ListAnomaliesForInsightFiltersSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ServiceCollection: ServiceCollectionSchema })),
    v.description(' Specifies one or more service names that are used to list anomalies. '),
  ),
  v.metadata({ ref: 'ListAnomaliesForInsightFilters' }),
)

export type ListAnomaliesForInsightFilters = v.InferOutput<
  typeof ListAnomaliesForInsightFiltersSchema
>

export const ListAnomaliesForInsightMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
  v.metadata({ ref: 'ListAnomaliesForInsightMaxResults' }),
)

export type ListAnomaliesForInsightMaxResults = v.InferOutput<
  typeof ListAnomaliesForInsightMaxResultsSchema
>

export const ListAnomaliesForInsightRequestSchema = v.pipe(
  v.partial(
    v.object({
      StartTimeRange: v.intersect([
        StartTimeRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A time range used to specify when the requested anomalies started. All returned anomalies started during this time range. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        ListAnomaliesForInsightMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
      AccountId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services account. ')),
      ]),
      Filters: v.intersect([
        ListAnomaliesForInsightFiltersSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies one or more service names that are used to list anomalies. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAnomaliesForInsightRequest' }),
)

export type ListAnomaliesForInsightRequest = v.InferOutput<
  typeof ListAnomaliesForInsightRequestSchema
>

export const ListAnomalousLogGroupsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'ListAnomalousLogGroupsMaxResults' }),
)

export type ListAnomalousLogGroupsMaxResults = v.InferOutput<
  typeof ListAnomalousLogGroupsMaxResultsSchema
>

export const ListAnomalousLogGroupsRequestSchema = v.pipe(
  v.object({
    InsightId: v.intersect([
      InsightIdSchema,
      v.pipe(v.any(), v.description(' The ID of the insight containing the log groups. ')),
    ]),
    MaxResults: v.optional(
      v.intersect([
        ListAnomalousLogGroupsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAnomalousLogGroupsRequest' }),
)

export type ListAnomalousLogGroupsRequest = v.InferOutput<
  typeof ListAnomalousLogGroupsRequestSchema
>

export const ListEventsFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InsightId: v.intersect([
          InsightIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An ID of an insight that is related to the events you want to filter for. ',
            ),
          ),
        ]),
        EventTimeRange: v.intersect([
          EventTimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A time range during which you want the filtered events to have occurred. ',
            ),
          ),
        ]),
        EventClass: v.intersect([
          EventClassSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
            ),
          ),
        ]),
        EventSource: v.intersect([
          EventSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Web Services source that emitted the events you want to filter for. ',
            ),
          ),
        ]),
        DataSource: v.intersect([
          EventDataSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
            ),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
      }),
    ),
    v.description(
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
    ),
  ),
  v.metadata({ ref: 'ListEventsFilters' }),
)

export type ListEventsFilters = v.InferOutput<typeof ListEventsFiltersSchema>

export const ListEventsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'ListEventsMaxResults' }),
)

export type ListEventsMaxResults = v.InferOutput<typeof ListEventsMaxResultsSchema>

export const ListEventsRequestSchema = v.pipe(
  v.object({
    Filters: v.intersect([
      ListEventsFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A <code>ListEventsFilters</code> object used to specify which events to return. ',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        ListEventsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
    AccountId: v.optional(
      v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services account. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEventsRequest' }),
)

export type ListEventsRequest = v.InferOutput<typeof ListEventsRequestSchema>

export const ListInsightsAccountIdListSchema = v.pipe(
  v.pipe(v.array(AwsAccountIdSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'ListInsightsAccountIdList' }),
)

export type ListInsightsAccountIdList = v.InferOutput<typeof ListInsightsAccountIdListSchema>

export const ListInsightsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListInsightsMaxResults' }),
)

export type ListInsightsMaxResults = v.InferOutput<typeof ListInsightsMaxResultsSchema>

export const ListInsightsOrganizationalUnitIdListSchema = v.pipe(
  v.pipe(v.array(OrganizationalUnitIdSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'ListInsightsOrganizationalUnitIdList' }),
)

export type ListInsightsOrganizationalUnitIdList = v.InferOutput<
  typeof ListInsightsOrganizationalUnitIdListSchema
>

export const ListInsightsStatusFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Ongoing: v.intersect([
          ListInsightsOngoingStatusFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
        ]),
        Closed: v.intersect([
          ListInsightsClosedStatusFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
        ]),
        Any: v.intersect([
          ListInsightsAnyStatusFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
    ),
  ),
  v.metadata({ ref: 'ListInsightsStatusFilter' }),
)

export type ListInsightsStatusFilter = v.InferOutput<typeof ListInsightsStatusFilterSchema>

export const ListInsightsRequestSchema = v.pipe(
  v.object({
    StatusFilter: v.intersect([
      ListInsightsStatusFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A filter used to filter the returned insights by their status. You can specify one status filter. ',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        ListInsightsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListInsightsRequest' }),
)

export type ListInsightsRequest = v.InferOutput<typeof ListInsightsRequestSchema>

export const ListMonitoredResourcesFiltersSchema = v.pipe(
  v.pipe(
    v.object({
      ResourcePermission: v.intersect([
        ResourcePermissionSchema,
        v.pipe(v.any(), v.description(' The permission status of a resource. ')),
      ]),
      ResourceTypeFilters: v.intersect([
        ResourceTypeFiltersSchema,
        v.pipe(
          v.any(),
          v.description(' The type of resource that you wish to retrieve, such as log groups. '),
        ),
      ]),
    }),
    v.description(
      ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
    ),
  ),
  v.metadata({ ref: 'ListMonitoredResourcesFilters' }),
)

export type ListMonitoredResourcesFilters = v.InferOutput<
  typeof ListMonitoredResourcesFiltersSchema
>

export const ListMonitoredResourcesMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListMonitoredResourcesMaxResults' }),
)

export type ListMonitoredResourcesMaxResults = v.InferOutput<
  typeof ListMonitoredResourcesMaxResultsSchema
>

export const ListMonitoredResourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        ListMonitoredResourcesFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        ListMonitoredResourcesMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMonitoredResourcesRequest' }),
)

export type ListMonitoredResourcesRequest = v.InferOutput<
  typeof ListMonitoredResourcesRequestSchema
>

export const ListNotificationChannelsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNotificationChannelsRequest' }),
)

export type ListNotificationChannelsRequest = v.InferOutput<
  typeof ListNotificationChannelsRequestSchema
>

export const ListOrganizationInsightsRequestSchema = v.pipe(
  v.object({
    StatusFilter: ListInsightsStatusFilterSchema,
    MaxResults: v.optional(
      v.intersect([
        ListInsightsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
    ),
    AccountIds: v.optional(
      v.intersect([
        ListInsightsAccountIdListSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services account. ')),
      ]),
    ),
    OrganizationalUnitIds: v.optional(
      v.intersect([
        ListInsightsOrganizationalUnitIdListSchema,
        v.pipe(v.any(), v.description('The ID of the organizational unit.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListOrganizationInsightsRequest' }),
)

export type ListOrganizationInsightsRequest = v.InferOutput<
  typeof ListOrganizationInsightsRequestSchema
>

export const LocaleSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Locale' }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const ListRecommendationsRequestSchema = v.pipe(
  v.object({
    InsightId: v.intersect([
      InsightIdSchema,
      v.pipe(v.any(), v.description(' The ID of the requested insight. ')),
    ]),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
    Locale: v.optional(
      v.intersect([
        LocaleSchema,
        v.pipe(
          v.any(),
          v.description('A locale that specifies the language to use for recommendations.'),
        ),
      ]),
    ),
    AccountId: v.optional(
      v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services account. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListRecommendationsRequest' }),
)

export type ListRecommendationsRequest = v.InferOutput<typeof ListRecommendationsRequestSchema>

export const PerformanceInsightsMetricFilterKeySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PerformanceInsightsMetricFilterKey' }),
)

export type PerformanceInsightsMetricFilterKey = v.InferOutput<
  typeof PerformanceInsightsMetricFilterKeySchema
>

export const PutFeedbackRequestSchema = v.pipe(
  v.partial(
    v.object({
      InsightFeedback: v.intersect([
        InsightFeedbackSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The feedback from customers is about the recommendations in this insight. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutFeedbackRequest' }),
)

export type PutFeedbackRequest = v.InferOutput<typeof PutFeedbackRequestSchema>

export const RemoveNotificationChannelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveNotificationChannelRequest' }),
)

export type RemoveNotificationChannelRequest = v.InferOutput<
  typeof RemoveNotificationChannelRequestSchema
>

export const SearchInsightsAccountIdListSchema = v.pipe(
  v.pipe(v.array(AwsAccountIdSchema), v.length(1)),
  v.metadata({ ref: 'SearchInsightsAccountIdList' }),
)

export type SearchInsightsAccountIdList = v.InferOutput<typeof SearchInsightsAccountIdListSchema>

export const SearchInsightsFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Severities: v.intersect([
          InsightSeveritiesSchema,
          v.pipe(
            v.any(),
            v.description(' An array of severity values used to search for insights. '),
          ),
        ]),
        Statuses: v.intersect([
          InsightStatusesSchema,
          v.pipe(
            v.any(),
            v.description(' An array of status values used to search for insights. '),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
        ServiceCollection: v.intersect([
          ServiceCollectionSchema,
          v.pipe(
            v.any(),
            v.description('A collection of the names of Amazon Web Services services.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
    ),
  ),
  v.metadata({ ref: 'SearchInsightsFilters' }),
)

export type SearchInsightsFilters = v.InferOutput<typeof SearchInsightsFiltersSchema>

export const SearchInsightsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'SearchInsightsMaxResults' }),
)

export type SearchInsightsMaxResults = v.InferOutput<typeof SearchInsightsMaxResultsSchema>

export const SearchInsightsRequestSchema = v.pipe(
  v.object({
    StartTimeRange: v.intersect([
      StartTimeRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The start of the time range passed in. Returned insights occurred after this time. ',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        SearchInsightsFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>SearchInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        SearchInsightsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      InsightTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'SearchInsightsRequest' }),
)

export type SearchInsightsRequest = v.InferOutput<typeof SearchInsightsRequestSchema>

export const SearchOrganizationInsightsFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Severities: v.intersect([
          InsightSeveritiesSchema,
          v.pipe(
            v.any(),
            v.description(' An array of severity values used to search for insights. '),
          ),
        ]),
        Statuses: v.intersect([
          InsightStatusesSchema,
          v.pipe(
            v.any(),
            v.description(' An array of status values used to search for insights. '),
          ),
        ]),
        ResourceCollection: ResourceCollectionSchema,
        ServiceCollection: ServiceCollectionSchema,
      }),
    ),
    v.description(
      ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
    ),
  ),
  v.metadata({ ref: 'SearchOrganizationInsightsFilters' }),
)

export type SearchOrganizationInsightsFilters = v.InferOutput<
  typeof SearchOrganizationInsightsFiltersSchema
>

export const SearchOrganizationInsightsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'SearchOrganizationInsightsMaxResults' }),
)

export type SearchOrganizationInsightsMaxResults = v.InferOutput<
  typeof SearchOrganizationInsightsMaxResultsSchema
>

export const SearchOrganizationInsightsRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      SearchInsightsAccountIdListSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon Web Services account. ')),
    ]),
    StartTimeRange: StartTimeRangeSchema,
    Filters: v.optional(
      v.intersect([
        SearchOrganizationInsightsFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>SearchOrganizationInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        SearchOrganizationInsightsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        UuidNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      InsightTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'SearchOrganizationInsightsRequest' }),
)

export type SearchOrganizationInsightsRequest = v.InferOutput<
  typeof SearchOrganizationInsightsRequestSchema
>

export const StartCostEstimationRequestSchema = v.pipe(
  v.object({
    ResourceCollection: v.intersect([
      CostEstimationResourceCollectionFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'The collection of Amazon Web Services resources used to create a monthly DevOps Guru cost estimate.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description('The idempotency token used to identify each cost estimate request.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartCostEstimationRequest' }),
)

export type StartCostEstimationRequest = v.InferOutput<typeof StartCostEstimationRequestSchema>

export const UpdateEventSourcesConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      EventSources: v.intersect([
        EventSourcesConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information about the integration of DevOps Guru as the Consumer via EventBridge with another AWS Service.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEventSourcesConfigRequest' }),
)

export type UpdateEventSourcesConfigRequest = v.InferOutput<
  typeof UpdateEventSourcesConfigRequestSchema
>

export const UpdateResourceCollectionActionSchema = v.pipe(
  v.picklist(['ADD', 'REMOVE']),
  v.metadata({ ref: 'UpdateResourceCollectionAction' }),
)

export type UpdateResourceCollectionAction = v.InferOutput<
  typeof UpdateResourceCollectionActionSchema
>

export const UpdateResourceCollectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFormation: v.intersect([
          UpdateCloudFormationCollectionFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A collection of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
            ),
          ),
        ]),
        Tags: v.intersect([
          UpdateTagCollectionFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The updated Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Contains information used to update a collection of Amazon Web Services resources. ',
    ),
  ),
  v.metadata({ ref: 'UpdateResourceCollectionFilter' }),
)

export type UpdateResourceCollectionFilter = v.InferOutput<
  typeof UpdateResourceCollectionFilterSchema
>

export const UpdateResourceCollectionRequestSchema = v.pipe(
  v.object({
    Action: v.intersect([
      UpdateResourceCollectionActionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies if the resource collection in the request is added or deleted to the resource collection. ',
        ),
      ),
    ]),
    ResourceCollection: UpdateResourceCollectionFilterSchema,
  }),
  v.metadata({ ref: 'UpdateResourceCollectionRequest' }),
)

export type UpdateResourceCollectionRequest = v.InferOutput<
  typeof UpdateResourceCollectionRequestSchema
>

export const UpdateServiceIntegrationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OpsCenter: OpsCenterIntegrationConfigSchema,
        LogsAnomalyDetection: v.intersect([
          LogsAnomalyDetectionIntegrationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
    ),
  ),
  v.metadata({ ref: 'UpdateServiceIntegrationConfig' }),
)

export type UpdateServiceIntegrationConfig = v.InferOutput<
  typeof UpdateServiceIntegrationConfigSchema
>

export const UpdateServiceIntegrationRequestSchema = v.pipe(
  v.object({
    ServiceIntegration: v.intersect([
      UpdateServiceIntegrationConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An <code>IntegratedServiceConfig</code> object used to specify the integrated service you want to update, and whether you want to update it to enabled or disabled. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceIntegrationRequest' }),
)

export type UpdateServiceIntegrationRequest = v.InferOutput<
  typeof UpdateServiceIntegrationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
